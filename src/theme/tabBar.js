import { colors } from './colors';

// Barra de pestañas. Con Android 15+ la app se dibuja de borde a borde: la
// altura y el relleno inferior suman el espacio de la barra de gestos del
// sistema (insets.bottom) para que los íconos no queden debajo de ella.
export function estiloTabBar(insets) {
  const abajo = insets?.bottom || 0;
  return {
    backgroundColor: colors.nocheHeader,
    borderTopWidth: 0,
    elevation: 0,
    paddingTop: 6,
    paddingBottom: abajo + 8,
    height: 60 + abajo,
  };
}
