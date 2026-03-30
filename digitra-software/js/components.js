/* ═══════════════════════════════════════════
   DIGITRA SOFTWARE — Shared Components
   components.js  (nav + footer injected)
═══════════════════════════════════════════ */

(function () {

  /* ── Detect root path (works for both root & /pages/) ── */
  const isSubPage = window.location.pathname.includes('/pages/');
  const root = isSubPage ? '../' : './';

  /* ══════════════ NAVBAR HTML ══════════════ */
  const navHTML = `
  <nav id="navbar">
    <div class="nav-inner">
      <a class="nav-logo" href="${root}index.html">
        <div class="nav-logo-mark">
          <img src="${root}images/logo.png" alt="Digitra Software Logo" />
        </div>
      </a>
      <div class="nav-links">
        <a href="${root}index.html">Home</a>
        <a href="${root}pages/services.html">Services</a>
        <a href="${root}pages/portfolio.html">Work</a>
        <a href="${root}pages/about.html">About</a>
        <a href="${root}pages/blog.html">Insights</a>
        <a href="${root}pages/careers.html">Careers</a>
        <a href="${root}pages/contact.html">Contact</a>
      </div>
      <div class="nav-cta">
        <a href="${root}pages/contact.html" class="btn btn-secondary" style="padding:10px 18px;font-size:13px;">Get in Touch</a>
        <a href="${root}pages/contact.html" class="btn btn-primary" style="padding:10px 20px;font-size:13px;">
          Start Project
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
        </a>
      </div>
      <div class="hamburger" id="hamburger" onclick="toggleMenu()" role="button" aria-label="Toggle navigation menu" tabindex="0">
        <span></span><span></span><span></span>
      </div>
    </div>
  </nav>

  <!-- Mobile Menu -->
  <div class="mobile-menu" id="mobileMenu">
    <a href="${root}index.html" onclick="toggleMenu()">Home</a>
    <a href="${root}pages/services.html" onclick="toggleMenu()">Services</a>
    <a href="${root}pages/portfolio.html" onclick="toggleMenu()">Work</a>
    <a href="${root}pages/about.html" onclick="toggleMenu()">About</a>
    <a href="${root}pages/blog.html" onclick="toggleMenu()">Insights</a>
    <a href="${root}pages/careers.html" onclick="toggleMenu()">Careers</a>
    <a href="${root}pages/contact.html" onclick="toggleMenu()">Contact</a>
    <div class="mobile-menu-btns">
      <a href="${root}pages/contact.html" class="btn btn-secondary" onclick="toggleMenu()">Get in Touch</a>
      <a href="${root}pages/contact.html" class="btn btn-primary" onclick="toggleMenu()">Start Your Project</a>
    </div>
  </div>`;

  /* ══════════════ FOOTER HTML ══════════════ */
  const footerHTML = `
  <footer id="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="nav-logo" href="${root}index.html">
            <div class="nav-logo-mark">
              <img src="${root}images/logo.png" alt="Digitra Software Logo" />
            </div>
          </a>
          <p>Building scalable digital solutions for modern businesses. Your technology partner for growth, innovation, and reliable software.</p>
          <a href="mailto:hello@digitrasoftware.co.za" class="footer-brand-email">📧 hello@digitrasoftware.co.za</a>
          <div class="footer-social">
            <a href="#" class="footer-social-btn" title="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="#" class="footer-social-btn" title="Twitter / X">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="#" class="footer-social-btn" title="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>
            </a>
            <a href="mailto:hello@digitrasoftware.co.za" class="footer-social-btn" title="Email">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </a>
          </div>
        </div>
        <div>
          <div class="footer-col-title">Services</div>
          <div class="footer-links">
            <a href="${root}pages/services.html">Website Development</a>
            <a href="${root}pages/services.html">Custom Software</a>
            <a href="${root}pages/services.html">SaaS Platforms</a>
            <a href="${root}pages/services.html">AI Integration</a>
            <a href="${root}pages/services.html">Cloud Applications</a>
            <a href="${root}pages/services.html">Automation</a>
          </div>
        </div>
        <div>
          <div class="footer-col-title">Company</div>
          <div class="footer-links">
            <a href="${root}pages/about.html">About Us</a>
            <a href="${root}pages/portfolio.html">Our Work</a>
            <a href="${root}pages/portfolio.html#casestudy">Case Studies</a>
            <a href="${root}pages/blog.html">Insights</a>
            <a href="${root}pages/careers.html">Careers</a>
            <a href="${root}pages/contact.html">Contact</a>
          </div>
        </div>
        <div>
          <div class="footer-col-title">Resources</div>
          <div class="footer-links">
            <a href="${root}pages/blog.html">Blog</a>
            <a href="${root}pages/contact.html">Get a Quote</a>
            <a href="${root}pages/contact.html">Book Consultation</a>
            <a href="${root}pages/contact.html">Newsletter</a>
          </div>
        </div>
        <div>
          <div class="footer-col-title">Legal</div>
          <div class="footer-links">
            <a href="${root}pages/privacy.html">Privacy Policy</a>
            <a href="${root}pages/terms.html">Terms of Service</a>
            <a href="${root}pages/privacy.html#cookies">Cookie Policy</a>
            <a href="${root}pages/privacy.html#data">Data Protection</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="footer-copy">
          © 2025 Digitra Software. All rights reserved. ·
          <a href="mailto:hello@digitrasoftware.co.za">hello@digitrasoftware.co.za</a>
        </div>
        <div class="footer-legal">
          <a href="${root}pages/privacy.html">Privacy</a>
          <a href="${root}pages/terms.html">Terms</a>
          <a href="${root}pages/privacy.html#cookies">Cookies</a>
        </div>
      </div>
    </div>
  </footer>`;

  /* ══ Inject into page ══ */
  const navPlaceholder = document.getElementById('nav-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (navPlaceholder) navPlaceholder.outerHTML = navHTML;
  if (footerPlaceholder) footerPlaceholder.outerHTML = footerHTML;

})();
