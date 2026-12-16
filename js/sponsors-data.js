/* THE SPONSORS: the only place you edit them.
   Used by the Sponsors page (tiers + tiles) and the Home page (moving strip).
   One list per tier. For each sponsor:
     name: shown if there is no logo (and used as the logo's description)
     logo: e.g. "img/sponsors/siemens.png"  (leave "" until you have it)
     url:  their website (optional, leave "" if none)
     big:  true to show the logo larger (optional)
   Tiers are shown in this order; rename or remove a tier freely. */
const SPONSORS = {
  Platinum: [
    { name: "Siemens", logo: "img/sponsors/Siemens.png", url: "" },
    { name: "Ansys", logo: "img/sponsors/Ansys.png", url: "" },
    { name: "Beta", logo: "img/sponsors/Beta.png", url: "" },
    { name: "IPG", logo: "img/sponsors/IPG.png", url: "" },
    { name: "Olympic Marine", logo: "img/sponsors/Olympic_Marine.png", url: "" },
    { name: "Altium", logo: "img/sponsors/Altium.png", url: "" },
    { name: "SolidWorks", logo: "img/sponsors/SolidWorks.png", url: "" }
  ],
  Gold: [
    { name: "Fibran", logo: "img/sponsors/Fibran.png", url: "" },
    { name: "Vantarakis", logo: "img/sponsors/Vantarakis.png", url: "" },
    { name: "Yamaha", logo: "img/sponsors/Yamaha.png", url: "" },
    { name: "BT Composites", logo: "img/sponsors/BT_Composites.png", url: "" },
    { name: "Sxetakis", logo: "img/sponsors/Sxetakis.png", url: "" },
    { name: "Technical University of Crete", logo: "img/sponsors/Technical_University_of_Crete.png", url: "" },
  ],
  Silver: [
    { name: "Hellas Service", logo: "img/sponsors/Hellas_Service.png", url: "" },
    { name: "Motor Oil", logo: "img/sponsors/Motor_Oil.png", url: "" },
    { name: "Fotinakis", logo: "img/sponsors/Fotinakis.png", url: "" },
    { name: "Region of Crete", logo: "img/sponsors/Region_of_Crete.png", url: "" },
    { name: "Kardamakis", logo: "img/sponsors/Kardamakis.png", url: "" },
    { name: "Digenakis", logo: "img/sponsors/Digenakis.png", url: "" },
    { name: "Port Fund", logo: "img/sponsors/Port_Fund.png", url: "" },
    { name: "Vector Racing Components", logo: "img/sponsors/Vector_Racing_Components.png", url: "" },
    { name: "Succit", logo: "img/sponsors/Succit.png", url: "" },
    { name: "Kopidakis", logo: "img/sponsors/Kopidakis.png", url: "" },
    { name: "ANEK Lines", logo: "img/sponsors/ANEK_Lines.png", url: "" },
    { name: "SuperFast Ferries", logo: "img/sponsors/SuperFast_Ferries.png", url: "" },
    { name: "PnG Markantonakis", logo: "img/sponsors/PnG_Markantonakis.png", url: "" },
    { name: "Municipality of Chania", logo: "img/sponsors/Municipality_of_Chania.png", url: "", big: true }

  ],
  Bronze: [
    { name: "ILIDA Consulting Engineers", logo: "img/sponsors/ILIDA_Consulting_Engineers.png", url: "" },
    { name: "Red Bull", logo: "img/sponsors/RedBull.png", url: "" },
    { name: "Bouzakis", logo: "img/sponsors/Bouzakis.png", url: "" },
    { name: "AFIS", logo: "img/sponsors/AFIS.png", url: "" },
    { name: "Dedisa", logo: "img/sponsors/Dedisa.png", url: "" },
    { name: "Monogram", logo: "img/sponsors/Monogram.png", url: "" },
    { name: "Hydor", logo: "img/sponsors/Hydor.png", url: "" },
    { name: "Vector Brands", logo: "img/sponsors/Vector_Brands.png", url: "" },
    { name: "Manolikakis", logo: "img/sponsors/Manolikakis.png", url: "" },
    { name: "Smart Construction", logo: "img/sponsors/Smart_Construction.png", url: "" },
    { name: "ABB", logo: "img/sponsors/ABB.png", url: "" },
    { name: "J.Levakis", logo: "img/sponsors/J.Levakis.png", url: "" },
    { name: "Capspeed", logo: "img/sponsors/Capspeed.png", url: "" },
    { name: "V Motors", logo: "img/sponsors/V_Motors.png", url: "" },
    { name: "Qualco Group", logo: "img/sponsors/Qualco_Group.png", url: "" },
    { name: "Qualco Foundation", logo: "img/sponsors/Qualco_Foundation.png", url: "" },
    { name: "ELVAL", logo: "img/sponsors/ELVAL.png", url: "" },
    { name: "AutoCover", logo: "img/sponsors/AutoCover.png", url: "" },
    { name: "Valco", logo: "img/sponsors/Valco.png", url: "" },
    { name: "MetaxaHospitalityGroup", logo: "img/sponsors/MetaxaHospitalityGroup.png", url: "" },
    { name: "3D Hub", logo: "img/sponsors/3D_Hub.png", url: "" },
    { name: "CarAndDriver", logo: "img/sponsors/CarAndDriver.png", url: "" },
    { name: "Papastavrou", logo: "img/sponsors/Papastavrou.png", url: "" },
    { name: "Symbol", logo: "img/sponsors/Symbol.png", url: "" },
    { name: "4Wheels Dyno", logo: "img/sponsors/4Wheels_Dyno.png", url: "" },
    { name: "Digenakis Fire", logo: "img/sponsors/Digenakis_Fire.png", url: "" },
    { name: "Dalco", logo: "img/sponsors/Dalco.png", url: "" },
    { name: "ParametricConstruction", logo: "img/sponsors/ParametricConstruction.png", url: "" },

  ],
  Supporters: [
    { name: "Velos", logo: "img/sponsors/Velos.png", url: "" },
    { name: "Grobo", logo: "img/sponsors/Grobo.png", url: "" },
    { name: "Box", logo: "img/sponsors/Box.png", url: "" },
    { name: "Papadopoulou", logo: "img/sponsors/Papadopoulou.png", url: "" },
    { name: "PPC Inspecta", logo: "img/sponsors/PPC_Inspecta.png", url: "" },
    { name: "TEE", logo: "img/sponsors/TEE.png", url: "" },
    { name: "Produlink", logo: "img/sponsors/Produlink.png", url: "" },
    { name: "Fanopoioi", logo: "img/sponsors/Fanopoioi.png", url: "" },
    { name: "TS Converting", logo: "img/sponsors/TS_Converting.png", url: "" },
    { name: "DkPitstop", logo: "img/sponsors/DkPitstop.png", url: "" },
    { name: "Gouzoulis", logo: "img/sponsors/Gouzoulis.png", url: "" },
    { name: "Kidon", logo: "img/sponsors/Kidon.png", url: "" },
    { name: "Tassoulis", logo: "img/sponsors/Tassoulis.png", url: "" },
    { name: "Motohub", logo: "img/sponsors/Motohub.png", url: "" },
    { name: "MegaDrive", logo: "img/sponsors/MegaDrive.png", url: "" },
    { name: "Mihailakis", logo: "img/sponsors/Mihailakis.png", url: "" },
    { name: "Nera Kritis", logo: "img/sponsors/Nera_Kritis.png", url: "" },
    { name: "Kouklinos", logo: "img/sponsors/Kouklinos.png", url: "" }
  ]
};