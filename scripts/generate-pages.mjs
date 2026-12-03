import fs from 'node:fs';

const TREATMENTS = [
  {
    file: 'cirugia-oral-implantologia.html',
    short: 'Implantes y Cirugía Oral',
    title: 'Cirugía Oral e Implantología',
    summary: 'Implantes osteointegrados planificados por TAC 3D, regeneración ósea guiada y prótesis fija en las primeras 24 horas en casos con compromiso estético.',
    lead: 'Reponemos dientes perdidos con planificación tomográfica 3D, cirugía guiada de alta precisión y carga estética en 24 horas.',
    body: `
      <h2>Soluciones definitivas con planificación 3D</h2>
      <p>En <strong>Clínica Dental Díaz Fonseca</strong> abordamos el tratamiento de patologías dentarias, óseas y mucosas de la cavidad oral combinando experiencia clínica de más de 30 años con diagnóstico digital tridimensional.</p>
      <ul>
        <li><strong>Técnica de regeneración ósea guiada:</strong> formación de nuevo hueso para el relleno de defectos óseos mediante biomateriales inductores de la regeneración.</li>
        <li><strong>Implantes osteointegrados:</strong> el tratamiento de elección para sustituir uno o más dientes ausentes. Planificamos cada caso mediante un estudio tomográfico previo (TAC 3D) del maxilar que, tratado con software, nos proporciona una guía de precisión para la colocación exacta del implante.</li>
        <li><strong>Prótesis en las primeras 24 horas:</strong> en los casos con compromiso estético, realizamos la reposición mediante una prótesis atornillada sobre los implantes en las primeras 24 horas.</li>
      </ul>
      <div class="video-embed">
        <iframe src="https://www.youtube.com/embed/In_pibuIu_E?rel=0" title="Vídeo de cirugía oral e implantología" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
    `,
  },
  {
    file: 'ortodoncia.html',
    short: 'Ortodoncia',
    title: 'Ortodoncia en Oviedo',
    summary: 'Ortodoncia invisible, brackets de autoligado y brackets estéticos para alinear tu sonrisa y mejorar la función masticatoria.',
    lead: 'Corregimos la alineación y la posición dentaria para lograr una sonrisa armónica, funcional y duradera en adultos y niños.',
    body: `
      <h2>Funcionalidad, estética y salud a largo plazo</h2>
      <p>La corrección de la mala alineación y la mala posición dentaria mediante <strong>ortodoncia</strong> es aconsejable para evitar el progresivo deterioro de los dientes y prolongar su mantenimiento y estado de salud en el tiempo.</p>
      <p>Con el tratamiento de ortodoncia no solo consigues una sonrisa estéticamente bonita, sino una mejor funcionalidad de tu dentición y una imagen facial más armoniosa y equilibrada.</p>
      <h2>Sistemas de ortodoncia que utilizamos</h2>
      <ul>
        <li><strong>Ortodoncia invisible:</strong> alineadores transparentes, discretos y cómodos.</li>
        <li><strong>Brackets de autoligado:</strong> tecnología de baja fricción para movimientos eficientes.</li>
        <li><strong>Brackets estéticos:</strong> máxima discreción con la eficacia de la ortodoncia fija.</li>
      </ul>
      <div class="split-grid" style="gap:20px;margin:24px 0;">
        <div class="article-media" style="margin:0;"><img src="/assets/brackets-transparentes.png" alt="Brackets transparentes estéticos" /></div>
        <div class="article-media" style="margin:0;"><img src="/assets/ortodoncia2.jpeg" alt="Tratamiento de ortodoncia" /></div>
      </div>
      <div class="article-media"><img src="/assets/ortodoncia.png" alt="Opciones de ortodoncia en Clínica Dental Díaz Fonseca" /></div>
    `,
  },
  {
    file: 'radiografia-TAC-3D.html',
    short: 'Radiografía / TAC 3D',
    title: 'Radiografía y TAC Diagnóstico 3D',
    summary: 'Escáner 3D propio en clínica: exploración en 14 segundos, mínima dosis de radiación (29 µSv) y exactitud métrica sin distorsión.',
    lead: 'Tecnología de diagnóstico tridimensional en nuestra propia clínica en Oviedo, sin desplazarte a otros centros.',
    body: `
      <h2>Diagnóstico 3D de alta precisión y mínima radiación</h2>
      <p>En <strong>Clínica Dental Díaz Fonseca</strong> contamos con equipos de radiología dental 3D de última generación para obtener diagnósticos inmediatos y planificar cada tratamiento con máxima seguridad.</p>
      <ul>
        <li>Visualización completa en <strong>3 dimensiones</strong> con gran resolución de imagen.</li>
        <li>Tiempo de exposición de solo <strong>14 segundos</strong>.</li>
        <li>Mínima dosis de irradiación (<strong>29 microSv</strong>).</li>
        <li>Exactitud métrica real, <strong>sin distorsión</strong>.</li>
      </ul>
      <h2>Aplicaciones clínicas</h2>
      <ul>
        <li><strong>Diagnóstico</strong> preciso de patologías maxilares.</li>
        <li><strong>Cirugía oral e implantología:</strong> cirugía guiada, mediciones exactas, protección de estructuras vecinas y selección del implante ideal.</li>
        <li><strong>Endodoncia y periodoncia.</strong></li>
        <li><strong>Ortodoncia, ortopantomografía y telerradiografía.</strong></li>
      </ul>
      <div class="article-media"><img src="/assets/tac3d.jpg" alt="Diagnóstico con Radiografía TAC 3D" /></div>
    `,
  },
  {
    file: 'periodoncia.html',
    short: 'Periodoncia',
    title: 'Periodoncia y Salud de las Encías',
    summary: 'Prevención, diagnóstico precoz y tratamiento conservador (RAR) de la enfermedad periodontal para conservar tus dientes.',
    lead: 'La primera condición para una boca sana y bonita son unas encías sanas. Frenamos la enfermedad periodontal a tiempo.',
    body: `
      <h2>Cuidado integral de las encías y tejidos de soporte</h2>
      <p>La <strong>periodoncia</strong> se encarga de la prevención y el tratamiento de las enfermedades periodontales que afectan a las encías y a los tejidos que rodean al diente. Los primeros signos de alerta son encías inflamadas y sangrado al cepillarse; si progresa sin tratamiento, los dientes pueden adquirir movilidad o separarse hasta llegar a perderse.</p>
      <p>El <strong>diagnóstico precoz</strong> es fundamental porque permite revertir o estabilizar el problema de forma conservadora.</p>
      <h2>Nuestro protocolo periodontal</h2>
      <p>Tras el diagnóstico y valoración detallada, aplicamos el tratamiento conservador (raspado y alisado radicular — RAR) seguido de un plan de mantenimientos periódicos personalizados y pautas de higiene en casa supervisadas por el equipo de <strong>Clínica Dental Díaz Fonseca</strong>.</p>
      <div class="article-media"><img src="/assets/periodoncia.png" alt="Tratamiento de periodoncia" /></div>
    `,
  },
  {
    file: 'odontologia-restauradora-y-estetica.html',
    short: 'Restauradora y Estética',
    title: 'Odontología Restauradora y Estética',
    summary: 'Tratamientos conservadores mínimamente invasivos con materiales estéticos para restaurar y perfeccionar tu sonrisa.',
    lead: 'Conservamos al máximo la estructura natural de tus dientes con materiales estéticos de alta calidad.',
    body: `
      <h2>Odontología conservadora y estética natural</h2>
      <ul>
        <li><strong>Tratamiento conservador:</strong> mantenimiento de los dientes con procedimientos mínimamente invasivos mediante restauraciones con materiales estéticos de última generación.</li>
        <li><strong>Tratamientos estéticos:</strong> soluciones personalizadas orientadas a mejorar la armonía, el color y la naturalidad de tu sonrisa.</li>
      </ul>
      <div class="article-media"><img src="/assets/sonrisa.jpg" alt="Odontología restauradora y estética dental" /></div>
    `,
  },
  {
    file: 'endodoncia.html',
    short: 'Endodoncia',
    title: 'Endodoncia',
    summary: 'Endodoncia rotatoria y sellado tridimensional con materiales termoplásticos para salvar el diente natural y su función.',
    lead: 'Conservamos tus piezas dentales naturales mediante técnicas de endodoncia rotatoria y sellado termoplástico tridimensional.',
    body: `
      <h2>Salva tu diente natural</h2>
      <p>La <strong>endodoncia</strong> trata las afectaciones pulpares con el objetivo de mantener el diente y su función masticatoria. Las bacterias suelen alcanzar la pulpa (“nervio dental”) a través de caries profundas o fracturas dentarias, provocando inflamación o infección.</p>
      <p>En <strong>Clínica Dental Díaz Fonseca</strong> realizamos el tratamiento de los conductos radiculares mediante <strong>endodoncia rotatoria</strong> y posterior <strong>sellado tridimensional con materiales termoplásticos</strong>, garantizando la desinfección y conservación del diente a largo plazo.</p>
      <div class="article-media"><img src="/assets/endodoncia.jpg" alt="Tratamiento de endodoncia" /></div>
    `,
  },
  {
    file: 'rehabilitacion-oral.html',
    short: 'Rehabilitación Oral',
    title: 'Rehabilitación Oral',
    summary: 'Devolvemos función, estética y armonía oclusal mediante prótesis dentales e implantología tras la pérdida de piezas.',
    lead: 'Planes multidisciplinares a medida para devolver la estética, la oclusión y la comodidad al masticar.',
    body: `
      <h2>Recupera la función y la armonía de tu boca</h2>
      <p>La <strong>rehabilitación oral</strong> es la disciplina encargada de restaurar la función, la estética y la armonía oral mediante prótesis dentales tras la pérdida de dientes, buscando siempre una oclusión equilibrada y cómoda.</p>
      <p>Todo comienza con un diagnóstico exhaustivo para diseñar un plan de tratamiento individualizado. En casos complejos coordinamos técnicas de periodoncia, odontología restauradora, endodoncia, ortodoncia e implantología moderna dentro de nuestra propia clínica.</p>
      <div class="article-media"><img src="/assets/rehabilitacion-oral.jpg" alt="Rehabilitación oral y prótesis dentales" /></div>
    `,
  },
  {
    file: 'odontopediatria-y-prevencion.html',
    short: 'Odontopediatría',
    title: 'Odontopediatría y Prevención',
    summary: 'Atención dental infantil cercana y sin miedos, con medidas preventivas y revisiones cada 6 meses desde los 4 años.',
    lead: 'Cuidamos la salud bucodental de los más pequeños en un entorno amigable para crear hábitos sanos desde la infancia.',
    body: `
      <h2>Prevención desde la infancia</h2>
      <p>En <strong>Clínica Dental Díaz Fonseca</strong> establecemos de forma individualizada medidas preventivas —hábitos de higiene, pautas dietéticas y protocolos en consulta— orientadas a evitar o minimizar la aparición de patologías bucodentales.</p>
      <p>Los niños precisan una atención especial. Nuestro equipo trabaja para que cada visita sea una experiencia amigable, tranquila y positiva.</p>
      <p>Mantener correctos hábitos de higiene y alimentación desde la infancia junto con <strong>revisiones cada 6 meses a partir de los 4 años</strong> permite conservar una dentición sana durante toda la vida.</p>
      <div class="video-embed">
        <iframe src="https://www.youtube.com/embed/XzQg3V8ZpbE?rel=0" title="Vídeo de odontopediatría y prevención" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
      <div class="article-media"><img src="/assets/odontopediatria.jpg" alt="Odontopediatría en Oviedo" /></div>
    `,
  },
  {
    file: 'apnea-sueno.html',
    short: 'Apnea del Sueño',
    title: 'Apnea del Sueño y Ronquido (DAM)',
    summary: 'Dispositivos de Avance Mandibular (DAM) a medida para reducir el ronquido nocturno y tratar la apnea leve o moderada.',
    lead: 'Aparatos intraorales nocturnos a medida que amplían la vía aérea, reducen el ronquido y mejoran el descanso.',
    body: `
      <h2>Dispositivos de Avance Mandibular (DAM)</h2>
      <p>Los <strong>DAM (Dispositivos de Avance Mandibular)</strong> son aparatos intraorales diseñados a medida que se utilizan únicamente durante la noche en pacientes que presentan ronquido nocturno molesto o <strong>Síndrome de Apnea-Hipoapnea del Sueño (SAHS)</strong> ligera o moderada.</p>
      <p>Una vez realizado el diagnóstico previo mediante polisomnografía, confeccionamos el dispositivo adaptado a cada paciente en <strong>Clínica Dental Díaz Fonseca</strong> para aumentar la vía aérea, reducir la intensidad del ronquido y mejorar la ventilación y oxigenación durante el sueño.</p>
      <div class="article-media"><img src="/assets/apnea-sueno.jpg" alt="Dispositivo de Avance Mandibular para apnea del sueño" /></div>
    `,
  },
];

const SCHEMA_JSON = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Dentist',
  name: 'Clínica Dental Díaz Fonseca',
  url: 'https://clinicadentaldiazfonseca.es/',
  telephone: '+34 985 25 23 09',
  email: 'info@clinicadentaldiazfonseca.es',
  image: 'https://clinicadentaldiazfonseca.es/assets/fotos_clinica/entrada.jpg',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'C/ Tomás Crespo "Frigilis", 3 BAJO',
    addressLocality: 'Oviedo',
    addressRegion: 'Asturias',
    postalCode: '33013',
    addressCountry: 'ES',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '10:00',
      closes: '14:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '16:00',
      closes: '20:00',
    },
  ],
});

function renderHeader(activeKey) {
  const navItems = [
    ['index', 'index.html', 'La Clínica'],
    ['tratamientos', 'tratamientos.html', 'Tratamientos'],
    ['profesionales', 'profesionales.html', 'Equipo'],
    ['instalaciones', 'instalaciones.html', 'Instalaciones'],
    ['localizacion', 'localizacion.html', 'Ubicación'],
    ['contacto', 'contacto.html', 'Contacto'],
  ];

  const links = navItems
    .map(
      ([key, href, label]) =>
        `<a href="${href}"${key === activeKey ? ' aria-current="page"' : ''}>${label}</a>`
    )
    .join('');

  return `
    <div class="topbar">
      <div class="container topbar-inner">
        <div class="topbar-items">
          <span class="topbar-item">C/ Tomás Crespo "Frigilis", 3 Bajo · 33013 Oviedo</span>
          <span class="topbar-item">L–V: 10:00–14:00 y 16:00–20:00</span>
          <span class="topbar-item"><a href="mailto:info@clinicadentaldiazfonseca.es">info@clinicadentaldiazfonseca.es</a></span>
        </div>
        <span class="topbar-badge">Reg. Sanitario C.2.5.1./5379</span>
      </div>
    </div>

    <header class="site-header">
      <div class="container header-inner">
        <a class="brand-link" href="index.html" aria-label="Clínica Dental Díaz Fonseca - Inicio">
          <img src="/assets/logo2.jpg" alt="Clínica Dental Díaz Fonseca" />
        </a>

        <nav class="nav-desktop" aria-label="Navegación principal">
          ${links}
        </nav>

        <div class="header-actions">
          <a class="phone-pill" href="tel:+34985252309">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            985 25 23 09
          </a>
          <a class="btn btn-primary btn-sm" href="contacto.html#pedir-cita">Pedir cita</a>
          <button id="menu-toggle" class="menu-toggle" type="button" aria-label="Abrir menú" aria-expanded="false">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
        </div>
      </div>
    </header>

    <div id="mobile-drawer" class="mobile-drawer" hidden>
      <div class="mobile-drawer-panel" role="dialog" aria-label="Menú móvil">
        <div class="mobile-drawer-head">
          <img src="/assets/logo2.jpg" alt="Clínica Dental Díaz Fonseca" style="height:34px;width:auto;" />
          <button id="mobile-drawer-close" class="mobile-drawer-close" type="button" aria-label="Cerrar menú">&times;</button>
        </div>
        <nav class="mobile-drawer-nav" aria-label="Navegación móvil">
          ${links}
        </nav>
        <div style="display:grid;gap:10px;margin-top:auto;">
          <a class="btn btn-primary" href="contacto.html#pedir-cita">Pedir cita online</a>
          <a class="btn btn-outline" href="tel:+34985252309">Llamar 985 25 23 09</a>
        </div>
      </div>
    </div>
  `;
}

function renderFooter(includeCookieBanner = false) {
  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <a class="footer-logo" href="index.html">
              <img src="/assets/logo2.jpg" alt="Clínica Dental Díaz Fonseca" />
            </a>
            <p style="margin:0 0 14px;font-size:14px;">
              Clínica dental familiar propia en Oviedo con más de 30 años de experiencia, 5 gabinetes equipados y diagnóstico TAC 3D en consulta.
            </p>
            <p style="margin:0;font-size:13px;color:#93c5fd;">
              Registro Sanitario: <strong>C.2.5.1./5379</strong>
            </p>
          </div>

          <div class="footer-col">
            <h4>Tratamientos</h4>
            <ul class="footer-links">
              <li><a href="cirugia-oral-implantologia.html">Cirugía Oral e Implantología</a></li>
              <li><a href="ortodoncia.html">Ortodoncia</a></li>
              <li><a href="radiografia-TAC-3D.html">Radiografía / TAC 3D</a></li>
              <li><a href="periodoncia.html">Periodoncia</a></li>
              <li><a href="odontologia-restauradora-y-estetica.html">Restauradora y Estética</a></li>
              <li><a href="endodoncia.html">Endodoncia</a></li>
              <li><a href="rehabilitacion-oral.html">Rehabilitación Oral</a></li>
              <li><a href="odontopediatria-y-prevencion.html">Odontopediatría</a></li>
              <li><a href="apnea-sueno.html">Apnea del Sueño (DAM)</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>La Clínica</h4>
            <ul class="footer-links">
              <li><a href="index.html">Inicio</a></li>
              <li><a href="profesionales.html">Equipo médico</a></li>
              <li><a href="instalaciones.html">Instalaciones</a></li>
              <li><a href="localizacion.html">Cómo llegar</a></li>
              <li><a href="contacto.html">Pedir cita</a></li>
              <li><a href="https://twitter.com/DiazFonsecaDent" target="_blank" rel="noopener noreferrer">X / Twitter (@DiazFonsecaDent)</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Contacto y Horario</h4>
            <ul class="footer-links">
              <li>C/ Tomás Crespo "Frigilis", 3 BAJO<br />33013 Oviedo, Asturias</li>
              <li><a href="tel:+34985252309" style="font-size:16px;font-weight:700;color:#ffffff;">985 25 23 09</a></li>
              <li><a href="mailto:info@clinicadentaldiazfonseca.es">info@clinicadentaldiazfonseca.es</a></li>
              <li>Lunes a viernes:<br />10:00 a 14:00 · 16:00 a 20:00</li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© Clínica Dental Díaz-Fonseca, C.B. · Oviedo, Asturias</span>
          <div style="display:flex;gap:18px;flex-wrap:wrap;">
            <a href="aviso-legal-y-politica-privacidad.html">Aviso legal y privacidad</a>
            <a href="politica-de-cookies.html">Política de cookies</a>
          </div>
        </div>
      </div>
    </footer>

    <div class="mobile-sticky-bar" role="region" aria-label="Acciones rápidas">
      <a class="btn btn-outline" href="tel:+34985252309">Llamar</a>
      <a class="btn btn-primary" href="contacto.html#pedir-cita">Pedir cita</a>
    </div>

    ${
      includeCookieBanner
        ? `
    <div id="barraaceptacion" class="cookie-banner" role="region" aria-label="Aviso de cookies">
      Utilizamos cookies para mejorar tu experiencia y obtener datos estadísticos de navegación. Si continúas navegando consideramos que aceptas su uso.
      <div class="cookie-banner-actions">
        <button id="cookie-accept-btn" class="btn btn-primary btn-sm" type="button">Aceptar</button>
        <a href="politica-de-cookies.html">Política de cookies</a>
      </div>
    </div>`
        : ''
    }
  `;
}

function renderBookingSection(id = 'pedir-cita') {
  return `
    <section id="${id}" class="section section-alt">
      <div class="container">
        <div class="booking-grid">
          <div class="contact-info-card">
            <span class="eyebrow" style="align-self:flex-start;margin-bottom:0;">Cita previa en Oviedo</span>
            <h3>Pide tu cita sin esperas</h3>
            <p>
              Te atendemos en nuestra clínica propia del código postal 33013, con acceso sin barreras arquitectónicas y diagnóstico digital completo en el mismo centro.
            </p>
            <div class="contact-detail-list">
              <div class="contact-detail">
                <span>Teléfono directo</span>
                <a href="tel:+34985252309">985 25 23 09</a>
              </div>
              <div class="contact-detail">
                <span>Dirección</span>
                <strong>C/ Tomás Crespo "Frigilis", 3 BAJO · 33013 Oviedo</strong>
              </div>
              <div class="contact-detail">
                <span>Horario</span>
                <strong>Lunes a viernes · 10:00–14:00 y 16:00–20:00</strong>
              </div>
              <div class="contact-detail" style="border-bottom:0;padding-bottom:0;">
                <span>Correo electrónico</span>
                <a href="mailto:info@clinicadentaldiazfonseca.es">info@clinicadentaldiazfonseca.es</a>
              </div>
            </div>
            <div style="display:flex;gap:12px;flex-wrap:wrap;">
              <a class="btn btn-accent" href="tel:+34985252309">Llamar ahora</a>
              <a class="btn btn-outline-light" href="localizacion.html">Ver mapa</a>
            </div>
          </div>

          <div class="booking-form-card">
            <h3 style="margin:0 0 6px;font-family:var(--font-display);font-size:22px;color:var(--navy);">Solicita tu primera valoración</h3>
            <p style="margin:0 0 22px;font-size:14.5px;color:var(--text-muted);">
              Indícanos qué necesitas y tu franja horaria preferida. Te responderemos para confirmar día y hora.
            </p>
            <form id="cita-form" novalidate>
              <div class="form-grid">
                <div class="form-field">
                  <label for="nombre">Nombre y apellidos *</label>
                  <input id="nombre" name="nombre" type="text" required placeholder="Ej. Ana García" />
                </div>
                <div class="form-field">
                  <label for="telefono">Teléfono *</label>
                  <input id="telefono" name="telefono" type="tel" required placeholder="Ej. 600 000 000" />
                </div>
                <div class="form-field">
                  <label for="tratamiento">Motivo de consulta</label>
                  <select id="tratamiento" name="tratamiento">
                    <option value="Revisión general / Primera visita">Revisión general / Primera visita</option>
                    <option value="Implantes dentales y cirugía oral">Implantes dentales y cirugía oral</option>
                    <option value="Ortodoncia (invisible / brackets)">Ortodoncia (invisible / brackets)</option>
                    <option value="Periodoncia / Encías">Periodoncia / Encías</option>
                    <option value="Odontología estética y restauradora">Odontología estética y restauradora</option>
                    <option value="Endodoncia">Endodoncia</option>
                    <option value="Odontopediatría (niños)">Odontopediatría (niños)</option>
                    <option value="Radiografía / TAC 3D">Radiografía / TAC 3D</option>
                    <option value="Apnea del sueño / Ronquido (DAM)">Apnea del sueño / Ronquido (DAM)</option>
                  </select>
                </div>
                <div class="form-field">
                  <label for="horario">Preferencia horaria</label>
                  <select id="horario" name="horario">
                    <option value="Mañana (10:00 – 14:00)">Mañana (10:00 – 14:00)</option>
                    <option value="Tarde (16:00 – 20:00)">Tarde (16:00 – 20:00)</option>
                    <option value="Me adapto">Me adapto</option>
                  </select>
                </div>
                <div class="form-field full">
                  <label for="mensaje">Cuéntanos brevemente tu caso (opcional)</label>
                  <textarea id="mensaje" name="mensaje" rows="3" placeholder="¿Tienes alguna molestia o duda concreta?"></textarea>
                </div>
                <div class="form-field full">
                  <label class="form-checkbox">
                    <input type="checkbox" name="privacidad" required />
                    <span>He leído y acepto el <a href="aviso-legal-y-politica-privacidad.html">Aviso legal y política de privacidad</a> de Clínica Dental Díaz-Fonseca, C.B.</span>
                  </label>
                </div>
                <div class="form-field full">
                  <button class="btn btn-primary" type="submit" style="width:100%;">Solicitar cita</button>
                </div>
              </div>
              <div id="cita-status" class="form-status" hidden></div>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
}

function wrapPage({ title, description, activeKey, body, includeCookie = false, includeSchema = false }) {
  const safeDesc = description.replace(/"/g, '&quot;');
  return `<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${safeDesc}" />
    <link rel="icon" href="/assets/favicon.ico" />
    <link rel="stylesheet" href="/src/styles/main.css" />
    ${includeSchema ? `<script type="application/ld+json">${SCHEMA_JSON}</script>` : ''}
  </head>
  <body>
    ${renderHeader(activeKey)}
    ${body}
    ${renderFooter(includeCookie)}
    <script type="module" src="/src/js/site.js"></script>
  </body>
</html>
`;
}

const TREATMENT_ICONS = {
  'cirugia-oral-implantologia.html': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v6m-4 0h8l-1 14H9L8 8z"/><path d="M9 12h6M9.5 16h5"/></svg>',
  'ortodoncia.html': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12c0 4.4 3.6 8 8 8s8-3.6 8-8"/><path d="M7 12h10M9 9v6M15 9v6"/></svg>',
  'radiografia-TAC-3D.html': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5z"/><path d="M3 7l9 5 9-5M12 12v10"/></svg>',
  'periodoncia.html': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  'odontologia-restauradora-y-estetica.html': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3 1.9 5.8L20 10.5l-5 3.6 1.9 5.9L12 16.4 7.1 20 9 14.1l-5-3.6 6.1-1.7L12 3z"/></svg>',
  'endodoncia.html': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg>',
  'rehabilitacion-oral.html': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 18h16M5 14l2-8 5 4 5-4 2 8H5z"/></svg>',
  'odontopediatria-y-prevencion.html': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/></svg>',
  'apnea-sueno.html': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
};

// 1. HOME PAGE (index.html)
const treatmentCardsHtml = TREATMENTS.map(
  (t) => `
    <article class="treatment-card">
      <div class="treatment-icon" aria-hidden="true">
        ${TREATMENT_ICONS[t.file] || ''}
      </div>
      <h3>${t.short}</h3>
      <p>${t.summary}</p>
      <a class="treatment-link" href="${t.file}">Ver tratamiento →</a>
    </article>
  `
).join('');

fs.writeFileSync(
  'index.html',
  wrapPage({
    title: 'Clínica Dental Díaz Fonseca en Oviedo | Implantes, Ortodoncia y TAC 3D',
    description:
      'Clínica dental familiar propia en Oviedo (33013) con más de 30 años de experiencia. Médicos estomatólogos y odontólogos, 5 gabinetes, TAC 3D propio e implantes guiados.',
    activeKey: 'index',
    includeCookie: true,
    includeSchema: true,
    body: `
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <span class="eyebrow">Clínica dental familiar propia en Oviedo · 33013</span>
            <h1>Más de 30 años cuidando tu sonrisa en Oviedo con tecnología 3D</h1>
            <p class="hero-lead">
              Dos generaciones de médicos estomatólogos y odontólogos bajo un mismo techo. Diagnóstico digital TAC 3D en consulta, 5 gabinetes modernos y trato directo sin intermediarios ni franquicias.
            </p>
            <div class="hero-ctas">
              <a class="btn btn-accent" href="#pedir-cita">Pedir cita online</a>
              <a class="btn btn-outline-light" href="tel:+34985252309">Llamar 985 25 23 09</a>
            </div>
            <div class="hero-trust-row">
              <span>✓ Equipo familiar estable (4 doctores)</span>
              <span>✓ TAC 3D propio de baja radiación</span>
              <span>✓ Libre de barreras arquitectónicas</span>
            </div>
          </div>

          <div class="hero-media">
            <div class="hero-photo-main">
              <img src="/assets/fotos_clinica/entrada.jpg" alt="Recepción moderna de Clínica Dental Díaz Fonseca en Oviedo" />
            </div>
            <div class="hero-float-card">
              <div class="hero-float-icon">30+</div>
              <div>
                <strong>La odontología, nuestra vocación</strong>
                <span>C/ Tomás Crespo "Frigilis", 3 Bajo · Oviedo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="stats-strip" aria-label="Datos clave de la clínica">
        <div class="container stats-grid">
          <div class="stat-item">
            <strong>+30 años</strong>
            <span>De experiencia clínica en Oviedo</span>
          </div>
          <div class="stat-item">
            <strong>4 doctores</strong>
            <span>Médicos estomatólogos y odontólogos</span>
          </div>
          <div class="stat-item">
            <strong>5 gabinetes</strong>
            <span>Equipados con tecnología digital</span>
          </div>
          <div class="stat-item">
            <strong>14 seg · 3D</strong>
            <span>TAC dental propio de mínima radiación</span>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header centered">
            <span class="eyebrow eyebrow-light">Odontología integral</span>
            <h2>Todos tus tratamientos en un mismo centro</h2>
            <p>
              Desde revisiones infantiles hasta implantología guiada en 3D y rehabilitación oral completa, coordinados por el mismo equipo médico.
            </p>
          </div>
          <div class="treatments-grid">
            ${treatmentCardsHtml}
          </div>
        </div>
      </section>

      <section class="section section-alt">
        <div class="container split-grid">
          <div class="feature-photo">
            <img src="/assets/fotos_clinica/equipo.jpg" alt="Equipo médico de Clínica Dental Díaz Fonseca en gabinete" />
          </div>
          <div>
            <span class="eyebrow eyebrow-light">Clínica propia, no una franquicia</span>
            <h2 style="margin:0 0 14px;font-family:var(--font-display);font-size:clamp(26px,3vw,36px);line-height:1.18;color:var(--navy);">
              Una evolución familiar basada en el rigor científico y el trato personal
            </h2>
            <p style="margin:0;color:var(--text-muted);">
              En Clínica Dental Díaz Fonseca te atiende siempre un equipo titular estable que conoce tu historial, planifica tu tratamiento con criterio médico y te acompaña en cada revisión.
            </p>
            <div class="pillar-list">
              <div class="pillar-item">
                <div class="pillar-badge">01</div>
                <div>
                  <h3>Médicos estomatólogos y odontólogos</h3>
                  <p>Cuatro doctores colegiados en Asturias que cubren todas las especialidades sin derivarte a otros centros.</p>
                </div>
              </div>
              <div class="pillar-item">
                <div class="pillar-badge">02</div>
                <div>
                  <h3>Laboratorio propio de esterilización</h3>
                  <p>Sala dedicada exclusivamente a la desinfección y esterilización de todo el instrumental clínico.</p>
                </div>
              </div>
              <div class="pillar-item">
                <div class="pillar-badge">03</div>
                <div>
                  <h3>Accesibilidad total en 33013 Oviedo</h3>
                  <p>Clínica a pie de calle, libre de barreras arquitectónicas y adaptada para pacientes con movilidad reducida.</p>
                </div>
              </div>
            </div>
            <a class="btn btn-primary" href="profesionales.html">Conoce a nuestros doctores</a>
          </div>
        </div>
      </section>

      <section class="section section-dark">
        <div class="container split-grid">
          <div>
            <span class="eyebrow">Tecnología diagnóstica propia</span>
            <h2 style="margin:0 0 14px;font-family:var(--font-display);font-size:clamp(26px,3vw,36px);line-height:1.18;color:#ffffff;">
              Radiología y TAC 3D en la propia clínica
            </h2>
            <p style="margin:0;color:rgba(255,255,255,0.84);">
              Obtenemos imágenes tridimensionales de alta resolución al instante para planificar implantes con cirugía guiada, valorar patologías maxilares y evitar desplazamientos o esperas innecesarias.
            </p>
            <div class="tech-specs">
              <div class="tech-spec-box">
                <strong>14″</strong>
                <span>Tiempo de exposición</span>
              </div>
              <div class="tech-spec-box">
                <strong>29 µSv</strong>
                <span>Mínima dosis de radiación</span>
              </div>
              <div class="tech-spec-box">
                <strong>24 h</strong>
                <span>Prótesis fija en casos estéticos</span>
              </div>
            </div>
            <a class="btn btn-accent" href="radiografia-TAC-3D.html">Descubrir el TAC 3D</a>
          </div>
          <div class="feature-photo" style="border-color:rgba(255,255,255,0.16);">
            <img src="/assets/fotos_clinica/TAC3D.jpg" alt="Equipo de radiología dental TAC 3D en Clínica Dental Díaz Fonseca" />
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header" style="display:flex;justify-content:space-between;align-items:flex-end;gap:20px;max-width:100%;flex-wrap:wrap;">
            <div style="max-width:640px;">
              <span class="eyebrow eyebrow-light">Nuestras instalaciones</span>
              <h2>Confort, luz y 5 gabinetes equipados</h2>
              <p>Diseñamos un espacio amplio y relajado para que tu visita al dentista en Oviedo sea cómoda desde el primer minuto.</p>
            </div>
            <a class="btn btn-outline" href="instalaciones.html">Ver las 20 fotos →</a>
          </div>

          <div class="gallery-preview-grid">
            <a class="gallery-preview-card" href="instalaciones.html">
              <img src="/assets/fotos_clinica/entrada.jpg" alt="Recepción Clínica Dental Díaz Fonseca" />
              <div class="gallery-caption">Recepción y acceso sin barreras</div>
            </a>
            <a class="gallery-preview-card" href="instalaciones.html">
              <img src="/assets/fotos_clinica/gabinete1.jpg" alt="Gabinete dental moderno" />
              <div class="gallery-caption">5 gabinetes dentales digitales</div>
            </a>
            <a class="gallery-preview-card" href="instalaciones.html">
              <img src="/assets/fotos_clinica/salaespera1.jpg" alt="Sala de espera confortable" />
              <div class="gallery-caption">Sala de espera amplia y diáfana</div>
            </a>
          </div>
        </div>
      </section>

      <section class="section section-alt">
        <div class="container">
          <div class="section-header centered">
            <span class="eyebrow eyebrow-light">Resolvemos tus dudas</span>
            <h2>Preguntas frecuentes</h2>
            <p>Información clara antes de tu primera visita a nuestra clínica dental en Oviedo.</p>
          </div>
          <div class="faq-list">
            <div class="faq-item">
              <button class="faq-trigger" type="button" aria-expanded="true" aria-controls="faq-1">
                ¿Dónde está ubicada la clínica y cuál es el horario?
              </button>
              <div id="faq-1" class="faq-panel">
                Estamos en <strong>C/ Tomás Crespo "Frigilis", 3 BAJO, 33013 Oviedo (Asturias)</strong>, en planta baja libre de barreras arquitectónicas. Atendemos de <strong>lunes a viernes de 10:00 a 14:00 y de 16:00 a 20:00</strong>.
              </div>
            </div>
            <div class="faq-item">
              <button class="faq-trigger" type="button" aria-expanded="false" aria-controls="faq-2">
                ¿Tengo que ir a otro centro para hacerme un TAC dental 3D?
              </button>
              <div id="faq-2" class="faq-panel" hidden>
                No. Disponemos de equipo de <strong>radiología y TAC 3D propio</strong> en la clínica, con exposición de solo 14 segundos y mínima radiación (29 µSv), lo que nos permite diagnosticar y planificar tu tratamiento sin desplazamientos.
              </div>
            </div>
            <div class="faq-item">
              <button class="faq-trigger" type="button" aria-expanded="false" aria-controls="faq-3">
                ¿Cómo planificáis los implantes dentales?
              </button>
              <div id="faq-3" class="faq-panel" hidden>
                Realizamos un estudio tomográfico 3D previo del maxilar que, tratado con software de planificación, nos ofrece una guía de precisión para colocar cada implante. En casos con compromiso estético colocamos una prótesis atornillada en las primeras 24 horas.
              </div>
            </div>
            <div class="faq-item">
              <button class="faq-trigger" type="button" aria-expanded="false" aria-controls="faq-4">
                ¿Atendéis a niños y tratáis problemas de ronquido o apnea del sueño?
              </button>
              <div id="faq-4" class="faq-panel" hidden>
                Sí. Contamos con servicio de <strong>odontopediatría y prevención</strong> (revisiones recomendadas cada 6 meses desde los 4 años) y confeccionamos <strong>Dispositivos de Avance Mandibular (DAM)</strong> a medida para el ronquido y la apnea del sueño leve o moderada.
              </div>
            </div>
          </div>
        </div>
      </section>

      ${renderBookingSection('pedir-cita')}
    `,
  })
);

// 2. PROFESIONALES
fs.writeFileSync(
  'profesionales.html',
  wrapPage({
    title: 'Equipo Médico | Clínica Dental Díaz Fonseca en Oviedo',
    description:
      'Conoce a los médicos estomatólogos y odontólogos de Clínica Dental Díaz Fonseca en Oviedo. Registro Sanitario C.2.5.1./5379.',
    activeKey: 'profesionales',
    body: `
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb"><a href="index.html">Inicio</a> / <span>Equipo médico</span></div>
          <h1>Nuestro equipo de profesionales</h1>
          <p>Dos generaciones de médicos estomatólogos y odontólogos comprometidos con el rigor científico, la formación continua y el trato cercano. Registro Sanitario C.2.5.1./5379.</p>
        </div>
      </section>

      <section class="section">
        <div class="container split-grid" style="margin-bottom:52px;">
          <div class="feature-photo">
            <img src="/assets/fotos_clinica/equipo.jpg" alt="Doctores de Clínica Dental Díaz Fonseca" />
          </div>
          <div>
            <span class="eyebrow eyebrow-light">Vocación familiar</span>
            <h2 style="margin:0 0 14px;font-family:var(--font-display);font-size:30px;color:var(--navy);">Cuatro doctores titulares a tu servicio</h2>
            <p style="color:var(--text-muted);">
              En Clínica Dental Díaz Fonseca trabajamos en equipo para ofrecer una odontología integral de máxima calidad en Oviedo. Cada paciente recibe un seguimiento personal y continuado por los mismos doctores.
            </p>
            <div class="team-grid" style="margin-top:24px;">
              <article class="doctor-card">
                <span class="doctor-role">Médico Estomatólogo</span>
                <h3>César Paulino Díaz Fernández</h3>
                <span class="doctor-colegiado">Nº Colegiado: 3300395</span>
              </article>
              <article class="doctor-card">
                <span class="doctor-role">Médico Estomatólogo</span>
                <h3>Luisa Mª Fonseca García</h3>
                <span class="doctor-colegiado">Nº Colegiado: 3300426</span>
              </article>
              <article class="doctor-card">
                <span class="doctor-role">Odontólogo</span>
                <h3>César Díaz Fonseca</h3>
                <span class="doctor-colegiado">Nº Colegiado: 33001229</span>
              </article>
              <article class="doctor-card">
                <span class="doctor-role">Odontólogo</span>
                <h3>Raúl Díaz Fonseca</h3>
                <span class="doctor-colegiado">Nº Colegiado: 33001521</span>
              </article>
            </div>
          </div>
        </div>
      </section>

      ${renderBookingSection('pedir-cita')}
    `,
  })
);

// 3. INSTALACIONES (with filter tabs + fullscreen lightbox for all 20 real photos)
const GALLERY_PHOTOS = [
  ['entrada.jpg', 'Recepción principal de la clínica', 'recepcion'],
  ['areaclinica.jpg', 'Acceso al área clínica', 'recepcion'],
  ['salaespera1.jpg', 'Sala de espera principal', 'recepcion'],
  ['salaespera2.jpg', 'Zona de espera confortable', 'recepcion'],
  ['sala.jpg', 'Espacio clínico', 'recepcion'],
  ['equipo.jpg', 'Equipo médico en gabinete', 'gabinetes'],
  ['gabinete1.jpg', 'Gabinete dental 1', 'gabinetes'],
  ['gabinete7.jpg', 'Gabinete dental equipado', 'gabinetes'],
  ['gabinete8.jpg', 'Gabinete dental con sillón ergonómico', 'gabinetes'],
  ['gabinete9.jpg', 'Gabinete dental moderno', 'gabinetes'],
  ['gabinete10.jpg', 'Área de trabajo dental', 'gabinetes'],
  ['gabinete11.jpg', 'Equipamiento digital en gabinete', 'gabinetes'],
  ['gabinete12.jpg', 'Gabinete de atención clínica', 'gabinetes'],
  ['gabinete13.jpg', 'Zona de esterilización e instrumental', 'gabinetes'],
  ['gabinete14.jpg', 'Gabinete dental luminoso', 'gabinetes'],
  ['gabinete15.jpg', 'Detalle de gabinete dental', 'gabinetes'],
  ['gabinete16.jpg', 'Gabinete dental completo', 'gabinetes'],
  ['TAC3D.jpg', 'Equipo de radiología dental TAC 3D', 'tecnologia'],
  ['TAC3D2.jpg', 'Sala de radiología 3D', 'tecnologia'],
  ['ordenador.jpg', 'Estación de diagnóstico digital 3D', 'tecnologia'],
];

const galleryButtonsHtml = GALLERY_PHOTOS.map(
  ([file, alt, cat]) => `
    <button type="button" class="gallery-item-btn" data-category="${cat}" aria-label="Ampliar: ${alt}">
      <img src="/assets/fotos_clinica/${file}" alt="${alt}" loading="lazy" />
    </button>
  `
).join('');

fs.writeFileSync(
  'instalaciones.html',
  wrapPage({
    title: 'Instalaciones y Tecnología 3D | Clínica Dental Díaz Fonseca Oviedo',
    description:
      'Recorre nuestras instalaciones en Oviedo: 5 gabinetes dentales modernos, sala de radiología TAC 3D, laboratorio de esterilización y acceso libre de barreras.',
    activeKey: 'instalaciones',
    body: `
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb"><a href="index.html">Inicio</a> / <span>Instalaciones</span></div>
          <h1>Instalaciones diseñadas para tu confort</h1>
          <p>Equipamiento digital de última generación, 5 gabinetes modernos, radiología 3D en el propio centro y acceso completamente libre de barreras arquitectónicas.</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="treatments-grid" style="margin-bottom:48px;">
            <article class="treatment-card">
              <h3>Recepción y sala de espera</h3>
              <p>Espacio amplio y diáfano con mobiliario confortable, iluminación cuidada, televisores y revistas pensados para que te sientas como en casa.</p>
            </article>
            <article class="treatment-card">
              <h3>Cinco gabinetes dentales</h3>
              <p>Cinco amplios y modernos gabinetes totalmente informatizados y equipados con la última tecnología para ofrecer máxima comodidad y precisión.</p>
            </article>
            <article class="treatment-card">
              <h3>Radiología 3D y esterilización</h3>
              <p>Equipo de radiología dental 3D con menor radiación al instante y sala exclusiva dedicada a la desinfección y esterilización del material.</p>
            </article>
          </div>

          <div class="filter-tabs" role="tablist" aria-label="Filtrar fotos por zona">
            <button type="button" class="filter-tab is-active" data-filter="all">Todas (20)</button>
            <button type="button" class="filter-tab" data-filter="recepcion">Recepción y salas</button>
            <button type="button" class="filter-tab" data-filter="gabinetes">Gabinetes</button>
            <button type="button" class="filter-tab" data-filter="tecnologia">Radiología TAC 3D</button>
          </div>

          <div class="full-gallery-grid">
            ${galleryButtonsHtml}
          </div>

          <p style="margin-top:24px;font-size:14px;color:var(--text-muted);">
            * Nuestra clínica dental está <strong>libre de barreras arquitectónicas</strong>, con amplias áreas de acceso y medidas para facilitar la movilidad de pacientes con movilidad reducida (salas, baños y pasillos).
          </p>
        </div>
      </section>

      <div id="gallery-lightbox" class="lightbox" hidden role="dialog" aria-label="Visor de imágenes">
        <button id="lightbox-close" class="lightbox-close" type="button" aria-label="Cerrar">&times;</button>
        <div class="lightbox-inner">
          <button id="lightbox-prev" class="lightbox-btn lightbox-prev" type="button" aria-label="Anterior">&#8249;</button>
          <img id="lightbox-img" src="/assets/fotos_clinica/entrada.jpg" alt="" />
          <button id="lightbox-next" class="lightbox-btn lightbox-next" type="button" aria-label="Siguiente">&#8250;</button>
          <p id="lightbox-caption" class="lightbox-caption"></p>
        </div>
      </div>

      ${renderBookingSection('pedir-cita')}
    `,
  })
);

// 4. TRATAMIENTOS INDEX
fs.writeFileSync(
  'tratamientos.html',
  wrapPage({
    title: 'Tratamientos Dentales en Oviedo | Clínica Dental Díaz Fonseca',
    description:
      'Especialidades odontológicas en Oviedo: implantes, ortodoncia, TAC 3D, periodoncia, endodoncia, estética dental, rehabilitación oral, odontopediatría y apnea del sueño.',
    activeKey: 'tratamientos',
    body: `
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb"><a href="index.html">Inicio</a> / <span>Tratamientos</span></div>
          <h1>Tratamientos dentales en Oviedo</h1>
          <p>Odontología integral adaptada a cada necesidad, con diagnóstico digital 3D y planificación personalizada en el mismo centro.</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="treatments-grid">
            ${treatmentCardsHtml}
          </div>
        </div>
      </section>

      ${renderBookingSection('pedir-cita')}
    `,
  })
);

// 5. CONTACTO
fs.writeFileSync(
  'contacto.html',
  wrapPage({
    title: 'Contacto y Cita Previa | Clínica Dental Díaz Fonseca en Oviedo',
    description:
      'Pide cita en Clínica Dental Díaz Fonseca (Oviedo). Teléfono 985 25 23 09, C/ Tomás Crespo "Frigilis", 3 BAJO, 33013 Oviedo.',
    activeKey: 'contacto',
    body: `
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb"><a href="index.html">Inicio</a> / <span>Contacto</span></div>
          <h1>Contacto y cita previa</h1>
          <p>Llámanos al 985 25 23 09 o envíanos tu solicitud de cita. Estaremos encantados de atenderte en nuestra clínica de Oviedo.</p>
        </div>
      </section>

      ${renderBookingSection('pedir-cita')}
    `,
  })
);

// 6. LOCALIZACION
fs.writeFileSync(
  'localizacion.html',
  wrapPage({
    title: 'Ubicación y Cómo Llegar | Clínica Dental Díaz Fonseca Oviedo',
    description:
      'Encuéntranos en C/ Tomás Crespo "Frigilis", 3 BAJO, 33013 Oviedo, Asturias. Clínica accesible a pie de calle.',
    activeKey: 'localizacion',
    body: `
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb"><a href="index.html">Inicio</a> / <span>Ubicación</span></div>
          <h1>Dónde estamos en Oviedo</h1>
          <p>C/ Tomás Crespo "Frigilis", 3 BAJO · 33013 Oviedo, Asturias. Acceso a pie de calle libre de barreras arquitectónicas.</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="map-card">
            <iframe
              title="Mapa de ubicación de Clínica Dental Díaz Fonseca"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              src="https://maps.google.es/maps?ie=UTF8&cid=12499842466312134267&q=Cl%C3%ADnica+Dental+D%C3%ADaz+Fonseca&gl=ES&hl=es&t=h&ll=43.362684,-5.866688&spn=0.003744,0.006866&z=17&iwloc=A&output=embed"
            ></iframe>
          </div>
          <div style="margin-top:20px;display:flex;gap:14px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
            <p style="margin:0;color:var(--text-muted);">
              <strong>Horario:</strong> Lunes a viernes de 10:00 a 14:00 y de 16:00 a 20:00 · <strong>Teléfono:</strong> <a href="tel:+34985252309">985 25 23 09</a>
            </p>
            <a
              class="btn btn-primary btn-sm"
              href="https://maps.google.es/maps?ie=UTF8&cid=12499842466312134267&q=Cl%C3%ADnica+Dental+D%C3%ADaz+Fonseca&gl=ES&hl=es&t=h&ll=43.362684,-5.866688&spn=0.003744,0.006866&z=17&iwloc=A&source=embed"
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir en Google Maps →
            </a>
          </div>
        </div>
      </section>

      ${renderBookingSection('pedir-cita')}
    `,
  })
);

// 7. ALL 9 TREATMENT DETAIL PAGES
for (const t of TREATMENTS) {
  const sidebarLinks = TREATMENTS.map(
    (item) =>
      `<a href="${item.file}"${item.file === t.file ? ' aria-current="page"' : ''}>${item.short}</a>`
  ).join('');

  fs.writeFileSync(
    t.file,
    wrapPage({
      title: `${t.title} | Clínica Dental Díaz Fonseca Oviedo`,
      description: t.summary,
      activeKey: 'tratamientos',
      body: `
        <section class="page-hero">
          <div class="container">
            <div class="breadcrumb"><a href="index.html">Inicio</a> / <a href="tratamientos.html">Tratamientos</a> / <span>${t.short}</span></div>
            <h1>${t.title}</h1>
            <p>${t.lead}</p>
          </div>
        </section>

        <section class="section">
          <div class="container article-layout">
            <article class="article-body">
              ${t.body}
              <div style="margin-top:28px;padding-top:22px;border-top:1px solid var(--border);display:flex;gap:12px;flex-wrap:wrap;">
                <a class="btn btn-primary" href="#pedir-cita">Pedir cita para ${t.short.toLowerCase()}</a>
                <a class="btn btn-outline" href="tel:+34985252309">Llamar 985 25 23 09</a>
              </div>
            </article>

            <aside class="sidebar-card">
              <h3>Otras especialidades</h3>
              <nav class="sidebar-nav" aria-label="Lista de tratamientos">
                ${sidebarLinks}
              </nav>
              <a class="btn btn-accent" href="#pedir-cita" style="width:100%;">Solicitar valoración</a>
            </aside>
          </div>
        </section>

        ${renderBookingSection('pedir-cita')}
      `,
    })
  );
}

// 8. LEGAL PAGES (Aviso Legal & Política de Cookies)
fs.writeFileSync(
  'aviso-legal-y-politica-privacidad.html',
  wrapPage({
    title: 'Aviso Legal y Política de Privacidad | Clínica Dental Díaz Fonseca',
    description: 'Aviso legal y política de privacidad de Clínica Dental Díaz-Fonseca, C.B. (Oviedo, Asturias).',
    activeKey: '',
    body: `
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb"><a href="index.html">Inicio</a> / <span>Aviso legal y privacidad</span></div>
          <h1>Aviso Legal y Política de Privacidad</h1>
          <p>Información legal y protección de datos de Clínica Dental Díaz-Fonseca, C.B.</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <article class="article-body" style="max-width:900px;margin:0 auto;">
            <h2>Titularidad</h2>
            <p>En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y Comercio Electrónico, se hace constar que esta página corresponde a la entidad:</p>
            <table class="legal-table">
              <tbody>
                <tr><td>Denominación Social</td><td><strong>CLÍNICA DENTAL DÍAZ-FONSECA, C.B.</strong></td></tr>
                <tr><td>CIF</td><td>E74381807</td></tr>
                <tr><td>Domicilio Fiscal</td><td>C/ Tomás Crespo Frigilis, 3 - Bajo – 33013 OVIEDO, ASTURIAS</td></tr>
                <tr><td>Domicilio de notificación</td><td>C/ Tomás Crespo Frigilis, 3 - Bajo – 33013 OVIEDO, ASTURIAS</td></tr>
                <tr><td>Correo Electrónico</td><td>info@clinicadentaldiazfonseca.es</td></tr>
                <tr><td>Nombre de Dominio</td><td>www.clinicadentaldiazfonseca.es</td></tr>
                <tr><td>Teléfono</td><td>985 25 23 09</td></tr>
                <tr><td>Registro Sanitario</td><td>C.2.5.1./5379</td></tr>
              </tbody>
            </table>

            <h2>Protección de datos personales</h2>
            <p>Los datos facilitados por los usuarios a través de los canales de contacto del sitio web serán tratados por CLÍNICA DENTAL DÍAZ-FONSECA, C.B. con la única finalidad de atender solicitudes de cita, consultas o peticiones remitidas por el interesado, y no serán cedidos a terceros salvo obligación legal o consentimiento expreso.</p>
            <p>El usuario puede ejercer sus derechos de acceso, rectificación, supresión, limitación y oposición remitiendo solicitud junto con copia de documento identificativo a:</p>
            <ul>
              <li><strong>Correo electrónico:</strong> info@clinicadentaldiazfonseca.es</li>
              <li><strong>Correo postal:</strong> C/ Tomás Crespo Frigilis, 3 - Bajo – 33013 OVIEDO, ASTURIAS</li>
            </ul>

            <h2>Propiedad intelectual e industrial</h2>
            <p>CLÍNICA DENTAL DÍAZ-FONSECA, C.B. es titular de los derechos de propiedad intelectual e industrial de su página web y de los elementos contenidos en la misma. Queda prohibida la reproducción, distribución o comunicación pública con fines comerciales sin autorización previa.</p>

            <h2>Legislación aplicable y jurisdicción</h2>
            <p>La relación entre CLÍNICA DENTAL DÍAZ-FONSECA, C.B. y el usuario se regirá por la normativa española vigente y cualquier controversia se someterá a los Juzgados y Tribunales que correspondan.</p>
          </article>
        </div>
      </section>
    `,
  })
);

fs.writeFileSync(
  'politica-de-cookies.html',
  wrapPage({
    title: 'Política de Cookies | Clínica Dental Díaz Fonseca',
    description: 'Información sobre el uso y configuración de cookies en clinicadentaldiazfonseca.es.',
    activeKey: '',
    body: `
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb"><a href="index.html">Inicio</a> / <span>Política de cookies</span></div>
          <h1>Política de Cookies</h1>
          <p>Información sobre el uso de cookies en clinicadentaldiazfonseca.es y cómo gestionarlas desde tu navegador.</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <article class="article-body" style="max-width:900px;margin:0 auto;">
            <h2>¿Qué son las cookies?</h2>
            <p>En cumplimiento de la Ley 34/2002 (LSSI-CE), le informamos de que una cookie es un pequeño archivo que se descarga en el equipo del usuario con la finalidad de almacenar datos que pueden ser actualizados y recuperados por la entidad responsable de su instalación.</p>

            <h2>Cookies utilizadas en este sitio web</h2>
            <table class="legal-table">
              <tbody>
                <tr><td>Dominio</td><td>clinicadentaldiazfonseca.es</td></tr>
                <tr><td>Cookie de consentimiento</td><td>tiendaaviso (preferencia de aviso de cookies, 1 año)</td></tr>
                <tr><td>Finalidad</td><td>Recordar la aceptación del aviso de cookies y mejorar la experiencia de navegación</td></tr>
              </tbody>
            </table>

            <h2>¿Cómo configurar o deshabilitar las cookies?</h2>
            <p>Puede bloquear, eliminar o rechazar el uso de cookies en cualquier momento desde las opciones de configuración de su navegador (Chrome, Firefox, Safari, Edge u Opera). Deshabilitar las cookies podría afectar a algunas preferencias de navegación.</p>
          </article>
        </div>
      </section>
    `,
  })
);

console.log('Generated all 17 upgraded HTML pages successfully.');
