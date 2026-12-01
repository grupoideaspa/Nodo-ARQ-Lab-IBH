# Nodo Arq Lab

Sitio web en español de Nodo Arq Lab: urbanismo, arquitectura, construcción, vivienda industrializada y comunicación de proyectos.

## Desarrollo local

```bash
pnpm install --frozen-lockfile
pnpm dev
```

La compilación de producción se valida con `pnpm build`. La ruta pública declarada por el proyecto está en `public/manus-routes.json`.

## Contacto

El formulario de contacto usa un envío HTML nativo al [Google Form de Nodo Arq Lab](https://docs.google.com/forms/d/e/1FAIpQLScSFmy_QHEicAjmTfCfIVfvpgkkaNXQGlS-mwNVhRRDaUR4TQ/viewform). La acción y los identificadores públicos están aislados en `src/googleFormConfig.ts`; no se guardan credenciales privadas.

## Sincronización

El sitio canónico se mantiene en Manus. Para reflejar cambios aceptados en GitHub, seguir [`MANUS_GITHUB_SYNC.md`](./MANUS_GITHUB_SYNC.md), trabajar en una rama `review/*` y abrir un Pull Request. No hacer push directo a `main`.
