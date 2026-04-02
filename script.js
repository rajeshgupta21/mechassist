/* ═══════════════════════════════════════════════════════════
   MECHASSIST — SCRIPT.JS
   Vanilla JS — no frameworks, no libraries
   Features:
     · Sticky header shadow on scroll
     · Hamburger mobile nav toggle
     · Smooth-scroll with offset for sticky header
     · Scroll-reveal (IntersectionObserver)
     · Animated counters (impact + EV sections)
     · Awards marquee pause on focus/hover (CSS handles hover)
═══════════════════════════════════════════════════════════ */

'use strict';

/* ─── HEADER SCROLL SHADOW ──────────────────────────────── */
(function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;

  function onScroll() {
    if (window.scrollY > 8) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Run once on load
})();


/* ─── HAMBURGER MENU ────────────────────────────────────── */
(function initHamburger() {
  const btn = document.getElementById('hamburger');
  const nav = document.getElementById('primary-nav');
  if (!btn || !nav) return;

  btn.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', isOpen.toString());
  });

  // Close nav when a link inside it is clicked
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });

  // Close nav on outside click
  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target) && !btn.contains(e.target)) {
      nav.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
})();


/* ─── SMOOTH SCROLL WITH HEADER OFFSET ─────────────────── */
(function initSmoothScroll() {
  const header = document.getElementById('site-header');

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const headerH = header ? header.offsetHeight : 0;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerH - 16;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });
})();


/* ─── SCROLL REVEAL (IntersectionObserver) ──────────────── */
(function initReveal() {
  // Add .reveal to key sections/elements
  const revealSelectors = [
    '.hero-content',
    '.hero-visual',
    '.service-card',
    '.helpline-content',
    '.helpline-visual',
    '.cng-content',
    '.cng-visual',
    '.feature-card',
    '.impact-card',
    '.award-item',
    '.section-header',
    '.ev-stat',
    '.footer-brand',
    '.footer-col',
  ];

  revealSelectors.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) {
      el.classList.add('reveal');
    });
  });

  // Stagger grids
  const staggerSelectors = [
    '.services-grid',
    '.service360-grid',
    '.impact-grid',
    '.ev-stats',
    '.footer-nav',
  ];

  staggerSelectors.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) {
      el.classList.add('reveal-stagger');
    });
  });

  if (!('IntersectionObserver' in window)) {
    // Fallback: show everything immediately
    document.querySelectorAll('.reveal, .reveal-stagger').forEach(function (el) {
      el.classList.add('visible');
    });
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal, .reveal-stagger').forEach(function (el) {
    observer.observe(el);
  });
})();


/* ─── ANIMATED COUNTERS ─────────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('[data-target]');
  if (!counters.length) return;

  function formatNumber(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'L+';
    if (n >= 100000)  return (n / 100).toFixed(0) + 'K+';
    if (n >= 1000)    return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K+';
    return n.toString();
  }

  function animateCounter(el) {
    const target  = parseInt(el.getAttribute('data-target'), 10);
    const suffix  = el.hasAttribute('data-suffix') ? el.getAttribute('data-suffix') : '';
    const duration = 1800; // ms
    const start    = performance.now();

    function step(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased    = 1 - Math.pow(1 - progress, 3);
      const current  = Math.round(eased * target);

      el.textContent = formatNumber(current) + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = formatNumber(target) + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const counterObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach(function (el) {
    counterObserver.observe(el);
  });
})();


/* ─── ACTIVE NAV LINK ON SCROLL ─────────────────────────── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  const header  = document.getElementById('site-header');
  const headerH = header ? header.offsetHeight + 24 : 80;

  function setActive() {
    let current = '';
    sections.forEach(function (section) {
      const top = section.getBoundingClientRect().top;
      if (top <= headerH) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === '#' + current);
    });
  }

  window.addEventListener('scroll', setActive, { passive: true });
  setActive();
})();
