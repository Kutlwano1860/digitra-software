/* ═══════════════════════════════════════════
   DIGITRA SOFTWARE — Global JavaScript
   main.js
═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── NAVBAR SCROLL ── */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  /* ── MOBILE MENU ── */
  window.toggleMenu = function () {
    const menu = document.getElementById('mobileMenu');
    if (!menu) return;
    menu.classList.toggle('open');
    document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
  };

  // Close on outside click
  document.addEventListener('click', (e) => {
    const menu = document.getElementById('mobileMenu');
    const hamburger = document.getElementById('hamburger');
    if (menu && hamburger && menu.classList.contains('open')
        && !menu.contains(e.target) && !hamburger.contains(e.target)) {
      menu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // Keyboard support
  const hamburger = document.getElementById('hamburger');
  if (hamburger) {
    hamburger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') window.toggleMenu();
    });
  }

  /* ── ACTIVE NAV LINK ── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && (href === currentPage || href.endsWith(currentPage))) {
      link.classList.add('active');
    }
  });

  /* ── SCROLL REVEAL ── */
  document.body.classList.add('js-ready');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ── SMOOTH ANCHOR SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        // close mobile menu if open
        const menu = document.getElementById('mobileMenu');
        if (menu && menu.classList.contains('open')) {
          menu.classList.remove('open');
          document.body.style.overflow = '';
        }
      }
    });
  });

  /* ── STAT COUNTER ANIMATION ── */
  window.animateCounter = function (el, target, suffix, duration) {
    duration = duration || 1800;
    let start = null;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.floor(eased * target);
      el.innerHTML = val + '<span>' + suffix + '</span>';
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const nums = entry.target.querySelectorAll('.hero-stat-num, .stat-num');
        nums.forEach((el, i) => {
          const target = parseInt(el.dataset.target || '0');
          const suffix = el.dataset.suffix || '';
          setTimeout(() => window.animateCounter(el, target, suffix), i * 150);
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stats-row, .hero-stats').forEach(el => statsObserver.observe(el));

  /* ── PARALLAX ORBS ── */
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    document.querySelectorAll('.hero-orb').forEach((orb, i) => {
      const depth = (i + 1) * 0.3;
      orb.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
    });
  }, { passive: true });

  /* ── FORM SUBMIT ── */
  window.handleFormSubmit = function (btn) {
    const form = btn.closest('form') || btn.closest('.contact-form-card') || btn.parentElement;
    const inputs = form.querySelectorAll('.form-input, .form-textarea');
    let valid = true;
    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.style.borderColor = '#ef4444';
        input.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.1)';
        valid = false;
        setTimeout(() => { input.style.borderColor = ''; input.style.boxShadow = ''; }, 2500);
      }
    });
    if (!valid) return;

    btn.disabled = true;
    const original = btn.innerHTML;
    btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation:spin 1s linear infinite"><path d="M21 12a9 9 0 11-6.219-8.56"/></svg> Sending...`;

    setTimeout(() => {
      btn.style.background = '#10b981';
      btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Message Sent!`;
      setTimeout(() => {
        btn.disabled = false;
        btn.style.background = '';
        btn.innerHTML = original;
      }, 3000);
    }, 1800);
  };

});
