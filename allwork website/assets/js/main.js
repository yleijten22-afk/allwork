/* ============================================
   All-Work Services — Main Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // STICKY HEADER
  // ============================================================
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  // ============================================================
  // MOBIEL MENU
  // ============================================================
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav  = document.querySelector('.mobile-nav');
  if (menuToggle && mobileNav) {
    const spans = menuToggle.querySelectorAll('span');
    const openMenu = () => {
      mobileNav.classList.add('active');
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    };
    const closeMenu = () => {
      mobileNav.classList.remove('active');
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    };
    menuToggle.addEventListener('click', () =>
      mobileNav.classList.contains('active') ? closeMenu() : openMenu()
    );
    mobileNav.querySelectorAll('a').forEach(link =>
      link.addEventListener('click', closeMenu)
    );
  }

  // ============================================================
  // SCROLL ANIMATIES
  // ============================================================
  const animatedEls = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
  if (animatedEls.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    animatedEls.forEach(el => observer.observe(el));
  }

  // ============================================================
  // FAQ ACCORDION
  // ============================================================
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer   = item.querySelector('.faq-answer');
    if (!question || !answer) return;
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(other => {
        other.classList.remove('active');
        const a = other.querySelector('.faq-answer');
        if (a) a.style.maxHeight = null;
      });
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // ============================================================
  // BEFORE/AFTER SLIDER
  // ============================================================
  document.querySelectorAll('.ba-slider').forEach(slider => {
    const handle = slider.querySelector('.ba-handle');
    const after  = slider.querySelector('.ba-after');
    let isDragging = false;
    const updateSlider = (x) => {
      const rect = slider.getBoundingClientRect();
      let pos = ((x - rect.left) / rect.width) * 100;
      pos = Math.max(5, Math.min(95, pos));
      handle.style.left    = pos + '%';
      after.style.clipPath = `inset(0 0 0 ${pos}%)`;
    };
    slider.addEventListener('mousedown',  (e) => { isDragging = true; updateSlider(e.clientX); });
    window.addEventListener('mousemove',  (e) => { if (isDragging) updateSlider(e.clientX); });
    window.addEventListener('mouseup',    ()  => { isDragging = false; });
    slider.addEventListener('touchstart', (e) => { isDragging = true; updateSlider(e.touches[0].clientX); });
    slider.addEventListener('touchmove',  (e) => { if (isDragging) { e.preventDefault(); updateSlider(e.touches[0].clientX); } }, { passive: false });
    slider.addEventListener('touchend',   ()  => { isDragging = false; });
  });

  // ============================================================
  // FORMULIER VERZENDING (demo)
  // ============================================================
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      if (!btn) return;
      const original = btn.textContent;
      btn.textContent      = 'Verzonden! ✓';
      btn.style.background = 'var(--color-success)';
      btn.style.color      = '#fff';
      setTimeout(() => {
        btn.textContent    = original;
        btn.style.background = '';
        btn.style.color      = '';
        form.reset();
      }, 3000);
    });
  });

  // ============================================================
  // SMOOTH SCROLL
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      e.preventDefault();
      const target = document.querySelector(id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ============================================================
  // DIENSTEN TABS
  // ============================================================
  const tabBtns = document.querySelectorAll('.tab-btn');
  if (tabBtns.length > 0) {
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const panel = document.getElementById('tab-' + btn.dataset.tab);
        if (panel) panel.classList.add('active');
      });
    });
  }

  // ============================================================
  // REVIEWS CAROUSEL
  // ============================================================
  const reviewsTrack = document.getElementById('reviews-track');
  if (reviewsTrack && typeof SITE_DATA !== 'undefined' && SITE_DATA.reviews.length > 0) {
    const GOOGLE_G = `<svg class="review-google-g" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>`;
    const buildCard = (r) => `
      <div class="review-card">
        <div class="review-card-header">
          <div class="review-stars">${'★'.repeat(r.rating)}</div>
          ${GOOGLE_G}
        </div>
        <p class="review-text">${r.text}</p>
        <div class="review-author">
          <div class="review-avatar">${r.avatar}</div>
          <div>
            <div class="review-name">${r.name}</div>
            <div class="review-date">${r.date}</div>
          </div>
        </div>
      </div>`;
    const cards = SITE_DATA.reviews.map(buildCard).join('');
    reviewsTrack.innerHTML = cards + cards;
  }

  // ============================================================
  // PROJECT OVERLAY
  // ============================================================
  const overlay     = document.getElementById('projectOverlay');
  const overlayBody = document.getElementById('projectOverlayBody');

  if (overlay && overlayBody && typeof SITE_DATA !== 'undefined') {

    const buildImages = (data) => {
      const imgs = data.images;
      if (!imgs) return `<div class="po-img full"><div class="placeholder-img img-project" style="height:100%"><span>${data.title}</span></div></div>`;

      // Voor/Na layout (project 3)
      if (imgs.before && imgs.after) {
        return `
          <div class="po-img full">
            <img src="${imgs.after}" alt="Na — ${data.title}" style="width:100%;height:100%;object-fit:cover;">
          </div>
          <div class="po-img">
            <img src="${imgs.before}" alt="Voor — ${data.title}" style="width:100%;height:100%;object-fit:cover;">
          </div>
          <div class="po-img" style="display:flex;align-items:center;justify-content:center;background:var(--color-bg-alt);">
            <div style="text-align:center;padding:24px;">
              <div style="font-size:2rem;margin-bottom:12px;">✓</div>
              <div style="font-weight:600;color:var(--color-heading);">Volledig gerenoveerd</div>
              <div style="font-size:0.85rem;color:var(--color-text-muted);margin-top:8px;">Van oud naar nieuw</div>
            </div>
          </div>`;
      }

      // Meerdere after-foto's (projecten 1 & 2)
      if (imgs.after && imgs.extra1 && imgs.extra2) {
        return `
          <div class="po-img full">
            <img src="${imgs.after}" alt="${data.title}" style="width:100%;height:100%;object-fit:cover;">
          </div>
          <div class="po-img">
            <img src="${imgs.extra1}" alt="${data.title} detail" style="width:100%;height:100%;object-fit:cover;">
          </div>
          <div class="po-img">
            <img src="${imgs.extra2}" alt="${data.title} detail" style="width:100%;height:100%;object-fit:cover;">
          </div>`;
      }

      return `<div class="po-img full"><img src="${imgs.after}" alt="${data.title}" style="width:100%;height:100%;object-fit:cover;"></div>`;
    };

    const openOverlay = (id) => {
      const data = SITE_DATA.projects[id];
      if (!data) return;
      const detailsHTML = data.details.map(d => `
        <div class="project-overlay-detail">
          <div class="detail-label">${d.label}</div>
          <div class="detail-value">${d.value}</div>
        </div>`).join('');

      overlayBody.innerHTML = `
        <div class="project-overlay-tag">${data.tag}</div>
        <h2>${data.title}</h2>
        <p>${data.description}</p>
        <div class="project-overlay-details">${detailsHTML}</div>
        <div class="project-overlay-images">${buildImages(data)}</div>
        <h3>Over dit project</h3>
        <p>${data.work}</p>
        <div style="margin-top:32px;padding:28px;background:var(--color-accent-light);border-radius:var(--radius-lg);text-align:center;border:1px solid var(--color-accent-subtle);">
          <p style="margin-bottom:16px;font-weight:600;color:var(--color-heading);">Wilt u ook zo'n resultaat?</p>
          <a href="${SITE_CONFIG.quoteHref}" class="btn btn-primary btn-sm">${SITE_CONFIG.quoteLabel} →</a>
        </div>`;

      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    const closeOverlay = () => {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    };

    document.querySelectorAll('.project-card[data-project]').forEach(card => {
      card.addEventListener('click', () => openOverlay(card.dataset.project));
    });

    const backdrop = overlay.querySelector('.project-overlay-backdrop');
    const closeBtn = overlay.querySelector('.project-overlay-close button');
    if (backdrop) backdrop.addEventListener('click', closeOverlay);
    if (closeBtn) closeBtn.addEventListener('click', closeOverlay);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('active')) closeOverlay();
    });
  }

});
