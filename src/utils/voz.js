// Pronunciación de las palabras del juego con la voz del sabedor de la lengua
// pasto (grabaciones reales en assets/voz, ver src/data/vozCredito.js).
// Si una palabra no tiene grabación, se usa la voz sintética del teléfono
// (expo-speech) como respaldo. Todo con try/catch: si un módulo nativo falta,
// la app no se cae.
import { VOZ_SABEDOR } from '../data/vozSabedor';

let Audio = null;
let Speech = null;
try { Audio = require('expo-av').Audio; } catch (e) {}
try { Speech = require('expo-speech'); } catch (e) {}

let actual = null; // el sonido que está sonando, para detenerlo al pedir otro

async function soltarActual() {
  const s = actual;
  actual = null;
  if (!s) return;
  try { await s.stopAsync(); } catch (e) {}
  try { await s.unloadAsync(); } catch (e) {}
}

export function tieneVozPropia(texto) {
  return !!VOZ_SABEDOR[texto];
}

export async function decirPalabra(texto) {
  try {
    if (!texto) return;
    try { Speech && Speech.stop(); } catch (e) {}
    await soltarActual();
    const fuente = VOZ_SABEDOR[texto];
    if (fuente && Audio) {
      const { sound } = await Audio.Sound.createAsync(fuente, { shouldPlay: true, volume: 1 });
      actual = sound;
      sound.setOnPlaybackStatusUpdate((st) => {
        if (st.didJustFinish && actual === sound) soltarActual();
      });
      return;
    }
    if (Speech) Speech.speak(texto, { language: 'es-CO', rate: 0.8 });
  } catch (e) {}
}

export function detenerVoz() {
  try { Speech && Speech.stop(); } catch (e) {}
  soltarActual();
}
