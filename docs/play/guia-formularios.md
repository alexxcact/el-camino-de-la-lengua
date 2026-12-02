# Guía para publicar El Camino de la Lengua en Google Play Console

**App:** El Camino de la Lengua · **Paquete:** `com.alexandercuaspud.elcaminodelalengua` · **Versión:** 1.1.0 (versionCode 3)
**Desarrollador:** Ing. Alexander Cuaspud (cuenta personal, Colombia) · **Contacto:** [CORREO DE CONTACTO]

> **Cómo leer esta guía.** Las respuestas salen del código del repositorio: la app no hace llamadas de red, no tiene anuncios ni compras, y todo se guarda en el teléfono. Los nombres de los menús, los requisitos y los plazos de Google cambian con frecuencia. Lo que lleva la marca **[CONFIRMAR EN LA CONSOLA]** puede haber cambiado: revísalo en la pantalla o en el Centro de ayuda de Play Console antes de responder.

---

## 0. Estado del repositorio (ya resuelto)

Revisado el 1 de diciembre de 2026 con el build final:

1. **AAB regenerado** desde el código actual: `firmas-el-camino/entregas/el-camino-de-la-lengua-1.1.0-codigo3.aab`, firmado con la clave de carga (SHA-256 `A6:22:65:4E:...:CE:D0`), targetSdk 36.
2. **Sin `AD_ID`** ni alarmas exactas en el manifiesto fusionado: la respuesta sobre el ID de publicidad es "No".
3. **Firebase quitado.** El plugin `plugins/sin-fcm.js` elimina del manifiesto los componentes de Firebase Cloud Messaging y datatransport que agregaba `expo-notifications`, y `app.json` bloquea `c2dm RECEIVE` y el "install referrer". Quedan `INTERNET` y `ACCESS_NETWORK_STATE`, que agrega React Native; el código no los usa.
4. **Copia de seguridad.** Se deja `allowBackup="true"` para que el jugador no pierda su progreso al cambiar de teléfono; la política de privacidad lo explica (sección 8).
5. **Política de privacidad** en `docs/privacidad.html` y enlazada en la app (Fuentes y créditos > Privacidad). Falta poner el correo de contacto y activar GitHub Pages (sección 8).
6. **Cartas de Memoria y Reto del día:** el campo `emoji` de los datos ya no se muestra; las cartas usan los dibujos de `PalabraIlustrada`.
7. (Opcional) Mover `@expo/ngrok` de `dependencies` a `devDependencies`. No se usa en `src/`.

---

## 1. Crear la app

Ruta: **Play Console > Inicio > Crear app**.

| Campo | Qué poner |
|---|---|
| Nombre de la app | `El Camino de la Lengua` (22 caracteres. El límite que conozco es 30 **[CONFIRMAR EN LA CONSOLA]**) |
| Idioma predeterminado | **Español (Latinoamérica) – es-419**. Hasta donde sé, la lista no incluye es-CO como opción aparte **[CONFIRMAR EN LA CONSOLA]**. Si aparece, también sirve. |
| App o juego | **Juego**. Es un recorrido con puntos, niveles, logros y minijuegos. Luego, en la configuración de la tienda (sección 9), elige una categoría de juego como **Educativos** **[CONFIRMAR EN LA CONSOLA el nombre exacto de la categoría]**. |
| Gratis o de pago | **Gratis**. Ojo: una app publicada como gratuita no puede volverse de pago después. |
| Declaraciones | Marca que la app cumple las **Políticas del Programa para Desarrolladores** y las **leyes de exportación de EE. UU.** Léelas antes de marcar. |

Después de crearla, la consola muestra el panel **"Configura tu app"** con las tareas de las secciones 2 a 9. Hay que completarlas todas antes de enviar a revisión cualquier versión, incluida la de prueba cerrada.

---

## 2. Acceso a la app

Ruta: **Política y programas > Contenido de la app > Acceso a la app**.

- Respuesta: **"Todas las funciones están disponibles sin restricciones de acceso especiales"**.
- Motivo: no hay inicio de sesión, cuentas ni códigos. El nombre que se pide al inicio no es una credencial.

---

## 3. Anuncios e ID de publicidad

**Anuncios** (Contenido de la app > Anuncios):
- Respuesta: **"No, mi app no contiene anuncios"**.
- Motivo: `package.json` no incluye ningún SDK de anuncios y el código no muestra publicidad.

**ID de publicidad** (si la consola lo pregunta):
- Respuesta: **No usa el ID de publicidad**.
- Confírmalo primero con el punto 0.2: el permiso `AD_ID` no debe aparecer en el manifiesto fusionado.

---

## 4. Clasificación de contenido (cuestionario IARC)

Ruta: **Contenido de la app > Clasificación de contenido > Iniciar cuestionario**.

1. **Correo:** [CORREO DE CONTACTO]. IARC envía ahí el certificado.
2. **Categoría:** la más cercana a un juego. Las categorías y su redacción cambian **[CONFIRMAR EN LA CONSOLA]**. Si ninguna encaja, busca una opción de tipo "Referencia, noticias o educación", aunque al haberla creado como juego lo normal es responder como juego.

Respuestas sugeridas, todas basadas en el código:

| Bloque | Respuesta | Justificación en la app |
|---|---|---|
| Violencia | **No** | El vuelo de Auara consiste en que un ave cruce nubes con el significado correcto. No hay ataques, armas ni daño a personajes. Perder una de las 3 vidas no muestra violencia. |
| Miedo / horror | **No** | Personajes amables (Tercán, Taita Ipaín, Mama Cuenda, Auara, Chalaca). Nada de sustos. |
| Sexualidad / desnudos | **No** | |
| Lenguaje soez | **No** | |
| Sustancias controladas (drogas, alcohol, tabaco) | **Lee la pregunta con atención** | La app incluye la palabra **Chicha** (entrada 53 de `src/data/datos.js`), descrita como bebida tradicional y sagrada de maíz o caña. Solo se nombra como palabra del vocabulario cultural, sin mostrar consumo. La chicha suele ser fermentada: si la pregunta habla de menciones o referencias al alcohol, puede tocar marcar **Sí**. Si solo pregunta por consumo o uso, la respuesta es **No**. Respóndela con honestidad. (No confundir con Chichacuas, entrada 72, que es un animal.) |
| Humor grosero | **No** | |
| Apuestas / juegos de azar simulados | **No** | Los puntos no se compran ni se cambian por nada. |
| Interacción entre usuarios / comunicación | **No** | Duelo de 2 se juega por turnos en el mismo teléfono, sin conexión. No hay chat. |
| Comparte la ubicación del usuario | **No** | La app no pide permisos de ubicación. |
| Compras digitales | **No** | |
| Acceso sin restricciones a internet / navegador | **No** | No hay navegador ni WebView. El botón Compartir abre la hoja del sistema y es el usuario quien elige la app de destino. Si alguna pregunta habla de contenido que el usuario puede compartir, ese es el único caso que se le parece: menciónalo si lo preguntan. |

**Resultado esperado:** una clasificación baja (por ejemplo PEGI 3 o ESRB Everyone). Es una expectativa, no una garantía: la asigna IARC según tus respuestas, y si marcas Sí en la pregunta sobre referencias al alcohol la clasificación puede subir.

---

## 5. Público objetivo y contenido

Ruta: **Contenido de la app > Público objetivo y contenido**.

### 5.1 Rango de edad

El público real son estudiantes de colegio (sobre todo de grados 9 a 11, en su mayoría adolescentes de 14 a 17 años; puede haber estudiantes de 13), también niños más pequeños, docentes y familias. Google pide que el público que declares sea fiel a la realidad. Hay dos caminos:

**Opción A: marcar solo 13 años o más**
- Rangos: **13-15, 16-17 y 18 o más**.
- La app no queda dentro de la Política de Familias **mientras ni la ficha ni el contenido estén dirigidos a menores de 13 años**. Si los personajes, la ficha o el uso escolar apuntan a niños, Google puede tratarla como dirigida a niños y aplicarle la política igual (ver 5.3).
- Sirve si el uso principal es con estudiantes de bachillerato y la ficha se orienta a ellos, a docentes y a familias.

**Opción B: incluir menores de 13 años**
- Rangos: por ejemplo **9-12** además de los anteriores. Los rangos exactos que ofrece la consola pueden variar **[CONFIRMAR EN LA CONSOLA]**.
- La app entra en la **Política de Familias de Google Play**.
- Si sabes que niños de primaria la usarán de forma habitual, esta es la opción que corresponde. Como la app no tiene anuncios, ni compras, ni recopila datos, ya cumple casi todo lo que pide Familias (ver 5.2).

**Decisión pendiente del autor:** elegir A o B según quién va a usar la app de verdad.

### 5.2 Si eliges la Opción B: Política de Familias

Los requisitos se resumen aquí de forma general. Léelos completos en el Centro de políticas antes de enviar la app **[CONFIRMAR EN LA CONSOLA]**.

**Lo que la app ya cumple, según el código:**
- No tiene anuncios. La regla de usar solo SDK de anuncios autocertificados para Familias no aplica mientras no haya anuncios.
- No tiene compras.
- No tiene SDK de analítica, de reporte de fallos ni de anuncios.
- No pide ubicación, cámara, contactos, micrófono ni almacenamiento. `RECORD_AUDIO` está bloqueado de forma explícita.
- No envía datos personales a ningún servidor. El nombre y el progreso se quedan en el teléfono.
- No hay chat ni interacción en línea entre usuarios.
- Tendrá política de privacidad pública (sección 8).

**Lo que hay que vigilar:**
- **Componentes de Firebase de `expo-notifications`:** ya se quitan del manifiesto con `plugins/sin-fcm.js` (punto 0.3). Si actualizas Expo, revisa el manifiesto fusionado por si aparecen componentes nuevos.
- **SDK de terceros en general.** Google exige que los SDK de una app para niños cumplan la Política de Familias, y para anuncios exige SDK autocertificados. Cada vez que agregues una dependencia, revisa si recopila datos o hace llamadas de red.
- **Voz de respaldo (`expo-speech`).** Usa el motor de voz del teléfono, que en algunos equipos podría funcionar en línea. Hoy no se activa, porque las 75 palabras tienen grabación. Si en el futuro se leen textos sin grabación, tenlo en cuenta.
- **Botón Compartir.** Desde Estadísticas arma un texto con el nombre del jugador (ver sección 8). Lo decide el usuario y no se transmite de forma automática, pero conviene mencionarlo en la política de privacidad.
- **La palabra Chicha** (sección 4): revisa cómo la clasifica IARC.
- **Ficha de la tienda.** Textos e imágenes apropiados para niños y sin promesas engañosas.

### 5.3 Apariencia para niños

Si eliges la Opción A, la consola puede preguntar si la app **podría atraer sin querer a niños**. Siendo honestos: con personajes, avatar y juegos, sí puede atraerlos.
- Si respondes que sí, Google puede pedir más información o aplicar parte de los requisitos de Familias.
- Respóndelo con sinceridad y explica que es una herramienta educativa para estudiantes de colegio, docentes y familias.

---

## 6. Seguridad de los datos

Ruta: **Contenido de la app > Seguridad de los datos**.

**Criterio de Google:** los datos que **solo se procesan en el dispositivo** y nunca salen de él **no cuentan como recopilados**. Tampoco cuenta como "compartir" que el usuario, a propósito, envíe algo a otra app (por ejemplo, desde la hoja de Compartir). Revisa las definiciones vigentes en la ayuda de "Seguridad de los datos" **[CONFIRMAR EN LA CONSOLA]**.

Lo que hace la app:
- Guarda en `AsyncStorage`, dentro del teléfono, la clave `@camino_lengua_estado`: nombre, puntos, progreso, racha, avatar, preferencias, palabras falladas, etc. También guarda la clave `intro_vista_v1`.
- No guarda el apellido de El secreto de tu apellido ni los nombres del Duelo de 2.
- El recordatorio diario es una notificación local, sin servidor.
- No hace ninguna llamada de red desde su código.

### Respuestas sugeridas

| Pregunta | Respuesta |
|---|---|
| ¿Tu app recopila o comparte alguno de los tipos de datos del usuario requeridos? | **No** |
| ¿Todos los datos se encriptan en tránsito? | Si respondes "No recopila", la consola normalmente no hace esta pregunta. Si aparece, la app no transmite datos. **[CONFIRMAR EN LA CONSOLA]** |
| ¿Ofreces una forma de solicitar la eliminación de datos? | Normalmente no se pide si no se recopilan datos **[CONFIRMAR EN LA CONSOLA]**. En la política de privacidad, explica que el progreso se borra **desinstalando la app** o desde los ajustes del teléfono: en la información de la app, opción **Almacenamiento** y luego **Borrar datos** (la ruta exacta puede variar según la marca y la versión de Android). Hoy no hay un botón para borrar dentro de la app. |

**Advertencias:**
- **Copia de seguridad de Android (`allowBackup="true"`):** la hace el sistema en la cuenta de Google del propio usuario. Normalmente no cuenta como recopilación del desarrollador, pero menciónala en la política de privacidad.
- Si en el futuro agregas analítica, registro de fallos, inicio de sesión o cualquier envío a internet, **actualiza este formulario antes de publicar esa versión**.

---

## 7. Otras declaraciones

En **Contenido de la app** pueden aparecer estas preguntas. Los nombres pueden variar **[CONFIRMAR EN LA CONSOLA]**.

| Declaración | Respuesta |
|---|---|
| App gubernamental | **No**. La desarrolla una persona. Ganar el Programa de Estímulos de Nariño no la convierte en app del gobierno. |
| Funciones financieras | **No / Ninguna** |
| Salud / apps de salud | **No** |
| App de noticias | **No** |
| Apps de rastreo de contactos o estado de COVID-19 | **No** (si aparece) |
| Permisos sensibles (por ejemplo, alarmas exactas o servicio en primer plano) | Según el manifiesto revisado, la app no los usa: no aparecen `SCHEDULE_EXACT_ALARM` ni `USE_EXACT_ALARM`, y `FOREGROUND_SERVICE` está bloqueado. Ese manifiesto es anterior al último commit y el recordatorio usa un disparador diario de `expo-notifications`, así que confírmalo en el manifiesto fusionado del build regenerado (punto 0.1). Si la consola pide declarar alguno, revisa ese manifiesto. |

---

## 8. Política de privacidad

Ruta: **Contenido de la app > Política de privacidad**.

- URL: `https://alexxcact.github.io/el-camino-de-la-lengua/privacidad.html`
- Esa dirección solo funcionará cuando:
  1. exista el archivo `privacidad.html` publicado en GitHub Pages, y
  2. GitHub Pages esté activado en el repositorio (Settings > Pages).
- **Abre la URL en el navegador antes de pegarla.** Google la revisa y debe cargar sin errores.
- Requisitos formales: la página debe ser una página web pública y activa (no un PDF), sin inicio de sesión ni bloqueo por región, con el título **Política de privacidad**, y debe nombrar al desarrollador (**Ing. Alexander Cuaspud**) igual que en la ficha de Play. GitHub Pages cumple con eso.
- El repositorio es público, así que todo lo que pongas ahí se verá.

**Qué debe decir la política** (solo cosas que la app hace):
- Quién la publica: Ing. Alexander Cuaspud. Contacto: [CORREO DE CONTACTO].
- Qué se guarda y dónde: nombre del jugador (máximo 15 caracteres) y progreso, solo en el teléfono.
- Que el apellido de El secreto de tu apellido y los nombres del Duelo de 2 no se guardan.
- Que no hay servidores, anuncios, compras, analítica ni cuentas.
- Que el recordatorio diario es opcional, está apagado por defecto y es local. Al activarlo se pide el permiso de notificaciones. El texto de la notificación incluye el nombre del jugador, solo en su teléfono.
- Que hay dos botones de Compartir. Desde Estadísticas se arma un texto con el nombre del jugador, las entradas aprendidas, los mundos completados y la racha. Desde la pantalla final, un texto con las entradas aprendidas. En los dos casos el usuario elige a qué app enviarlo.
- Que la copia de seguridad de Android puede incluir esos datos en la cuenta de Google del usuario, si sigue `allowBackup="true"`.
- Cómo borrar los datos: desinstalar o borrar los datos de la app desde los ajustes del teléfono.
- Permisos que usa y para qué: notificaciones, vibración, audio. Explica también que `INTERNET` lo incluyen las librerías aunque la app no lo use, si decides dejarlo.
- Una nota sobre niños, docentes y familias como público.
- La fecha de la última actualización.

---

## 9. Ficha de Play Store y configuración de la tienda

Esta sección va **antes de la prueba cerrada**: Play Console no deja enviar a revisión ninguna versión, ni siquiera la de prueba cerrada, si la ficha principal, la categoría y los datos de contacto no están completos.

### 9.1 Ficha principal

En **Crecimiento > Presencia en Play Store > Ficha principal** **[CONFIRMAR EN LA CONSOLA los tamaños vigentes]**:
- descripción breve (hasta 80 caracteres),
- descripción completa (hasta 4.000 caracteres),
- ícono de 512 x 512 px,
- gráfico de funciones de 1024 x 500 px,
- al menos 2 capturas de teléfono.

Sin emojis (ni en los textos ni en las capturas: revisa el punto 0.6). Menciona solo funciones reales: 5 mundos, 75 palabras con la voz del sabedor Lic. Elmer Aldemar Ruano Arias, 5 actividades por mundo, diccionario, Duelo de 2, etc. Aclara que los significados están pendientes de revisión con la comunidad, igual que en la pantalla de créditos.

### 9.2 Configuración de la tienda

En **Crecimiento > Presencia en Play Store > Configuración de la tienda** **[CONFIRMAR EN LA CONSOLA]**:
- **Categoría:** juego, categoría **Educativos** (o el nombre vigente).
- **Etiquetas:** las que describan el contenido (educación, idiomas, etc.), de la lista que ofrece la consola.
- **Datos de contacto:** el correo [CORREO DE CONTACTO] es obligatorio y **se ve en la ficha pública**. El sitio web es opcional y podría ser la página de GitHub Pages.

---

## 10. Prueba cerrada (obligatoria para cuentas personales nuevas)

**Requisito:** las cuentas personales creadas después del 13 de noviembre de 2023 deben pasar una prueba cerrada antes de pedir acceso a producción. Hay que tener **al menos 12 testers inscritos de forma continua durante al menos 14 días**. Si un tester se sale y vuelve a inscribirse, sus 14 días empiezan de nuevo. Antes eran 20 testers; Google redujo la cifra a 12 en diciembre de 2024. **[CONFIRMAR EN LA CONSOLA]**: la cifra y los días exactos aparecen en el panel de inicio de la app.

### 10.1 Crear la lista de testers

1. Ve a **Pruebas > Prueba cerrada**. Hay una pista creada por defecto (por ejemplo "Alpha"), o puedes crear una nueva.
2. Entra a la pestaña **Testers** y elige **Crear lista de correos electrónicos**.
3. Ponle un nombre, por ejemplo "Docentes y estudiantes".
4. Agrega los correos uno por uno o sube un archivo CSV.
5. Los correos deben ser **cuentas de Google** (Gmail o Workspace), porque así se descarga la app desde Play.
6. Conviene invitar a **más de 12 personas** (por ejemplo 15 a 20), por si alguien se sale.
7. Agrega un correo o una URL de comentarios para que los testers te escriban: [CORREO DE CONTACTO].
8. Guarda los cambios.

**Sobre los testers:**
- Pídeles permiso antes de usar sus correos.
- Prefiere testers con cuentas de Google de adultos (docentes, familiares) o de estudiantes mayores. Las cuentas supervisadas de menores pueden tener restricciones para unirse a programas de prueba **[CONFIRMAR EN LA CONSOLA]**.
- Si invitas a menores de edad, hazlo por medio de sus docentes o acudientes.

### 10.2 Publicar la versión de prueba y compartir el enlace

Antes de enviar la prueba cerrada a revisión, completa la ficha y la configuración de la tienda (sección 9) y todas las tareas de **Configura tu app**.

1. En la pista de prueba cerrada, abre la pestaña **Países o regiones** y agrega al menos **Colombia** (y los países donde estén tus testers). Si no eliges ninguno, los testers no ven la app aunque tengan el enlace **[CONFIRMAR EN LA CONSOLA el nombre exacto de la pestaña]**.
2. Ve a **Crear versión** y sube el AAB regenerado (punto 0.1 y sección 11).
3. **Revisa la versión** y luego **Iniciar lanzamiento en Prueba cerrada**. Google la revisa, lo que puede tardar desde horas hasta varios días.
4. Cuando esté aprobada, en la pestaña **Testers** aparece el **enlace para participar** ("Únete desde la Web"). Envíaselo a los testers.
5. Cada tester debe:
   1. abrir el enlace con la misma cuenta de Google que pusiste en la lista,
   2. tocar **Convertirse en tester**,
   3. instalar la app desde Play.
6. Pídeles que no se salgan del programa durante los 14 días y que usen la app de verdad y te den comentarios: Google pregunta por ellos al final.

### 10.3 Durante los 14 días

- Lleva un registro sencillo de los comentarios y de lo que corriges.
- Si subes una versión corregida a la misma pista, sube también el versionCode (sección 11.3). Que yo sepa, eso no reinicia los 14 días mientras los testers sigan inscritos **[CONFIRMAR EN LA CONSOLA]**.

### 10.4 Al terminar: solicitar acceso a producción

1. Cuando el panel indique que cumpliste el requisito, aparece **Solicitar acceso a producción** (en Inicio o en Producción).
2. Responde el cuestionario. Suele preguntar:
   - **cómo reclutaste a los testers** (por ejemplo: docentes y estudiantes de colegios de resguardos de Nariño, familia, conocidos),
   - **qué tan fácil fue reclutarlos**,
   - **qué comentarios recibiste y qué cambiaste**,
   - **a quién va dirigida la app y qué valor ofrece**,
   - **cuántas instalaciones esperas el primer año**,
   - **si la app está lista para producción**.
3. Responde con hechos concretos. Las preguntas exactas pueden variar **[CONFIRMAR EN LA CONSOLA]**.
4. Google indica que la revisión suele tardar 7 días o menos. Puede pedir más pruebas; una causa común de rechazo es que los testers no usaron la app lo suficiente.

---

## 11. Subir el AAB, firma y nuevas versiones

### 11.1 Archivo a subir

El AAB que existe hoy es:
```
C:/Users/Alex/Documents/Dev/firmas-el-camino/entregas/el-camino-de-la-lengua-1.1.0-codigo3.aab
```
Tiene la versión 1.1.0 con versionCode 3 (los valores de `app.json` y `android/app/build.gradle`), pero **es anterior al último commit** (17:09 frente a 19:03). Antes de subir, regenera el AAB de release desde el commit actual (punto 0.1) y sube ese. Si nunca subiste el anterior, el nuevo puede seguir usando versionCode 3.

### 11.2 Firma de apps de Google Play

- Al subir el primer AAB, la consola configura la **Firma de apps de Google Play**. Para apps nuevas es obligatoria, porque se publican en formato AAB. Acepta la opción en la que **Google genera y guarda la clave de firma de la app**.
- Tu archivo `.jks` es la **clave de carga**: con ella firmas cada AAB que subes. Google comprueba esa firma y luego firma la app con su propia clave.
- Dónde está todo hoy:
  - La clave de carga es `C:/Users/Alex/Documents/Dev/firmas-el-camino/el-camino-de-la-lengua-upload.jks`, con alias `upload`.
  - Las contraseñas están en `C:/Users/Alex/.gradle/gradle.properties` (propiedades `CAMINO_UPLOAD_*`), fuera del repositorio. `android/app/build.gradle` las lee de ahí.
  - El `.gitignore` ya excluye `*.jks`, `*.keystore`, `*.p12` y `*.key`.
- **Nunca pierdas el `.jks` ni sus contraseñas:**
  - Respalda el `.jks` y el archivo `gradle.properties` de tu usuario en al menos dos lugares fuera del computador, por ejemplo una USB y un almacenamiento en la nube cifrado.
  - Guarda también las contraseñas en un gestor de contraseñas.
  - **Nunca** copies las contraseñas a un `gradle.properties` dentro de `android/` ni subas el `.jks` al repositorio: es **público**.
- Si se pierde la clave de carga, la Firma de apps de Play permite solicitar un **restablecimiento de la clave de carga** desde la consola. Es un trámite con tiempo de espera, no inmediato **[CONFIRMAR EN LA CONSOLA]**. Evítalo cuidando las copias.

### 11.3 Cómo subir versiones nuevas

1. **Sube el versionCode** (4, 5, 6...). Play rechaza un AAB con un versionCode ya usado. Cámbialo en **los dos lugares** para que no se desincronicen:
   - `app.json`: `"android": { "versionCode": 4 }`
   - `android/app/build.gradle`: `versionCode 4`. Como el proyecto tiene la carpeta `android/`, Gradle toma el valor de aquí.
2. Sube también la **versión visible**, por ejemplo `1.1.1` o `1.2.0`:
   - `app.json` en `"version"`,
   - `build.gradle` en `versionName`.
3. Genera el AAB de release firmado con la **misma clave de carga** (`.jks`).
4. En la consola, entra a la pista (prueba cerrada o producción), **Crear versión**, sube el AAB y escribe las **notas de la versión** en español.
5. Revisa y lanza. En producción puedes usar un lanzamiento gradual (por ejemplo, 20 % de usuarios).
6. Si la versión trae cambios de datos, permisos o público, **actualiza antes** Seguridad de los datos, Público objetivo y la política de privacidad.

### 11.4 Nivel de API objetivo

Google exige un `targetSdkVersion` mínimo que sube cada año: las apps nuevas deben apuntar a un nivel de API de, como máximo, un año antes de la última versión principal de Android. Por esa regla, desde el 31 de agosto de 2026 las apps nuevas deberían apuntar a la API 36 (Android 16) **[CONFIRMAR EN LA CONSOLA el mínimo vigente]**. Hoy el valor viene de `rootProject.ext.targetSdkVersion`, definido por Expo SDK 58. Revisa el `targetSdkVersion` del AAB, por ejemplo con el explorador de paquetes de la consola. Si la consola avisa que el nivel de API es antiguo, actualiza Expo o ese valor.

---

## Lista rápida de verificación

- [x] AAB de release regenerado y manifiesto fusionado revisado (sin `AD_ID`, sin Firebase, sin alarmas exactas).
- [ ] Correo de contacto puesto en `privacidad.html` y en la ficha.
- [ ] GitHub Pages activado y https://alexxcact.github.io/el-camino-de-la-lengua/privacidad.html abre bien.
- [ ] App creada: nombre, es-419, juego, gratis, declaraciones.
- [ ] Acceso a la app, Anuncios, ID de publicidad.
- [ ] Cuestionario IARC enviado (con la pregunta sobre alcohol respondida con honestidad por la palabra Chicha).
- [ ] Público objetivo decidido (Opción A u Opción B con Familias).
- [ ] Seguridad de los datos: "No recopila ni comparte".
- [ ] Declaraciones: gobierno, finanzas, salud y noticias en "No".
- [ ] Ficha principal completa y sin emojis.
- [ ] Configuración de la tienda: categoría, etiquetas y correo de contacto.
- [ ] Países o regiones de la pista de prueba cerrada elegidos.
- [ ] AAB subido a prueba cerrada, Firma de apps de Play activada, `.jks` y `gradle.properties` respaldados fuera del repositorio.
- [ ] Al menos 12 testers inscritos de forma continua durante 14 días, con comentarios registrados.
- [ ] Solicitud de acceso a producción enviada.
