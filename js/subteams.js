/* Sub Teams page: the departments and sub-teams, texts in both languages,
   the org chart and the sub-team viewer. */

/* ===== THE DEPARTMENTS AND SUB-TEAMS =====
   Edit names, heads and texts here; the page builds itself from this list.
   photo: optional, e.g. "img/st-powertrain.jpg" (leave "" for none) */
const LEADER = { en: "Serafeim Pergantas", el: "Σεραφείμ Περγαντάς" };
const DEPTS = [
  {
    id: "mech", en: "Mechanical", el: "Μηχανολογικό", head: { en: "Petros Semitakis", el: "Πέτρος Σεμιτάκης" }, headRole: { en: "Head", el: "Υπεύθυνος" },
    teams: [
      { id: "powertrain", name: "Powertrain", photo: "",
        en: { role: "Generates and manages the vehicle's power, enabling optimal performance and speed.",
              chal: "Designing an efficient air intake and cooling system, improving the pneumatic gear shift system, and balancing performance with fuel consumption.",
              imp:  "An efficient power unit improves overall reliability and performance, reducing the risk of failures during races." },
        el: { role: "Παράγει και διαχειρίζεται την ισχύ του μονοθέσιου, για τις καλύτερες δυνατές επιδόσεις και ταχύτητα.",
              chal: "Σχεδιασμός αποδοτικής εισαγωγής αέρα και ψύξης, βελτίωση του πνευματικού συστήματος αλλαγής ταχυτήτων και ισορροπία ανάμεσα σε επιδόσεις και κατανάλωση.",
              imp:  "Ένας αποδοτικός κινητήρας ανεβάζει την αξιοπιστία και τις επιδόσεις και μειώνει τον κίνδυνο βλάβης στους αγώνες." } },
      { id: "design", name: "Design & Manufacturing", photo: "",
        en: { role: "Designs, develops and builds the chassis and structure of the car, balancing mechanical performance with driver comfort.",
              chal: "Keeping the weight down while ensuring stiffness and durability, improving ergonomics and access, and fitting everything together within the competition rules.",
              imp:  "Good design and manufacturing directly affect the performance, safety, handling and stability of the car." },
        el: { role: "Σχεδιάζει, εξελίσσει και κατασκευάζει το πλαίσιο και τη δομή του μονοθέσιου, ισορροπώντας τις επιδόσεις με την άνεση του οδηγού.",
              chal: "Χαμηλό βάρος με την απαραίτητη ακαμψία και αντοχή, καλύτερη εργονομία και πρόσβαση, και σωστή ενσωμάτωση όλων των συστημάτων μέσα στους κανονισμούς.",
              imp:  "Ο σωστός σχεδιασμός και η σωστή κατασκευή επηρεάζουν άμεσα τις επιδόσεις, την ασφάλεια, το κράτημα και τη σταθερότητα." } },
      { id: "aero", name: "Aerodynamics", photo: "",
        en: { role: "Studies the airflow around and through the car, which shapes its acceleration, top speed, efficiency and handling.",
              chal: "Designing and analysing an aerodynamic package that adds grip while keeping drag as low as possible.",
              imp:  "Good aerodynamics has a direct effect on the performance, stability and control of the car." },
        el: { role: "Μελετά τη ροή του αέρα γύρω και μέσα από το μονοθέσιο, που καθορίζει την επιτάχυνση, την τελική ταχύτητα, την απόδοση και το κράτημα.",
              chal: "Σχεδιασμός και ανάλυση αεροδυναμικού πακέτου που αυξάνει την πρόσφυση κρατώντας την αντίσταση όσο πιο χαμηλά γίνεται.",
              imp:  "Η σωστή αεροδυναμική επηρεάζει άμεσα τις επιδόσεις, τη σταθερότητα και τον έλεγχο του μονοθέσιου." } },
      { id: "composites", name: "Composites", photo: "",
        en: { role: "Manufactures the composite parts of the car, such as the bodywork and the aerodynamic elements, from carbon fibre and other advanced materials.",
              chal: "Getting the most strength for the least weight, perfecting moulds and lay-up, and producing consistent, high-quality parts in-house.",
              imp:  "Light, stiff composite parts make the car faster and more efficient, and turn designs into real components." },
        el: { role: "Κατασκευάζει τα σύνθετα μέρη του μονοθέσιου, όπως το αμάξωμα και τα αεροδυναμικά στοιχεία, από ανθρακονήματα και άλλα προηγμένα υλικά.",
              chal: "Μέγιστη αντοχή με ελάχιστο βάρος, τελειοποίηση καλουπιών και διαδικασίας στρώσης, και σταθερή ποιότητα σε κομμάτια που φτιάχνουμε μόνοι μας.",
              imp:  "Ελαφριά και άκαμπτα σύνθετα κομμάτια κάνουν το μονοθέσιο πιο γρήγορο και αποδοτικό, και μετατρέπουν τα σχέδια σε πραγματικά εξαρτήματα." } },
      { id: "dynamics", name: "Vehicle Dynamics", photo: "",
        en: { role: "Manages how the car moves and responds in different manoeuvres, such as cornering, braking and acceleration.",
              chal: "Placing components in the best positions, a flexible set-up system, and the right weight distribution.",
              imp:  "Well-designed dynamics let the car adapt to the track surface, speed and weather, for the best possible result." },
        el: { role: "Καθορίζει πώς κινείται και αντιδρά το μονοθέσιο σε κάθε κίνηση: στις στροφές, στο φρενάρισμα και στην επιτάχυνση.",
              chal: "Βέλτιστη τοποθέτηση των εξαρτημάτων, ευέλικτο σύστημα ρυθμίσεων και σωστή κατανομή βάρους.",
              imp:  "Η σωστή δυναμική επιτρέπει στο μονοθέσιο να προσαρμόζεται στην πίστα, στην ταχύτητα και στις καιρικές συνθήκες, για το καλύτερο αποτέλεσμα." } }
    ]
  },
  {
    id: "elec", en: "Electrical", el: "Ηλεκτρολογικό", head: { en: "Antonis Sfingas", el: "Αντώνης Σφίγγας" }, headRole: { en: "Head", el: "Υπεύθυνος" },
    teams: [
      { id: "lv", name: "Low Voltage", photo: "",
        en: { role: "Designs and builds the low-voltage electrical system of the car: wiring harness, sensors, control units and dashboard.",
              chal: "Reliable wiring and connectors under vibration and heat, clean power distribution, and smooth integration of the electronics with the mechanical systems.",
              imp:  "A reliable electrical system keeps every system on the car working, and working safely, in race conditions." },
        el: { role: "Σχεδιάζει και κατασκευάζει το ηλεκτρικό σύστημα χαμηλής τάσης: καλωδιώσεις, αισθητήρες, μονάδες ελέγχου και ταμπλό.",
              chal: "Αξιόπιστες καλωδιώσεις και συνδέσεις παρά τους κραδασμούς και τη θερμότητα, σωστή διανομή ρεύματος και ομαλή ενσωμάτωση των ηλεκτρονικών με τα μηχανικά συστήματα.",
              imp:  "Ένα αξιόπιστο ηλεκτρικό σύστημα κρατά κάθε σύστημα του μονοθέσιου σε λειτουργία, με ασφάλεια, σε συνθήκες αγώνα." } },
      { id: "hv", name: "High Voltage", photo: "",
        en: { role: "Develops the high-voltage system of our electric car: battery, motor, inverter and safety circuits.",
              chal: "Making high-voltage systems safe and reliable, managing the heat of the electrical components, and getting the most out of every bit of energy.",
              imp:  "The heart of our move to an electric car: energy efficiency and consistent performance, safely." },
        el: { role: "Αναπτύσσει το σύστημα υψηλής τάσης του ηλεκτρικού μας μονοθέσιου: μπαταρία, κινητήρα, inverter και κυκλώματα ασφαλείας.",
              chal: "Ασφάλεια και αξιοπιστία στα συστήματα υψηλής τάσης, διαχείριση της θερμότητας των ηλεκτρικών εξαρτημάτων και μέγιστη αξιοποίηση της ενέργειας.",
              imp:  "Η καρδιά της μετάβασής μας στο ηλεκτρικό μονοθέσιο: ενεργειακή απόδοση και σταθερές επιδόσεις, με ασφάλεια." } },
      { id: "software", name: "Software", photo: "",
        en: { role: "Writes the code that runs on the car: control units, data acquisition and telemetry.",
              chal: "Real-time, fault-tolerant code, smooth monitoring of telemetry data, and reliable communication between the electrical subsystems.",
              imp:  "Turns data into decisions, helping the team set up the car and improve it from test to test." },
        el: { role: "Γράφει τον κώδικα που τρέχει στο μονοθέσιο: μονάδες ελέγχου, καταγραφή δεδομένων και τηλεμετρία.",
              chal: "Κώδικας πραγματικού χρόνου που αντέχει τα σφάλματα, ομαλή παρακολούθηση της τηλεμετρίας και αξιόπιστη επικοινωνία ανάμεσα στα ηλεκτρικά υποσυστήματα.",
              imp:  "Μετατρέπει τα δεδομένα σε αποφάσεις και βοηθά την ομάδα να ρυθμίζει και να βελτιώνει το μονοθέσιο από δοκιμή σε δοκιμή." } }
    ]
  },
  {
    id: "mkt", en: "Marketing", el: "Marketing", head: { en: "Aliki Daousi", el: "Αλίκη Δαούση" }, headRole: { en: "Head", el: "Υπεύθυνη" },
    teams: [
      { id: "marketing", name: "Marketing", photo: "",
        en: { role: "Secures and looks after our sponsorships, promotes the team, creates content and works with the media. It also organises events and manages the finances.",
              chal: "Finding resources through sponsorships and keeping a professional image that meets the high standards of the competition, with constant creativity and organisation.",
              imp:  "Keeps the team sustainable and visible, promoting both the team and its sponsors, inside and outside the university." },
        el: { role: "Βρίσκει και φροντίζει τις χορηγίες μας, προβάλλει την ομάδα, δημιουργεί περιεχόμενο και συνεργάζεται με τα μέσα. Οργανώνει επίσης εκδηλώσεις και διαχειρίζεται τα οικονομικά.",
              chal: "Εξεύρεση πόρων μέσα από χορηγίες και επαγγελματική εικόνα που ανταποκρίνεται στα υψηλά πρότυπα του διαγωνισμού, με συνεχή δημιουργικότητα και οργάνωση.",
              imp:  "Εξασφαλίζει τη βιωσιμότητα και την προβολή της ομάδας και των χορηγών της, μέσα και έξω από το πανεπιστήμιο." } }
    ]
  }
];

/* ===== TEXTS OF THIS PAGE ===== */
window.PAGE_TEXT = {
  en: {
    stT1: "Sub Teams",
    stIntro: "FSTUC is driven by dedicated sub-teams, each specializing in areas like design, manufacturing, electronics and business, all working together for the performance of one car.",
    orgEyebrow: "The structure", orgTitle: "How the team works",
    orgIntro: "Three departments, nine sub-teams and one goal: a car on the grid every season.",
    leaderRole: "Team Leader",
    expEyebrow: "Up close", expTitle: "What each sub-team does",
    lRole: "Role", lChal: "Key challenges", lImp: "Impact",
    joinEyebrow: "Shaping the future of racing",
    joinTitle: "Want to be part of the story?",
    joinText: "We are always looking for driven and talented people to join us in our pursuit of racing excellence. If you are passionate about motorsport and want to be part of a winning team, we want to hear from you.",
    joinTeam: "Join the team", joinSponsor: "Become a sponsor"
  },
  el: {
    stT1: "Υποομάδες",
    stIntro: "Η FSTUC κινείται από αφοσιωμένες υποομάδες, καθεμία με τη δική της ειδίκευση, από τον σχεδιασμό και την κατασκευή μέχρι τα ηλεκτρονικά και την επιχειρηματική πλευρά, που δουλεύουν όλες μαζί για ένα μονοθέσιο.",
    orgEyebrow: "Η δομή", orgTitle: "Πώς λειτουργεί η ομάδα",
    orgIntro: "Τρία τμήματα, εννέα υποομάδες και ένας στόχος: ένα μονοθέσιο στην πίστα κάθε χρόνο.",
    leaderRole: "Team Leader",
    expEyebrow: "Από κοντά", expTitle: "Τι κάνει κάθε υποομάδα",
    lRole: "Ρόλος", lChal: "Προκλήσεις", lImp: "Αντίκτυπος",
    joinEyebrow: "Διαμορφώνουμε το μέλλον των αγώνων",
    joinTitle: "Θέλεις να γίνεις μέρος της ιστορίας;",
    joinText: "Ψάχνουμε πάντα φιλόδοξους και ταλαντούχους ανθρώπους να μπουν στην ομάδα. Αν σε συναρπάζει ο μηχανοκίνητος αθλητισμός και θέλεις να γίνεις μέρος μιας ομάδας που κερδίζει, θέλουμε να μάθουμε για σένα.",
    joinTeam: "Μπες στην ομάδα", joinSponsor: "Γίνε χορηγός"
  }
};
// leader, department names, heads and sub-team texts, from the lists above
PAGE_TEXT.en.leaderName = LEADER.en; PAGE_TEXT.el.leaderName = LEADER.el;
DEPTS.forEach(d => {
  PAGE_TEXT.en["d_" + d.id] = d.en; PAGE_TEXT.el["d_" + d.id] = d.el;
  PAGE_TEXT.en["h_" + d.id] = d.head.en; PAGE_TEXT.el["h_" + d.id] = d.head.el;
  PAGE_TEXT.en["hr_" + d.id] = d.headRole.en; PAGE_TEXT.el["hr_" + d.id] = d.headRole.el;
  d.teams.forEach(t => ["role", "chal", "imp"].forEach(k => {
    PAGE_TEXT.en[`t_${t.id}_${k}`] = t.en[k]; PAGE_TEXT.el[`t_${t.id}_${k}`] = t.el[k];
  }));
});

/* ===== BUILD THE ORG CHART AND THE VIEWER ===== */
{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const all = DEPTS.flatMap(d => d.teams.map(t => ({ ...t, dept: d.id })));
  const no = i => String(i + 1).padStart(2, "0");

  // Org chart: one column per department, its sub-teams link to the viewer
  document.getElementById("orgDepts").innerHTML = DEPTS.map((d, k) => `
    <article class="dept reveal" style="--d:${(0.1 + k * 0.1).toFixed(1)}s">
      <h3 data-i18n="d_${d.id}">${esc(d.en)}</h3>
      <p class="dept-head"><span data-i18n="hr_${d.id}">${esc(d.headRole.en)}</span> · <span data-i18n="h_${d.id}">${esc(d.head.en)}</span></p>
      <ul>${d.teams.map(t => `<li><a href="#explore" data-st="${t.id}">${esc(t.name)}</a></li>`).join("")}</ul>
    </article>`).join("");

  // Viewer: list on the left (grouped by department), one sub-team on the right
  document.getElementById("stNav").innerHTML = DEPTS.map(d => `
    <div class="st-group"><p data-i18n="d_${d.id}">${esc(d.en)}</p>
      ${d.teams.map(t => `<button role="tab" id="tab-${t.id}" aria-controls="st-${t.id}" aria-selected="false" data-st="${t.id}">
        <span>${no(all.findIndex(a => a.id === t.id))}</span>${esc(t.name)}</button>`).join("")}
    </div>`).join("");

  document.getElementById("stPanels").innerHTML = all.map((t, i) => `
    <article class="st-panel" id="st-${t.id}" role="tabpanel" aria-labelledby="tab-${t.id}" hidden>
      <div class="st-top">
        <span class="st-no">${no(i)}</span>
        <div><p class="st-dept" data-i18n="d_${t.dept}"></p><h3>${esc(t.name)}</h3></div>
      </div>
      ${t.photo ? `<img class="st-photo" src="${esc(t.photo)}" alt="" loading="lazy">` : ""}
      <div class="st-cols">
        <div><h4 data-i18n="lRole">Role</h4><p data-i18n="t_${t.id}_role">${esc(t.en.role)}</p></div>
        <div><h4 data-i18n="lChal">Key challenges</h4><p data-i18n="t_${t.id}_chal">${esc(t.en.chal)}</p></div>
        <div><h4 data-i18n="lImp">Impact</h4><p data-i18n="t_${t.id}_imp">${esc(t.en.imp)}</p></div>
      </div>
    </article>`).join("");

  const tabs = [...document.querySelectorAll("#stNav button")];
  const show = id => {
    tabs.forEach(b => b.setAttribute("aria-selected", b.dataset.st === id));
    document.querySelectorAll(".st-panel").forEach(p => p.hidden = p.id !== "st-" + id);
  };
  tabs.forEach(b => b.addEventListener("click", () => show(b.dataset.st)));
  // Up/down (or left/right) arrows move through the list
  document.getElementById("stNav").addEventListener("keydown", e => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (step) { e.preventDefault(); const n = tabs[(i + step + tabs.length) % tabs.length]; n.focus(); show(n.dataset.st); }
  });
  // Clicking a sub-team in the org chart opens it in the viewer
  document.getElementById("orgDepts").addEventListener("click", e => {
    const a = e.target.closest("[data-st]");
    if (a) show(a.dataset.st);
  });

  show(all[0].id);
}