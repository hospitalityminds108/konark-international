/* ============================================================
   KONARK INTERNATIONAL — CORE INTERACTIONS
   Navy + Golden-Orange palette · Enhanced effects
   ============================================================ */
(function () {
  "use strict";
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  /* ---- HEADER SCROLL ---- */
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
    const sp = document.querySelector(".scroll-progress");
    if (sp) {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      sp.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
    }
    /* Parallax for hero glow */
    const glow = document.querySelector(".hero-glow");
    if (glow && !prefersReduced) {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        glow.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- MOBILE MENU ---- */
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.classList.toggle("open");
      mobileMenu.classList.toggle("open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    mobileMenu.querySelectorAll(".mm-trigger").forEach((t) => {
      if (t.tagName === "BUTTON") {
        t.addEventListener("click", () => {
          const sec = t.closest(".mm-section");
          sec.classList.toggle("open");
          const panel = sec.querySelector(".mm-panel");
          panel.style.maxHeight = sec.classList.contains("open") ? panel.scrollHeight + "px" : "0";
        });
      }
    });
    mobileMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        menuToggle.classList.remove("open");
        mobileMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---- REVEAL ON SCROLL (with stagger support) ---- */
  if (!prefersReduced && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    /* Stagger children inside reveal-stagger containers */
    document.querySelectorAll(".reveal-stagger").forEach((container) => {
      const children = Array.from(container.children);
      children.forEach((child, i) => {
        child.style.opacity = "0";
        child.style.transform = "translateY(30px)";
        child.style.transition = `opacity 0.8s var(--ease) ${i * 0.1}s, transform 0.8s var(--ease) ${i * 0.1}s`;
      });
      const sio = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            children.forEach((child) => { child.style.opacity = "1"; child.style.transform = "translateY(0)"; });
            sio.unobserve(e.target);
          }
        });
      }, { threshold: 0.15 });
      sio.observe(container);
    });
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
  }

  /* ---- HERO ENTRY ---- */
  const hero = document.querySelector(".home-hero");
  if (hero) setTimeout(() => hero.classList.add("in"), 120);

  /* ---- COUNTERS ---- */
  const counters = document.querySelectorAll("[data-count]");
  if (counters.length) {
    const animateCount = (el) => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      const dur = 1800;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent = (Number.isInteger(target) ? Math.floor(val) : val.toFixed(1)) + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target + suffix;
      };
      requestAnimationFrame(step);
    };
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.5 });
    counters.forEach((c) => cio.observe(c));
  }

  /* ---- FAQ ACCORDION ---- */
  document.querySelectorAll(".accordion-item").forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    const panel = item.querySelector(".accordion-panel");
    if (!trigger || !panel) return;
    trigger.setAttribute("aria-expanded", "false");
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      item.classList.toggle("open");
      panel.style.maxHeight = isOpen ? "0" : panel.scrollHeight + "px";
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  /* ---- CUSTOM CURSOR (desktop only) ---- */
  if (!isTouch && !prefersReduced) {
    const cursor = document.createElement("div");
    const follow = document.createElement("div");
    const view = document.createElement("div");
    cursor.className = "cursor"; follow.className = "cursor-follow"; view.className = "cursor-view";
    document.body.append(cursor, follow, view);
    let mx = 0, my = 0, fx = 0, fy = 0;
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx + "px"; cursor.style.top = my + "px";
      view.style.left = mx + "px"; view.style.top = my + "px";
    });
    const loop = () => {
      fx += (mx - fx) * 0.18; fy += (my - fy) * 0.18;
      follow.style.left = fx + "px"; follow.style.top = fy + "px";
      requestAnimationFrame(loop);
    };
    loop();
    document.querySelectorAll("a, button, .btn, .nav-link, [data-cursor]").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursor.classList.add("is-hover"); follow.classList.add("is-hover");
        const label = el.dataset.cursor;
        if (label) { view.textContent = label; view.classList.add("show"); }
      });
      el.addEventListener("mouseleave", () => {
        cursor.classList.remove("is-hover"); follow.classList.remove("is-hover");
        view.classList.remove("show");
      });
    });
  }

  /* ---- TESTIMONIAL ROTATION ---- */
  const tSlides = document.querySelectorAll(".testimonial-slide");
  const tNav = document.querySelectorAll(".testimonial-nav button");
  if (tSlides.length > 1) {
    let ti = 0;
    const go = (n) => {
      ti = (n + tSlides.length) % tSlides.length;
      tSlides.forEach((s, i) => s.classList.toggle("active", i === ti));
      tNav.forEach((b, i) => b.classList.toggle("active", i === ti));
    };
    tNav.forEach((b, i) => b.addEventListener("click", () => go(i)));
    if (!prefersReduced) setInterval(() => go(ti + 1), 6500);
  }

  /* ---- GLOBAL TALENT JOURNEY (signature scroll) ---- */
  const journey = document.querySelector(".journey-pin");
  if (journey && !prefersReduced && window.innerWidth > 767) {
    const steps = journey.querySelectorAll(".journey-step");
    const bar = journey.querySelector(".journey-progress .bar");
    const total = steps.length;
    const onJourney = () => {
      const rect = journey.getBoundingClientRect();
      const totalScroll = journey.offsetHeight - window.innerHeight;
      const passed = Math.min(Math.max(-rect.top, 0), totalScroll);
      const progress = totalScroll > 0 ? passed / totalScroll : 0;
      const idx = Math.min(Math.floor(progress * total), total - 1);
      steps.forEach((s, i) => s.classList.toggle("active", i === idx));
      if (bar) bar.style.strokeDashoffset = 1570 - (1570 * progress);
    };
    window.addEventListener("scroll", onJourney, { passive: true });
    window.addEventListener("resize", onJourney);
    onJourney();
  } else if (journey) {
    /* Mobile/reduced-motion: all steps visible, no pin */
    journey.querySelectorAll(".journey-step").forEach((s) => s.classList.add("active"));
    const sticky = journey.querySelector(".journey-sticky");
    if (sticky && window.innerWidth <= 767) {
      sticky.style.position = "static";
      sticky.style.height = "auto";
    }
    journey.style.height = "auto";
  }

  /* ---- PROCESS TIMELINE PROGRESS ---- */
  const pTrack = document.querySelector(".process-track");
  if (pTrack && !prefersReduced) {
    const fill = pTrack.querySelector(".progress-fill");
    const steps = pTrack.querySelectorAll(".process-step");
    const onProc = () => {
      const rect = pTrack.getBoundingClientRect();
      const center = window.innerHeight * 0.6;
      let active = 0;
      steps.forEach((s, i) => {
        const r = s.getBoundingClientRect();
        if (r.top < center) { s.classList.add("in"); active = i + 1; }
      });
      if (fill && window.innerWidth > 1023) {
        fill.style.width = ((active / steps.length) * 100) + "%";
      }
    };
    window.addEventListener("scroll", onProc, { passive: true });
    onProc();
  }

  /* ---- GLOBAL MAP INTERACTION (hover + touch) ---- */
  const mapInfo = document.querySelector(".map-info");
  const mapCountries = document.querySelectorAll(".map-country");
  if (mapCountries.length && mapInfo) {
    const showInfo = (c) => {
      mapInfo.querySelector(".mi-name").textContent = c.dataset.name || "";
      mapInfo.querySelector(".mi-meta").textContent = c.dataset.meta || "";
      mapInfo.querySelector(".mi-roles").textContent = c.dataset.roles || "";
      mapInfo.classList.add("show");
    };
    mapCountries.forEach((c) => {
      c.addEventListener("mouseenter", () => showInfo(c));
      c.addEventListener("mouseleave", () => mapInfo.classList.remove("show"));
      c.addEventListener("click", (e) => {
        e.preventDefault();
        mapCountries.forEach((cc) => cc.classList.remove("selected"));
        c.classList.add("selected");
        showInfo(c);
      });
      c.addEventListener("touchstart", (e) => {
        e.preventDefault();
        showInfo(c);
      }, { passive: false });
    });
  }

  /* ---- MULTI-STEP FORM ---- */
  document.querySelectorAll("[data-multistep]").forEach((form) => {
    const steps = form.querySelectorAll(".ms-step");
    const dots = form.querySelectorAll(".step-dot");
    const labels = form.querySelectorAll(".step-labels span");
    const nextBtns = form.querySelectorAll("[data-next]");
    const prevBtns = form.querySelectorAll("[data-prev]");
    let cur = 0;
    const show = (n) => {
      steps.forEach((s, i) => s.style.display = i === n ? "block" : "none");
      dots.forEach((d, i) => { d.classList.toggle("done", i < n); d.classList.toggle("active", i === n); });
      labels.forEach((l, i) => { l.classList.toggle("done", i < n); l.classList.toggle("active", i === n); });
      cur = n;
      form.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    show(0);
    const validateStep = (n) => {
      let ok = true;
      steps[n].querySelectorAll("[required]").forEach((field) => {
        const wrap = field.closest(".field");
        if (!field.value.trim()) { ok = false; wrap?.classList.add("error"); }
        else wrap?.classList.remove("error");
      });
      return ok;
    };
    nextBtns.forEach((b) => b.addEventListener("click", () => {
      if (validateStep(cur) && cur < steps.length - 1) show(cur + 1);
    }));
    prevBtns.forEach((b) => b.addEventListener("click", () => { if (cur > 0) show(cur - 1); }));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateStep(cur)) return;
      const btn = form.querySelector("[data-submit]");
      if (btn) { btn.textContent = "Submitting\u2026"; btn.disabled = true; }
      setTimeout(() => {
        form.style.display = "none";
        const success = form.nextElementSibling;
        if (success && success.classList.contains("form-success")) success.style.display = "block";
        showToast();
      }, 1200);
    });
  });

  /* ---- SIMPLE FORM (contact, newsletter, apply) ---- */
  document.querySelectorAll("form[data-simple-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      form.querySelectorAll("[required]").forEach((field) => {
        const wrap = field.closest(".field");
        if (!field.value.trim()) { ok = false; wrap?.classList.add("error"); }
        else wrap?.classList.remove("error");
      });
      if (!ok) return;
      const btn = form.querySelector("[data-submit]");
      if (btn) { btn.textContent = "Sending\u2026"; btn.disabled = true; }
      setTimeout(() => {
        form.reset();
        if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label || "Submit"; }
        showToast();
      }, 1200);
    });
  });

  /* ---- TOAST ---- */
  function showToast() {
    let toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.innerHTML = "<strong>Thank you.</strong> Your submission has been received. Our team will review it and contact you shortly.";
      document.body.append(toast);
    }
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 5000);
  }
  window.__konarkToast = showToast;

  /* ---- INDUSTRIES HORIZONTAL SCROLL DRAG ---- */
  const track = document.querySelector(".industries-track");
  if (track && !isTouch) {
    let down = false, startX, sl;
    track.addEventListener("mousedown", (e) => { down = true; startX = e.pageX - track.offsetLeft; sl = track.scrollLeft; track.style.cursor = "grabbing"; });
    track.addEventListener("mouseleave", () => { down = false; track.style.cursor = ""; });
    track.addEventListener("mouseup", () => { down = false; track.style.cursor = ""; });
    track.addEventListener("mousemove", (e) => { if (!down) return; e.preventDefault(); track.scrollLeft = sl - (e.pageX - track.offsetLeft - startX) * 1.5; });
  }

  /* ---- ACTIVE NAV (set based on body data-page) ---- */
  const page = document.body.dataset.page;
  if (page) {
    document.querySelectorAll(`.nav-link[data-nav="${page}"], .mm-trigger[data-nav="${page}"]`).forEach((el) => {
      el.style.color = "var(--sun-300)";
    });
  }

  /* ---- YEAR ---- */
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---- SMOOTH SCROLL FOR ANCHOR LINKS ---- */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (href === "#" || href.length < 2) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
})();
