# Reporte Ontime Barranquilla

Esta carpeta contiene la versión preparada para publicar en Vercel:

- `index.html`: reporte con gráficas mensuales, filtros por mes y actualización desde Sheets.
- `api/report-data.js`: función que consulta las dos pestañas CSV publicadas de Google Sheets desde Vercel.
- `package.json`: configura la función JavaScript como módulo.

## Publicar en GitHub

1. Crea un repositorio nuevo en GitHub, por ejemplo `ontime-barranquilla`.
2. Puedes dejarlo privado para proteger el código fuente. Esto no restringe por sí solo el acceso a la página desplegada en Vercel.
3. Sube el contenido de esta carpeta directamente a la raíz del repositorio. Debe quedar `index.html` en la raíz y `report-data.js` dentro de `api/`.
4. Confirma los archivos con un commit, por ejemplo `Publicar reporte Ontime`.

## Publicar en Vercel

1. En Vercel, selecciona **Add New → Project** y conecta GitHub si es la primera vez.
2. Importa el repositorio `ontime-barranquilla`.
3. Configura **Framework Preset: Other**, deja el **Build Command** vacío y usa la raíz como directorio del proyecto y salida.
4. Selecciona **Deploy**. Vercel publicará la página en una URL `vercel.app` y volverá a desplegarla al recibir nuevos commits en la rama principal.
5. Abre la URL, pulsa **Actualizar desde Google Sheets** y verifica que cambien los registros. **Descargar PDF actualizado** abrirá el diálogo de impresión; elige **Guardar como PDF**.

## Acceso a los datos

La función consulta hojas publicadas y la URL de Vercel permitirá ver el reporte y los mismos datos de esas hojas. Comparte la URL solo con las personas autorizadas. Un repositorio privado de GitHub no vuelve privada la página de Vercel.
