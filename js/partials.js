/* ============================================================
   KONARK INTERNATIONAL — SHARED PARTIALS (header/footer injected)
   Keeps nav/footer DRY across all pages.
   ============================================================ */
(function () {
  "use strict";

  const nav = [
    { label: "About", key: "about", children: [
      { t: "Our Story", d: "Where Konark began", href: "about.html" },
      { t: "Mission & Vision", d: "What drives us forward", href: "about.html#mission" },
      { t: "Why Konark", d: "Our difference", href: "about.html#why" },
      { t: "Leadership", d: "The people behind the work", href: "about.html#leadership" },
      { t: "Certifications", d: "Standards & memberships", href: "about.html#certifications" },
    ]},
    { label: "Services", key: "services", wide: true, children: [
      { t: "International Recruitment", d: "Cross-border talent sourcing", href: "services-international-recruitment.html" },
      { t: "Hospitality Recruitment", d: "Hotels, resorts & F&B", href: "services-hospitality-recruitment.html" },
      { t: "Hotel Staffing", d: "Full property manning", href: "services-hotel-staffing.html" },
      { t: "Restaurant Recruitment", d: "Front & back of house", href: "services-restaurant-recruitment.html" },
      { t: "QSR Recruitment", d: "Quick-service operations", href: "services-qsr-recruitment.html" },
      { t: "Catering Recruitment", d: "Industrial & event catering", href: "services-catering-recruitment.html" },
      { t: "Facility Management", d: "FM workforce solutions", href: "services-facility-management.html" },
      { t: "Workforce Solutions", d: "End-to-end staffing", href: "services.html" },
      { t: "Workforce Deployment", d: "Mobilisation & support", href: "services-workforce-deployment.html" },
    ]},
    { label: "Industries", key: "industries", wide: true, children: [
      { t: "Hotels & Resorts", d: "Luxury & business properties", href: "industries-hotels-resorts.html" },
      { t: "Restaurants", d: "Dining & fine restaurants", href: "industries-restaurants.html" },
      { t: "QSR", d: "Quick-service restaurant chains", href: "industries-qsr.html" },
      { t: "Catering", d: "Contract & remote catering", href: "industries-catering.html" },
      { t: "Facility Management", d: "Integrated FM services", href: "industries-facility-management.html" },
      { t: "Remote Operations", d: "Off-site & offshore support", href: "industries-remote-operations.html" },
    ]},
    { label: "Global Reach", key: "global", children: [
      { t: "Gulf", d: "Middle East markets", href: "global-reach-gulf.html" },
      { t: "Europe", d: "European operations", href: "global-reach-europe.html" },
      { t: "Asia Pacific", d: "APAC markets", href: "global-reach-asia-pacific.html" },
      { t: "All Regions", d: "See full global reach", href: "global-reach.html" },
    ]},
    { label: "Training", key: "training", children: [
      { t: "Training Programs", d: "Skill-building curricula", href: "training.html" },
      { t: "Skill Assessment", d: "Competency evaluation", href: "training-skill-assessment.html" },
      { t: "Trade Testing", d: "Practical verification", href: "training-trade-testing.html" },
      { t: "Pre-Deployment", d: "Orientation & readiness", href: "training-pre-deployment.html" },
    ]},
    { label: "Employers", key: "employers", children: [
      { t: "Hire Talent", d: "Start your requirement", href: "employers-hire-talent.html" },
      { t: "Recruitment Process", d: "How we work with you", href: "employers-process.html" },
      { t: "Submit Requirement", d: "Send your manpower need", href: "employers-submit-requirement.html" },
      { t: "Employer Resources", d: "Guides & insight", href: "employers.html" },
    ]},
    { label: "Candidates", key: "candidates", children: [
      { t: "Find Jobs", d: "Browse opportunities", href: "candidates-jobs.html" },
      { t: "Register", d: "Create your profile", href: "candidates-register.html" },
      { t: "Submit CV", d: "Upload your resume", href: "candidates-submit-cv.html" },
      { t: "Candidate Resources", d: "Advice & guidance", href: "candidates.html" },
    ]},
    { label: "Insights", key: "insights", href: "insights.html" },
    { label: "Contact", key: "contact", href: "contact.html" },
  ];

  const logoSvg = `<svg class="logo-mark" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="24" cy="24" r="22.5" stroke="#E8842C" stroke-width="1.3" opacity="0.55"/>
    <g stroke="#E8842C" stroke-width="1.8" stroke-linecap="round" class="sun-rays">
      <line x1="24" y1="7" x2="24" y2="12"/>
      <line x1="14.5" y1="11" x2="16.8" y2="14.6"/>
      <line x1="8.5" y1="18.5" x2="12.5" y2="20.2"/>
      <line x1="33.5" y1="11" x2="31.2" y2="14.6"/>
      <line x1="39.5" y1="18.5" x2="35.5" y2="20.2"/>
      <line x1="9.5" y1="28.5" x2="13.3" y2="27.4"/>
      <line x1="38.5" y1="28.5" x2="34.7" y2="27.4"/>
    </g>
    <circle cx="24" cy="30" r="7.5" fill="#E8842C"/>
  </svg>`;

  /* ---- HEADER ---- */
  const header = document.createElement("header");
  header.className = "site-header transparent";
  header.id = "site-header";
  let navHtml = "";
  nav.forEach((n) => {
    const href = n.href || "#";
    const chev = n.children ? `<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>` : "";
    navHtml += `<div class="nav-item"><a class="nav-link" href="${href}" data-nav="${n.key}">${n.label}${chev}</a>`;
    if (n.children) {
      navHtml += `<div class="dropdown${n.wide ? " wide" : ""}">`;
      n.children.forEach((c) => {
        navHtml += `<a href="${c.href}"><span class="dt">${c.t}</span><span class="dd">${c.d}</span></a>`;
      });
      navHtml += `</div>`;
    }
    navHtml += `</div>`;
  });
  header.innerHTML = `<div class="header-inner">
    <a href="index.html" class="logo" aria-label="Konark International home">
      ${logoSvg}
      <span class="logo-text"><span class="lt-name">Konark</span><span class="lt-tag">International</span></span>
    </a>
    <nav class="main-nav" aria-label="Primary">${navHtml}</nav>
    <div class="header-actions">
      <a href="candidates-jobs.html" class="btn btn-outline-light btn-sm btn-cta">Find Opportunities</a>
      <a href="employers-hire-talent.html" class="btn btn-gold btn-sm btn-cta">Hire Talent</a>
      <button class="menu-toggle" aria-label="Open menu" aria-expanded="false"><span></span></button>
    </div>
  </div>`;
  document.body.prepend(header);

  /* ---- MOBILE MENU ---- */
  let mmHtml = "";
  nav.forEach((n) => {
    const href = n.href || "#";
    if (n.children) {
      mmHtml += `<div class="mm-section"><button class="mm-trigger" data-nav="${n.key}">${n.label}<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></button><div class="mm-panel">`;
      n.children.forEach((c) => { mmHtml += `<a href="${c.href}">${c.t}</a>`; });
      mmHtml += `</div></div>`;
    } else {
      mmHtml += `<div class="mm-section"><a class="mm-trigger" href="${href}" data-nav="${n.key}">${n.label}</a></div>`;
    }
  });
  const mm = document.createElement("div");
  mm.className = "mobile-menu";
  mm.innerHTML = `${mmHtml}
    <div class="mm-cta">
      <a href="employers-hire-talent.html" class="btn btn-gold btn-block">Hire Talent</a>
      <a href="candidates-jobs.html" class="btn btn-outline-light btn-block">Find Opportunities</a>
    </div>`;
  document.body.append(mm);

  /* ---- STICKY MOBILE CTA ---- */
  const sticky = document.createElement("div");
  sticky.className = "sticky-cta";
  sticky.innerHTML = `<a href="employers-hire-talent.html" class="btn btn-gold btn-sm">Hire Talent</a><a href="candidates-jobs.html" class="btn btn-outline-light btn-sm">Find Jobs</a>`;
  document.body.append(sticky);

  /* ---- FLOATING CONTACT ---- */
  const fc = document.createElement("div");
  fc.className = "floating-contact";
  fc.innerHTML = `<a href="tel:+910000000000" class="fc-call" aria-label="Call us"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></a>
    <a href="https://wa.me/910000000000" class="fc-wa" aria-label="WhatsApp" target="_blank" rel="noopener"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.6 6.3A7.85 7.85 0 0 0 12.05 4 7.94 7.94 0 0 0 4.1 11.9a7.86 7.86 0 0 0 1.06 3.97L4 20l4.25-1.11a7.94 7.94 0 0 0 3.8.97h.01A7.94 7.94 0 0 0 20 11.9a7.86 7.86 0 0 0-2.4-5.6zm-5.55 12.2h-.01a6.6 6.6 0 0 1-3.36-.92l-.24-.14-2.52.66.67-2.46-.16-.25a6.6 6.6 0 0 1 10.16-8.13 6.55 6.55 0 0 1 1.93 4.67 6.6 6.6 0 0 1-6.47 6.57zm3.62-4.94c-.2-.1-1.17-.58-1.35-.64-.18-.07-.31-.1-.45.1-.13.2-.51.64-.63.77-.12.13-.23.15-.43.05-.2-.1-.84-.31-1.6-.99-.59-.53-.99-1.18-1.1-1.38-.12-.2-.01-.31.09-.41.09-.09.2-.23.3-.35.1-.12.13-.2.2-.34.07-.13.03-.25-.02-.35-.05-.1-.45-1.08-.61-1.48-.16-.39-.33-.34-.45-.34h-.39c-.13 0-.35.05-.53.25-.18.2-.7.68-.7 1.66 0 .98.71 1.92.81 2.05.1.13 1.4 2.14 3.4 3 .47.21.84.33 1.13.42.48.15.91.13 1.25.08.38-.06 1.17-.48 1.34-.94.16-.46.16-.86.12-.94-.05-.08-.18-.13-.38-.23z"/></svg></a>`;
  document.body.append(fc);

  /* ---- SCROLL PROGRESS ---- */
  const sp = document.createElement("div");
  sp.className = "scroll-progress";
  document.body.append(sp);
})();
