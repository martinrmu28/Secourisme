// Sources officielles (à afficher par scénario)
export const SOURCES = {
  rcf: { name:"European Resuscitation Council (ERC) Guidelines – Paediatric Life Support", url:"https://www.erc.edu/" },
  aha: { name:"American Heart Association – Infant CPR & Choking", url:"https://cpr.heart.org/" },
  ifrc:{ name:"Fédération Internationale des Sociétés de la Croix-Rouge et du Croissant-Rouge", url:"https://www.ifrc.org/" },
  ukrc:{ name:"Resuscitation Council UK – Paediatric Basic Life Support", url:"https://www.resus.org.uk/" }
};
export const LAST_REVIEWED = "2025-08-01";

export const SCENARIOS = [
  {
    id:"inconscience",
    title:"Perte de connaissance",
    estTime: "4–6 min",
    source: "ukrc",
    brief: "Un nourrisson (6 mois) ne réagit pas. Vous êtes seul(e) et disposez d’un téléphone.",
    steps: [
      { id:"check", type:"detect", prompt:"Vérifiez la sécurité : environnement sans danger ?", hotspots:["Câble au sol","Tasse chaude","Jouet dur"], correct:["Tasse chaude"], next:"stim" },
      { id:"stim", type:"choice", prompt:"Stimulez et évaluez la respiration.", options:[
        {label:"Secouer fort", ok:false, tip:"Risque de blessure"},
        {label:"Appeler son prénom + stimuler pieds", ok:true},
        {label:"Donner à boire", ok:false}
      ], next:"call" },
      { id:"call", type:"choice", prompt:"Respiration normale ?", options:[
        {label:"Oui", ok:true, tip:"PLS adaptée au nourrisson"},
        {label:"Non / Anormale", ok:false, tip:"RCP nécessaire → passer à RCP"}
      ], next:"summary" }
    ],
    summary:[
      "Sécuriser la scène.",
      "Stimuler / évaluer la respiration.",
      "Si respiration normale : surveillance + appel secours.",
      "Si anormale : RCP adaptée."
    ]
  },
  {
    id:"arret_cardiaque",
    title:"Arrêt cardiaque + DAE",
    estTime:"6–8 min",
    source:"rcf",
    brief:"Nourrisson ne respire pas normalement. DAE disponible.",
    steps:[
      { id:"start", type:"choice", prompt:"Commencer RCP nourrisson (rapport compressions/ventilations) ?", options:[
        {label:"30:2 (secouriste seul)", ok:true},
        {label:"15:2 (à deux)", ok:true, tip:"Deux sauveteurs"}
      ], next:"metronome" },
      { id:"metronome", type:"action", prompt:"Activez le métronome 100–120 BPM et démarrez les compressions thoraciques de 4 cm au centre du thorax (deux doigts).", next:"dae" },
      { id:"dae", type:"choice", prompt:"Utiliser le DAE (électrodes pédiatriques si dispo).", options:[
        {label:"Oui, analyser et suivre instructions", ok:true},
        {label:"Non, continuer compressions uniquement", ok:false}
      ], next:"summary" }
    ],
    summary:[
      "RCP 30:2 seul / 15:2 à deux.",
      "BPM 100–120, profondeur ~4 cm, relâchement complet.",
      "DAE avec électrodes pédiatriques si disponibles."
    ]
  },
  {
    id:"etouffement",
    title:"Étouffement (dorsales + compressions thoraciques)",
    estTime:"4–6 min",
    source:"aha",
    brief:"Nourrisson toux inefficace, cyanose.",
    steps:[
      { id:"assess", type:"choice", prompt:"Toux efficace ?", options:[
        {label:"Oui → laisser tousser / surveiller", ok:true},
        {label:"Non → 5 claques dorsales", ok:true}
      ], next:"thorax" },
      { id:"thorax", type:"choice", prompt:"Après 5 dorsales ?", options:[
        {label:"5 compressions thoraciques (2 doigts)", ok:true},
        {label:"Manœuvre abdominale (Heimlich)", ok:false, tip:"Contre-indiquée nourrisson"}
      ], next:"summary" }
    ],
    summary:["Alterner 5 dorsales / 5 compressions thoraciques jusqu’à expulsion ou inconscience.", "Appel secours si persistance."]
  },
  {
    id:"hemorragie",
    title:"Hémorragie (compression)",
    estTime:"3–5 min",
    source:"ifrc",
    brief:"Saignement abondant au bras.",
    steps:[
      { id:"compress", type:"choice", prompt:"Que faire ?", options:[
        {label:"Compression directe sur la plaie", ok:true},
        {label:"Appliquer un garrot adulte", ok:false}
      ], next:"help" },
      { id:"help", type:"choice", prompt:"Appel secours ?", options:[
        {label:"Oui", ok:true},
        {label:"Non", ok:false}
      ], next:"summary" }
    ],
    summary:["Compression directe et maintien.", "Allonger, couvrir, surveiller, appeler secours si abondant."]
  },
  {
    id:"brulure",
    title:"Brûlure (refroidissement)",
    estTime:"3–5 min",
    source:"ifrc",
    brief:"Liquide chaud sur avant-bras.",
    steps:[
      { id:"cool", type:"choice", prompt:"Premier geste ?", options:[
        {label:"Refroidir 20 min eau tempérée", ok:true},
        {label:"Beurre/huile", ok:false},
        {label:"Glace directe", ok:false}
      ], next:"criteria" },
      { id:"criteria", type:"choice", prompt:"Appeler secours si…", options:[
        {label:"Surface étendue / visage / périnée / douleur intense", ok:true},
        {label:"Petite rougeur isolée", ok:false}
      ], next:"summary" }
    ],
    summary:["Refroidir 20 min, retirer vêtements/diapers imbibés.", "Recouvrir stérilement, évaluer critères d'appel."]
  },
  {
    id:"traumatisme",
    title:"Traumatisme (immobilisation)",
    estTime:"3–5 min",
    source:"ifrc",
    brief:"Chute du canapé, douleur bras.",
    steps:[
      { id:"immobilize", type:"choice", prompt:"Action ?", options:[
        {label:"Immobiliser dans la position trouvée", ok:true},
        {label:"Tester amplitude en mobilisant", ok:false}
      ], next:"summary" }
    ],
    summary:["Immobiliser, glace enveloppée si douleur, surveiller signes aggravation, consulter."]
  },
  {
    id:"noyade",
    title:"Noyade (sécurisation + RCP adaptée)",
    estTime:"6–8 min",
    source:"rcf",
    brief:"Trouvé dans une petite baignoire, inconscient, respiration anormale.",
    steps:[
      { id:"safe", type:"choice", prompt:"Sécuriser ?", options:[
        {label:"Sortir de l’eau en sécurité", ok:true},
        {label:"Attendre de l’aide", ok:false}
      ], next:"rcp" },
      { id:"rcp", type:"action", prompt:"RCP nourrisson (30:2 seul) + appeler secours dès que possible. Activez le métronome.", next:"summary" }
    ],
    summary:["Sécuriser, alerter, RCP adaptée, DAE si disponible."]
  }
];

export const QUIZ = [
  { q:"RCP nourrisson seul : ratio ?", opts:["30:2","15:2","10:1"], a:0, exp:"Seul : 30:2. À deux : 15:2.", src:"rcf" },
  { q:"Étape initiale face à une brûlure ?", opts:["Beurre","Glace","Refroidir à l’eau"], a:2, exp:"Refroidir 20 min sous eau tempérée.", src:"ifrc" },
  { q:"Étouffement nourrisson : manœuvre abdominale ?", opts:["Oui","Non"], a:1, exp:"Contre-indiquée chez le nourrisson.", src:"aha" },
  { q:"Profondeur compressions thorax ?", opts:["1 cm","4 cm","8 cm"], a:1, exp:"Environ 4 cm, deux doigts.", src:"ukrc" },
  { q:"BPM métronome RCP ?", opts:["60–80","100–120","140–160"], a:1, exp:"100–120 BPM.", src:"rcf" },
  { q:"Premier réflexe scène ?", opts:["Compresser","Sécuriser","Stimuler"], a:1, exp:"Sécuriser d’abord.", src:"ifrc" },
  { q:"DAE chez nourrisson ?", opts:["Jamais","Oui si électrodes pédiatriques","Uniquement après 10 min"], a:1, exp:"Utiliser électrodes pédiatriques si dispo.", src:"rcf" },
  { q:"Après 5 dorsales inefficaces ?", opts:["Heimlich","Compressions thoraciques","Doigt en crochet"], a:1, exp:"Compressions thoraciques 2 doigts.", src:"aha" }
];
