# NODO ARQ LAB — Auditoría SEO y diagnóstico integral V01

**Fecha de auditoría:** 02 de diciembre de 2026  
**Alcance:** Fase 01 exclusivamente. Auditoría de sólo lectura; no se modificó código de aplicación, configuración, DNS, Cloudflare, Manus, GitHub ni producción.  
**Proyecto:** Nodo Marketing Strategy / Nodo Arq Lab  
**Estado del build local:** `pnpm install --frozen-lockfile && pnpm build` exitoso.  
**Commit canónico auditado:** `54b2ea2` — `fix: ajustar blog movil y perfiles de empresas`.

## 1. Conclusión de la auditoría

El sitio actual es una aplicación React 19 + TypeScript + Vite que funciona como una SPA estática. Tiene una página de inicio, Blog, una entrada editorial y seis perfiles de empresa definidos en `src/main.tsx`. El build es reproducible y no requiere servidor, base de datos ni autenticación.

La arquitectura es suficiente para una primera versión visual, pero todavía no está preparada como sistema SEO independiente de Manus. El HTML inicial contiene únicamente el contenedor `#root` y el script de JavaScript; el contenido, los encabezados y las rutas se montan después mediante React. No existen títulos, descripciones, canonical, Open Graph, JSON-LD, sitemap o robots específicos por página en el código fuente.

La situación de producción está dividida en tres orígenes y requiere resolverla antes de implementar SEO:

1. `https://nodo-arq-lab-ibh.pages.dev/` está sirviendo un build anterior. Su JavaScript todavía contiene la ruta rota `manus-storage`, su manifiesto sólo declara tres rutas y el asset local `blog-cover.webp` responde con HTML en vez de `image/webp`.
2. `https://nodoarq-hcdqytvs.manus.space/` sirve una versión más reciente y añade metadatos básicos, robots y sitemap mediante la infraestructura de Manus. Sin embargo, su sitemap sólo contiene la raíz y sus metadatos son genéricos para todas las rutas.
3. `https://nodoarqlab.com/` no está conectado al sitio. Resuelve hacia `50.6.231.49`, responde con Apache y muestra un listado de directorio que incluye `vtiger/` y un archivo de respaldo llamado `php.ini.bak.20Oct2026-CVE`.

Por lo tanto, el bloqueo principal no es todavía la falta de una etiqueta aislada. Es la falta de un origen canónico y de un flujo de publicación único entre Manus, el repositorio de GitHub y Cloudflare Pages.

## 2. Arquitectura y estado de operación

| Área | Evidencia | Diagnóstico |
|---|---|---|
| Framework | `package.json`, `vite.config.ts`, `src/main.tsx` | React 19, TypeScript y Vite. |
| Renderizado | `index.html` y `dist/index.html` | SPA client-side. No hay SSR, SSG ni prerender por ruta. |
| Rutas | `window.location.pathname` en `src/main.tsx` y `public/manus-routes.json` | Enrutamiento manual; nueve rutas declaradas en el estado canónico local. |
| Build | `pnpm install --frozen-lockfile && pnpm build` | Exitoso; salida `dist`. |
| Runtime Manus | Configuración Webdev | Puerto 3000, servidor false, base de datos false, publicación automática false. |
| Backend propio | `package.json` y árbol del repositorio | No existe backend, API propia, base de datos, CMS ni autenticación. |
| Formulario | `src/googleFormConfig.ts` y `HomePage` | POST HTML hacia Google Forms con identificadores `entry.*` públicos; no hay persistencia propia. |
| Imagen y marca | `public/images/`, `app.config.ts` | Assets locales reproducibles; el logo del proyecto Manus usa una URL pública CDN. |
| GitHub | `MANUS_GITHUB_SYNC.md`, PR #2 | GitHub se usa como respaldo/revisión mediante ramas `review/*`; el PR #2 está abierto. |
| Cloudflare | `nodo-arq-lab-ibh.pages.dev` | El contenido público está atrasado respecto del commit canónico auditado. |

## 3. Tabla de diagnóstico solicitada

| Funcionalidad | Estado actual | Problema | Solución propuesta | Prioridad | Costo adicional |
|---|---|---|---|---|---|
| Sitio público y responsive | Implementada | El sitio visual funciona, pero sus vistas dependen de JavaScript y hay tres orígenes públicos divergentes. | Mantener el diseño y consolidar un único origen canónico con build reproducible. | Crítica | No se identifica costo obligatorio adicional. |
| HTML inicial indexable | Parcialmente implementada | El HTML local y de Cloudflare sólo contiene `#root`; el contenido se genera después de ejecutar JavaScript. | Adoptar SSG/prerender por ruta o SSR compatible con Cloudflare; mantener React para la interacción. | Crítica | Puede resolverse con tooling gratuito; Workers/SSR sólo si resultan necesarios. |
| Metadatos por página | Parcialmente implementada | `index.html` tiene un único title y description. Blog, artículo y perfiles comparten el mismo title y description. | Crear configuración SEO por ruta con title, description, slug, canonical, idioma, autor y fechas. Generarla en el HTML inicial. | Alta | Sin costo obligatorio con implementación estática. |
| Sitemap en Cloudflare | Pendiente | `/sitemap.xml` devuelve el shell HTML con HTTP 200, no XML. | Publicar un sitemap XML real en el artefacto final y actualizarlo desde la fuente de rutas públicas. | Alta | Gratuito. |
| Sitemap en Manus | Parcialmente implementada | Manus devuelve XML válido, pero sólo contiene `/`, aunque el proyecto declara nueve rutas. | Generar el sitemap completo y usar el dominio canónico definitivo en `<loc>`. | Alta | Gratuito dentro de la infraestructura existente, sujeto a compatibilidad del gateway. |
| Robots.txt en Cloudflare | Pendiente | `/robots.txt` devuelve HTML de la SPA. | Publicar `robots.txt` estático con `Allow: /`, exclusiones privadas y `Sitemap:` canónico. | Alta | Gratuito. |
| Robots.txt en Manus | Implementada parcialmente | Manus entrega robots válido con `Allow: /`, `Disallow: /api/*` y sitemap de Manus. | Mantenerlo sólo mientras Manus sea un origen auxiliar; reemplazar el sitemap por el dominio canónico cuando corresponda. | Media | Gratuito. |
| URL canónica y dominio | Pendiente | `nodoarqlab.com` muestra un listado Apache y no el sitio. Manus usa `nodoarq-hcdqytvs.manus.space`; Cloudflare usa `nodo-arq-lab-ibh.pages.dev`. | Configurar el dominio oficial en Cloudflare Pages, verificar DNS/TLS y redirigir los hosts auxiliares con 301/308. | Crítica | El plan gratuito de Cloudflare puede ser suficiente; no activar servicios pagos sin aprobación. |
| Redirecciones permanentes | Pendiente | No se observó redirección de Pages o Manus hacia `nodoarqlab.com`. | Definir host canónico y reglas de redirección preservando rutas y parámetros permitidos. | Alta | Potencialmente gratuito. |
| Respuestas 404 | Pendiente | Una ruta inexistente responde HTTP 200 en ambos hosts y la SPA cae en `HomePage`. | Implementar rama 404 y configurar el hosting para devolver status HTTP 404 real; no canonicalizar URLs inexistentes. | Crítica | Gratuito si el hosting permite fallback controlado. |
| Control robots/noindex | Parcialmente implementada | Sólo existe el robots generado por Manus; no hay control por página en la aplicación. | Añadir política indexable/noindex por tipo de contenido y excluir módulos privados cuando existan. | Alta | Gratuito. |
| JSON-LD / Schema.org | Pendiente | No existe `application/ld+json` en `index.html`, `src`, `public` ni `dist`. | Añadir Organization, WebSite, WebPage, Article/BlogPosting, BreadcrumbList y entidades de empresa sólo con datos verificables. | Media | Gratuito. |
| Open Graph y Twitter Cards | Parcialmente implementada | Manus añade tags genéricos; faltan `og:image`, `twitter:image`, site name y datos específicos por ruta. Cloudflare no añade tags sociales. | Crear metadata social por página con imagen pública, title, description, type y URL canónica. | Alta | Gratuito. |
| hreflang | No aplicable actualmente | Sólo hay contenido en español y no existe versión inglesa. | No añadir hreflang mientras sólo exista español. Si se crea inglés, generar pares `es`/`en` y `x-default`. | Baja | Sin costo actual. |
| Breadcrumbs | Pendiente | No hay breadcrumbs visibles ni `BreadcrumbList`. | Diseñar breadcrumbs para inicio, Blog, artículo y perfiles; incorporarlos al HTML y al schema. | Media | Gratuito. |
| Detección de duplicados | Pendiente | Las rutas públicas comparten metadatos y la SPA devuelve la misma shell; los hosts también duplican contenido. | Definir una sola URL canónica, metadata por ruta y controles de contenido duplicado. | Alta | Gratuito. |
| Enlaces internos y externos | Parcialmente implementada | Las rutas conocidas y Google Forms/WhatsApp responden; no existe auditoría automática de enlaces. | Añadir validación de rutas públicas y comprobación de enlaces durante CI o después de cada despliegue. | Media | Gratuito con GitHub Actions o scripts. |
| Accesibilidad semántica | Parcialmente implementada | Hay `lang=es`, labels, `required`, alt del logo y navegación accesible básica. Las imágenes importantes usan fondos CSS sin alt; el menú móvil no cambia el label a Abrir/Cerrar ni gestiona foco. | Usar `img` con alt para imágenes informativas, gestionar foco/tecla Escape y revisar contraste, teclado y zoom 200%. | Media | Gratuito. |
| Rendimiento | Parcialmente implementada | Hay WebP y build minificado, pero las imágenes se cargan como fondos sin `srcset`, `sizes`, lazy loading o preload; Google Fonts usa `@import`. | Medir y optimizar hero, responsive images, fuentes, lazy loading y caché después de fijar prerender y dominio. | Media | Gratuito con herramientas existentes. |
| GA4 | Pendiente | No se encontró `gtag`, Google Tag Manager ni Measurement ID en el repositorio. | Incorporar GA4 sólo después de definir consentimiento, eventos y propiedad correcta. | Media | Google Analytics 4 no requiere suscripción adicional. |
| Cloudflare Web Analytics | No verificada | La configuración Webdev muestra analytics de Manus, pero no se encontró beacon de Cloudflare Web Analytics en el código. | Verificar el panel de Cloudflare y documentar si el beacon está configurado fuera del repositorio. | Media | Gratuito. |
| Google Search Console | Pendiente | No hay integración, propiedad ni datos observables en el repositorio. | Verificar el dominio por DNS, registrar sitemap y documentar OAuth/API sólo si se requiere dashboard histórico. | Media | Gratuito; requiere intervención del propietario. |
| CMS editorial | Pendiente | Blog y perfiles están codificados directamente en `src/main.tsx`; no hay borradores, publicación, despublicación ni persistencia editorial. | Diseñar NODO CMS en una fase posterior, después de decidir almacenamiento y autenticación. | Baja en V01 | Requiere decisión de arquitectura; no asumir costo. |
| NODO SEO Manager | Pendiente | No existe dashboard SEO ni auditoría 0–100. | Diseñar primero el modelo de contenido y la fuente de rutas; luego construir dashboard privado autenticado. | Baja en V01 | Debe evaluarse con infraestructura gratuita antes de contratar servicios. |
| CRM, autenticación y base de datos | No aplicable al sitio público actual | No se encontraron en este repositorio. El CRM Nodo se mantiene separado del sitio público. | Mantener la separación; auditar el repositorio CRM como proyecto independiente si se solicita. | Baja en V01 | No se propone costo adicional. |
| Flujo Manus → GitHub → Cloudflare | Parcialmente implementada | Manus tiene un repositorio de artefactos propio; GitHub tiene ramas de revisión y PR; Cloudflare está sirviendo una versión anterior. No hay evidencia de un único pipeline sincronizado. | Documentar fuente de verdad, branch de producción, mecanismo de deploy y comprobación post-deploy. | Crítica | Sin costo obligatorio; requiere configuración y disciplina operativa. |

## 4. Evidencia de publicación y sincronización

### Cloudflare Pages

- `GET /` devuelve `200 text/html`, pero el HTML es el shell Vite de 617 bytes.
- `GET /blog`, `/blog/nodo-arq-lab-seis-empresas` y `/empresas/grupo-ideas` devuelven el mismo shell inicial.
- `GET /manus-routes.json` devuelve JSON válido, pero sólo declara `/`, `/blog` y el artículo.
- `GET /images/blog-cover.webp` devuelve `200 text/html`, no `image/webp`.
- El JavaScript desplegado `/assets/index-CCT_oH21.js` contiene `'/manus-storage/public/async-images/Mz6iJDW6SeEWpxDBf8y1Pt/image-1.webp'`.
- El JavaScript desplegado no contiene `blog-cover.webp`, `Ver perfil` ni `company-profile-page`.
- `GET /robots.txt` y `GET /sitemap.xml` devuelven el shell HTML con HTTP 200.
- Una ruta inexistente también devuelve HTTP 200.

**Diagnóstico:** Cloudflare no está sirviendo el commit canónico `54b2ea2` ni la versión con los perfiles de empresa. La producción de Cloudflare requiere sincronización antes de cualquier medición definitiva de SEO del sitio actualizado.

### Manus Space

- `GET /` y las rutas conocidas devuelven HTTP 200.
- Manus inyecta canonical, Open Graph y Twitter Cards básicos por request, pero con el mismo title y description en todas las páginas.
- `GET /robots.txt` devuelve un archivo de texto válido.
- `GET /sitemap.xml` devuelve XML válido, pero sólo incluye la raíz.
- Una ruta inexistente devuelve HTTP 200 y la aplicación cae en la página de inicio.

**Diagnóstico:** Manus es más completo como entorno de preview/publicación administrada, pero no sustituye todavía una estrategia SEO por ruta ni un sitemap completo.

### Dominio oficial

`https://nodoarqlab.com/` y `https://www.nodoarqlab.com/` resuelven a `50.6.231.49` y responden con `server: Apache`. La raíz muestra un listado de directorio que incluye `vtiger/` y un archivo de respaldo con nombre `php.ini.bak.20Oct2026-CVE`. Las rutas del sitio, `robots.txt` y `sitemap.xml` responden 404 en ese host.

**Diagnóstico:** el dominio oficial no está conectado al sitio Nodo Arq Lab. Antes de conectarlo, debe confirmarse quién administra el servidor `50.6.231.49` y retirarse o protegerse el listado de directorio y los archivos expuestos. No se hizo ningún cambio en ese servidor.

## 5. Línea base de rendimiento

Se ejecutó Lighthouse 12.8.2 contra la página de inicio pública el 02 de diciembre de 2026. Es una línea base de laboratorio, no un dato de Google CrUX ni un resultado permanente; puede variar según ubicación, caché y estado del servidor. Se midieron las versiones públicas actuales, no una futura V02.

| Host y dispositivo | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| Cloudflare · escritorio | 64 | 90 | 100 | 92 | 4.4 s | 0.01 | 0 ms |
| Cloudflare · móvil | 66 | 90 | 100 | 92 | 5.1 s | 0.01 | 70 ms |
| Manus · escritorio | 30 | 90 | 96 | 100 | 6.2 s | 0.002 | 750 ms |
| Manus · móvil | 56 | 90 | 96 | 100 | 5.5 s | 0 | 820 ms |

Los resultados muestran que el rendimiento actual necesita trabajo, especialmente el LCP móvil y el TBT de Manus. Sin embargo, no conviene optimizar de forma definitiva antes de resolver el build atrasado de Cloudflare, el prerenderizado y el dominio canónico.

## 6. Contenido y consistencia operativa

El contenido visible principal está en español y conserva la identidad gráfica del sitio. Las seis empresas y las rutas individuales ya están declaradas en el estado canónico local. No se encontró contenido en inglés, por lo que hreflang no es necesario en esta fase.

Existe una discrepancia documental: `TODO.md` todavía menciona `info@grupoideaspanama.com`, mientras que el formulario y los enlaces actuales del sitio utilizan `marketing@nodoarqlab.com`. Debe definirse un contacto oficial y actualizarse la documentación antes de construir el CMS o los datos estructurados.

El formulario usa Google Forms como receptor externo. La acción y los identificadores `entry.*` son públicos y no constituyen credenciales privadas. No se encontró una política de privacidad, consentimiento de analítica o política de retención de leads en este repositorio; esto debe revisarse antes de conectar GA4, Search Console vía API o un CRM.

## 7. Riesgos principales

1. **Riesgo de indexar el host equivocado:** el dominio oficial muestra otro servidor y el sitio de Cloudflare no está conectado a `nodoarqlab.com`.
2. **Riesgo de producción desactualizada:** Cloudflare continúa sirviendo la portada remota rota y sólo tres rutas.
3. **Riesgo de indexación incompleta:** el contenido depende de JavaScript y no hay HTML prerenderizado por página.
4. **Riesgo de soft-404:** las rutas inexistentes responden 200 y pueden confundirse con páginas válidas.
5. **Riesgo de duplicación:** Manus, Pages.dev y el dominio Apache son orígenes diferentes; Manus añade canonical a su propio subdominio.
6. **Riesgo de exposición del dominio:** el servidor de `nodoarqlab.com` muestra un listado y un nombre de archivo de respaldo que no debería ser público.
7. **Riesgo de datos incompletos:** todavía no existe una fuente estructurada para fechas, autores, servicios, relaciones empresariales, imágenes sociales o campos SEO.

## 8. Plan recomendado para aprobación

### V02 — SEO técnico

1. Confirmar el dominio canónico y resolver la administración DNS/Cloudflare.
2. Desconectar o redirigir los orígenes auxiliares con 301/308.
3. Elegir SSG/prerender o SSR compatible con Cloudflare Pages.
4. Crear una fuente única de rutas y metadata por página.
5. Generar HTML inicial por ruta, title, description, canonical y Open Graph.
6. Publicar robots.txt, sitemap.xml y una respuesta 404 real.
7. Añadir JSON-LD y breadcrumbs con datos verificables.
8. Repetir Lighthouse y validaciones HTTP en staging antes de tocar producción.

### V03 — NODO SEO Manager y CMS

Se debe iniciar sólo después de aprobar V02. Primero hay que definir el modelo de contenido, autenticación, persistencia, roles, borradores y relación con el CRM Nodo. No se recomienda colocar datos corporativos o de clientes en `localStorage` ni exponer módulos privados dentro de la SPA pública.

### V04 — Search Console y Analytics

Verificar el dominio por DNS, registrar el sitemap, definir consentimiento, seleccionar la propiedad correcta de GA4 y documentar qué métricas vienen de Google, Cloudflare, Manus o el CRM. La indexación no debe prometerse ni simularse.

## 9. Decisiones requeridas antes de V02

- Confirmar que `nodoarqlab.com` será el dominio público canónico.
- Confirmar quién administra actualmente el servidor `50.6.231.49` y autorizar la corrección de su listado de directorio, si pertenece al proyecto.
- Confirmar si Cloudflare Pages debe ser el hosting de producción definitivo.
- Confirmar que el CRM Nodo seguirá aislado del sitio público y se integrará sólo mediante una interfaz definida.
- Confirmar el correo oficial: `marketing@nodoarqlab.com` u otro.
- Aprobar el paso a V02 después de revisar este diagnóstico.

## 10. Estado de esta entrega

- Código de aplicación: **sin cambios durante esta auditoría**.
- Configuración Manus: **sin cambios**.
- DNS, Cloudflare y dominio: **sin cambios**.
- GitHub: **sin cambios durante esta auditoría**; el PR #2 existente continúa abierto para los cambios anteriores del Blog y perfiles.
- Producción: **sin publicación nueva**.
- Documento generado: esta auditoría V01.

## Referencias públicas

[1]: https://nodo-arq-lab-ibh.pages.dev/ "Nodo Arq Lab en Cloudflare Pages"
[2]: https://nodo-arq-lab-ibh.pages.dev/manus-routes.json "Manifiesto de rutas servido por Cloudflare Pages"
[3]: https://nodoarq-hcdqytvs.manus.space/ "Nodo Arq Lab en Manus Space"
[4]: https://nodoarq-hcdqytvs.manus.space/robots.txt "Robots.txt servido por Manus Space"
[5]: https://nodoarq-hcdqytvs.manus.space/sitemap.xml "Sitemap servido por Manus Space"
[6]: https://nodoarqlab.com/ "Dominio oficial observado durante la auditoría"
[7]: https://github.com/grupoideaspa/Nodo-ARQ-Lab-IBH/pull/2 "Pull Request de sincronización del Blog y perfiles de empresas"

## Evidencia local revisada

- `index.html`
- `src/main.tsx`
- `src/styles.css`
- `src/googleFormConfig.ts`
- `public/manus-routes.json`
- `package.json`
- `vite.config.ts`
- `app.config.ts`
- `README.md`
- `TODO.md`
- `MANUS_GITHUB_SYNC.md`
- Configuración Webdev del proyecto `wdp_8c7ac583e6c56b8cb5f31264`
