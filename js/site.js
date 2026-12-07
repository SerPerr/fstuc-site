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
  let items = [...document.querySelectorAll(".reveal")];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const check = () => {
    items = items.filter(el => {
      if (reduce || el.getBoundingClientRect().top < window.innerHeight * 0.9) {
        el.classList.add("in"); if (!reduce) counters(el); return false;
      }
      return true;
    });
  };
  let ticking = false;
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { check(); ticking = false; }); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  check();
}
