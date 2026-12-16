/* Home page: texts in both languages and the moving sponsors strip.
   The sponsors themselves are in js/sponsors-data.js */

window.PAGE_TEXT = {
  en: {
    whoEyebrow: "Formula Student",
    whoTitle: "Students who design, build and race their own car",
    whoFs: "Formula Student is an international engineering competition where university teams design, build and race a single-seater, judged by industry experts on performance, cost and engineering.",
    whoUs: "FSTUC is the team of the Technical University of Crete in Chania. Founded in 2020, we have built a new car every season since, and this year our EV department is working on our first electric car.",
    whoBtn: "Our story",
    numEyebrow: "FSTUC Racing Team", numTitle: "In numbers",
    n1: "Founded", n2: "Cars built", n3: "Sponsors", n4: "Team members",
    carEyebrow: "Our latest car · 2026", carBtn: "All our cars",
    sAcc: "0–100 km/h", sHp: "Power", sTop: "Top speed", sW: "Weight",
    carNext: "Raced at Formula Student Austria 2026, on the Red Bull Ring.",
    resEyebrow: "Formula Student Greece 2025",
    resText: "Our best result so far: third overall, with two event wins.",
    o1: "st", o1b: "st", o2: "nd",
    aBp: "Business Plan", aCm: "Cost & Manufacturing", aEd: "Engineering Design",
    teamsEyebrow: "Sub teams", teamsTitle: "Three departments, one car", teamsBtn: "Meet the sub teams",
    dMech: "Mechanical", dMechText: "Designs and builds everything that makes the car go, turn and stop.",
    dElec: "Electrical", dElecText: "Wiring, electronics, software and our first electric powertrain.",
    dMark: "Marketing", dMarkText: "Our image, our sponsors and the business side of the project.",
    spEyebrow: "Trusted partnerships", spTitle: "Powered by our sponsors", spBtn: "All sponsors",
    joinTitle: "Want to be part of the story?",
    joinText: "Whether you want to build the car with us or support the team, there is a place for you at FSTUC.",
    joinTeam: "Join the team", joinSponsor: "Become a sponsor"
  },
  el: {
    whoEyebrow: "Formula Student",
    whoTitle: "Φοιτητές που σχεδιάζουν, κατασκευάζουν και τρέχουν το δικό τους μονοθέσιο",
    whoFs: "Η Formula Student είναι ένας διεθνής διαγωνισμός μηχανικής, όπου ομάδες πανεπιστημίων σχεδιάζουν, κατασκευάζουν και αγωνίζονται με ένα μονοθέσιο, που κρίνεται από ειδικούς της αγοράς για τις επιδόσεις, το κόστος και τον σχεδιασμό του.",
    whoUs: "Η FSTUC είναι η ομάδα του Πολυτεχνείου Κρήτης στα Χανιά. Από το 2020 που ιδρύθηκε φτιάχνουμε κάθε χρόνο ένα νέο μονοθέσιο, και φέτος το τμήμα EV δουλεύει πάνω στο πρώτο μας ηλεκτρικό.",
    whoBtn: "Η ιστορία μας",
    numEyebrow: "FSTUC Racing Team", numTitle: "Σε αριθμούς",
    n1: "Ίδρυση", n2: "Μονοθέσια", n3: "Χορηγοί", n4: "Μέλη",
    carEyebrow: "Το νεότερο μονοθέσιο · 2026", carBtn: "Όλα τα μονοθέσια",
    sAcc: "0–100 χλμ/ώ", sHp: "Ισχύς", sTop: "Τελική ταχύτητα", sW: "Βάρος",
    carNext: "Αγωνίστηκε στο Formula Student Austria 2026, στο Red Bull Ring.",
    resEyebrow: "Formula Student Greece 2025",
    resText: "Η καλύτερη μέχρι σήμερα επίδοσή μας: τρίτη θέση συνολικά, με δύο πρωτιές.",
    o1: "η", o1b: "η", o2: "η",
    aBp: "Business Plan", aCm: "Cost & Manufacturing", aEd: "Engineering Design",
    teamsEyebrow: "Υποομάδες", teamsTitle: "Τρία τμήματα, ένα μονοθέσιο", teamsBtn: "Δείτε τις υποομάδες",
    dMech: "Μηχανολογικό", dMechText: "Σχεδιάζει και κατασκευάζει ό,τι κάνει το μονοθέσιο να κινείται, να στρίβει και να φρενάρει.",
    dElec: "Ηλεκτρολογικό", dElecText: "Καλωδιώσεις, ηλεκτρονικά, λογισμικό και το πρώτο μας ηλεκτρικό σύστημα κίνησης.",
    dMark: "Marketing", dMarkText: "Η εικόνα μας, οι χορηγοί μας και η επιχειρηματική πλευρά του εγχειρήματος.",
    spEyebrow: "Οι συνεργάτες μας", spTitle: "Με τη στήριξη των χορηγών μας", spBtn: "Όλοι οι χορηγοί",
    joinTitle: "Θέλεις να γίνεις μέρος της ιστορίας;",
    joinText: "Είτε θέλεις να φτιάξεις το μονοθέσιο μαζί μας είτε να στηρίξεις την ομάδα, υπάρχει θέση για σένα στη FSTUC.",
    joinTeam: "Μπες στην ομάδα", joinSponsor: "Γίνε χορηγός"
  }
};

/* ===== MOVING SPONSORS STRIP ===== */
{
  const box = document.getElementById("spMarquee");
  if (box && typeof SPONSORS !== "undefined") {
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const all = Object.values(SPONSORS).flat();
    const item = s => `<li${s.big ? ' class="big"' : ""}>${s.logo ? `<img src="${esc(s.logo)}" alt="${esc(s.name)}" loading="lazy">` : esc(s.name)}</li>`;
    const list = all.map(item).join("");
    // The list is written twice so the strip can loop without a gap; the copy is hidden from screen readers
    box.innerHTML = `<div class="h-track" style="--n:${all.length}"><ul>${list}</ul><ul aria-hidden="true">${list}</ul></div>`;
  }
}