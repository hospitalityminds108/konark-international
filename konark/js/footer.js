/* ============================================================
   KONARK INTERNATIONAL — SHARED FOOTER INJECTOR
   ============================================================ */
(function () {
  "use strict";
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="footer-headline">
      <p class="label label-light reveal">Konark International</p>
      <h2 class="reveal reveal-delay-1" style="margin-top:1rem">Building Global Teams.<br><em style="color:var(--gold-300);font-style:italic">Creating Global Opportunities.</em></h2>
    </div>
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="logo" aria-label="Konark International">
          <svg class="logo-mark" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <circle cx="24" cy="24" r="22.5" stroke="#E8842C" stroke-width="1.3" opacity="0.55"/>
            <g stroke="#E8842C" stroke-width="1.8" stroke-linecap="round">
              <line x1="24" y1="7" x2="24" y2="12"/>
              <line x1="14.5" y1="11" x2="16.8" y2="14.6"/>
              <line x1="8.5" y1="18.5" x2="12.5" y2="20.2"/>
              <line x1="33.5" y1="11" x2="31.2" y2="14.6"/>
              <line x1="39.5" y1="18.5" x2="35.5" y2="20.2"/>
              <line x1="9.5" y1="28.5" x2="13.3" y2="27.4"/>
              <line x1="38.5" y1="28.5" x2="34.7" y2="27.4"/>
            </g>
            <circle cx="24" cy="30" r="7.5" fill="#E8842C"/>
          </svg>
          <span class="logo-text" style="color:var(--ivory)"><span class="lt-name">Konark</span><span class="lt-tag">International</span></span>
        </a>
        <p>A global workforce partner connecting skilled Indian professionals with leading employers across hospitality, catering, restaurants, QSR and facility management worldwide.</p>
        <div class="footer-social">
          <a href="#" aria-label="LinkedIn"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.34 18.34V10.5H5.67v7.84h2.67zM7 9.34a1.55 1.55 0 1 0 0-3.1 1.55 1.55 0 0 0 0 3.1zm11.34 9V14.1c0-2.32-1.24-3.4-2.9-3.4-1.34 0-1.94.74-2.27 1.26v-1.46h-2.67c.04.75 0 7.84 0 7.84h2.67v-4.38c0-.24.02-.48.09-.65.18-.48.61-.98 1.33-.98.94 0 1.32.71 1.32 1.76v4.25h2.43z"/></svg></a>
          <a href="#" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg></a>
          <a href="#" aria-label="Facebook"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
          <a href="#" aria-label="X"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="about.html">About Konark</a></li>
          <li><a href="about.html#why">Why Konark</a></li>
          <li><a href="about.html#leadership">Leadership</a></li>
          <li><a href="about.html#certifications">Certifications</a></li>
          <li><a href="clients.html">Clients</a></li>
          <li><a href="testimonials.html">Testimonials</a></li>
          <li><a href="media.html">Media</a></li>
          <li><a href="careers-with-konark.html">Careers With Us</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <ul>
          <li><a href="services-international-recruitment.html">International Recruitment</a></li>
          <li><a href="services-hospitality-recruitment.html">Hospitality Recruitment</a></li>
          <li><a href="services-hotel-staffing.html">Hotel Staffing</a></li>
          <li><a href="services-restaurant-recruitment.html">Restaurant Recruitment</a></li>
          <li><a href="services-qsr-recruitment.html">QSR Recruitment</a></li>
          <li><a href="services-catering-recruitment.html">Catering Recruitment</a></li>
          <li><a href="services-facility-management.html">Facility Management</a></li>
          <li><a href="services-workforce-deployment.html">Workforce Deployment</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Explore</h4>
        <ul>
          <li><a href="industries.html">Industries</a></li>
          <li><a href="global-reach.html">Global Reach</a></li>
          <li><a href="training.html">Training</a></li>
          <li><a href="employers.html">For Employers</a></li>
          <li><a href="candidates.html">For Candidates</a></li>
          <li><a href="insights.html">Insights</a></li>
          <li><a href="faq.html">FAQ</a></li>
          <li><a href="resources.html">Resources</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <div class="footer-contact">
          <div class="fc-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span>[VERIFIED OFFICE ADDRESS REQUIRED]</span></div>
          <div class="fc-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="m22 6-10 7L2 6"/></svg><a href="mailto:info@konarkinternational.com">info@konarkinternational.com</a></div>
          <div class="fc-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg><a href="tel:+910000000000">[VERIFIED PHONE REQUIRED]</a></div>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="footer-bottom-inner">
        <span>© <span data-year>2024</span> Konark International. All Rights Reserved.</span>
        <div class="footer-legal">
          <a href="privacy-policy.html">Privacy Policy</a>
          <a href="terms-and-conditions.html">Terms & Conditions</a>
          <a href="cookie-policy.html">Cookie Policy</a>
        </div>
      </div>
    </div>`;
  document.body.append(footer);
})();
