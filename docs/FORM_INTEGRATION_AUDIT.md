# Nodo Arq Lab — Auditoría de integración del formulario V01

**Fecha de revisión:** 03 de diciembre de 2026  
**Alcance:** verificación de sólo lectura más una prueba técnica controlada de envío.  
**Rama base revisada:** `review/manus-2026-12-01-blog-company-profiles`  
**Checkpoint Manus comparado:** `54b2ea2`  
**Sitio público revisado:** https://nodoarq-hcdqytvs.manus.space/

## Conclusión

El formulario visible en el sitio de Nodo Arq Lab está conectado correctamente a Google Forms. El formulario que aparece en Drive como `Nodo Arq Lab — Contacto` es el mismo formulario que utiliza el sitio; la diferencia entre sus identificadores se debe a que Drive utiliza el ID del archivo editable y el endpoint público utiliza el ID de respuesta.

El formulario fue ubicado dentro de la carpeta solicitada:

- Carpeta: `NODO - Fomularios Web`
- Carpeta ID: `13JYgCrqFYZpVBn1mZP5Xv6ug_q4Yk05M`
- Formulario editable: https://docs.google.com/forms/d/1x6ABbJJMIXYlGTYF9y8kmzayOfONMW9cZbcPQVejQdc/edit
- URL pública de respuestas: https://docs.google.com/forms/d/e/1FAIpQLScSFmy_QHEicAjmTfCfIVfvpgkkaNXQGlS-mwNVhRRDaUR4TQ/viewform

## Estructura verificada

El formulario está publicado y acepta respuestas. Sus campos coinciden con `src/googleFormConfig.ts` y con el formulario renderizado por el sitio:

| Campo visible | Entry ID usado por el sitio | Obligatorio |
|---|---|---|
| Nombre completo | `entry.1279932246` | Sí |
| Correo electrónico | `entry.442914669` | Sí |
| Teléfono / WhatsApp | `entry.158561798` | Sí |
| Empresa | `entry.320657198` | No |
| Tipo de proyecto | `entry.1222268284` | Sí |
| Mensaje | `entry.72339472` | Sí |

La acción pública configurada es:

`https://docs.google.com/forms/d/e/1FAIpQLScSFmy_QHEicAjmTfCfIVfvpgkkaNXQGlS-mwNVhRRDaUR4TQ/formResponse`

Los `entry.*` son identificadores públicos de campos de Google Forms; no son credenciales privadas.

## Prueba técnica

Se realizó un único POST controlado al endpoint público utilizando datos ficticios:

- Nombre: `PRUEBA TÉCNICA — NO CONTACTAR`
- Correo: `qa-nodo-form-20261203@example.com`
- Teléfono: `+507 0000-0000`
- Empresa: `QA Nodo Arq Lab`
- Proyecto: `Prueba técnica de conexión del sitio`
- Mensaje: registro ficticio de validación sin seguimiento

Resultado observado:

- HTTP `200`.
- Google Forms devolvió la confirmación equivalente a `Su respuesta fue registrada.`
- No se utilizaron datos de personas reales.
- No se enviaron mensajes a leads.

La respuesta ficticia quedó almacenada en el formulario como registro de prueba y no requiere seguimiento comercial.

## Estado de Drive

La carpeta `NODO - Fomularios Web` contenía inicialmente cero archivos directos. El formulario existente fue movido allí sin cambiar su contenido, su publicación ni su URL pública de respuestas.

No se observó una Google Sheet de respuestas visible dentro de esa carpeta durante esta revisión. Este informe no confirma si existe una hoja vinculada en otra ubicación o si Google Forms mantiene las respuestas únicamente en su almacenamiento interno.

## Verificación del mirror Manus → GitHub

La rama de GitHub utilizada para esta revisión contiene los mismos archivos de aplicación del checkpoint publicado en Manus, incluyendo:

- `src/googleFormConfig.ts`;
- `src/main.tsx`;
- `public/manus-routes.json`;
- `public/images/blog-cover.webp`;
- `src/styles.css`;
- configuración y lockfile del proyecto.

Esta revisión agrega documentación en GitHub. No modifica la acción del formulario ni los `entry.*`, porque la conexión existente ya funciona y no se debe duplicar.

## Pendientes

1. Confirmar si debe crearse o vincularse una Google Sheet dentro de `NODO - Fomularios Web` para administrar respuestas.
2. Definir quién revisa las respuestas y cuál será el flujo posterior hacia el CRM Nodo.
3. Documentar política de privacidad, retención y consentimiento antes de conectar Analytics o automatizaciones.
4. Mantener este informe y los cambios de código dentro de ramas `review/*` y Pull Requests.

## Archivos revisados

- `src/googleFormConfig.ts`
- `src/main.tsx`
- `README.md`
- `MANUS_GITHUB_SYNC.md`
- Formulario editable de Drive `Nodo Arq Lab — Contacto`
- Bundle JavaScript servido por Manus

## Estado de cambios

- Aplicación: sin cambios funcionales.
- Formulario: sin cambios de campos o configuración; sólo se reorganizó su ubicación en Drive.
- Drive: formulario movido a la carpeta indicada.
- GitHub: este informe y la actualización de la política de mirror se publican en una rama de revisión.
- Manus: el checkpoint publicado permanece sin cambios.
- Cloudflare y DNS: sin cambios.
