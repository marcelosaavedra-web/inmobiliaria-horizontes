/* ══════════════════════════════════════════════
   Horizontes Inmobiliaria — main.js
   Header scroll / Mobile menu / WhatsApp form
   / Smooth scroll / Scroll animations
══════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── 1. Header shadow on scroll ───────────── */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── 2. Mobile burger toggle ──────────────── */
  const burger  = document.getElementById('burger');
  const mainNav = document.getElementById('main-nav');

  if (burger && mainNav) {
    burger.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      burger.classList.toggle('open', isOpen);
      burger.setAttribute('aria-expanded', String(isOpen));
    });

    // Close on nav link click
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on outside click
    document.addEventListener('click', e => {
      if (header && !header.contains(e.target)) {
        mainNav.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ── 3. WhatsApp contact card button ─────── */
  const waBtn     = document.getElementById('wa-send-btn');
  const selectEl  = document.getElementById('interes');
  const nombreEl  = document.getElementById('nombre-wa');

  if (waBtn && selectEl) {
    waBtn.addEventListener('click', () => {
      const topic  = selectEl.value;
      const nombre = nombreEl ? nombreEl.value.trim() : '';
      const intro  = nombre
        ? `Hola%20Berta,%20soy%20${encodeURIComponent(nombre)}%20y%20vi%20la%20p%C3%A1gina%20web%20de%20Horizontes%20Inmobiliaria.%20Quiero%20asesor%C3%ADa%20sobre%20`
        : 'Hola%20Berta,%20vi%20la%20p%C3%A1gina%20web%20de%20Horizontes%20Inmobiliaria%20y%20quiero%20asesor%C3%ADa%20sobre%20';
      const msg = `${intro}${topic}.`;
      window.open(`https://wa.me/56962969714?text=${msg}`, '_blank', 'noopener,noreferrer');
    });
  }

  /* ── 4. Smooth scroll for anchor links ───── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const headerH = header ? header.offsetHeight : 74;
      const top     = target.getBoundingClientRect().top + window.scrollY - headerH - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ── 5. Scroll-reveal animation ──────────── */
  const animEls = document.querySelectorAll('[data-aos]');
  if (animEls.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.closest('.cards-grid')
              ? Array.from(entry.target.parentElement.children).indexOf(entry.target) * 120
              : 0;
            setTimeout(() => {
              entry.target.classList.add('aos-visible');
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    animEls.forEach(el => observer.observe(el));
  } else {
    animEls.forEach(el => el.classList.add('aos-visible'));
  }

  /* ── 6. Masterplan 360° tabs ─────────────── */
  const mpTabs        = document.querySelectorAll('.masterplan-tab');
  const visor360      = document.getElementById('visor-360');
  const fullscreenBtn = document.getElementById('masterplan-fullscreen-btn');

  if (mpTabs.length && visor360) {
    mpTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const nextSrc   = tab.getAttribute('data-src');
        const nextTitle = tab.getAttribute('data-title');
        if (!nextSrc) return;

        mpTabs.forEach(t => {
          const isCurrent = t === tab;
          t.classList.toggle('active', isCurrent);
          t.setAttribute('aria-selected', String(isCurrent));
        });

        if (visor360.getAttribute('src') !== nextSrc) {
          visor360.setAttribute('src', nextSrc);
        }
        if (nextTitle) {
          visor360.setAttribute('title', nextTitle);
        }
        if (fullscreenBtn) {
          fullscreenBtn.setAttribute('href', nextSrc);
        }
      });
    });
  }

})();
