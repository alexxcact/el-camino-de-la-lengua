// Config plugin: quita del manifiesto los componentes de Firebase Cloud Messaging
// y de envío de datos (datatransport) que expo-notifications agrega por defecto.
// La app solo programa recordatorios LOCALES: no usa notificaciones push, no
// tiene google-services.json y no debe incluir nada que pueda comunicarse con
// servidores (importante para la Política de Familias de Google Play).
const { withAndroidManifest } = require('expo/config-plugins');

const QUITAR = {
  service: [
    'expo.modules.notifications.service.ExpoFirebaseMessagingService',
    'com.google.firebase.messaging.FirebaseMessagingService',
    'com.google.firebase.components.ComponentDiscoveryService',
    'com.google.android.datatransport.runtime.backends.TransportBackendDiscovery',
    'com.google.android.datatransport.runtime.scheduling.jobscheduling.JobInfoSchedulerService',
  ],
  receiver: [
    'com.google.firebase.iid.FirebaseInstanceIdReceiver',
    'com.google.android.datatransport.runtime.scheduling.jobscheduling.AlarmManagerSchedulerBroadcastReceiver',
  ],
  provider: ['com.google.firebase.provider.FirebaseInitProvider'],
};

module.exports = function sinFcm(config) {
  return withAndroidManifest(config, (cfg) => {
    const manifest = cfg.modResults.manifest;
    manifest.$['xmlns:tools'] = manifest.$['xmlns:tools'] || 'http://schemas.android.com/tools';
    const app = manifest.application[0];
    for (const [tipo, nombres] of Object.entries(QUITAR)) {
      app[tipo] = app[tipo] || [];
      for (const nombre of nombres) {
        if (!app[tipo].some((n) => n.$['android:name'] === nombre)) {
          app[tipo].push({ $: { 'android:name': nombre, 'tools:node': 'remove' } });
        }
      }
    }
    return cfg;
  });
};
