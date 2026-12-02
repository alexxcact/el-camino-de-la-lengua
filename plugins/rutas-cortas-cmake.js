// Config plugin (solo Windows): CMake 3.31.6 (su ninja 1.12 admite rutas largas;
// el 3.22.1 del SDK trae ninja 1.10 y falla) y las librerías nativas compilan su C++ en
// C:/cx/<módulo> en vez de node_modules/<módulo>/android/.cxx/... Así las
// rutas de los objetos intermedios no pasan el límite de 260 caracteres de
// Windows (ninja falla con "mkdir ... No such file or directory").
const { withProjectBuildGradle, withAppBuildGradle } = require('expo/config-plugins');

const BLOQUE = `
// rutas-cortas-cmake: staging de CMake en una carpeta corta (Windows)
if (System.getProperty('os.name').toLowerCase().contains('windows')) {
  subprojects { p ->
    p.plugins.withId('com.android.library') {
      try {
        p.android.externalNativeBuild.cmake.buildStagingDirectory = new File("C:/cx/" + p.name)
        p.android.externalNativeBuild.cmake.version = "3.31.6"
      } catch (Exception e) {
        // Un módulo que ya leyó su configuración conserva la ruta normal.
      }
    }
  }
}
`;

// La app (código generado de los módulos nativos) también compila C++.
const BLOQUE_APP = `
    // rutas-cortas-cmake
    if (System.getProperty('os.name').toLowerCase().contains('windows')) {
        externalNativeBuild { cmake { buildStagingDirectory = new File("C:/cx/app"); version "3.31.6" } }
    }`;

module.exports = function rutasCortasCmake(config) {
  config = withProjectBuildGradle(config, (cfg) => {
    if (!cfg.modResults.contents.includes('rutas-cortas-cmake')) cfg.modResults.contents += BLOQUE;
    return cfg;
  });
  return withAppBuildGradle(config, (cfg) => {
    if (!cfg.modResults.contents.includes('rutas-cortas-cmake')) {
      cfg.modResults.contents = cfg.modResults.contents.replace(/\nandroid\s*\{/, (m) => `${m}${BLOQUE_APP}`);
    }
    return cfg;
  });
};
