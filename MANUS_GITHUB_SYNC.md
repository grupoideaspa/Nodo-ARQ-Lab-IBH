# Sincronización Manus → GitHub

El sitio canónico de trabajo sigue siendo el proyecto de Nodo Arq Lab administrado por Manus. El repositorio `grupoideaspa/Nodo-ARQ-Lab-IBH` funciona como respaldo y espacio de revisión en GitHub.

Cada vez que se acepte una actualización del sitio en Manus, se debe copiar el estado completo del proyecto al repositorio de GitHub, conservar los assets locales reproducibles, ejecutar `pnpm build` y crear una rama de revisión con un nombre descriptivo, por ejemplo `review/manus-2026-12-01-contact-form`. El cambio debe publicarse únicamente en esa rama y revisarse mediante un Pull Request. **Nunca se debe hacer push directo a `main`**, ni usar force-push, ni sobrescribir cambios ajenos.

La sincronización debe incluir el código fuente, `public/`, `package.json`, `pnpm-lock.yaml`, configuración, manifiesto `public/manus-routes.json`, documentación del sitio y este archivo. No se deben copiar `node_modules/`, `dist/`, credenciales, archivos `.env` ni secretos. Los valores públicos del Google Form sí pueden permanecer en `src/googleFormConfig.ts`; el formulario no utiliza credenciales privadas.

Antes de cerrar cada sincronización, comprobar: `pnpm build` sin errores; que `GET /manus-routes.json` devuelva JSON válido con la ruta `/`; que los assets locales respondan; que el formulario conserve la acción `formResponse` y los `entry.*`; y que la rama de revisión de GitHub contenga exactamente el estado que se desea revisar. La instrucción persistente del proyecto Manus debe mantenerse alineada con esta regla.
