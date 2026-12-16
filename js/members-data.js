/* THE MEMBERS: one entry per season, newest first. The Members page builds itself from this list.
   Each September, copy the newest season, paste it on top and change the names.

   season:   label of the tab, e.g. "2027-28"
   leader:   team leader;  coLeader: optional
   depts:    mech / elec / mkt
     head:   head of the department ("" if none, or ["Name 1", "Name 2"] for two)
     groups: one per sub-team
       name:    sub-team name
       lead:    its coordinator ("" if none); shown first, with a red mark
       members: everyone else in the sub-team
   Names are written "First Last". */
const SEASONS = [
  {
    season: "2026-27", leader: "Serafeim Pergantas",
    depts: {
      mech: { head: "Petros Semitakis", groups: [
        { name: "Design & Manufacturing", lead: "Nikolas Tselikas", members: ["Giorgos Xatzopoulos", "Ksenofon Pappas", "Michalis Papadakis"] },
        { name: "Aerodynamics", lead: "Iason Battos", members: ["Michael Antonakakis", "Stratis Varzakakos", "Dimitris Kafieris", "Katia Gioumertaki", "Michaela Horafopoulou", "Aris Garinis"] },
        { name: "Vehicle Dynamics", lead: "Petros Semitakis", members: ["Michalis Vasilakis", "Konstantinos Deligiannis", "Ramsis Rotas Gereis"] },
        { name: "Composites", lead: "Tilemachos Siamandouras", members: ["Foivos Haros", "Katerina Mpoura"] },
        { name: "Powertrain", lead: "Giannis Papadoulakis", members: ["Giorgos Fliskounakis", "Nikos Foustalierakis", "Dimitris Rigopoulos", "Giannis Katramados", "Stavroula Asimaki"] }
      ]},
      elec: { head: "Antonios Sfingas", groups: [
        { name: "Low Voltage", lead: "Antonios Sfingas", members: ["Andreas Panagiotakis", "Giorgos Kampourakis", "Nikitas Nikitas", "Athina Sampalou", "Spyros Efthimiopoulos"] },
        { name: "High Voltage", lead: "Giannis Violakis", members: ["Serafeim Pergantas", "Adamantia Dimaka", "Leonidas Stavropoulos", "Zoe Efthimiou", "Giorgos Petroulias", "Vasilis Polichronakis", "Christina Smargiannaki", "Nikos Giolekas", "Marios Kritikakis"] }
      ]},
      mkt: { head: "Aliki Daousi", groups: [
        { name: "Sponsorships & Social Relations", lead: "Georgia Tzenaki", members: ["Iasonas Karagiannis", "Apollon Riziotis"] },
        { name: "Social Media & Graphic Design", lead: "MariaLee Alexaki", members: ["Eirini Tripolitaki", "Fey Papastamataki", "Katerina Papageorgiou"] },
        { name: "Business Plan", lead: "", members: ["Giorgos Asimidis"] },
        { name: "Cost & Manufacturing", lead: "", members: ["Elena Daousi"] }
      ]}
    }
  },
  {
    season: "2025-26", leader: "Stratos Markantonakis",
    depts: {
      mech: { head: "Gerasimos Kourkoumelis", groups: [
        { name: "Design & Manufacturing", lead: "Nikolas Tselikas", members: ["Giorgos Xatzopoulos", "Adamantia Dimaka"] },
        { name: "Aerodynamics", lead: "David Georgiadis", members: ["Michael Antonakakis", "Michael Zigogiannis", "Iason Battos", "Dimitris Kafieris", "Katia Gioumertaki"] },
        { name: "Vehicle Dynamics", lead: "Giannis Galanopoulos", members: ["Petros Semitakis", "Stamatina Mpelogianni"] },
        { name: "Composites", lead: "Gerasimos Kourkoumelis", members: ["Dimitris Poulakis", "Giorgos Karamaounas", "Tilemachos Siamandouras"] },
        { name: "Powertrain", lead: "", members: ["Giannis Papadoulakis", "Andreas Papagiannakis", "Thodoris Thomas"] }
      ]},
      elec: { head: "Andreas Panagiotakis", groups: [
        { name: "Software", lead: "Vasilis Karavanas", members: ["Charalampos Milonakis", "Aristeidis Pitsoulis"] },
        { name: "Low Voltage", lead: "Andreas Panagiotakis", members: ["Antonios Sfingas", "Giorgos Kampourakis", "Nikitas Nikitas", "Athina Sampalou", "Elena Daousi"] },
        { name: "High Voltage", lead: "Andreas Panagiotakis", members: ["Leonidas Stavropoulos", "Zoe Efthimiou", "Vasilis Polichronakis", "Serafeim Pergantas", "Christina Smargiannaki", "Giannis Violakis", "Nikos Giolekas", "Marios Kritikakis"] }
      ]},
      mkt: { head: "Aliki Daousi", groups: [
        { name: "Sponsorships & Social Relations", lead: "Apollon Riziotis", members: [] },
        { name: "Social Media & Graphic Design", lead: "Sofia Daskagianni", members: ["MariaLee Alexaki", "Fey Papastamataki"] },
        { name: "Business Plan", lead: "", members: ["Giorgos Asimidis"] }
      ]}
    }
  },
  {
    season: "2024-25", leader: "Stratos Markantonakis",
    depts: {
      mech: { head: "Odysseas Perantzakis", groups: [
        { name: "Powertrain", lead: "Konstantinos Kyriakidis", members: ["Giannis Fountoulakis", "Thodoris Thomas", "Dimitris Vytogiannis", "Hlektra Raikou", "Dimitris Athanasiadis", "Ioannis Papadoulakis", "Georgios Kalampakiotis"] },
        { name: "Aerodynamics", lead: "Nikos Tselikas", members: ["Eirini Naisidi", "Panagiotis Giannoutsos", "Giorgos Karamaounas", "Giorgos Kypraios", "Panagiotis Kollias"] },
        { name: "Vehicle Dynamics", lead: "Giorgos Markantonakis", members: ["Spyros Karakostas", "Giorgos Theodorakopoulos", "Mania Keratsa", "Adamantia Dimaka", "Petros Semitakis", "Kanakis Ritzakis", "Giannis Galanopoulos", "Kostas Zervakis"] },
        { name: "Chassis", lead: "Odysseas Perantzakis", members: ["Ioannis Spandagos", "Christos Bolanakis", "Adam Dedemadis", "Maritina Liaki"] }
      ]},
      elec: { head: "Andreas Panagiotakis", groups: [
        { name: "Software", lead: "Vasilis Karavanas", members: ["Serafeim Pergantas", "Giorgos Fragkogiannis"] },
        { name: "Low Voltage", lead: "Andreas Panagiotakis", members: ["Konstantinos Kyrkos", "Antonios Sfingas", "Giorgos Kampourakis"] },
        { name: "EV", lead: "Marios Kritikakis", members: ["Kostas Tserpelis", "Nikos Giolekas", "Zoi Efthimiou", "Charalampos Chondrokoukis", "Ioannis Violakis"] }
      ]},
      mkt: { head: "Stratos Markantonakis", groups: [
        { name: "Social Media", lead: "Manolis Archangelakis", members: ["Ioanna Zarogkika", "Despoina Niaka", "Sofia Daskagianni", "Foteini Tyrogala"] },
        { name: "Graphic Design", lead: "", members: ["Marina Fotoglou", "Kleio Pissadaki", "Eirini Mavromataki"] },
        { name: "Visual Effects", lead: "", members: ["Miltos Gregoriou"] },
        { name: "Photography & Videography", lead: "", members: ["Manolis Archangelakis"] },
        { name: "Social Relations", lead: "Gerasimos Kourkoumelis", members: ["Aliki Daousi", "Elisavet Manali"] },
        { name: "Sponsorships", lead: "Apollonas Riziotis", members: ["Vasilis Mpogiatzis", "Kostas Stilianakis", "Vlasis Galounis", "Manos Manias", "Despoina Niaka"] },
        { name: "Business Plan", lead: "", members: ["Paraskevi Antoniou", "Manos Markogianakis"] },
        { name: "Cost & Manufacturing", lead: "", members: ["Ioannis Violakis"] }
      ]}
    }
  },
  {
    season: "2023-24", leader: "Andreas Agiotis",
    depts: {
      mech: { head: "", groups: [
        { name: "Powertrain", lead: "Konstantinos Kyriakidis", members: [] },
        { name: "Power Unit", lead: "", members: ["Eirini Naisidi", "Konstantina Balolaki"] },
        { name: "Aerodynamics", lead: "Giorgos Gatos", members: ["Giannis Fountoulakis", "Dimitris Tsakonas", "Mateusz Sikorski", "Odysseas Perantzakis", "Nikolas Tselikas"] },
        { name: "Composites", lead: "Konstantinos Siampalis", members: [] },
        { name: "Suspension System", lead: "", members: ["Georgios Theodorakopoulos", "Andreas Agiotis", "Spyros Karakostas", "Georgios Markantonakis", "Mania Keratsa", "Panagiotis Michailakis"] }
      ]},
      elec: { head: "Andreas Panagiotakis", groups: [
        { name: "Electrical Systems", lead: "", members: ["Marios Kritikakis", "Giorgos Kampourakis"] }
      ]},
      mkt: { head: ["Konstantina Balolaki", "Lydia Papioti"], groups: [
        { name: "Marketing", lead: "", members: ["Nikos Skias", "Olga Koufa", "Eirini Mauromataki", "Elisavet Manali", "Giannis Bougas", "Manolis Archaggelakis", "Ourania Mato", "Fotini Tyrogala", "Giannis Violakis", "Stratos Markantonakis", "Dimitris Tsakonas"] }
      ]}
    }
  },
  {
    season: "2022-23", leader: "Ernesto Sigalas", coLeader: "Pavlos Marakis",
    depts: {
      mech: { head: "", groups: [
        { name: "Powertrain", lead: "Tasos Lianos", members: [] },
        { name: "Power Unit", lead: "", members: ["Aris Pantelakis", "Konstantina Balolaki", "Konstantinos Kyriakidis"] },
        { name: "Chassis", lead: "Nikos Balis", members: [] },
        { name: "Suspension System", lead: "", members: ["Konstantinos Froudarakis", "Andreas Agiotis", "Giorgos Theodorakopoulos", "Paschalis Mameas", "Vasilis Vouloubasakis"] },
        { name: "Aerodynamics", lead: "Giorgos Gatos", members: ["Konstantinos Siampalis", "Odysseas Perantzakis", "Michail Paragios", "Stergios Chaitoglou"] },
        { name: "Composites", lead: "Konstantina Balolaki", members: [] },
        { name: "Quality Assurance", lead: "", members: ["Lamprini Katsampa"] }
      ]},
      elec: { head: "Ernesto Sigalas", groups: [
        { name: "Electrical Systems", lead: "", members: ["Stefanos Chatzis", "Gerasimos Michelakos", "Kostas Michas"] }
      ]},
      mkt: { head: "Alexandros Nikolopoulos", groups: [
        { name: "Social Media", lead: "Lydia Papioti", members: [] },
        { name: "Marketing", lead: "", members: ["Nikos Skias", "Andreas Chatzidakis", "Myrto Papamichail", "Konstantinos Stratis", "Aris Angelinas", "Anastasia Zerva", "Dionysia Bovolu", "Nikos Valianatos"] }
      ]}
    }
  },
  {
    season: "2021-22", leader: "Sergios Stergiou", coLeader: "Pavlos Marakis",
    depts: {
      mech: { head: "", groups: [
        { name: "Powertrain", lead: "Aris Pantelakis", members: [] },
        { name: "Power Unit", lead: "", members: ["Tasos Lianos", "Konstantina Balolaki"] },
        { name: "Chassis", lead: "Nikos Balis", members: [] },
        { name: "Suspension System", lead: "", members: ["Konstantinos Froudarakis", "Andreas Agiotis", "Georgios Tsiroukis", "Paschalis Mameas", "Panagiotis Michailakis", "Konstantinos Siampalis", "Vasilis Vouloubasakis", "Nikolaos Paraskevopoulos", "Giorgos Theodorakopoulos", "Dimitris Rentiniotis", "Andreas Katsamanis", "Myrto Papamichail"] },
        { name: "Aerodynamics", lead: "Christos Papanastasiou", members: ["Georgios Gatos", "Stergios Chaitoglou", "Georgia Vasileiou", "Georgios Karamaounas", "Georgios Koukoutsakis", "Panagiotis Banelas", "Konstantinos Boukis"] },
        { name: "Quality Assurance", lead: "", members: ["Lamprini Katsampa"] }
      ]},
      elec: { head: "Giannis Tsaganos", groups: [
        { name: "Electrical Systems", lead: "", members: ["Michalis Lambrakis", "Kostas Michas", "Vasilis Michailidis"] }
      ]},
      mkt: { head: "", groups: [
        { name: "Marketing", lead: "", members: ["Vlassis Galounis", "Eva Hotza", "Maria Deligianni", "Nikos Skias", "Christina Drikaki", "Chrysa Stathaki"] }
      ]}
    }
  }
];