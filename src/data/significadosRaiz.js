// ───────────────────────────────────────────────────────────────
// Todos los significados de una raíz según los libros fuente.
// Una misma raíz cambia de sentido según la palabra: «cuas» es agua en
// Cuaspud y manantial en Cuastumal. Cada ficha guarda el significado que
// tiene en ESA palabra; este índice junta todos los que aparecen en los
// apellidos, los nombres de lugares y el diccionario, para mostrarlos donde
// aparezca la raíz. No inventa nada: solo reúne lo que ya está en los datos.
// ───────────────────────────────────────────────────────────────
import { APELLIDOS } from './apellidos.js';
import { RAICES } from './raices.js';
import { palabras } from './datos.js';

export const claveRaiz = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();

// «trabajo, fuerza» y «Cerro / altura» son dos significados cada uno.
export function partesSignificado(sig) {
  return String(sig || '')
    .split(/\s*[,/;]\s*/)
    .map(s => s.trim().toLowerCase())
    .filter(Boolean);
}

// Lo que el ejemplo pone entre comillas, sin variantes de escritura
// («variante 'chi'») ni frases explicativas de más de tres palabras.
export function significadosDelEjemplo(ej) {
  const out = [];
  for (const m of String(ej || '').matchAll(/'([^']+)'/g)) {
    const antes = ej.slice(Math.max(0, m.index - 12), m.index).toLowerCase();
    if (antes.includes('variante')) continue;
    for (const s of partesSignificado(m[1])) if (s.split(/\s+/).length <= 3) out.push(s);
  }
  return out;
}

function construirIndice() {
  const indice = new Map(); // clave → Map(significado → veces)
  const sumar = (t, sig) => {
    const k = claveRaiz(t);
    if (!k) return;
    if (!indice.has(k)) indice.set(k, new Map());
    const m = indice.get(k);
    for (const s of partesSignificado(sig)) m.set(s, (m.get(s) || 0) + 1);
  };
  for (const a of APELLIDOS) for (const p of a.piezas || []) if (!p.enlace) sumar(p.t, p.sig);
  for (const r of RAICES) for (const p of r.piezas || []) if (!p.enlace) sumar(p.t, p.sig);
  // Las entradas del diccionario que son la raíz misma (Pa, Pud, Cuas…): su
  // significado y los que nombra su ejemplo entre comillas ('agua, río…').
  for (const p of palabras) {
    if (!indice.has(claveRaiz(p.p))) continue;
    sumar(p.p, p.e);
    for (const s of significadosDelEjemplo(p.ej)) sumar(p.p, s);
  }
  return indice;
}

const INDICE = construirIndice();

// Significados de la raíz, del más usado en los libros al menos usado.
export function significadosDe(t) {
  const m = INDICE.get(claveRaiz(t));
  if (!m) return [];
  return [...m.entries()].sort((a, b) => b[1] - a[1]).map(([s]) => s);
}

// Los otros significados de la raíz, sin repetir el que ya se muestra.
export function otrosSignificados(t, sig) {
  const ya = new Set(partesSignificado(sig));
  return significadosDe(t).filter(s => !ya.has(s));
}
