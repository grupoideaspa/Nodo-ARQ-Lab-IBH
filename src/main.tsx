import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { googleFormAction, googleFormFieldIds } from './googleFormConfig'

const heroImage = '/images/hero.webp'
const urbanImage = '/images/urban.webp'
const hytteImage = '/images/hytte.webp'

const companies = [
  { name: 'GU Gestión Urbana', tag: 'Urbanismo · Ordenamiento territorial · Gestión', text: 'Planifica el territorio, estructura proyectos y articula la gestión social e institucional para que cada decisión tenga escala y viabilidad.' },
  { name: 'Grupo Ideas', tag: 'Arquitectura · Diseño · Urbanismo', text: 'Diseña planes maestros, proyectos urbanos, arquitectura residencial, comercial e interiorismo adaptados al clima y la cultura de Panamá.' },
  { name: 'AD architects', tag: 'Arquitectura · Diseño urbano · BIM', text: 'Más de 18 años y más de 180 proyectos en programas residenciales, corporativos, comerciales, educativos y de uso mixto.' },
  { name: 'URBANISTMO', tag: 'Construcción · Desarrollo · Restauración', text: 'Convierte la visión en obra con experiencia en construcción, desarrollo inmobiliario, reformas y restauración en el Casco Antiguo.' },
  { name: 'HYTTE', tag: 'Vivienda prefabricada · Smart design', text: 'Casas y cabañas industrializadas que combinan estructura de acero, eficiencia térmica y una forma más clara de construir.' },
  { name: 'ad estudio', tag: 'Comunicación · Visualización · Real estate', text: 'Traduce proyectos complejos en presentaciones, renders, campañas y herramientas de comunicación que ayudan a decidir.' },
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
  ['01', 'Discover', 'Contexto, mercado y oportunidad: entendemos el activo y su verdadero potencial.'],
  ['02', 'Structure', 'Producto, números y modelo de negocio: convertimos la oportunidad en un proyecto viable.'],
  ['03', 'Design', 'Concepto, arquitectura y experiencia: creamos con identidad y propósito.'],
  ['04', 'Optimize', 'm², costos, ingeniería y valor: buscamos eficiencia sin sacrificar diseño.'],
  ['05', 'Position', 'Marca, relato, precio y mercado: construimos una propuesta relevante y diferenciada.'],
  ['06', 'Deliver', 'Aliados, ventas y ejecución: conectamos las capacidades para llevarla al mercado.'],
]

function Logo({ variant = 'negative' }: { variant?: 'positive' | 'negative' }) {
  return <img className="official-logo" src={variant === 'negative' ? '/images/nodo-logo-negative-transparent.png' : '/images/nodo-logo-positive-transparent.png'} alt="Nodo Arq Lab" />
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [formSent, setFormSent] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className={`site-header ${scrolled ? 'header-scrolled' : ''}`}>
        <a className="brand" href="#inicio" onClick={closeMenu} aria-label="Nodo Arq Lab, inicio">
          <Logo variant="negative" />
        </a>
        <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú" aria-expanded={menuOpen}>
          <span></span><span></span>
        </button>
        <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`}>
          <a href="#nodo" onClick={closeMenu}>El nodo</a>
          <a href="#capacidades" onClick={closeMenu}>Capacidades</a>
          <a href="#ecosistema" onClick={closeMenu}>Ecosistema</a>
          <a href="#experiencia" onClick={closeMenu}>Experiencia</a>
          <a className="nav-contact" href="#contacto" onClick={closeMenu}>Hablemos <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section id="inicio" className="hero" style={{ '--hero-image': `url(${heroImage})` } as React.CSSProperties}>
          <div className="hero-overlay"></div>
          <div className="hero-grid"></div>
          <div className="hero-content page-width">
            <p className="eyebrow eyebrow-light"><span></span> Urbanismo · Arquitectura · Construcción</p>
            <h1>Un solo<br /><em>interlocutor.</em></h1>
            <p className="hero-subtitle">Del terreno al valor.<br className="desktop-only" /> Con identidad, viabilidad y propósito.</p>
            <a className="text-link text-link-light" href="#nodo">Conoce el ecosistema <span>↓</span></a>
          </div>
          <div className="hero-footer page-width">
            <span>Ciudad de Panamá</span><span className="hero-line"></span><span>Seis empresas · Una visión integrada</span>
          </div>
        </section>

        <section id="nodo" className="intro section-pad page-width">
          <div className="section-kicker">01 <span>La idea central</span></div>
          <div className="intro-grid">
            <h2>Seis especialidades.<br /><span>Un mismo punto de partida.</span></h2>
            <div className="intro-copy">
              <p className="lead">Nodo Arq Lab es una plataforma multidisciplinaria que integra arquitectura, real estate, estrategia y negocio para transformar oportunidades en proyectos con identidad, viabilidad y valor.</p>
              <p>Cada empresa conserva su especialidad, su equipo y su trayectoria. Nodo las coordina para que el cliente tenga un solo interlocutor: del territorio a la obra, de la estrategia a la ejecución.</p>
              <a className="text-link" href="#capacidades">Ver nuestras capacidades <span>↗</span></a>
            </div>
          </div>
        </section>

        <section className="metrics-band">
          <div className="page-width metrics-grid">
            <div className="metric"><strong>22,800</strong><span>hectáreas en 4 planes de ordenamiento territorial</span></div>
            <div className="metric"><strong>3,817</strong><span>hectáreas en 31 proyectos de planificación urbana</span></div>
            <div className="metric"><strong>9,672</strong><span>viviendas en urbanizaciones planificadas</span></div>
            <div className="metric"><strong>+380</strong><span>proyectos de arquitectura y urbanismo</span></div>
          </div>
        </section>

        <section id="capacidades" className="capabilities section-pad page-width">
          <div className="section-kicker">02 <span>Lo que hacemos</span></div>
          <div className="section-heading-row">
            <h2>Dos capacidades.<br /><span>Una visión.</span></h2>
            <p>Architecture diseña el proyecto. Real Estate Structuring 360° hace que funcione. El ecosistema suma urbanismo, construcción, vivienda industrializada y comunicación para llevar cada oportunidad del terreno al valor.</p>
          </div>
          <div className="capability-grid">
            {capabilities.map(([number, title, text]) => <article className="capability-card" key={number}><span className="card-number">{number}</span><h3>{title}</h3><p>{text}</p><span className="card-arrow">↗</span></article>)}
          </div>
        </section>

        <section className="process-section">
          <div className="page-width process-inner">
            <div className="process-heading"><div className="section-kicker section-kicker-dark">03 <span>El ciclo Nodo</span></div><h2>Del terreno<br /><em>al valor.</em></h2><p>The NODO Method conecta contexto, estrategia, diseño, eficiencia, posicionamiento y ejecución bajo una misma conversación.</p></div>
            <div className="process-list">
              {process.map(([number, title, text]) => <div className="process-item" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><b>↗</b></div>)}
            </div>
          </div>
        </section>

        <section id="ecosistema" className="ecosystem section-pad page-width">
          <div className="section-kicker">04 <span>Las empresas que forman Nodo</span></div>
          <div className="section-heading-row ecosystem-heading"><h2>La especialidad de cada empresa.<br /><span>La fuerza de trabajar juntas.</span></h2><p>Seis equipos, una sola voz frente a cada proyecto. La experiencia se comparte; la responsabilidad también.</p></div>
          <div className="company-grid">
            {companies.map((company, index) => <article className={`company-card ${index === 0 ? 'company-featured' : ''}`} key={company.name}><div className="company-top"><span className="company-index">0{index + 1}</span><span className="company-mark">↗</span></div><p className="company-tag">{company.tag}</p><h3>{company.name}</h3><p>{company.text}</p></article>)}
          </div>
        </section>

        <section id="experiencia" className="experience section-pad">
          <div className="page-width">
            <div className="section-kicker section-kicker-dark">05 <span>Experiencia y visión</span></div>
            <div className="experience-header"><h2>Proyectos que<br /><em>dejan lugar.</em></h2><p>Desde una renovación urbana hasta una casa prefabricada. La experiencia de Nodo recorre diferentes escalas sin perder el rigor del detalle.</p></div>
            <div className="experience-grid">
              <article className="project-card project-main"><div className="project-image urban-image" style={{ backgroundImage: `url(${urbanImage})` }}></div><div className="project-caption"><span>Diseño urbano</span><h3>Planificar para que la ciudad suceda.</h3><p>Planes maestros · renovación urbana · espacio público</p></div></article>
              <article className="project-card project-side"><div className="project-image hytte-image" style={{ backgroundImage: `url(${hytteImage})` }}></div><div className="project-caption"><span>Vivienda industrializada</span><h3>Otra forma de habitar el territorio.</h3><p>Diseño · prefabricación · adaptación al terreno</p></div></article>
            </div>
            <div className="experience-foot"><span>Portafolio colectivo Nodo Arq Lab</span><a className="text-link text-link-light" href="#contacto">Conversemos sobre tu proyecto <span>↗</span></a></div>
          </div>
        </section>

        <section id="contacto" className="contact section-pad page-width">
          <div className="contact-copy"><div className="section-kicker">06 <span>El próximo nodo</span></div><h2>¿Dónde puede<br /><em>empezar</em> tu proyecto?</h2><p>Cuéntanos qué quieres planificar, diseñar o construir. Reunimos al equipo adecuado alrededor de una misma visión.</p><form className="contact-form" action={googleFormAction} method="POST" target="nodo-form-response" onSubmit={() => setFormSent(true)}><label>Nombre completo<input name={googleFormFieldIds.nombre} required autoComplete="name" /></label><label>Correo electrónico<input name={googleFormFieldIds.correo} type="email" required autoComplete="email" /></label><label>Teléfono / WhatsApp<input name={googleFormFieldIds.telefono} required autoComplete="tel" /></label><label>Empresa<input name={googleFormFieldIds.empresa} autoComplete="organization" /></label><label>Tipo de proyecto<input name={googleFormFieldIds.proyecto} required placeholder="Ej. arquitectura, urbanismo, real estate" /></label><label>Mensaje<textarea name={googleFormFieldIds.mensaje} required rows={4}></textarea></label><button className="button button-dark" type="submit">{formSent ? 'Enviado — gracias' : 'Enviar mensaje'} <span>↗</span></button>{formSent && <p className="form-success" role="status">Recibimos tus datos. El equipo de Nodo se pondrá en contacto contigo.</p>}</form><iframe name="nodo-form-response" title="Confirmación de envío" className="form-response-frame" tabIndex={-1}></iframe><div className="contact-alternatives"><a className="text-link" href="mailto:info@grupoideaspanama.com">Escribir por correo <span>↗</span></a><a className="text-link contact-whatsapp" href="https://wa.me/50769811252?text=Hola%20Nodo%20Arq%20Lab%2C%20quiero%20conversar%20sobre%20un%20proyecto." target="_blank" rel="noreferrer">Escribir por WhatsApp <span>↗</span></a></div></div>
          <div className="contact-details"><div className="contact-detail"><span>Visítanos</span><p>Calle Narciso Garay, Casa #3<br />Altos del Golf, Corregimiento de San Francisco<br />Distrito de Panamá, Ciudad de Panamá</p></div><div className="contact-detail"><span>Conversemos</span><a href="tel:+50769811252">+507 6981-1252</a><a href="https://wa.me/50769811252" target="_blank" rel="noreferrer">WhatsApp directo ↗</a><a href="mailto:info@grupoideaspanama.com">info@grupoideaspanama.com</a></div><div className="contact-detail"><span>Una sola voz</span><p>Urbanismo · Arquitectura<br />Construcción · Industrialización<br />Comunicación de proyectos</p></div></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-inner"><a className="brand" href="#inicio"><Logo variant="negative" /></a><p>Architecture · Real Estate · Strategy · Business.<br />Un solo interlocutor del terreno al valor.</p><span className="footer-copy">© {new Date().getFullYear()} Nodo Arq Lab</span></div>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
