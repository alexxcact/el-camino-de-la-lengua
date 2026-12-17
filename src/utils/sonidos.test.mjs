import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { transformSync } = require('@babel/core');

const codigo = transformSync(fs.readFileSync('src/utils/sonidos.js', 'utf8'), {
  configFile: false, babelrc: false, plugins: ['@babel/plugin-transform-modules-commonjs'],
}).code;

// Carga sonidos.js con un expo-audio falso.
function cargar() {
  const creados = [];
  let modo = null;
  const expoAudio = {
    async setAudioModeAsync(m) { modo = m; },
    createAudioPlayer(fuente) {
      const p = {
        fuente, estado: 'ready', reemplazos: 0, sonando: 0,
        get currentStatus() { return { playbackState: this.estado }; },
        replace(f) { this.fuente = f; this.estado = 'buffering'; this.reemplazos++; },
        async seekTo() {},
        play() { this.sonando++; },
      };
      creados.push(p);
      return p;
    },
  };
  const module = { exports: {} };
  vm.runInNewContext(codigo, {
    module, exports: module.exports,
    require: n => n === 'expo-audio' ? expoAudio : n === './ajustes' ? { sonidoActivo: () => true } : `asset:${n}`,
  });
  return { s: module.exports, creados, modo: () => modo };
}

test('la app no pide el foco de audio: otra app no la deja muda', async () => {
  const { s, modo } = cargar();
  await s.cargarSonidos();
  // El objeto viene de otro contexto de vm: se compara por valor.
  assert.equal(JSON.stringify(modo()), JSON.stringify({ playsInSilentMode: true, interruptionMode: 'mixWithOthers' }));
});

test('un efecto que falló (queda en idle) se recarga antes de sonar', async () => {
  const { s, creados } = cargar();
  await s.cargarSonidos();
  const acierto = creados[0];
  await s.sonar.acierto();
  assert.equal(acierto.reemplazos, 0, 'si está sano no se recarga');
  acierto.estado = 'idle';
  await s.sonar.acierto();
  assert.equal(acierto.reemplazos, 1);
  assert.equal(acierto.sonando, 2);
});
