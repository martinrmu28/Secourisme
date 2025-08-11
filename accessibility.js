import { store } from '../store.js';
export function initAccessibility(){
  const dlg = document.getElementById('access-panel');
  document.getElementById('accessibility-btn').addEventListener('click', ()=> dlg.showModal());
  const hc = document.getElementById('high-contrast');
  const subs = document.getElementById('subtitles-on');
  const fs = document.getElementById('font-size');
  const s = store.get();
  hc.checked = s.prefs.highContrast; subs.checked=s.prefs.subtitles; fs.value=s.prefs.fontSize;
  hc.addEventListener('change', e=>{
    document.documentElement.classList.toggle('high-contrast', e.target.checked);
    store.setPref('highContrast', e.target.checked);
  });
  subs.addEventListener('change', e=> store.setPref('subtitles', e.target.checked));
  fs.addEventListener('input', e=> store.setFont(+e.target.value));
}
