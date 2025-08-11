import { QUIZ, SOURCES } from '../modules/data.js';
import { store } from '../store.js';

export function renderQuiz(root){
  let i=0, correct=0;
  const el = document.createElement('div'); el.className='quiz card';
  function show(){
    if(i>=QUIZ.length){
      el.innerHTML = `
        <h2>Score : ${correct}/${QUIZ.length}</h2>
        <p>Bravo ! Consulte les explications et imprime ton certificat.</p>
        <div class="actions">
          <a class="btn" href="#!certificate">Certificat</a>
          <a class="btn btn--ghost" href="#!dashboard">Dashboard</a>
        </div>`;
      store.setQuizBest(Math.round((correct/QUIZ.length)*100));
      root.replaceChildren(el); return;
    }
    const q=QUIZ[i];
    el.innerHTML = `
      <div class="badge">Question ${i+1}/${QUIZ.length}</div>
      <h2>${q.q}</h2>
      ${q.opts.map((o,idx)=>`
        <label>
          <input type="radio" name="q" value="${idx}"/> ${o}
        </label>`).join('')}
      <div class="actions">
        <button class="btn" id="validate">Valider</button>
      </div>
      <div id="exp" class="card" style="display:none; margin-top:12px;"></div>
    `;
    root.replaceChildren(el);
    el.querySelector('#validate').addEventListener('click', ()=>{
      const val = el.querySelector('input[name="q"]:checked');
      if(!val){ toast("Choisis une réponse."); return; }
      const idx = +val.value;
      const good = (idx === q.a);
      if(good) correct++;
      const exp = el.querySelector('#exp');
      const src = SOURCES[q.src];
      exp.style.display='block';
      exp.innerHTML = `<strong>${good?'✅ Correct':'❌ Incorrect'}</strong><br>${q.exp}<br><small>Source: ${src.name}</small>`;
      i++; setTimeout(show, 900);
    });
  }
  show();
}
function toast(msg){
  const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),1300);
}
