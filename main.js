/** README — voir message chat pour détails. */ 
import { createRouter } from './router.js';
import { store } from './store.js';
import { t, setLang, getLang } from './i18n.js';
import { initMetronome } from './ui/metronome.js';
import { renderQuiz } from './ui/quiz.js';
import { initAccessibility } from './ui/accessibility.js';
import { renderVRHome } from './scenes/aframe-scene.js';
import { SCENARIOS, SOURCES, LAST_REVIEWED } from './modules/data.js';

const app = document.getElementById('app');
document.getElementById('last-reviewed').textContent = LAST_REVIEWED;

const langSel = document.getElementById('lang-switch');
langSel.value = getLang();
langSel.addEventListener('change', e=>{ setLang(e.target.value); location.reload(); });

initAccessibility();
initMetronome();

const vrBtn = document.getElementById('vr-toggle');
vrBtn.addEventListener('click', ()=>{
  const on = vrBtn.getAttribute('aria-pressed')==='true';
  vrBtn.setAttribute('aria-pressed', String(!on));
  location.hash='#!home';
});

function toast(msg){
  const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),1300);
}

async function Home({root}){
  const vrRequested = document.getElementById('vr-toggle').getAttribute('aria-pressed')==='true';
  if(vrRequested && window.AFRAME){ renderVRHome(root); return; }
  root.innerHTML = `
    <section class="card">
      <h2>${t('home_title')}</h2>
      <p>Mode VR disponible : ${window.AFRAME?'✅':'❌'} • ${t('last_review')} : ${LAST_REVIEWED}</p>
      <div class="actions">
        <a class="btn" href="#!modules">${t('home_cta')}</a>
        <a class="btn btn--ghost" href="#!references">${t('references')}</a>
      </div>
    </section>
  `;
}
async function Modules({root}){
  root.innerHTML = `<h2>${t('modules')}</h2><div class="grid" id="grid"></div>`;
  const grid = root.querySelector('#grid');
  SCENARIOS.forEach(s=>{
    const done = store.get().progress.modules[s.id]?.done;
    const card = document.createElement('article');
    card.className='card';
    card.innerHTML = `
      <h3>${s.title}</h3>
      <div class="badge">${s.estTime}</div>
      <p>${done?`<span class="badge">${t('completed')}</span>`:''}</p>
      <div class="progress"><span style="width:${done?100:0}%"></span></div>
      <div class="actions"><a class="btn" href="#!scenario/${s.id}">${done?t('continue'):t('start')}</a></div>
    `;
    grid.appendChild(card);
  });
}
function renderSourceLine(srcKey){
  const s = SOURCES[srcKey];
  return `<div class="badge">Source: <a href="${s.url}" target="_blank" rel="noopener">${s.name}</a></div>`;
}
async function Scenario({root, params}){
  const id = params[0];
  const scene = SCENARIOS.find(x=>x.id===id);
  if(!scene){ root.innerHTML = `<div class="card">Introuvable</div>`; return; }
  let stepIdx = 0;
  const startTime = Date.now();
  const container = document.createElement('section'); container.className='card';
  function renderStep(){
    const st = scene.steps[stepIdx];
    let html = `<h2>${scene.title}</h2><p><strong>${t('scenario_brief')} :</strong> ${scene.brief}</p>`;
    html += renderSourceLine(scene.source);
    if(st.type==='detect'){
      html += `<h3>${t('detect_dangers')}</h3><p>${st.prompt}</p><div class="grid">` +
        st.hotspots.map(h=>`<button class="btn btn--ghost hotspot" data-ok="${scene.steps[stepIdx].correct.includes(h)}">${h}</button>`).join('') +
        `</div>`;
    } else if(st.type==='choice'){
      html += `<h3>${t('choices')}</h3><p>${st.prompt}</p>` +
        st.options.map((o,i)=>`<label><input type="radio" name="c" value="${i}"/> ${o.label}</label>`).join('') +
        `<div class="actions"><button class="btn" id="validate">Valider</button></div><div id="fb"></div>`;
    } else {
      html += `<h3>${t('feedback')}</h3><p>${st.prompt}</p><div class="actions"><button class="btn" id="next">Suivant</button></div>`;
    }
    container.innerHTML = html;
    root.replaceChildren(container);

    if(st.type==='detect'){
      container.querySelectorAll('.hotspot').forEach(b=>{
        b.addEventListener('click', ()=>{
          if(b.dataset.ok==='true'){ toast("✅ Danger identifié"); }
          else { toast("ℹ️ Pas prioritaire"); }
        });
      });
      next();
    }
    if(st.type==='choice'){
      container.querySelector('#validate').addEventListener('click', ()=>{
        const val = container.querySelector('input[name="c"]:checked');
        if(!val){ toast("Choisis une option."); return; }
        const opt = st.options[+val.value];
        const fb = container.querySelector('#fb');
        fb.innerHTML = `<p>${opt.ok ? '✅ Correct' : '❌ Incorrect'} ${opt.tip? ' — '+opt.tip:''}</p>`;
        setTimeout(next, 800);
      });
    }
    if(st.type==='action'){
      container.querySelector('#next').addEventListener('click', next);
    }
  }
  function next(){
    const st = scene.steps[stepIdx];
    const nextId = st.next;
    if(!nextId){ return showSummary(); }
    stepIdx = scene.steps.findIndex(x=>x.id===nextId);
    if(stepIdx<0){ return showSummary(); }
    renderStep();
  }
  function showSummary(){
    const duration = Math.round((Date.now()-startTime)/1000);
    store.addTime(duration); store.updateStreak(); store.markModule(scene.id);
    container.innerHTML = `<h2>${t('summary')}</h2>
      <ul>${scene.summary.map(p=>`<li>${p}</li>`).join('')}</ul>
      ${renderSourceLine(scene.source)}
      <div class="actions">
        <a class="btn" href="#!modules">Modules</a>
        <a class="btn btn--ghost" href="#!quiz">Quiz</a>
      </div>`;
    app.replaceChildren(container);
  }
  renderStep();
}
async function Dashboard({root}){
  const s = store.get();
  const done = Object.keys(s.progress.modules).length;
  root.innerHTML = `
    <section class="card">
      <h2>Dashboard</h2>
      <p>Modules terminés : ${done}/7 • Meilleur score quiz : ${s.progress.quizBest}%</p>
      <p>Temps cumulé : ${Math.round(s.progress.timeTotalSec/60)} min • Streak : ${s.progress.streak} jours</p>
      <div class="actions"><a class="btn" href="#!quiz">Relancer le quiz</a></div>
    </section>
  `;
}
async function References({root}){
  root.innerHTML = `
    <section class="card">
      <h2>${t('references')}</h2>
      <ul>
        <li>ERC — Paediatric Life Support (BLS/ALS) — https://www.erc.edu/</li>
        <li>AHA — Infant CPR & Choking — https://cpr.heart.org/</li>
        <li>IFRC — First Aid Guidelines — https://www.ifrc.org/</li>
        <li>Resuscitation Council UK — Paediatric BLS — https://www.resus.org.uk/</li>
      </ul>
      <p>${t('last_review')} : 2025-08-01</p>
      <p>Note : ce site est un support pédagogique et ne remplace pas une formation certifiante.</p>
    </section>
  `;
}
async function Quiz({root}){ renderQuiz(root); }
async function Certificate({root}){
  const s=store.get();
  root.innerHTML = `
    <section class="card">
      <h2>${t('certificate')}</h2>
      <label>${t('name')} <input id="cert-name" value="${s.user.name||''}" placeholder="Prénom Nom"/></label>
      <button class="btn" id="gen">Générer</button>
    </section>
    <section id="cert" class="certificate" style="margin-top:16px; display:none">
      <h1>Attestation — Secours Nourrissons</h1>
      <p>Certifie que <strong id="cn"></strong> a complété le module d’entraînement et quiz.</p>
      <p>Date : <strong id="cd"></strong> • Score maximum quiz enregistré : ${s.progress.quizBest}%</p>
      <p>Cette attestation est pédagogique (non officielle).</p>
      <button class="btn" onclick="window.print()">${t('print')}</button>
    </section>
  `;
  root.querySelector('#gen').addEventListener('click', ()=>{
    const name = root.querySelector('#cert-name').value.trim(); if(!name) return toast("Entre un nom.");
    store.setName(name);
    const cert = root.querySelector('#cert'); cert.style.display='block';
    root.querySelector('#cn').textContent = name;
    root.querySelector('#cd').textContent = new Date().toLocaleDateString();
  });
}

const router = createRouter({
  home: Home,
  modules: Modules,
  scenario: Scenario,
  quiz: Quiz,
  dashboard: Dashboard,
  references: References,
  certificate: Certificate
});
router.render();

document.getElementById('nav-home').addEventListener('click', ()=> location.hash='#!home');
