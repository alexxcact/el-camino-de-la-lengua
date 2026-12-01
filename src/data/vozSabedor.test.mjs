import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { palabras } from './datos.js';
import { VOZ_SABEDOR_NOMBRE } from './vozCredito.js';

// vozSabedor.js usa require() de Metro: aquí se lee como texto.
const fuente = fs.readFileSync('src/data/vozSabedor.js', 'utf8');
const entradas = [...fuente.matchAll(/^\s+"([^"]+)": require\('\.\.\/\.\.\/(assets\/voz\/[^']+)'\),$/gm)].map(m => [m[1], m[2]]);

test('las 75 palabras del corpus tienen su grabación del sabedor y el archivo existe', () => {
  assert.equal(entradas.length, palabras.length);
  const mapa = new Map(entradas);
  for (const p of palabras) {
    const ruta = mapa.get(p.p);
    assert.ok(ruta, `${p.p} sin grabación`);
    assert.ok(ruta.startsWith(`assets/voz/${String(p.id).padStart(2, '0')}-`), `${p.p}: ${ruta}`);
    assert.ok(fs.existsSync(ruta), `falta ${ruta}`);
    assert.ok(fs.statSync(ruta).size > 2000, `${ruta} vacío`);
  }
});

test('la app reconoce la voz del sabedor y ya no la presenta como sintética', () => {
  assert.equal(VOZ_SABEDOR_NOMBRE, 'Lic. Elmer Aldemar Ruano Arias');
  for (const f of ['src/screens/DiccionarioScreen.js', 'src/screens/EscuchaScreen.js', 'src/screens/DueloScreen.js', 'src/components/TarjetaPalabraDia.js', 'src/screens/CreditosScreen.js']) {
    assert.ok(!/sint[eé]tica/i.test(fs.readFileSync(f, 'utf8')), f);
  }
  const voz = fs.readFileSync('src/utils/voz.js', 'utf8');
  assert.ok(voz.includes('VOZ_SABEDOR[texto]') && voz.includes('Audio.Sound.createAsync'));
});
