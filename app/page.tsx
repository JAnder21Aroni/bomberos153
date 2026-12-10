const services = [
  { number: "01", title: "Atención de emergencias", text: "Respuesta rápida y coordinada ante incendios, rescates y eventos críticos." },
  { number: "02", title: "Prevención", text: "Educación comunitaria y revisiones para reducir riesgos antes de que ocurran." },
  { number: "03", title: "Rescate", text: "Operaciones profesionales en accidentes y situaciones de alto riesgo." },
];

export default function Home() {
  return (
    <main className="site-shell" id="top">
      <header className="topbar">
        <div className="topbar-inner">
          <span>Servicio las 24 horas</span>
          <a href="tel:911">Emergencias <strong>911</strong></a>
        </div>
      </header>

      <nav className="nav" aria-label="Navegación principal">
        <a className="brand" href="#top" aria-label="Inicio">
          <span className="brand-mark" aria-hidden="true"><i /><b /></span>
          <span className="brand-copy"><strong>Cuerpo de Bomberos</strong><small>Protección · Servicio · Honor</small></span>
        </a>
        <div className="nav-links">
          <a href="#institucion">Institución</a>
          <a href="#servicios">Servicios</a>
          <a href="#contacto">Contacto</a>
        </div>
        <a className="emergency-button" href="tel:911"><span>Emergencia</span><strong>911</strong></a>
      </nav>

      <section className="hero" id="institucion">
        <div className="hero-content">
          <p className="eyebrow"><span /> Siempre listos para servir</p>
          <h1>Coraje al <em>servicio</em> de nuestra comunidad.</h1>
          <p className="hero-text">
            Protegemos vidas, hogares y patrimonio con profesionalismo,
            capacitación y compromiso permanente.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#servicios">Conocer servicios</a>
            <a className="outline-action" href="#contacto">Contáctanos</a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Escudo institucional">
          <div className="flare flare-one" />
          <div className="flare flare-two" />
          <div className="shield">
            <span className="shield-kicker">CB</span>
            <div className="shield-cross"><i /><b /></div>
            <strong>VALOR</strong>
            <small>SERVICIO · LEALTAD</small>
          </div>
          <div className="ready-badge"><span>Listos</span><strong>24/7</strong></div>
        </div>
      </section>

      <section className="stats" aria-label="Datos institucionales">
        <article><strong>24/7</strong><span>Guardia permanente</span></article>
        <article><strong>100%</strong><span>Compromiso comunitario</span></article>
        <article><strong>+Equipo</strong><span>Personal capacitado</span></article>
      </section>

      <section className="services" id="servicios">
        <div className="section-heading">
          <div><p className="eyebrow"><span /> Nuestra misión</p><h2>Servicios que protegen</h2></div>
          <p>Atención profesional para prevenir riesgos y responder cuando cada segundo cuenta.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article key={service.number}>
              <span className="service-number">{service.number}</span>
              <div className="service-icon" aria-hidden="true"><i /></div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href="#contacto">Más información <b>→</b></a>
            </article>
          ))}
        </div>
      </section>

      <section className="community" id="contacto">
        <div>
          <p className="eyebrow light"><span /> Juntos estamos preparados</p>
          <h2>La prevención comienza con todos.</h2>
        </div>
        <div className="community-actions">
          <p>Solicita información sobre charlas, capacitación y actividades comunitarias.</p>
          <a href="mailto:contacto@bomberos.example">Solicitar información</a>
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark" aria-hidden="true"><i /><b /></span>
          <span className="brand-copy"><strong>Cuerpo de Bomberos</strong><small>Protección · Servicio · Honor</small></span>
        </a>
        <p>Información institucional de referencia. Reemplaza los datos de contacto antes de publicar.</p>
      </footer>
    </main>
  );
}
