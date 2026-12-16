/* Members page: texts in both languages and the season viewer.
   The members themselves are in js/members-data.js */

window.PAGE_TEXT = {
  en: {
    mbIntro: "United by our passion for innovation, we work together to design, build and improve. Each member brings unique skills, from engineering to marketing, forming one strong, united team.",
    mbEyebrow: "Meet the team", mbSeason: "Season",
    mbMembers: "members", mbGroups: "sub-teams",
    rLeader: "Team Leader", rCo: "Co-Leader", rHead: "Head",
    d_mech: "Mechanical", d_elec: "Electrical", d_mkt: "Marketing",
    rCoord: "Coordinator",
    joinTitle: "Want your name here next season?",
    joinText: "We look for new members in two recruitment periods every year: September–October and February–March. Follow us on Instagram to be the first to know when applications open.",
    joinBtn: "Follow us on Instagram", joinSub: "See the sub-teams"
  },
  el: {
    mbIntro: "Μας ενώνει το πάθος για την καινοτομία και δουλεύουμε μαζί για να σχεδιάζουμε, να κατασκευάζουμε και να βελτιωνόμαστε. Κάθε μέλος φέρνει τις δικές του δεξιότητες, από τη μηχανική μέχρι το marketing, και όλοι μαζί είμαστε μία δεμένη ομάδα.",
    mbEyebrow: "Γνωρίστε την ομάδα", mbSeason: "Σεζόν",
    mbMembers: "μέλη", mbGroups: "υποομάδες",
    rLeader: "Αρχηγός", rCo: "Συναρχηγός", rHead: "Επικεφαλής",
    d_mech: "Μηχανολογικό", d_elec: "Ηλεκτρολογικό", d_mkt: "Marketing",
    rCoord: "Coordinator",
    joinTitle: "Θέλεις το όνομά σου εδώ την επόμενη σεζόν;",
    joinText: "Ψάχνουμε νέα μέλη σε δύο περιόδους recruitment κάθε χρόνο: Σεπτέμβριο–Οκτώβριο και Φεβρουάριο–Μάρτιο. Ακολούθησέ μας στο Instagram για να μάθεις πρώτος πότε ανοίγουν οι αιτήσεις.",
    joinBtn: "Ακολούθησέ μας στο Instagram", joinSub: "Δες τις υποομάδες"
  }
};

{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // A text in the current language, also marked so it changes when the language changes
  const tx = key => {
    const lang = PAGE_TEXT[document.documentElement.lang] ? document.documentElement.lang : "en";
    return `<span data-i18n="${key}">${esc(PAGE_TEXT[lang][key])}</span>`;
  };
  const DEPT_ORDER = ["mech", "elec", "mkt"];
  const list = v => (Array.isArray(v) ? v : [v]).filter(Boolean);

  const tabs = document.getElementById("mbSeasons");
  const body = document.getElementById("mbBody");

  tabs.innerHTML = SEASONS.map((s, k) =>
    `<button role="tab" aria-selected="false" data-k="${k}">${esc(s.season)}</button>`).join("");

  const show = k => {
    const s = SEASONS[k];
    [...tabs.children].forEach((b, j) => b.setAttribute("aria-selected", j === k));
    document.getElementById("mbYear").textContent = s.season;

    // Count everyone once, even if they are in two sub-teams
    const people = new Set([...list(s.leader), ...list(s.coLeader)]);
    let groups = 0;
    DEPT_ORDER.forEach(d => {
      const dep = s.depts[d]; if (!dep) return;
      list(dep.head).forEach(n => people.add(n));
      dep.groups.forEach(g => { groups++; list(g.lead).forEach(n => people.add(n)); g.members.forEach(n => people.add(n)); });
    });
    document.getElementById("mbCount").innerHTML =
      `${people.size} ${tx("mbMembers")} · ${groups} ${tx("mbGroups")}`;

    // Leadership: team leader, co-leader, department heads
    const lead = [
      ...list(s.leader).map(n => ({ n, role: tx("rLeader") })),
      ...list(s.coLeader).map(n => ({ n, role: tx("rCo") })),
      ...DEPT_ORDER.flatMap(d => s.depts[d] ? list(s.depts[d].head).map(n => ({ n, role: `${tx("rHead")} · ${tx("d_" + d)}` })) : [])
    ];

    body.innerHTML = `
      <div class="mb-lead">${lead.map((p, i) => `
        <div class="mb-person"><span>${p.role}</span><b>${esc(p.n)}</b></div>`).join("")}
      </div>
      ${DEPT_ORDER.filter(d => s.depts[d]).map(d => {
        const dep = s.depts[d];
        return `
        <section class="mb-dept">
          <h3>${tx("d_" + d)}</h3>
          <div class="mb-groups">${dep.groups.map((g, i) => `
            <div class="mb-group">
              <h4>${esc(g.name)}</h4>
              <ul>${list(g.lead).map(n => `<li class="is-lead">${esc(n)}<small>${tx("rCoord")}</small></li>`).join("")}${g.members.map(n => `<li>${esc(n)}</li>`).join("")}</ul>
            </div>`).join("")}
          </div>
        </section>`;
      }).join("")}`;
    // replay the fade-in for the new season
    body.style.animation = "none"; body.offsetHeight; body.style.animation = "";
  };

  tabs.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b) show(+b.dataset.k);
  });
  tabs.addEventListener("keydown", e => {
    const cur = [...tabs.children].findIndex(b => b.getAttribute("aria-selected") === "true");
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) { const n = (cur + step + SEASONS.length) % SEASONS.length; show(n); tabs.children[n].focus(); }
  });

  show(0);
}