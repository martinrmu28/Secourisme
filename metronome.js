let ctx, osc, nextTick=0, interval=0.5;
let running=false, bpm=110, indicator;
function schedule(){
  while(nextTick < ctx.currentTime + 0.1){
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type='square'; o.frequency.value=880; g.gain.value=0.05;
    o.connect(g).connect(ctx.destination);
    o.start(nextTick); o.stop(nextTick+0.02);
    nextTick += 60/bpm;
  }
  if(running){ indicator.classList.add('active'); requestAnimationFrame(schedule); }
}
export function initMetronome(){
  indicator = document.querySelector('.metronome__indicator');
  const panel = document.getElementById('metronome-panel');
  const toggleFab = document.getElementById('metronome-toggle');
  const onoff = document.getElementById('metronome-onoff');
  const bpmInput = document.getElementById('bpm'); const out = document.getElementById('bpm-out');
  bpmInput.addEventListener('input', e=>{ bpm = +e.target.value; out.textContent=bpm; });
  toggleFab.addEventListener('click', ()=>{ panel.hidden = !panel.hidden; });
  onoff.addEventListener('click', ()=>{
    if(!running){
      ctx = ctx || new (window.AudioContext||window.webkitAudioContext)();
      nextTick = ctx.currentTime; running=true; schedule(); onoff.textContent="OFF";
    } else {
      running=false; indicator.classList.remove('active'); onoff.textContent="ON";
    }
  });
}
