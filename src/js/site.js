// Sticky header shadow
const header = document.querySelector('.site-header');
if (header) {
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Mobile navigation drawer
const menuToggle = document.getElementById('menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
const mobileDrawerClose = document.getElementById('mobile-drawer-close');

function closeDrawer() {
  if (!mobileDrawer) return;
  mobileDrawer.hidden = true;
  if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
}

if (menuToggle && mobileDrawer) {
  menuToggle.addEventListener('click', () => {
    mobileDrawer.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
  });
  if (mobileDrawerClose) {
    mobileDrawerClose.addEventListener('click', closeDrawer);
  }
  mobileDrawer.addEventListener('click', (e) => {
    if (e.target === mobileDrawer) closeDrawer();
  });
  mobileDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileDrawer.hidden) closeDrawer();
  });
}

// Cookie consent banner
function getCookie(name) {
  const match = document.cookie.split('; ').find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split('=')[1]) : null;
}

function setCookie(name, value, days) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

const cookieBanner = document.getElementById('barraaceptacion');
const cookieAcceptBtn = document.getElementById('cookie-accept-btn');
if (cookieBanner) {
  if (getCookie('tiendaaviso') === '1') {
    cookieBanner.hidden = true;
  }
  if (cookieAcceptBtn) {
    cookieAcceptBtn.addEventListener('click', () => {
      setCookie('tiendaaviso', '1', 365);
      cookieBanner.hidden = true;
    });
  }
}

// FAQ Accordion
document.querySelectorAll('.faq-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const expanded = trigger.getAttribute('aria-expanded') === 'true';
    const panel = document.getElementById(trigger.getAttribute('aria-controls') || '');
    trigger.setAttribute('aria-expanded', String(!expanded));
    if (panel) panel.hidden = expanded;
  });
});

// Facilities gallery filter + Lightbox
const filterTabs = document.querySelectorAll('.filter-tab[data-filter]');
const galleryItems = [...document.querySelectorAll('.gallery-item-btn')];

if (filterTabs.length && galleryItems.length) {
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.filter;
      filterTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      galleryItems.forEach((item) => {
        const match = cat === 'all' || item.dataset.category === cat;
        item.hidden = !match;
      });
    });
  });
}

const lightbox = document.getElementById('gallery-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
const lightboxClose = document.getElementById('lightbox-close');

if (lightbox && lightboxImg && galleryItems.length) {
  let visibleList = [];
  let currentIdx = 0;

  const showAt = (idx) => {
    if (!visibleList.length) return;
    currentIdx = (idx + visibleList.length) % visibleList.length;
    const item = visibleList[currentIdx];
    const img = item.querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    if (lightboxCaption) lightboxCaption.textContent = img.alt;
  };

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      visibleList = galleryItems.filter((el) => !el.hidden);
      const idx = visibleList.indexOf(item);
      lightbox.hidden = false;
      showAt(idx >= 0 ? idx : 0);
    });
  });

  const closeLightbox = () => {
    lightbox.hidden = true;
  };

  if (lightboxPrev) lightboxPrev.addEventListener('click', () => showAt(currentIdx - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => showAt(currentIdx + 1));
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showAt(currentIdx - 1);
    if (e.key === 'ArrowRight') showAt(currentIdx + 1);
  });
}

// Appointment request form (works client-side with validation + mailto summary)
const citaForm = document.getElementById('cita-form');
const citaStatus = document.getElementById('cita-status');
if (citaForm && citaStatus) {
  citaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!citaForm.checkValidity()) {
      citaForm.reportValidity();
      return;
    }
    const data = new FormData(citaForm);
    const nombre = String(data.get('nombre') || '').trim();
    const telefono = String(data.get('telefono') || '').trim();
    const tratamiento = String(data.get('tratamiento') || 'Primera valoración');
    const horario = String(data.get('horario') || 'Indiferente');
    const mensaje = String(data.get('mensaje') || '').trim();

    const subject = encodeURIComponent(`Solicitud de cita - ${tratamiento} (${nombre})`);
    const body = encodeURIComponent(
      `Nombre: ${nombre}\nTeléfono: ${telefono}\nTratamiento: ${tratamiento}\nPreferencia horaria: ${horario}\nComentarios: ${mensaje || '-'}`
    );
    const mailtoHref = `mailto:info@clinicadentaldiazfonseca.es?subject=${subject}&body=${body}`;

    citaStatus.innerHTML = `
      <strong>¡Solicitud preparada, ${nombre.replace(/[<>&"]/g, '')}!</strong><br />
      Para confirmar tu cita ahora mismo puedes enviarnos estos datos por correo o llamarnos directamente:<br />
      <div style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap;">
        <a class="btn btn-primary btn-sm" href="${mailtoHref}">Enviar por email a la clínica</a>
        <a class="btn btn-outline btn-sm" href="tel:+34985252309">Llamar al 985 25 23 09</a>
      </div>
    `;
    citaStatus.hidden = false;
    citaStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}
