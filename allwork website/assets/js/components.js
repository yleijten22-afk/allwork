/* ============================================
   COMPONENTS — Bouwt en injecteert header en footer.
   Leest van SITE_CONFIG (config.js).
   Vereist dat config.js eerder geladen is.
   ============================================ */

(function () {
  'use strict';

  // --- SVG constanten ---
  const ICON_LOGO = `<svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/></svg>`;
  const ICON_PHONE = `<svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>`;
  const ICON_MAIL  = `<svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`;
  const ICON_WA    = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;

  // Helper: bouw logo HTML
  function buildLogo(lightMode) {
    return `
      <a href="index.html" class="logo">
        <img src="assets/images/logo.png" alt="All-Work Services Logo" class="header-logo-img">
      </a>`;
  }

  // Helper: bouw nav links HTML
  function buildNavLinks(currentPage) {
    return SITE_CONFIG.nav.map(item => {
      const active = item.key === currentPage ? ' class="active"' : '';
      return `<a href="${item.href}"${active}>${item.label}</a>`;
    }).join('');
  }

  // --- HEADER ---
  function buildHeader(currentPage) {
    const navLinks = buildNavLinks(currentPage);
    return `
    <header class="header">
      <div class="header-inner">
        ${buildLogo(false)}
        <nav class="nav">
          <div class="nav-links">${navLinks}</div>
          <a href="${SITE_CONFIG.quoteHref}" class="btn btn-primary header-cta">${SITE_CONFIG.quoteLabel}</a>
        </nav>
        <button class="menu-toggle" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
      <div class="mobile-nav">
        ${navLinks}
        <a href="${SITE_CONFIG.quoteHref}" class="btn btn-primary">${SITE_CONFIG.quoteLabel}</a>
      </div>
    </header>`;
  }

  // --- FOOTER ---
  function buildFooter() {
    const c = SITE_CONFIG;

    const serviceLinks = c.services.map(s =>
      `<a href="${s.href}">${s.label}</a>`
    ).join('');

    const navLinks = c.nav
      .filter(n => n.key !== 'quote')
      .map(n => `<a href="${n.href}">${n.label}</a>`)
      .join('');

    return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            ${buildLogo(true)}
            <p>${c.brand.tagline}</p>
          </div>
          <div>
            <h4>Diensten</h4>
            <div class="footer-links">${serviceLinks}</div>
          </div>
          <div>
            <h4>Navigatie</h4>
            <div class="footer-links">${navLinks}</div>
          </div>
          <div>
            <h4>Contact</h4>
            <div class="footer-contact-item">
              ${ICON_PHONE}<span>${c.contact.phone}</span>
            </div>
            <div class="footer-contact-item">
              ${ICON_MAIL}<span>${c.contact.email}</span>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; ${c.copyrightYear} ${c.brand.name}. Alle rechten voorbehouden.</p>
        </div>
      </div>
    </footer>
    <a href="https://wa.me/${c.contact.phoneWhatsapp}" target="_blank" rel="noopener"
       class="whatsapp-float" aria-label="Chat op WhatsApp">
      ${ICON_WA}
    </a>`;
  }

  // --- INITIALISATIE ---
  function init() {
    // Lees actieve pagina van body data-page attribuut
    const currentPage = document.body.dataset.page || '';

    // Inject header
    const headerEl = document.getElementById('site-header');
    if (headerEl) headerEl.innerHTML = buildHeader(currentPage);

    // Inject footer
    const footerEl = document.getElementById('site-footer');
    if (footerEl) footerEl.innerHTML = buildFooter();

    // Voeg merknaam toe aan paginatitel (na " | ")
    if (SITE_CONFIG.brand.name && !document.title.includes(SITE_CONFIG.brand.name)) {
      document.title = document.title
        ? document.title + ' | ' + SITE_CONFIG.brand.name
        : SITE_CONFIG.brand.name;
    }

    // Stel meta description bij als er een data-description attribuut op body staat
    const desc = document.body.dataset.description;
    if (desc) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        document.head.appendChild(metaDesc);
      }
      metaDesc.content = desc;
    }
  }

  // Voer direct uit (scripts staan onderaan body, DOM is beschikbaar)
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

}());
