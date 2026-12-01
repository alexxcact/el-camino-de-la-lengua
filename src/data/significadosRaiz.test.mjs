import { test } from 'node:test';
import assert from 'node:assert/strict';
import { significadosDe, otrosSignificados, partesSignificado } from './significadosRaiz.js';
import { APELLIDOS } from './apellidos.js';
import { RAICES } from './raices.js';

test('una raíz muestra todos sus significados: cuas es agua y también manantial', () => {
  const cuas = significadosDe('Cuas');
  assert.ok(cuas.includes('agua'));
  assert.ok(cuas.includes('manantial'));
  assert.equal(cuas[0], 'agua', 'el más usado primero');
  // Cuaspud y Cuastumal usan la misma raíz con significados distintos.
  const cuaspud = APELLIDOS.find(a => a.apellido === 'Cuaspud').piezas[0];
  const cuastumal = APELLIDOS.find(a => a.apellido === 'Cuastumal').piezas[0];
  assert.notEqual(cuaspud.sig, cuastumal.sig);
  assert.deepEqual(significadosDe(cuaspud.t), significadosDe(cuastumal.t));
});

test('«otros significados» no repite el que ya muestra la ficha', () => {
  const otros = otrosSignificados('cuas', 'agua');
  assert.ok(otros.includes('manantial'));
  assert.ok(!otros.includes('agua'));
  assert.ok(otrosSignificados('pa', 'sol').includes('familia'));
  assert.deepEqual(partesSignificado('trabajo, fuerza'), ['trabajo', 'fuerza']);
  // Sin repetidos aunque un libro diga «trabajo, fuerza» y otro solo «trabajo».
  const cal = significadosDe('cal');
  assert.equal(new Set(cal).size, cal.length);
});

test('mayúsculas y tildes no separan una raíz en dos', () => {
  assert.deepEqual(significadosDe('PUD'), significadosDe('pud'));
  assert.deepEqual(significadosDe('Gualguán'), significadosDe('gualguan'));
  assert.deepEqual(significadosDe('noexiste'), []);
});

test('cada pieza de apellidos y lugares tiene su significado dentro del índice', () => {
  for (const e of [...APELLIDOS, ...RAICES]) {
    for (const p of e.piezas || []) {
      if (p.enlace) continue;
      const todos = significadosDe(p.t);
      for (const s of partesSignificado(p.sig)) assert.ok(todos.includes(s), `${p.t}: ${s}`);
    }
  }
});

test('el índice suma lo que nombra el ejemplo del diccionario, sin variantes ni frases', async () => {
  const { significadosDelEjemplo } = await import('./significadosRaiz.js');
  assert.ok(significadosDe('cuas').includes('río') && significadosDe('cuas').includes('quebrada'));
  assert.ok(significadosDe('cual').includes('bañar'));
  assert.deepEqual(significadosDelEjemplo("Chil: 'frío' o 'helado' (variante 'chi')."), ['frío', 'helado']);
  assert.ok(!significadosDe('cal').includes('cuán grandioso es trabajar'));
});
