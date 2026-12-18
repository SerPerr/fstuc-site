/* FSTUC shared script: menu + language. Used by every page.
   Each page can add its own texts in its own file (e.g. js/about.js) via window.PAGE_TEXT. */
{
  // Texts shared by every page (menu, footer). Each key matches a data-i18n="..." in the HTML.
  const T = {
    en: {
      // menu
      home: "Home", about: "About", cars: "Racing Cars", sponsors: "Sponsors", subteams: "Sub Teams", members: "Members",
      // footer
      fAbout: "Formula Student team of the Technical University of Crete.",
      fContact: "Contact", fFollow: "Follow us",
      fAddress: "Technical University of Crete, Kounoupidiana, 731 00 Chania, Greece"
    },
    el: {
      home: "Αρχική", about: "Η ομάδα", cars: "Μονοθέσια", sponsors: "Χορηγοί", subteams: "Υποομάδες", members: "Μέλη",
      fAbout: "Η ομάδα Formula Student του Πολυτεχνείου Κρήτης.",
      fContact: "Επικοινωνία", fFollow: "Ακολουθήστε μας",
      fAddress: "Πολυτεχνείο Κρήτης, Κουνουπιδιανά, 731 00 Χανιά"
    }
  };

  // Add this page's own texts, if it has any
  const P = window.PAGE_TEXT || {};
  for (const l in T) Object.assign(T[l], P[l] || {});

  const setLang = lang => {
    if (!T[lang]) lang = "en";
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const v = T[lang][el.dataset.i18n];
      if (v) el.textContent = v;
    });
    document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    try { localStorage.setItem("fstuc-lang", lang); } catch (e) {}
  };
  let saved = "en";
  try { saved = localStorage.getItem("fstuc-lang") || "en"; } catch (e) {}
  setLang(saved);
  document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

  // Current year in the footer
  const yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  // Mobile menu
  const burger = document.getElementById("burger"), menu = document.getElementById("menu");
  if (burger && menu) {
    burger.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", open);
    });
  }

  // Respect "reduce motion": stop the background video
  const v = document.querySelector(".hero video");
  if (v && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.removeAttribute("autoplay"); v.pause(); }
  else if (v) {
    /* Start the video reliably on iPhone (Safari / Chrome):
       mark it muted in code too, try again once it has data, and if the phone still
       refuses to autoplay, start it on the visitor's first touch or scroll. */
    v.muted = true; v.defaultMuted = true; v.playsInline = true;
    const tryPlay = () => { if (v.paused) v.play().catch(() => {}); };
    v.addEventListener("loadeddata", tryPlay, { once: true });
    v.addEventListener("canplay", tryPlay, { once: true });
    const onFirst = () => {
      tryPlay();
      ["touchstart", "touchend", "scroll", "click", "keydown"].forEach(t => removeEventListener(t, onFirst));
    };
    ["touchstart", "touchend", "scroll", "click", "keydown"].forEach(t => addEventListener(t, onFirst, { passive: true }));
    tryPlay();
  }

  // Fade sections in as they scroll into view (elements with class="reveal")
  const counters = el => el.querySelectorAll("[data-count]").forEach(c => {
    const end = +c.dataset.count, suffix = c.dataset.suffix || "", t0 = performance.now(), dur = 1400;
    const tick = t => {
      const k = Math.min(1, (t - t0) / dur);
      c.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suffix;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  // Reveal everything that is in view or already scrolled past (also works after jumping down the page)
  // The browser tells us when an element comes into view, so nothing runs while scrolling.
  const items = document.querySelectorAll(".reveal");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const show = el => { el.classList.add("in"); if (!reduce) counters(el); };
  if (reduce || !("IntersectionObserver" in window)) items.forEach(show);
  else {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      // in view, or already above the screen (after jumping down the page)
      if (e.isIntersecting || e.boundingClientRect.bottom < 0) { show(e.target); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -10% 0px" });
    items.forEach(el => io.observe(el));
  }

  // Pause things that move (the home video, the sponsors strip) while they are off screen
  if ("IntersectionObserver" in window) {
    const vid = document.querySelector(".hero video");
    const strip = document.getElementById("spMarquee");
    const io2 = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.target === vid && !reduce) { if (e.isIntersecting) vid.play().catch(() => {}); else vid.pause(); }
      if (e.target === strip) strip.classList.toggle("off", !e.isIntersecting);
    }));
    if (vid) io2.observe(vid);
    if (strip) io2.observe(strip);
  }
}

/* Warm-up: as soon as the page itself has loaded, quietly download in the background
   first the big photos of the whole site, then the sponsor logos,
   so every section and every other page opens with its pictures ready.
   Two files at a time, one after the other, so the video and the page are never held up.
   Skipped on phones and tablets (it slows down scrolling there),
   and when the visitor has "data saver" on or a very slow connection. */
{
  const PHOTOS = [
    "img/home-sunset.jpg", "img/home-fs.jpg", "img/car-2026.png", "img/home-driver.jpg",
    "img/about-hero.jpg", "img/about-team.jpg",
    "img/cars-banner.jpg", "img/car-2023.png", "img/car-2024.png", "img/car-2025.png", "img/cars-hero.jpg",
    "img/sponsors-hero.jpg", "img/sponsors-banners.jpg",
    "img/subteams-hero.jpg", "img/subteams-join.jpg", "img/members-hero.jpg"
  ];
  const net = navigator.connection;
  const phone = window.matchMedia("(max-width: 900px), (pointer: coarse)").matches;
  if (!phone && !(net && (net.saveData || /2g/.test(net.effectiveType || "")))) {
    const start = () => {
      // photos first, then the sponsor logos (only on pages that have the sponsors list)
      const logos = typeof SPONSORS !== "undefined"
        ? Object.values(SPONSORS).flat().map(s => s.logo).filter(Boolean) : [];
      const queue = [...PHOTOS, ...logos];
      const next = () => {
        const src = queue.shift();
        if (!src) return;
        const img = new Image();
        img.onload = img.onerror = next;   // when one is done, start the next
        img.src = src;
      };
      next(); next();                      // two downloads running side by side
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start);
  }
}