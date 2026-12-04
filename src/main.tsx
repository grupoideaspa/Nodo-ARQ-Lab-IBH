import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { googleFormAction, googleFormFieldIds } from './googleFormConfig'

const heroImage = '/images/hero.webp'
const urbanImage = '/images/urban.webp'
const hytteImage = '/images/hytte.webp'
const blogCover = '/images/blog-cover.webp'

const companies = [
  { slug: 'gu-gestion-urbana', name: 'GU Gestión Urbana', tag: 'Urbanismo · Ordenamiento territorial · Gestión', text: 'Planifica el territorio, estructura proyectos y articula la gestión social e institucional para que cada decisión tenga escala y viabilidad.', profileIntro: 'GU Gestión Urbana trabaja en la planificación territorial, el diseño urbano y la gestión de proyectos públicos y privados.', profileBody: 'Su experiencia reúne planes de ordenamiento, esquemas de ordenamiento territorial, planes maestros, renovación urbana, vivienda social y gestión social. Aporta a Nodo una lectura estratégica del territorio, la ciudad y las comunidades.', role: 'Urbanismo y ordenamiento territorial', services: ['Planes de ordenamiento territorial y planes maestros', 'Diseño urbano, paisajismo y renovación urbana', 'Estructuración, viabilidad y gestión social'], references: 'Curundú · Altos de los Lagos · Green Valley · Bocas del Toro · David · Dolega' },
  { slug: 'grupo-ideas', name: 'Grupo Ideas', tag: 'Arquitectura · Diseño · Urbanismo', text: 'Diseña planes maestros, proyectos urbanos, arquitectura residencial, comercial e interiorismo adaptados al clima y la cultura de Panamá.', profileIntro: 'Grupo Ideas integra arquitectura, urbanismo y diseño para convertir oportunidades territoriales en proyectos con identidad y viabilidad.', profileBody: 'Su práctica combina planificación territorial, diseño urbano, arquitectura residencial, comercial e interiorismo, con metodologías BIM y herramientas tecnológicas especializadas. En Nodo coordina propuestas y conecta la escala del territorio con el diseño del proyecto.', role: 'Arquitectura, urbanismo y diseño', services: ['Planes maestros y esquemas de ordenamiento', 'Arquitectura residencial, comercial e interiorismo', 'Coordinación de propuestas y diseño urbano'], references: 'Hidden Beach · Playa Raya · Playa Escondida · Venao Point · Laguna de San Carlos' },
  { slug: 'ad-architects', name: 'AD architects', tag: 'Arquitectura · Diseño urbano · BIM', text: 'Más de 18 años y más de 180 proyectos en programas residenciales, corporativos, comerciales, educativos y de uso mixto.', profileIntro: 'AD architects desarrolla arquitectura y diseño urbano en diferentes escalas y sectores, con una práctica multidisciplinaria y metodología BIM.', profileBody: 'Su experiencia comprende proyectos residenciales, comerciales, corporativos, hoteleros, educativos, hospitalarios y de uso mixto. La alianza estratégica con Gómez Platero amplía la capacidad de diseño y coordinación internacional del ecosistema.', role: 'Arquitectura y diseño urbano', services: ['Diseño arquitectónico y urbano', 'Proyectos residenciales, corporativos y de uso mixto', 'Metodología BIM y coordinación multidisciplinaria'], references: 'Torre Delta · Torre Demetra · Torre Mondrian · Parque Urracá · SQ72 · Golden Beach' },
  { slug: 'urbanistmo', name: 'URBANISTMO', tag: 'Construcción · Desarrollo · Restauración', text: 'Convierte la visión en obra con experiencia en construcción, desarrollo inmobiliario, reformas y restauración en el Casco Antiguo.', profileIntro: 'URBANISTMO conecta el diseño con la ejecución material de los proyectos mediante construcción, desarrollo, administración y restauración.', profileBody: 'Desde 2010 desarrolla proyectos residenciales, comerciales, corporativos y urbanísticos. Su experiencia en restauración patrimonial, especialmente en el Casco Antiguo de Panamá, aporta rigor constructivo y conocimiento de obra al ecosistema Nodo.', role: 'Construcción, desarrollo y restauración', services: ['Construcción y administración de proyectos', 'Desarrollo inmobiliario y control de obras', 'Restauración arquitectónica y patrimonial'], references: 'Casco Antiguo · Torre Delta · Torre Mondrian · Casa Morales · Refugio del Valle' },
  { slug: 'hytte', name: 'HYTTE', tag: 'Vivienda prefabricada · Smart design', text: 'Casas y cabañas industrializadas que combinan estructura de acero, eficiencia térmica y una forma más clara de construir.', profileIntro: 'HYTTE propone una manera más eficiente de construir viviendas mediante sistemas arquitectónicos prefabricados e industrializados.', profileBody: 'Sus soluciones combinan estructura de acero Magnelis, eficiencia térmica, bajo mantenimiento y adaptación a diferentes terrenos. El catálogo contempla viviendas y cabañas para proyectos residenciales, turísticos y de alojamiento para renta.', role: 'Vivienda industrializada e innovación constructiva', services: ['Viviendas y cabañas prefabricadas', 'Sistemas de acero Magnelis y eficiencia térmica', 'Modelos adaptables a terrenos y programas'], references: 'Tiny Cube · Cube · Duo · Duo Premium · Modelos desde 35 m²' },
  { slug: 'ad-estudio', name: 'ad estudio', tag: 'Comunicación · Visualización · Real estate', text: 'Traduce proyectos complejos en presentaciones, renders, campañas y herramientas de comunicación que ayudan a decidir.', profileIntro: 'ad estudio convierte proyectos inmobiliarios complejos en marcas, relatos y experiencias visuales que ayudan a decidir.', profileBody: 'Su práctica integra estrategia, creatividad, tecnología y comunicación visual para acompañar desarrollos desde las primeras etapas. Aporta branding inmobiliario, campañas, renders, recorridos virtuales, diseño web, análisis de datos y automatización.', role: 'Comunicación y marketing inmobiliario', services: ['Branding, estrategia y contenidos', 'Renders, visualización y recorridos 360°', 'Diseño web, campañas, datos y automatización'], references: 'SQ72 · Torre Yacht Club · Antigua Domingo · Torre Mondrian · Aire' },
]

const capabilities = [
  ['01', 'Ordenamiento territorial', 'POT, EOT, planes maestros, normativa, zonificación y estructura urbana.'],
  ['02', 'Diseño urbano', 'Áreas estratégicas, expansión urbana, espacio público, paisajismo y urbanizaciones.'],
  ['03', 'Arquitectura', 'Proyectos residenciales, comerciales, corporativos, institucionales y de uso mixto.'],
  ['04', 'Construcción y restauración', 'Administración, ejecución, desarrollo y recuperación de proyectos con criterio.'],
  ['05', 'Vivienda industrializada', 'Modelos prefabricados, adaptables al terreno, con tiempos y alcances definidos.'],
  ['06', 'Comunicación de proyectos', 'Visualización 3D, presentaciones, socialización y comunicación inmobiliaria.'],
]

const process = [
  ['01', 'Leer', 'Territorio, activo, contexto y comunidad: entendemos las condiciones reales antes de tomar decisiones.', 'GU Gestión Urbana · Grupo Ideas'],
  ['02', 'Enmarcar', 'Programa, alcance, viabilidad y prioridades: damos forma al problema que el proyecto debe resolver.', 'GU Gestión Urbana · Grupo Ideas'],
  ['03', 'Diseñar', 'Arquitectura, urbanismo, interiorismo y experiencia: convertimos la lectura en una propuesta con identidad.', 'AD architects · Grupo Ideas'],
  ['04', 'Coordinar', 'BIM, visualización, técnica, costos y valor: hacemos que las decisiones puedan dialogar entre sí.', 'AD architects · Grupo Ideas · AD Estudio'],
  ['05', 'Materializar', 'Construcción, administración, restauración e industrialización: llevamos el proyecto del plano a la obra.', 'Urbanistmo · HYTTE'],
  ['06', 'Comunicar y aprender', 'Identidad, renders, web, datos y retroalimentación: hacemos visible lo construido y devolvemos aprendizaje al ciclo.', 'AD Estudio · todo el ecosistema'],
]

const seoByPath: Record<string, { title: string; description: string; image: string; type: string }> = {
  '/': { title: 'Nodo Arq Lab | Arquitectura, urbanismo y real estate', description: 'Nodo Arq Lab integra arquitectura, urbanismo, construcción, real estate y comunicación para transformar oportunidades en proyectos con identidad y viabilidad.', image: heroImage, type: 'website' },
  '/blog': { title: 'Blog | Nodo Arq Lab', description: 'Ideas, proyectos y conversaciones sobre arquitectura, urbanismo, real estate y el futuro del entorno construido.', image: blogCover, type: 'website' },
  '/blog/nodo-arq-lab-seis-empresas': { title: 'Nodo Arq Lab: seis empresas, una visión', description: 'Conoce el ecosistema de Nodo Arq Lab y cómo seis empresas conectan arquitectura, urbanismo, construcción, estrategia y comunicación.', image: blogCover, type: 'article' },
}

const upsertMeta = (selector: string, attributes: Record<string, string>, content: string) => {
  let element = document.head.querySelector(selector) as HTMLMetaElement | null
  if (!element) { element = document.createElement('meta'); document.head.appendChild(element) }
  Object.entries(attributes).forEach(([key, value]) => element?.setAttribute(key, value))
  element.setAttribute('content', content)
}

function updateSeoMetadata(pathname: string) {
  const normalized = pathname.replace(/\/$/, '') || '/'
  const company = companies.find((item) => `/empresas/${item.slug}` === normalized)
  const data = company
    ? { title: `${company.name} | Nodo Arq Lab`, description: `${company.role}. ${company.text}`, image: heroImage, type: 'profile' }
    : seoByPath[normalized] || seoByPath['/']
  const canonical = `https://nodoarqlab.com${normalized === '/' ? '/' : normalized}`
  document.title = data.title
  upsertMeta('meta[name="description"]', { name: 'description' }, data.description)
  upsertMeta('meta[name="robots"]', { name: 'robots' }, 'index, follow, max-image-preview:large')
  let canonicalLink = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
  if (!canonicalLink) { canonicalLink = document.createElement('link'); canonicalLink.rel = 'canonical'; document.head.appendChild(canonicalLink) }
  canonicalLink.href = canonical
  upsertMeta('meta[property="og:type"]', { property: 'og:type' }, data.type === 'article' ? 'article' : 'website')
  upsertMeta('meta[property="og:title"]', { property: 'og:title' }, data.title)
  upsertMeta('meta[property="og:description"]', { property: 'og:description' }, data.description)
  upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonical)
  upsertMeta('meta[property="og:image"]', { property: 'og:image' }, `https://nodoarqlab.com${data.image}`)
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, data.title)
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, data.description)
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, `https://nodoarqlab.com${data.image}`)
}

function Logo({ variant = 'negative' }: { variant?: 'positive' | 'negative' }) {
  return <img className="official-logo" src={variant === 'negative' ? '/images/nodo-logo-negative-transparent.png' : '/images/nodo-logo-positive-transparent.png'} alt="Nodo Arq Lab" />
}

function SiteHeader({ isBlog, isInnerPage = false, menuOpen, setMenuOpen, scrolled }: { isBlog: boolean; isInnerPage?: boolean; menuOpen: boolean; setMenuOpen: (open: boolean) => void; scrolled: boolean }) {
  const isSubpage = isBlog || isInnerPage
  const homeHref = isSubpage ? '/' : '#inicio'
  const sectionHref = (id: string) => isSubpage ? `/#${id}` : `#${id}`
  const closeMenu = () => setMenuOpen(false)
  return (
    <header className={`site-header ${scrolled ? 'header-scrolled' : ''} ${isSubpage ? 'site-header-blog' : ''}`}>
      <a className="brand" href={homeHref} onClick={closeMenu} aria-label="Nodo Arq Lab, inicio"><Logo variant="negative" /></a>
      <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú" aria-expanded={menuOpen}><span></span><span></span></button>
      <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`}>
        <a href={sectionHref('nodo')} onClick={closeMenu}>Nodo ARQ Lab</a>
        <a href={sectionHref('capacidades')} onClick={closeMenu}>Capacidades</a>
        <a href={sectionHref('ecosistema')} onClick={closeMenu}>Ecosistema</a>
        <a href={sectionHref('experiencia')} onClick={closeMenu}>Experiencia</a>
        <a className={`nav-blog ${isBlog ? 'nav-active' : ''}`} href="/blog" onClick={closeMenu}>Blog</a>
        <a className="nav-contact" href={sectionHref('contacto')} onClick={closeMenu}>Hablemos <span>↗</span></a>
      </nav>
    </header>
  )
}

function SiteFooter() {
  return <footer className="site-footer"><div className="page-width footer-inner"><a className="brand" href="/"><Logo variant="negative" /></a><p>Architecture · Real Estate · Strategy · Business.<br />Un solo interlocutor del terreno al valor.</p><span className="footer-copy">nodoarqlab.com<br />© {new Date().getFullYear()} Nodo Arq Lab</span></div></footer>
}

function BlogArticlePage() {
  return <div className="blog-page">
    <section className="blog-cover" style={{ '--blog-cover': `url(${blogCover})` } as React.CSSProperties}>
      <div className="blog-cover-overlay"></div>
      <div className="page-width blog-cover-content">
        <p className="eyebrow eyebrow-light"><span></span> Nodo Journal · 01</p>
        <h1>Nodo Arq Lab:<br /><em>seis empresas,</em><br />una visión.</h1>
        <p className="blog-cover-dek">Arquitectura, urbanismo, construcción, estrategia y negocios inmobiliarios conectados bajo una misma visión.</p>
        <div className="blog-cover-meta"><span>01 diciembre 2026</span><span className="hero-line"></span><span>Arquitectura · Real Estate · Estrategia</span></div>
        <a className="text-link text-link-light blog-back-link" href="/blog">Volver al Blog <span>↗</span></a>
      </div>
    </section>

    <main className="blog-article page-width">
      <aside className="blog-article-aside"><span>En esta entrada</span><a href="#ecosistema-nodo">El ecosistema</a><a href="#seis-empresas">Seis empresas</a><a href="#metodo-nodo">The Nodo Method</a><a href="#dos-capacidades">Dos capacidades</a></aside>
      <article className="article-content">
        <p className="article-lead">El desarrollo de un proyecto inmobiliario va mucho más allá de diseñar y construir un edificio. Implica comprender el territorio, identificar oportunidades, analizar el mercado, estructurar inversiones y transformar ideas en proyectos capaces de generar valor.</p>
        <p>Bajo esta visión surge Nodo Arq Lab, una plataforma multidisciplinaria con sede en Ciudad de Panamá que integra la experiencia de seis empresas especializadas para abordar los desafíos del desarrollo urbano, arquitectónico e inmobiliario desde una perspectiva integral.</p>
        <blockquote>A More Intelligent Built World.<small>Un entorno construido más inteligente, donde el diseño, la estrategia, la tecnología y los negocios convergen para crear mejores proyectos.</small></blockquote>

        <section id="ecosistema-nodo"><p className="article-kicker">01 · La idea central</p><h2>¿Qué es Nodo Arq Lab?</h2><p>Nodo Arq Lab es un ecosistema empresarial que conecta distintas disciplinas y capacidades profesionales alrededor de un mismo objetivo: transformar oportunidades en proyectos con identidad, viabilidad y valor.</p><p>Cada empresa conserva su identidad, experiencia y especialidad, mientras Nodo articula sus capacidades para ofrecer soluciones integradas a propietarios de terrenos, desarrolladores, inversionistas, empresas e instituciones.</p><p>Desde la planificación de grandes extensiones territoriales hasta el diseño de una vivienda, la construcción de un edificio o el posicionamiento comercial de un desarrollo inmobiliario, Nodo propone una manera colaborativa de entender y desarrollar proyectos.</p></section>

        <section id="seis-empresas"><p className="article-kicker">02 · El ecosistema</p><h2>Las seis empresas que conforman Nodo Arq Lab</h2>
          <div className="company-essays">
            <article><span>01</span><h3>GU Gestión Urbana</h3><strong>Urbanismo y ordenamiento territorial</strong><p>Con más de 15 años de trayectoria en Panamá, GU Gestión Urbana es una firma especializada en planificación territorial, diseño urbano, arquitectura, estructuración de proyectos y gestión social.</p><p>Dirigida por la arquitecta urbanista Liliana Lopera Ramírez, cuenta con experiencia en proyectos públicos y privados de gran escala, trabajando con instituciones nacionales y organismos internacionales.</p><p className="article-note">Proyectos de referencia: Renovación Urbana de Curundú, Renovación Urbana de Colón, Altos de los Lagos, Green Valley, Centro de Convenciones del Occidente en Boquete y planes de ordenamiento territorial en Bocas del Toro, David y Dolega.</p><p>Su trayectoria incluye reconocimientos internacionales como los premios ENR Global Best Projects de 2014 y 2020. GU Gestión Urbana aporta a Nodo una visión estratégica del territorio, la ciudad y las comunidades.</p></article>
            <article><span>02</span><h3>Grupo Ideas Panamá</h3><strong>Arquitectura, urbanismo y diseño</strong><p>Grupo Ideas Panamá es una firma de arquitectura, urbanismo y diseño dirigida por el arquitecto y planificador urbano Gabriel Solano Lázaro.</p><p>Su práctica profesional integra la planificación territorial, el diseño arquitectónico, la normativa urbana y las oportunidades de desarrollo inmobiliario, incorporando metodologías BIM y herramientas tecnológicas especializadas.</p><p className="article-note">Proyectos de referencia: Hidden Beach Master Plan — 91 hectáreas; Playa Raya Master Plan — 125 hectáreas; Playa Escondida Master Plan — 97 hectáreas; Venao Point — 37 hectáreas; Master Plan Laguna de San Carlos; La Rosa de los Vientos y Nuevo Emperador Master Plan.</p><p>Bajo su filosofía «Todo empieza con una idea», Grupo Ideas aporta al ecosistema capacidades de planificación, diseño urbano, arquitectura y coordinación de propuestas.</p></article>
            <article><span>03</span><h3>AD architects – Sosa Barrera &amp; Associates</h3><strong>Arquitectura y diseño urbano</strong><p>Con más de 18 años de trayectoria en Panamá y más de 180 proyectos diseñados, AD architects desarrolla soluciones arquitectónicas en diferentes escalas y sectores.</p><p>Su experiencia comprende edificios residenciales, comerciales, corporativos, hoteleros, educativos, hospitalarios y desarrollos de uso mixto.</p><p className="article-note">Proyectos de referencia: Torre Delta, Torre Demetra, Torre Mondrian, Torre Shangri-La, Parque Urracá, SQ72 y Golden Beach, Amador.</p><p>La firma mantiene una alianza estratégica con Gómez Platero Arquitectura &amp; Urbanismo, organización con más de 200 profesionales y presencia en 13 países. AD architects incorpora al ecosistema experiencia arquitectónica, diseño multidisciplinario, metodología BIM y tecnologías de gemelos digitales.</p></article>
            <article><span>04</span><h3>URBANISTMO</h3><strong>Construcción, desarrollo y restauración</strong><p>URBANISTMO – Obras y Construcciones es una empresa panameña especializada en construcción, desarrollo inmobiliario, administración de proyectos y restauración arquitectónica.</p><p>Desde 2010 desarrolla proyectos residenciales, comerciales, corporativos y urbanísticos, integrando metodologías de planificación, dirección y control de obras. Una de sus principales áreas de experiencia es la restauración patrimonial, con más de 20 proyectos en el Casco Antiguo de Panamá.</p><p className="article-note">Referencias: PH Torre Delta, PH Mondrian, PH Torre Diadema, Casa Morales y Casa Catedral, Refugio del Valle y Galera Varela Hermanos.</p><p>En 2016 recibió el Premio Obras de Excelencia CAPAC por el proyecto Refugio del Valle. URBANISTMO aporta la capacidad de conectar el diseño con la ejecución material de los proyectos.</p></article>
            <article><span>05</span><h3>HYTTE</h3><strong>Vivienda industrializada e innovación constructiva</strong><p className="article-motto">Smart Design. Natural Living.</p><p>HYTTE propone una manera diferente de construir viviendas mediante sistemas arquitectónicos prefabricados que combinan diseño, eficiencia y procesos industrializados.</p><p>Sus soluciones incorporan estructuras de acero Magnelis, aislamiento térmico y materiales de bajo mantenimiento, con modelos adaptables a diferentes terrenos y necesidades.</p><p>Su catálogo comprende viviendas y cabañas desde aproximadamente 35 hasta 150 metros cuadrados, incluyendo alternativas para proyectos turísticos, residenciales y conjuntos de alojamiento para renta. Entre sus modelos destacan Tiny Cube, Cube, Duo y Duo Premium.</p><p>HYTTE aporta a Nodo innovación constructiva, eficiencia en los procesos de ejecución y nuevas alternativas para el desarrollo inmobiliario.</p></article>
            <article><span>06</span><h3>ad estudio</h3><strong>Comunicación y marketing inmobiliario</strong><p>Con más de 1,000 proyectos de comunicación inmobiliaria en 18 años, ad estudio es una agencia especializada en conectar los desarrollos inmobiliarios con sus mercados y potenciales compradores.</p><p>Fundada en Uruguay en 1995 y presente en Panamá desde 2005, integra estrategia, creatividad, tecnología y comunicación visual.</p><p className="article-note">Servicios: branding inmobiliario, estrategia de marketing y contenidos, visualización arquitectónica y renders, recorridos virtuales 360°, diseño web, campañas digitales, análisis de datos y automatización.</p><p>Entre sus proyectos de referencia se encuentran SQ72, Torre Yacht Club, Antigua Domingo, Torre Mondrian y Aire. Su participación en Nodo permite incorporar la identidad, el posicionamiento y la comunicación comercial desde las primeras etapas de un proyecto.</p></article>
          </div>
        </section>

        <section className="article-stats"><p className="article-kicker">03 · La experiencia acumulada</p><h2>Nodo Arq Lab en cifras</h2><div className="article-stat-grid"><div><strong>22,800</strong><span>hectáreas en cuatro planes de ordenamiento territorial</span></div><div><strong>3,817</strong><span>hectáreas en 31 proyectos de planificación urbana</span></div><div><strong>+380</strong><span>proyectos de arquitectura y urbanismo</span></div><div><strong>620,000</strong><span>m² de arquitectura diseñada</span></div><div><strong>9,672</strong><span>viviendas en urbanizaciones</span></div><div><strong>+1,000</strong><span>proyectos de comunicación inmobiliaria</span></div><div><strong>9</strong><span>premios y reconocimientos nacionales e internacionales</span></div></div><p className="article-closing">Estas cifras representan la trayectoria conjunta de las empresas que integran Nodo, construida a través de años de experiencia profesional y empresarial.</p></section>

        <section id="metodo-nodo"><p className="article-kicker">04 · La metodología</p><h2>The Nodo Method: del terreno a la creación de valor</h2><p>Nodo Arq Lab propone una metodología integrada que conecta seis etapas fundamentales del desarrollo de un proyecto.</p><div className="method-list"><div><span>01</span><h3>Discover <em>— Descubrir</em></h3><p>Comprender el contexto, el mercado, las características del activo y su potencial.</p></div><div><span>02</span><h3>Structure <em>— Estructurar</em></h3><p>Definir el producto inmobiliario, analizar su viabilidad y establecer un modelo de negocio.</p></div><div><span>03</span><h3>Design <em>— Diseñar</em></h3><p>Transformar la estrategia en arquitectura, espacios y experiencias con identidad.</p></div><div><span>04</span><h3>Optimize <em>— Optimizar</em></h3><p>Evaluar superficies, costos, ingeniería y eficiencia sin comprometer la calidad del diseño.</p></div><div><span>05</span><h3>Position <em>— Posicionar</em></h3><p>Construir una identidad, una estrategia comercial y una propuesta diferenciada para el mercado.</p></div><div><span>06</span><h3>Deliver <em>— Materializar</em></h3><p>Conectar aliados, capacidades comerciales y equipos de ejecución para llevar el proyecto a la realidad.</p></div></div><p>Esta metodología permite entender el desarrollo inmobiliario como un proceso integral, en el que las decisiones arquitectónicas, financieras, técnicas y comerciales se encuentran estrechamente relacionadas.</p></section>

        <section id="dos-capacidades" className="article-callout"><p className="article-kicker">05 · La propuesta</p><h2>Dos capacidades. <em>Una visión.</em></h2><div className="capacity-essays"><div><h3>Architecture — Design, Build &amp; Experience</h3><p>Arquitectura, planificación urbana, planes maestros, interiorismo, paisajismo, ingeniería de valor y coordinación técnica.</p></div><div><h3>Real Estate Structuring 360° — Analyze, Structure &amp; Create Value</h3><p>Análisis del mayor y mejor uso del suelo, estudios de mercado, definición de productos inmobiliarios, factibilidad, modelos de negocio, precios y estrategias de comercialización.</p></div></div><p>Ambas capacidades permiten abordar proyectos residenciales, hoteleros, turísticos, de uso mixto, regeneración urbana, bienestar y desarrollos especiales.</p><blockquote>Architecture designs the project. Structuring makes it work.<small>La arquitectura diseña el proyecto. La estructuración hace que funcione.</small></blockquote></section>

        <section className="article-ending"><p className="article-kicker">06 · Una visión compartida</p><h2>Construyendo el futuro desde la colaboración</h2><p>El futuro de nuestras ciudades y del desarrollo inmobiliario requiere profesionales capaces de trabajar más allá de los límites tradicionales de sus disciplinas.</p><p>Nodo Arq Lab representa una apuesta por la colaboración empresarial, la inteligencia colectiva y la integración de conocimientos especializados.</p><p className="article-final-line">Seis empresas. Diferentes especialidades. Una visión compartida.</p><p>Porque transformar el entorno construido no consiste únicamente en desarrollar nuevos espacios, sino en comprender cómo estos pueden generar valor para las personas, las ciudades y las inversiones.</p></section>

        <div className="article-share"><span>NODO ARQ LAB</span><span>Architecture · Real Estate · Strategy · Business</span></div>
      </article>
    </main>
    <section className="blog-next"><div className="page-width"><p className="article-kicker">Nodo Journal</p><h2>Ideas para transformar<br /><em>el entorno construido.</em></h2><a className="text-link" href="/#contacto">Hablemos de tu proyecto <span>↗</span></a></div></section>
  </div>
}

function HomePage() {
  const [formSent, setFormSent] = useState(false)
  return <main>
    <section id="inicio" className="hero" style={{ '--hero-image': `url(${heroImage})` } as React.CSSProperties}><div className="hero-overlay"></div><div className="hero-grid"></div><div className="hero-content page-width"><p className="eyebrow eyebrow-light"><span></span> Urbanismo · Arquitectura · Construcción</p><h1>Un solo<br /><em>interlocutor.</em></h1><p className="hero-subtitle">Del terreno al valor.<br className="desktop-only" /> Con identidad, viabilidad y propósito.</p><a className="text-link text-link-light" href="#nodo">Conoce el ecosistema <span>↓</span></a></div><div className="hero-footer page-width"><span>Ciudad de Panamá</span><span className="hero-line"></span><span>Seis empresas · Una visión integrada</span></div></section>
    <section id="nodo" className="intro section-pad page-width"><div className="section-kicker">01 <span>La idea central</span></div><div className="intro-grid"><h2>Seis especialidades.<br /><span>Un mismo punto de partida.</span></h2><div className="intro-copy"><p className="lead">Nodo Arq Lab es una plataforma multidisciplinaria que integra arquitectura, real estate, estrategia y negocio para transformar oportunidades en proyectos con identidad, viabilidad y valor.</p><p>Cada empresa conserva su especialidad, su equipo y su trayectoria. Nodo las coordina para que el cliente tenga un solo interlocutor: del territorio a la obra, de la estrategia a la ejecución.</p><a className="text-link" href="#capacidades">Ver nuestras capacidades <span>↗</span></a></div></div></section>
    <section className="metrics-band"><div className="page-width metrics-grid"><div className="metric"><strong>22,800</strong><span>hectáreas en 4 planes de ordenamiento territorial</span></div><div className="metric"><strong>3,817</strong><span>hectáreas en 31 proyectos de planificación urbana</span></div><div className="metric"><strong>9,672</strong><span>viviendas en urbanizaciones planificadas</span></div><div className="metric"><strong>+380</strong><span>proyectos de arquitectura y urbanismo</span></div></div></section>
    <section id="capacidades" className="capabilities section-pad page-width"><div className="section-kicker">02 <span>Lo que hacemos</span></div><div className="section-heading-row"><h2>Dos capacidades.<br /><span>Una visión.</span></h2><p>Architecture diseña el proyecto. Real Estate Structuring 360° hace que funcione. El ecosistema suma urbanismo, construcción, vivienda industrializada y comunicación para llevar cada oportunidad del terreno al valor.</p></div><div className="capability-grid">{capabilities.map(([number, title, text]) => <article className="capability-card" key={number}><span className="card-number">{number}</span><h3>{title}</h3><p>{text}</p><span className="card-arrow">↗</span></article>)}</div></section>
    <section className="process-section"><div className="page-width process-inner"><div className="process-heading"><div className="section-kicker section-kicker-dark">03 <span>El ciclo Nodo</span></div><h2>Una forma de<br /><em>trabajar juntos.</em></h2><p>El ciclo Nodo no es una ruta de venta. Es un sistema de colaboración: cada especialidad entra cuando aporta valor, las decisiones se coordinan y el aprendizaje vuelve al proyecto.</p></div><div className="process-list">{process.map(([number, title, text, team]) => <div className="process-item" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p><small className="process-team">{team}</small></div><b aria-hidden="true">↻</b></div>)}</div></div></section>
    <section id="ecosistema" className="ecosystem section-pad page-width"><div className="section-kicker">04 <span>Las empresas que forman Nodo</span></div><div className="section-heading-row ecosystem-heading"><h2>La especialidad de cada empresa.<br /><span>La fuerza de trabajar juntas.</span></h2><p>Seis equipos, una sola voz frente a cada proyecto. La experiencia se comparte; la responsabilidad también.</p></div><div className="company-grid">{companies.map((company, index) => <a className={`company-card ${index === 0 ? 'company-featured' : ''}`} href={`/empresas/${company.slug}`} key={company.name} aria-label={`Ver perfil de ${company.name}`}><div className="company-top"><span className="company-index">0{index + 1}</span><span className="company-mark">↗</span></div><p className="company-tag">{company.tag}</p><h3>{company.name}</h3><p className="company-description">{company.text}</p><span className="company-card-link">Ver perfil <span>↗</span></span></a>)}</div></section>
    <section id="experiencia" className="experience section-pad"><div className="page-width"><div className="section-kicker section-kicker-dark">05 <span>Experiencia y visión</span></div><div className="experience-header"><h2>Proyectos que<br /><em>dejan lugar.</em></h2><p>Desde una renovación urbana hasta una casa prefabricada. La experiencia de Nodo recorre diferentes escalas sin perder el rigor del detalle.</p></div><div className="experience-grid"><article className="project-card project-main"><div className="project-image urban-image" style={{ backgroundImage: `url(${urbanImage})` }}></div><div className="project-caption"><span>Diseño urbano</span><h3>Planificar para que la ciudad suceda.</h3><p>Planes maestros · renovación urbana · espacio público</p></div></article><article className="project-card project-side"><div className="project-image hytte-image" style={{ backgroundImage: `url(${hytteImage})` }}></div><div className="project-caption"><span>Vivienda industrializada</span><h3>Otra forma de habitar el territorio.</h3><p>Diseño · prefabricación · adaptación al terreno</p></div></article></div><div className="experience-foot"><span>Portafolio colectivo Nodo Arq Lab</span><a className="text-link text-link-light" href="#contacto">Conversemos sobre tu proyecto <span>↗</span></a></div></div></section>
    <section id="contacto" className="contact section-pad page-width"><div className="contact-copy"><div className="section-kicker">06 <span>El próximo nodo</span></div><h2>¿Dónde puede<br /><em>empezar</em> tu proyecto?</h2><p>Cuéntanos qué quieres planificar, diseñar o construir. Reunimos al equipo adecuado alrededor de una misma visión.</p><form className="contact-form" action={googleFormAction} method="POST" target="nodo-form-response" onSubmit={() => setFormSent(true)}><label>Nombre completo<input name={googleFormFieldIds.nombre} required autoComplete="name" /></label><label>Correo electrónico<input name={googleFormFieldIds.correo} type="email" required autoComplete="email" /></label><label>Teléfono / WhatsApp<input name={googleFormFieldIds.telefono} required autoComplete="tel" /></label><label>Empresa<input name={googleFormFieldIds.empresa} autoComplete="organization" /></label><label>Tipo de proyecto<input name={googleFormFieldIds.proyecto} required placeholder="Ej. arquitectura, urbanismo, real estate" /></label><label>Mensaje<textarea name={googleFormFieldIds.mensaje} required rows={4}></textarea></label><button className="button button-dark" type="submit">{formSent ? 'Enviado — gracias' : 'Enviar mensaje'} <span>↗</span></button>{formSent && <p className="form-success" role="status">Recibimos tus datos. El equipo de Nodo se pondrá en contacto contigo.</p>}</form><iframe name="nodo-form-response" title="Confirmación de envío" className="form-response-frame" tabIndex={-1}></iframe><div className="contact-alternatives"><a className="text-link" href="mailto:marketing@nodoarqlab.com">Escribir por correo <span>↗</span></a><a className="text-link contact-whatsapp" href="https://wa.me/50769811252?text=Hola%20Nodo%20Arq%20Lab%2C%20quiero%20conversar%20sobre%20un%20proyecto." target="_blank" rel="noreferrer">Escribir por WhatsApp <span>↗</span></a></div></div><div className="contact-details"><div className="contact-detail"><span>Visítanos</span><p>Calle Narciso Garay, Casa #3<br />Altos del Golf, Corregimiento de San Francisco<br />Distrito de Panamá, Ciudad de Panamá</p></div><div className="contact-detail"><span>Conversemos</span><a href="tel:+50769811252">+507 6981-1252</a><a href="https://wa.me/50769811252" target="_blank" rel="noreferrer">WhatsApp directo ↗</a><a href="mailto:marketing@nodoarqlab.com">marketing@nodoarqlab.com</a></div><div className="contact-detail"><span>Una sola voz</span><p>Urbanismo · Arquitectura<br />Construcción · Industrialización<br />Comunicación de proyectos</p></div></div></section>
  </main>
}

function BlogPage() {
  return <div className="blog-page blog-index-page">
    <section className="blog-index-hero">
      <div className="page-width blog-index-heading">
        <p className="article-kicker">Nodo Journal · Ideas, territorio y valor</p>
        <h1>El pensamiento detrás<br /><em>del entorno construido.</em></h1>
        <p>Una mirada a los proyectos, métodos y conversaciones que conectan arquitectura, urbanismo, real estate y estrategia.</p>
      </div>
    </section>
    <main className="page-width blog-index-main">
      <p className="section-kicker">01 <span>Entrada destacada</span></p>
      <article className="featured-blog-card">
        <div className="featured-blog-image" style={{ backgroundImage: `url(${blogCover})` }}></div>
        <div className="featured-blog-copy">
          <p className="article-kicker">Nodo Journal · 01 · 01 diciembre 2026</p>
          <h2>Nodo Arq Lab:<br /><em>seis empresas,</em><br />una visión.</h2>
          <p className="featured-blog-excerpt">El desarrollo de un proyecto inmobiliario va mucho más allá de diseñar y construir un edificio. Implica comprender el territorio, identificar oportunidades, analizar el mercado, estructurar inversiones y transformar ideas en proyectos capaces de generar valor.</p>
          <p className="featured-blog-description">Conoce el ecosistema multidisciplinario de Nodo Arq Lab y la experiencia de GU Gestión Urbana, Grupo Ideas Panamá, AD architects, URBANISTMO, HYTTE y ad estudio.</p>
          <a className="text-link" href="/blog/nodo-arq-lab-seis-empresas">Leer entrada completa <span>↗</span></a>
        </div>
      </article>
      <div className="blog-index-divider"><p className="section-kicker">02 <span>Más entradas</span></p><span>Próximamente</span></div>
      <section className="blog-card-grid" aria-label="Entradas del Blog">
        <article className="blog-card blog-card-current">
          <div className="blog-card-image" style={{ backgroundImage: `url(${blogCover})` }}></div>
          <div className="blog-card-copy"><p className="article-kicker">Arquitectura · Real Estate</p><h3>Nodo Arq Lab:<br /><em>seis empresas, una visión.</em></h3><p>La plataforma que conecta disciplinas y capacidades para transformar oportunidades en proyectos con identidad, viabilidad y valor.</p><a className="text-link" href="/blog/nodo-arq-lab-seis-empresas">Abrir entrada <span>↗</span></a></div>
        </article>
        <article className="blog-card blog-card-placeholder"><div className="blog-card-placeholder-mark">02</div><div><p className="article-kicker">Próximamente</p><h3>Conversaciones<br /><em>del Nodo.</em></h3><p>Nuevas ideas sobre ciudad, diseño, inversión y el futuro del entorno construido.</p></div></article>
        <article className="blog-card blog-card-placeholder"><div className="blog-card-placeholder-mark">03</div><div><p className="article-kicker">Próximamente</p><h3>Del territorio<br /><em>al valor.</em></h3><p>Notas, casos y aprendizajes del trabajo colectivo de Nodo Arq Lab.</p></div></article>
      </section>
    </main>
    <section className="blog-next"><div className="page-width"><p className="article-kicker">Nodo Journal</p><h2>Ideas para transformar<br /><em>el entorno construido.</em></h2><a className="text-link" href="/#contacto">Hablemos de tu proyecto <span>↗</span></a></div></section>
  </div>
}

function CompanyProfilePage({ company }: { company: typeof companies[number] }) {
  const companyIndex = companies.findIndex((item) => item.slug === company.slug) + 1
  return <div className="company-profile-page">
    <section className="company-profile-hero">
      <div className="page-width company-profile-hero-inner">
        <p className="eyebrow eyebrow-light"><span></span> Nodo Ecosistema · 0{companyIndex}</p>
        <h1>{company.name}</h1>
        <p className="company-profile-tag">{company.tag}</p>
        <a className="text-link text-link-light" href="/#ecosistema">Volver al ecosistema <span>↗</span></a>
      </div>
    </section>
    <main className="page-width company-profile-main">
      <div className="section-kicker">Perfil de empresa <span>Una especialidad dentro de una visión compartida</span></div>
      <div className="company-profile-intro"><h2>{company.role}</h2><p>{company.profileIntro}</p></div>
      <div className="company-profile-grid">
        <article><p className="company-profile-lead">{company.profileBody}</p><p>Nodo Arq Lab articula esta capacidad con las demás empresas del ecosistema para ofrecer una conversación integrada, desde el análisis inicial hasta la materialización y comunicación del proyecto.</p></article>
        <aside><div><span>Especialidad</span><strong>{company.role}</strong></div><div><span>Servicios</span><ul>{company.services.map((service) => <li key={service}>{service}</li>)}</ul></div></aside>
      </div>
      <section className="company-profile-references"><p className="article-kicker">Experiencia seleccionada</p><h2>Referencias</h2><p>{company.references}</p></section>
      <div className="company-profile-cta"><p>¿Quieres conversar sobre un proyecto?</p><a className="button button-dark" href="/#contacto">Hablemos con Nodo <span>↗</span></a></div>
    </main>
  </div>
}

function App() {
  const isBlogArticle = window.location.pathname === '/blog/nodo-arq-lab-seis-empresas' || window.location.pathname === '/blog/nodo-arq-lab-seis-empresas/'
  const isBlog = isBlogArticle || window.location.pathname === '/blog' || window.location.pathname === '/blog/'
  const companySlug = window.location.pathname.match(/^\/empresas\/([^/]+)\/?$/)?.[1]
  const company = companies.find((item) => item.slug === companySlug)
  const isCompanyProfile = Boolean(companySlug)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(isBlog || isCompanyProfile)
  useEffect(() => {
    window.scrollTo(0, 0)
    const onScroll = () => setScrolled(window.scrollY > 32 || isBlog || isCompanyProfile)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [isBlog, isCompanyProfile])
  useEffect(() => {
    updateSeoMetadata(window.location.pathname)
  }, [isBlogArticle, isBlog, isCompanyProfile, company?.slug])
  return <div className={`site-shell ${isBlog ? 'blog-shell' : ''}`}><SiteHeader isBlog={isBlog} isInnerPage={isCompanyProfile} menuOpen={menuOpen} setMenuOpen={setMenuOpen} scrolled={scrolled} />{isBlogArticle ? <BlogArticlePage /> : isBlog ? <BlogPage /> : isCompanyProfile && company ? <CompanyProfilePage company={company} /> : <HomePage />}<SiteFooter /></div>
}

createRoot(document.getElementById('root')!).render(<App />)
