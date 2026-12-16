/* Racing Cars page: texts, the list of cars, and the showroom slider. */

/* ===== THE CARS =====
   Add a new car by copying a line. Oldest first.
   img: a photo of the car with a transparent background (PNG), cropped tight around the car, e.g. img/car-2027.png
   trans: the transmission, in English and Greek.
   Leave a spec as null if you don't know it yet. */
const GEARBOX = { en: "RWD, 6-speed sequential gearbox", el: "Πίσω κίνηση, σειριακό κιβώτιο 6 σχέσεων" };
const CARS = [
  { year: 2023, name: "Lernaean Hydra", img: "img/car-2023.png", acc: 6.5,  top: 120,  weight: 290,  hp: 62,   tq: 58, trans: GEARBOX },
  { year: 2024, name: "Ikarus", img: "img/car-2024.png", acc: 6.5,  top: 120,  weight: 265,  hp: 62,   tq: 58, trans: GEARBOX },
  { year: 2025, name: "Talos", img: "img/car-2025.png", acc: 5.9,  top: 125,  weight: 265,  hp: 67,   tq: 69, trans: GEARBOX },
  { year: 2026, name: "Selene", img: "img/car-2026.png", acc: 5.3,  top: 140,  weight: 255,  hp: 76,   tq: 72, trans: GEARBOX }
];

/* Seconds each car stays on screen before the next one */
const AUTOPLAY_SECONDS = 7;

window.PAGE_TEXT = {
  en: {
    carsT1: "FS TUC Racing", carsT2: "Cars",
    sTop: "Top speed", sWeight: "Weight", sHp: "Power", sTq: "Torque",
    sTrans: "Transmission",
    soon: "Specifications coming soon.",
    vs: "vs",
    luT1: "4 seasons.", luT2: "4 cars.",
    luSub: "Every car we have designed and built, from our first in 2023 to Selene. Pick one to see it up close.",
    luCta: "Explore the cars",
    fx1: "international competitions", fx2: "countries raced in", fx3: "0–100 km/h, 2024 → 2025", soonShort: "Coming soon",
    crewTitle: "The people behind the cars",
    crewText: "More than 50 students from every school of the Technical University of Crete design, build and race each car.",
    crewLink: "Meet the team"
  },
  el: {
    carsT1: "Τα μονοθέσια", carsT2: "της FS TUC",
    sTop: "Τελική ταχύτητα", sWeight: "Βάρος", sHp: "Ιπποδύναμη", sTq: "Ροπή",
    sTrans: "Μετάδοση",
    soon: "Τα χαρακτηριστικά έρχονται σύντομα.",
    vs: "σε σχέση με",
    luT1: "4 σεζόν.", luT2: "4 μονοθέσια.",
    luSub: "Όλα τα μονοθέσια που σχεδιάσαμε και κατασκευάσαμε, από το πρώτο μας το 2023 μέχρι τη Selene. Διάλεξε ένα για να το δεις από κοντά.",
    luCta: "Δες τα μονοθέσια",
    fx1: "διεθνείς διαγωνισμοί", fx2: "χώρες αγώνων", fx3: "0–100 km/h, 2024 → 2025", soonShort: "Σύντομα",
    crewTitle: "Οι άνθρωποι πίσω από τα μονοθέσια",
    crewText: "Πάνω από 50 φοιτητές απ' όλες τις σχολές του Πολυτεχνείου Κρήτης σχεδιάζουν, κατασκευάζουν και αγωνίζονται με κάθε μονοθέσιο.",
    crewLink: "Γνώρισε την ομάδα"
  }
};

/* ===== SHOWROOM ===== */
{
  const room = document.getElementById("showroom");
  const visual = document.getElementById("carVisual");
  const info = document.querySelector(".car-info");
  const img = document.getElementById("carImg");
  const ghost = document.getElementById("ghostYear");
  const list = document.getElementById("pickList");
  const specs = document.getElementById("specs");
  const soon = document.getElementById("soon");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Lower is better for these two
  const lowerBetter = { acc: true, weight: true };
  const units = { acc: "s", top: "km/h", weight: "kg", hp: "hp", tq: "Nm" };
  let i = 0;

  room.style.setProperty("--dur", AUTOPLAY_SECONDS + "s");

  // Picker buttons: one per car, with an autoplay progress bar
  list.innerHTML = CARS.map(c =>
    `<button class="pk"><span class="bar"></span><b>${c.year}</b>${c.name}</button>`
  ).join("");
  const buttons = [...list.children];

  const lang = () => (document.documentElement.lang === "el" ? "el" : "en");

  // Count a number up from 0
  const countTo = (el, end, decimals) => {
    if (reduce) { el.textContent = end.toFixed(decimals); return; }
    const t0 = performance.now(), dur = 900;
    const tick = t => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (end * e).toFixed(decimals);
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  // Restart a CSS animation class
  const replay = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

  const show = n => {
    i = (n + CARS.length) % CARS.length;
    const car = CARS[i], prev = CARS[i - 1];

    document.getElementById("carYear").textContent = car.year;
    document.getElementById("carName").textContent = car.name;
    ghost.classList.add("swap");
    setTimeout(() => { ghost.textContent = car.year; ghost.classList.remove("swap"); }, 200);

    // Photo (falls back to an outline drawing if the file is missing)
    visual.classList.remove("missing");
    img.alt = `FSTUC ${car.year}${car.name ? " " + car.name : ""}`;
    img.src = car.img;

    // Transmission, in the current language
    document.getElementById("carTrans").textContent = car.trans ? car.trans[lang()] : "–";

    // Specs
    const hasSpecs = car.acc !== null;
    specs.hidden = !hasSpecs;
    soon.hidden = hasSpecs;
    if (hasSpecs) {
      for (const k in units) {
        const v = car[k];
        countTo(specs.querySelector(`[data-k="${k}"]`), v, k === "acc" ? 1 : 0);
        const d = specs.querySelector(`[data-d="${k}"]`);
        d.className = "delta";
        d.textContent = "";
        if (prev && prev[k] !== null && v !== prev[k]) {
          const diff = v - prev[k];
          const better = lowerBetter[k] ? diff < 0 : diff > 0;
          const num = (diff > 0 ? "+" : "−") + Math.abs(diff).toFixed(k === "acc" ? 1 : 0);
          d.textContent = `${num} ${units[k]} ${window.PAGE_TEXT[lang()].vs} ${prev.year}`;
          d.classList.add(better ? "up" : "down");
        }
      }
    }

    buttons.forEach((b, k) => {
      b.setAttribute("aria-current", k === i);
      const bar = b.querySelector(".bar");
      bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = "";
    });
    replay(visual, "enter");
    replay(info, "enter");
  };

  img.addEventListener("error", () => visual.classList.add("missing"));

  // Autoplay: when the red bar under the current car fills up, go to the next car
  list.addEventListener("animationend", e => { if (e.target.classList.contains("bar")) show(i + 1); });

  buttons.forEach((b, k) => b.addEventListener("click", () => show(k)));
  document.getElementById("prevCar").addEventListener("click", () => show(i - 1));
  document.getElementById("nextCar").addEventListener("click", () => show(i + 1));

  // Swipe on phones
  let x0 = null;
  room.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  room.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  // Re-write the "vs 2024" lines when the language changes
  document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => setTimeout(() => show(i), 0)));

  setTimeout(() => show(0), 0); // after site.js has set the language
  window.showCar = show;
}

/* ===== LINE-UP (top of the page) ===== */
{
  const lineup = document.getElementById("lineup");
  const row = document.getElementById("luRow");
  if (row) {
    const outline = document.querySelector(".car-ghost").innerHTML;
    row.innerHTML = CARS.map((c, k) => `
      <button class="lu-car" style="--delay:${(0.25 + k * 0.28).toFixed(2)}s" aria-label="FSTUC ${c.year} ${c.name}">
        <span class="lu-pic"><img src="${c.img}" alt=""><svg viewBox="0 0 900 300" aria-hidden="true">${outline}</svg></span>
        <span class="lu-label"><b>${c.year}</b><span>${c.name}</span>${
          c.acc !== null ? `<i>${c.hp} hp · ${c.acc} s · ${c.weight} kg</i>` : `<i data-i18n="soonShort">Coming soon</i>`}</span>
      </button>`).join("");

    const cars = [...row.children];
    cars.forEach((el, k) => {
      el.querySelector("img").addEventListener("error", () => el.classList.add("missing"));
      // After it has parked, let hover take over
      el.addEventListener("animationend", e => { if (e.animationName === "driveIn") el.classList.add("done"); });
      // Click: scroll down to the showroom with this car selected
      el.addEventListener("click", () => {
        window.showCar(k);
        document.getElementById("showroom").scrollIntoView({ behavior: "smooth" });
      });
    });

    // Start the drive-in when the line-up scrolls into view
    const start = () => {
      if (lineup.getBoundingClientRect().top < innerHeight * 0.7) {
        lineup.classList.add("go");
        removeEventListener("scroll", start); removeEventListener("resize", start);
      }
    };
    addEventListener("scroll", start, { passive: true }); addEventListener("resize", start);
    start();
  }
}
