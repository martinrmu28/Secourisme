const KEY = 'snxr_store_v1';
const initial = {
  lang: localStorage.getItem('lang') || 'fr',
  prefs: { highContrast:false, subtitles:true, fontSize:16 },
  progress: { modules:{}, quizBest:0, timeTotalSec:0, streak:0, lastDay: null },
  user: { name: "" }
};
function load(){ try{ return JSON.parse(localStorage.getItem(KEY)) || initial }catch{ return initial; } }
function save(state){ localStorage.setItem(KEY, JSON.stringify(state)); }
let state = load();

export const store = {
  get: ()=>state,
  setLang: (l)=>{ state.lang=l; localStorage.setItem('lang', l); save(state); },
  setPref: (k,v)=>{ state.prefs[k]=v; save(state); },
  setFont: (px)=>{ state.prefs.fontSize=px; document.documentElement.style.setProperty('--font-size', px+'px'); save(state); },
  markModule: (id)=>{ state.progress.modules[id]={ done:true, date:Date.now() }; save(state); },
  addTime: (sec)=>{ state.progress.timeTotalSec += sec; save(state); },
  updateStreak: ()=> {
    const today = new Date().toISOString().slice(0,10);
    if(state.progress.lastDay !== today){ state.progress.streak += 1; state.progress.lastDay = today; save(state); }
  },
  setQuizBest: (score)=>{ state.progress.quizBest = Math.max(state.progress.quizBest, score); save(state); },
  setName: (n)=>{ state.user.name = n; save(state); }
};
