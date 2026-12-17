import { test } from 'node:test';
import assert from 'node:assert/strict';
import { montarComponente, buscarNodo } from '../test/componentHarness.mjs';

function montar() {
  const encontrados = [];
  const app = montarComponente('src/components/PetroglifoEscondido.js', {
    props: { lugar: 'mapa', tamano: 46, style: { marginBottom: 8 } },
    mocks: {
      './Petroglifo': 'Petroglifo',
      '../context/JuegoContext': { useJuego: () => ({ estado: { petroglifosEncontrados: encontrados }, descubrirPetroglifo: id => encontrados.push(id) }) },
      '../utils/sonidos': { sonar: { acierto() {} } },
      '../utils/feedback': { vibrar: { exito() {} } },
      'react-native': {
        View: 'View', Text: 'Text', TouchableOpacity: 'TouchableOpacity', StyleSheet: { create: s => s },
        Animated: {
          View: 'Animated.View',
          Value: class { constructor(v) { this.v = v; } setValue(v) { this.v = v; } interpolate() { return this; } },
          spring: () => ({ start() {} }),
        },
      },
    },
  });
  return app;
}

const estilo = (nodo) => Object.assign({}, ...[nodo.props.style].flat(Infinity).filter(Boolean));

test('el aviso del petroglifo queda por encima del texto que va después (pie del mapa)', () => {
  const app = montar();
  const raiz = app.tree;
  assert.ok(!estilo(raiz).zIndex, 'sin aviso no se eleva');
  buscarNodo(raiz, n => n.type === 'TouchableOpacity').props.onPress();
  const conAviso = app.render();
  assert.ok(buscarNodo(conAviso, n => n.type === 'Text' && String(n.props.children).includes('Encontraste')), 'se ve el aviso');
  const e = estilo(conAviso);
  assert.ok(e.zIndex >= 10 && e.elevation >= 10, `zIndex/elevation: ${e.zIndex}/${e.elevation}`);
  assert.equal(e.marginBottom, 8, 'conserva el estilo que recibe');
});
