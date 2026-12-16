/* Sponsors page: texts in both languages and the tier tabs.
   The sponsors themselves are in js/sponsors-data.js */

window.PAGE_TEXT = {
  en: {
    spTitle: "Sponsoring",
    cMail: "Mail", cSpons: "Sponsorships", cMap: "Map", cAddr: "Kounoupidiana, 731 00 Chania",
    thTitle: "We would like to thank all our partners",
    thText: "A project like this would not be possible without your support. Thank you for helping us make our dream come true: to design, build and race our own Formula Student car.",
    curTitle: "Current sponsors",
    joinTitle: "Want to join them?",
    joinText: "Your brand on our car, our team kit and our channels, and a direct line to the engineers of tomorrow. Write to us for our sponsorship package.",
    joinBtn: "Become a sponsor"
  },
  el: {
    spTitle: "Χορηγίες",
    cMail: "Email", cSpons: "Χορηγίες", cMap: "Χάρτης", cAddr: "Κουνουπιδιανά, 731 00 Χανιά",
    thTitle: "Ευχαριστούμε όλους τους συνεργάτες μας",
    thText: "Ένα τέτοιο εγχείρημα δεν θα ήταν δυνατό χωρίς τη στήριξή σας. Σας ευχαριστούμε που μας βοηθάτε να κάνουμε το όνειρό μας πραγματικότητα: να σχεδιάσουμε, να κατασκευάσουμε και να αγωνιστούμε με το δικό μας μονοθέσιο Formula Student.",
    curTitle: "Οι χορηγοί μας",
    joinTitle: "Θέλετε να είστε κι εσείς εδώ;",
    joinText: "Το brand σας πάνω στο μονοθέσιο, στις στολές και στα κανάλια μας, και άμεση επαφή με τους μηχανικούς του αύριο. Γράψτε μας για το πακέτο χορηγίας.",
    joinBtn: "Γίνετε χορηγός"
  }
};

/* ===== TIER TABS + LOGO GRID ===== */
{
  const tabs = document.getElementById("spTabs");
  const grid = document.getElementById("spGrid");
  const tiers = Object.keys(SPONSORS);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  tabs.innerHTML = tiers.map((t, k) =>
    `<button role="tab" id="tier-${k}" aria-selected="false">${esc(t)}<small>${SPONSORS[t].length}</small></button>`
  ).join("");

  const show = k => {
    [...tabs.children].forEach((b, j) => b.setAttribute("aria-selected", j === k));
    grid.className = "sp-grid t-" + k;
    grid.innerHTML = SPONSORS[tiers[k]].map((s, j) => {
      const inner = s.logo ? `<img src="${esc(s.logo)}" alt="${esc(s.name)}" loading="lazy">` : `<span>${esc(s.name)}</span>`;
      const tag = s.url ? `a href="${esc(s.url)}" target="_blank" rel="noopener"` : "div";
      return `<${tag} class="sp-tile${s.big ? " big" : ""}" style="--d:${(j * 0.04).toFixed(2)}s">${inner}</${tag.split(" ")[0]}>`;
    }).join("");
  };

  tabs.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b) show([...tabs.children].indexOf(b));
  });
  // Arrow keys move between tabs
  tabs.addEventListener("keydown", e => {
    const cur = [...tabs.children].findIndex(b => b.getAttribute("aria-selected") === "true");
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const n = (cur + (e.key === "ArrowRight" ? 1 : -1) + tiers.length) % tiers.length;
      show(n); tabs.children[n].focus();
    }
  });

  show(0);
}