// Pronunciación de las palabras del juego con la voz del sabedor de la lengua
// pasto (grabaciones reales en assets/voz, ver src/data/vozCredito.js).
// Si una palabra no tiene grabación, se usa la voz sintética del teléfono
// (expo-speech) como respaldo. Todo con try/catch: si un módulo nativo falta,
// la app no se cae.
import { VOZ_SABEDOR } from '../data/vozSabedor';

let crearReproductor = null;
let Speech = null;
try { crearReproductor = require('expo-audio').createAudioPlayer; } catch (e) {}
try { Speech = require('expo-speech'); } catch (e) {}

let actual = null; // el reproductor que está sonando, para detenerlo al pedir otro

// Cada palabra crea su propio reproductor. En Android, remove() solo lo saca de
// la lista del módulo: el reproductor nativo (con su canal de audio) seguía vivo
// hasta que pasara el recolector de basura. Tras muchas palabras seguidas
// (Escucha, Diccionario) Android se quedaba sin canales y la app enmudecía.
// release() lo libera de inmediato (y también lo saca de la lista).
function soltarActual() {
  const p = actual;
  actual = null;
  if (!p) return;
  try { p.pause(); } catch (e) {}
  try { p.release(); } catch (e) {}
}

export function tieneVozPropia(texto) {
  return !!VOZ_SABEDOR[texto];
}

export function decirPalabra(texto) {
  try {
    if (!texto) return;
    try { Speech && Speech.stop(); } catch (e) {}
    soltarActual();
    const fuente = VOZ_SABEDOR[texto];
    if (fuente && crearReproductor) {
      const player = crearReproductor(fuente);
      actual = player;
      player.addListener('playbackStatusUpdate', (st) => {
        if (st.didJustFinish && actual === player) soltarActual();
      });
      // expo-audio carga el archivo en segundo plano y un play() que llega antes
      // de tiempo se pierde: se insiste cada 100 ms hasta que suena (máx. 2 s).
      let intentos = 0;
      const insistir = () => {
        if (actual !== player) return;
        try {
          if (player.playing || player.currentTime > 0) return;
          player.play();
        } catch (e) {}
        if (++intentos < 20) setTimeout(insistir, 100);
      };
      insistir();
      return;
    }
    if (Speech) Speech.speak(texto, { language: 'es-CO', rate: 0.8 });
  } catch (e) {}
}

export function detenerVoz() {
  try { Speech && Speech.stop(); } catch (e) {}
  soltarActual();
}
