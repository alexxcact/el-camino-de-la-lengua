// Config plugin: firma la versión release con la clave de carga de Google Play.
// La clave y sus contraseñas NO están en el repositorio: se leen de las
// propiedades CAMINO_UPLOAD_* de ~/.gradle/gradle.properties. Si no existen
// (otra computadora, CI), el release se firma con la clave de depuración.
const { withAppBuildGradle } = require('expo/config-plugins');

const BLOQUE = `
        release {
            if (project.hasProperty('CAMINO_UPLOAD_STORE_FILE')) {
                storeFile file(CAMINO_UPLOAD_STORE_FILE)
                storePassword CAMINO_UPLOAD_STORE_PASSWORD
                keyAlias CAMINO_UPLOAD_KEY_ALIAS
                keyPassword CAMINO_UPLOAD_KEY_PASSWORD
            }
        }`;

module.exports = function firmaUpload(config) {
  return withAppBuildGradle(config, (cfg) => {
    let g = cfg.modResults.contents;
    if (g.includes('CAMINO_UPLOAD_STORE_FILE')) return cfg;
    // 1) Añade la configuración "release" dentro de signingConfigs { ... }
    g = g.replace(/signingConfigs\s*\{/, (m) => `${m}${BLOQUE}`);
    // 2) En buildTypes.release usa esa firma cuando la clave está disponible.
    g = g.replace(
      /(buildTypes\s*\{[\s\S]*?release\s*\{[\s\S]*?)signingConfig signingConfigs\.debug/,
      `$1signingConfig project.hasProperty('CAMINO_UPLOAD_STORE_FILE') ? signingConfigs.release : signingConfigs.debug`,
    );
    cfg.modResults.contents = g;
    return cfg;
  });
};
