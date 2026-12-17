import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { transformSync } = require('@babel/core');

const codigo = transformSync(fs.readFileSync('src/utils/voz.js', 'utf8'), {
  configFile: false, babelrc: false, plugins: ['@babel/plugin-transform-modules-commonjs'],
}).code;

// Carga voz.js con un expo-audio falso que registra cada reproductor creado.
function cargarVoz() {
  const creados = [];
  const temporizadores = [];
  const crear = () => {
    const p = {
      playing: false, currentTime: 0, liberado: false, oyentes: [],
      addListener(evento, fn) { this.oyentes.push(fn); return { remove() {} }; },
      play() { if (this.liberado) throw new Error('play tras release'); this.playing = true; },
      pause() { this.playing = false; },
      release() { this.liberado = true; },
      remove() {},
      terminar() { this.playing = false; this.oyentes.forEach(fn => fn({ didJustFinish: true })); },
    };
    creados.push(p);
    return p;
  };
  const mocks = {
    '../data/vozSabedor': { VOZ_SABEDOR: { Piar: 'piar.mp3', Zon: 'zon.mp3' } },
    'expo-audio': { createAudioPlayer: crear },
    'expo-speech': { stop() {}, speak() {} },
  };
  const module = { exports: {} };
  vm.runInNewContext(codigo, {
    module, exports: module.exports, require: n => mocks[n],
    setTimeout: fn => temporizadores.push(fn),
  });
  return { voz: module.exports, creados };
}

test('al pedir otra palabra se libera el reproductor anterior (si no, Android se queda sin canales)', () => {
  const { voz, creados } = cargarVoz();
  for (let i = 0; i < 40; i++) voz.decirPalabra(i % 2 ? 'Piar' : 'Zon');
  assert.equal(creados.length, 40);
  assert.equal(creados.filter(p => !p.liberado).length, 1, 'solo queda vivo el que suena');
  assert.ok(creados.at(-1).playing);
});

test('al terminar de sonar, el reproductor se libera solo', () => {
  const { voz, creados } = cargarVoz();
  voz.decirPalabra('Piar');
  creados[0].terminar();
  assert.ok(creados[0].liberado);
});

test('detenerVoz libera el reproductor (al salir de la pantalla)', () => {
  const { voz, creados } = cargarVoz();
  voz.decirPalabra('Zon');
  voz.detenerVoz();
  assert.ok(creados[0].liberado);
});
