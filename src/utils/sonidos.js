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
    // true: igual que con expo-av, la app suena aunque el teléfono esté en
    // vibración (con false, expo-audio en Android no reproduce nada en silencio).
    await setAudioModeAsync({ playsInSilentMode: true });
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
