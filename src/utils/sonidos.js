import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import { sonidoActivo } from './ajustes';

const fuentes = {
  acierto: require('../../assets/sounds/acierto.wav'),
  error:   require('../../assets/sounds/error.wav'),
  mision:  require('../../assets/sounds/mision.wav'),
  mundo:   require('../../assets/sounds/mundo.wav'),
  pop:     require('../../assets/sounds/pop.wav'),
};

const cargados = {};
let listo = false;

// Precarga todos los sonidos al iniciar la app (try/catch silencioso).
export async function cargarSonidos() {
  try {
    // playsInSilentMode: igual que con expo-av, la app suena aunque el teléfono
    // esté en vibración (con false, expo-audio en Android no reproduce nada).
    // mixWithOthers: la app no pide el "foco de audio" de Android. Con el foco,
    // una llamada, una nota de voz o una notificación de WhatsApp pausaban o
    // dejaban en espera la voz y los efectos, y la app quedaba muda un rato.
    // Son sonidos cortos: mezclarlos con lo que suene en otra app no molesta.
    await setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'mixWithOthers' });
    for (const k of Object.keys(fuentes)) {
      const player = createAudioPlayer(fuentes[k]);
      player.volume = 0.4;
      cargados[k] = player;
    }
    listo = true;
  } catch (e) {}
}

async function reproducir(k) {
  try {
    if (!sonidoActivo() || !listo) return;
    const p = cargados[k];
    if (!p) return;
    // Si el reproductor nativo falló alguna vez (p. ej. Android sin canales de
    // audio), queda en 'idle' y no vuelve a sonar en toda la sesión: se recarga.
    try { if (p.currentStatus?.playbackState === 'idle') p.replace(fuentes[k]); } catch (e) {}
    await p.seekTo(0);   // reinicia y reproduce aunque ya estuviera sonando
    p.play();
  } catch (e) {}
}

export const sonar = {
  acierto: () => reproducir('acierto'),
  error:   () => reproducir('error'),
  mision:  () => reproducir('mision'),
  mundo:   () => reproducir('mundo'),
  pop:     () => reproducir('pop'),
};
