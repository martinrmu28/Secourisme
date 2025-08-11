export const locales = {
  fr: {
    home_title: "Poste de secours — Nourrissons (0–12 mois)",
    home_cta: "Commencer",
    modules: "Modules",
    start: "Entrer",
    continue: "Continuer",
    completed: "Terminé",
    quiz: "Quiz",
    dashboard: "Dashboard",
    references: "Références & mise à jour",
    vr_ready: "VR disponible",
    non_vr: "Non-VR",
    scenario_brief: "Brief",
    detect_dangers: "Détection des dangers",
    choices: "Choix",
    feedback: "Retour immédiat",
    summary: "Résumé & points clés",
    source: "Source",
    certificate: "Certificat",
    print: "Imprimer",
    name: "Nom",
    last_review: "Dernière révision"
  },
  en: {
    home_title: "First Aid Station — Infants (0–12 months)",
    home_cta: "Start",
    modules: "Modules",
    start: "Enter",
    continue: "Continue",
    completed: "Completed",
    quiz: "Quiz",
    dashboard: "Dashboard",
    references: "References & Updates",
    vr_ready: "VR available",
    non_vr: "Non-VR",
    scenario_brief: "Brief",
    detect_dangers: "Hazard spotting",
    choices: "Choices",
    feedback: "Instant feedback",
    summary: "Summary & key points",
    source: "Source",
    certificate: "Certificate",
    print: "Print",
    name: "Name",
    last_review: "Last reviewed"
  }
};

export function getLang() {
  return localStorage.getItem('lang') || 'fr';
}
export function setLang(l){ localStorage.setItem('lang', l); }
export function t(key){
  const lang = getLang();
  return (locales[lang] && locales[lang][key]) || locales['fr'][key] || key;
}
