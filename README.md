# Asistente clínico pediátrico (PWA)

Aplicación web instalable para iPad. Funciona sin internet y guarda los datos solo en el dispositivo.

## Archivos
index.html · manifest.json · service-worker.js · icon-192.png · icon-512.png · apple-touch-icon.png · css/app.css · js/storage.js · js/app.js

## Publicar en GitHub Pages (gratis)
1. Crea una cuenta en https://github.com y pulsa **New repository**. Nombre sugerido: `pediatrico`. Déjalo **Public** (con cuenta gratuita, GitHub Pages exige repositorio público; el repositorio solo contiene el código, nunca datos de pacientes).
2. En el repositorio nuevo pulsa **uploading an existing file**.
3. Abre la carpeta del proyecto en tu computadora y arrastra **su contenido** (no la carpeta): `index.html`, `manifest.json`, `service-worker.js`, los PNG y las carpetas `css` y `js`. `index.html` debe quedar en la raíz del repositorio. Pulsa **Commit changes**.
4. Ve a **Settings → Pages**. En *Build and deployment* elige **Deploy from a branch**, rama **main**, carpeta **/ (root)** y **Save**.
5. Espera 1 o 2 minutos. La dirección será `https://TU-USUARIO.github.io/pediatrico/`. Ábrela en la PC para comprobar que carga.

## Instalar en el iPad
1. Con internet, abre esa dirección en **Safari** (no en Chrome).
2. Toca **Compartir → Añadir a pantalla de inicio → Añadir**.
3. Abre la app desde el icono nuevo. Se ve a pantalla completa, sin barra de Safari.

IMPORTANTE: Safari y la app instalada guardan datos por separado. Lo que escribas en la pestaña de Safari antes de instalar no aparece en la app instalada. Si ya tienes datos, usa **Inicio → Exportar copia**, instala la app e **Importar copia** dentro de la app instalada. Trabaja siempre desde el icono.

## Comprobar que funciona sin conexión
1. Abre la app instalada con internet, espera unos segundos hasta ver «Disponible sin conexión» arriba y ciérrala por completo (desliza hacia arriba en el selector de apps).
2. Activa el **modo avión** y vuelve a abrirla desde el icono. Debe cargar y mostrar tus pacientes.
3. Crea un paciente, ciérrala, ábrela de nuevo: el registro debe seguir ahí.

## Copias de seguridad
En **Inicio → Copia de seguridad**: *Exportar copia* guarda un .json (iPad ofrece guardarlo en Archivos o enviarlo), *Copiar copia* la deja en el portapapeles e *Importar copia* la fusiona sin borrar lo que ya existe. Haz una copia a diario. Usa solo códigos de prueba, no datos identificables.

## Publicar una actualización
Sube los archivos modificados a GitHub y cambia `VERSION` en `service-worker.js` (por ejemplo `v2`). La app descarga la versión nueva en segundo plano; se ve al cerrarla y abrirla de nuevo (a veces dos veces). Los datos no se tocan porque no están en la caché.

## Si algo falla
- No instala o no pide «Añadir a pantalla de inicio»: abre la dirección en Safari y revisa que empiece con https.
- Cambios que no aparecen: cierra la app por completo y ábrela con internet.
- No borres «Datos de sitios web» de Safari: eliminaría los registros guardados.
