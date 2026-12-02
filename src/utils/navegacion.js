// Vuelve a la ruta raíz existente (MainTabs) en lugar de apilar otro árbol de
// tabs. En React Navigation 7, `navigate` hacia una pantalla anterior ya no
// regresa a ella: para eso está `popTo`.
function irAMainTabs(navigation, params) {
  if (typeof navigation.popTo === 'function') navigation.popTo('MainTabs', params);
  else navigation.navigate('MainTabs', params);
}

export function volverAlTerritorio(navigation) {
  irAMainTabs(navigation, { screen: 'MapaTab', params: { screen: 'Mapa' } });
}

// Abre la ficha de una palabra en el Diccionario sin apilar otro árbol de tabs.
export function abrirPalabraEnDiccionario(navigation, palabraId) {
  irAMainTabs(navigation, {
    screen: 'DiccionarioTab',
    params: { screen: 'DiccionarioMain', params: { palabraId } },
  });
}
