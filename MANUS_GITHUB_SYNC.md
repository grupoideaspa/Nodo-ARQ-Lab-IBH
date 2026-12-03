# Mirror Manus → GitHub

Manus es la superficie de desarrollo y publicación del sitio Nodo Arq Lab. El repositorio `grupoideaspa/Nodo-ARQ-Lab-IBH` es el mirror versionado y la fuente de revisión del código, documentación y configuración que deben conservarse fuera de Manus. Ningún cambio aceptado en Manus se considera sincronizado hasta que su estado equivalente exista en una rama de GitHub y esté asociado a un Pull Request.

Cada vez que se acepte una actualización del sitio en Manus, se debe copiar el estado completo del proyecto al repositorio de GitHub, conservar los assets locales reproducibles, ejecutar `pnpm build` y crear una rama de revisión con un nombre descriptivo, por ejemplo `review/manus-2026-12-01-contact-form`. El cambio debe publicarse únicamente en esa rama y revisarse mediante un Pull Request. **Nunca se debe hacer push directo a `main`**, ni usar force-push, ni sobrescribir cambios ajenos.

El mirror debe incluir el código fuente, `public/`, `package.json`, `pnpm-lock.yaml`, configuración, manifiesto `public/manus-routes.json`, documentación del sitio y este archivo. No se deben copiar `node_modules/`, `dist/`, credenciales, archivos `.env` ni secretos. Los valores públicos del Google Form sí pueden permanecer en `src/googleFormConfig.ts`; el formulario no utiliza credenciales privadas.

Manus no debe tratarse como un canal de sincronización automática hacia GitHub o Cloudflare. El responsable debe comparar el checkpoint publicado con la rama de revisión y documentar cualquier diferencia. GitHub y Manus deben mantener el mismo código de aplicación para el checkpoint aceptado; una diferencia documental o de despliegue debe quedar explícitamente registrada.

Antes de cerrar cada sincronización, comprobar: `pnpm build` sin errores; que `GET /manus-routes.json` devuelva JSON válido con la ruta `/`; que los assets locales respondan; que el formulario conserve la acción `formResponse` y los `entry.*`; y que la rama de revisión de GitHub contenga exactamente el estado que se desea revisar. La instrucción persistente del proyecto Manus debe mantenerse alineada con esta regla.
