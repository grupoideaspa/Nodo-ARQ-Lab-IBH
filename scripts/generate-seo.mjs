import fs from 'node:fs'
import path from 'node:path'

const origin = 'https://nodoarqlab.com'
const dist = path.resolve('dist')
const sharedImage = `${origin}/images/hero.webp`
const blogImage = `${origin}/images/blog-cover.webp`

const routes = [
  { path: '/', title: 'Nodo Arq Lab | Arquitectura, urbanismo y real estate', description: 'Nodo Arq Lab integra arquitectura, urbanismo, construcción, real estate y comunicación para transformar oportunidades en proyectos con identidad y viabilidad.', h1: 'Un solo interlocutor.', image: sharedImage, type: 'website' },
  { path: '/blog', title: 'Blog | Nodo Arq Lab', description: 'Ideas, proyectos y conversaciones sobre arquitectura, urbanismo, real estate y el futuro del entorno construido.', h1: 'El pensamiento detrás del entorno construido.', image: blogImage, type: 'website' },
  { path: '/blog/nodo-arq-lab-seis-empresas', title: 'Nodo Arq Lab: seis empresas, una visión', description: 'Conoce el ecosistema de Nodo Arq Lab y cómo seis empresas conectan arquitectura, urbanismo, construcción, estrategia y comunicación.', h1: 'Nodo Arq Lab: seis empresas, una visión.', image: blogImage, type: 'article' },
  { path: '/empresas/gu-gestion-urbana', title: 'GU Gestión Urbana | Nodo Arq Lab', description: 'Urbanismo, ordenamiento territorial y gestión de proyectos dentro del ecosistema Nodo Arq Lab.', h1: 'GU Gestión Urbana', image: sharedImage, type: 'profile' },
  { path: '/empresas/grupo-ideas', title: 'Grupo Ideas | Nodo Arq Lab', description: 'Arquitectura, urbanismo y diseño para convertir oportunidades territoriales en proyectos con identidad.', h1: 'Grupo Ideas', image: sharedImage, type: 'profile' },
  { path: '/empresas/ad-architects', title: 'AD architects | Nodo Arq Lab', description: 'Arquitectura y diseño urbano con experiencia multidisciplinaria y metodología BIM.', h1: 'AD architects', image: sharedImage, type: 'profile' },
  { path: '/empresas/urbanistmo', title: 'URBANISTMO | Nodo Arq Lab', description: 'Construcción, desarrollo inmobiliario, administración de proyectos y restauración arquitectónica.', h1: 'URBANISTMO', image: sharedImage, type: 'profile' },
  { path: '/empresas/hytte', title: 'HYTTE | Nodo Arq Lab', description: 'Vivienda industrializada y sistemas prefabricados que combinan diseño, eficiencia y adaptación al terreno.', h1: 'HYTTE', image: sharedImage, type: 'profile' },
  { path: '/empresas/ad-estudio', title: 'ad estudio | Nodo Arq Lab', description: 'Branding, visualización, contenidos, campañas y comunicación para proyectos inmobiliarios.', h1: 'ad estudio', image: sharedImage, type: 'profile' },
]

const keywords = 'Nodo Arq Lab, arquitectura Panamá, urbanismo Panamá, real estate Panamá, construcción, diseño urbano'
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
const json = (value) => JSON.stringify(value).replace(/</g, '\\u003c')
const gtm = `<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-K2225KSH"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
    </script>`

function metadata(route) {
  const canonical = `${origin}${route.path === '/' ? '/' : route.path}`
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': `${origin}/#organization`, name: 'Nodo Arq Lab', url: origin, logo: `${origin}/images/nodo-logo-negative-transparent.png` },
      { '@type': route.type === 'article' ? 'Article' : 'WebPage', '@id': `${canonical}#webpage`, url: canonical, name: route.title, description: route.description, isPartOf: { '@id': `${origin}/#website` }, ...(route.type === 'article' ? { image: route.image } : {}) },
      { '@type': 'WebSite', '@id': `${origin}/#website`, url: origin, name: 'Nodo Arq Lab', publisher: { '@id': `${origin}/#organization` }, inLanguage: 'es' },
    ],
  }
  return `<meta name="description" content="${escape(route.description)}" />\n    <meta name="keywords" content="${escape(keywords)}" />\n    <meta name="robots" content="index, follow, max-image-preview:large" />\n    <link rel="canonical" href="${canonical}" />\n    <meta property="og:type" content="${route.type === 'article' ? 'article' : 'website'}" />\n    <meta property="og:site_name" content="Nodo Arq Lab" />\n    <meta property="og:locale" content="es_PA" />\n    <meta property="og:title" content="${escape(route.title)}" />\n    <meta property="og:description" content="${escape(route.description)}" />\n    <meta property="og:url" content="${canonical}" />\n    <meta property="og:image" content="${route.image}" />\n    <meta name="twitter:card" content="summary_large_image" />\n    <meta name="twitter:title" content="${escape(route.title)}" />\n    <meta name="twitter:description" content="${escape(route.description)}" />\n    <meta name="twitter:image" content="${route.image}" />\n    <script type="application/ld+json">${json(schema)}</script>`
}

function render(template, route) {
  const head = `<meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <meta name="theme-color" content="#0b1115" />\n    <title>${escape(route.title)}</title>\n    ${metadata(route)}\n    ${gtm}\n    ${runtimeAssets}`
  const bodyFallback = `<noscript><main><h1>${escape(route.h1)}</h1><p>${escape(route.description)}</p><p>JavaScript es necesario para la experiencia interactiva de Nodo Arq Lab.</p></main></noscript>`
  return template.replace(/<head>[\s\S]*?<\/head>/, `<head>\n    ${head}\n  </head>`).replace('<div id="root"></div>', `<div id="root"></div>${bodyFallback}`)
}

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const runtimeAssets = (template.match(/<script type="module"[^>]*><\/script>|<link rel="stylesheet"[^>]*>/g) || []).join('\n    ')
for (const route of routes) {
  const output = route.path === '/' ? path.join(dist, 'index.html') : path.join(dist, route.path.slice(1), 'index.html')
  fs.mkdirSync(path.dirname(output), { recursive: true })
  fs.writeFileSync(output, render(template, route))
}

fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((route) => `  <url><loc>${origin}${route.path}</loc></url>`).join('\n')}\n</urlset>\n`)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${origin}/sitemap.xml\n`)
console.log(`Generated SEO HTML for ${routes.length} routes, sitemap.xml and robots.txt`)
