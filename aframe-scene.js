export function renderVRHome(root){
  if(!window.AFRAME){ root.innerHTML = `<div class="card"><h2>VR indisponible</h2><p>Votre navigateur ne supporte pas WebXR/A-Frame. Utilisez le mode non-VR.</p></div>`; return; }
  root.innerHTML = `
    <a-scene renderer="colorManagement:true" vr-mode-ui="enabled:true">
      <a-assets>
        <img id="room" src="assets/room.jpg">
      </a-assets>
      <a-sky src="#room"></a-sky>

      <a-entity position="0 1.6 -2">
        <a-plane color="#0f172a" width="1.6" height="0.9" opacity="0.9"></a-plane>
        <a-text value="Bienvenue — Gaze 2s pour cliquer" align="center" position="0 0.25 0" width="1.8"></a-text>
        <a-text value="Hotspots : Modules, Quiz, Dashboard" align="center" position="0 0.05 0" width="1.8"></a-text>
      </a-entity>

      <a-entity id="modules" position="-0.8 1.4 -1.5">
        <a-sphere radius="0.08" color="#22d3ee"></a-sphere>
        <a-text value="Modules" align="center" position="0 0.2 0" width="1.2"></a-text>
      </a-entity>
      <a-entity id="quiz" position="0 1.2 -1.2">
        <a-sphere radius="0.08" color="#34d399"></a-sphere>
        <a-text value="Quiz" align="center" position="0 0.2 0" width="1.2"></a-text>
      </a-entity>
      <a-entity id="dash" position="0.8 1.4 -1.5">
        <a-sphere radius="0.08" color="#60a5fa"></a-sphere>
        <a-text value="Dashboard" align="center" position="0 0.2 0" width="1.2"></a-text>
      </a-entity>

      <a-entity camera look-controls>
        <a-entity cursor="fuse: true; fuseTimeout: 2000"
                  position="0 0 -1"
                  geometry="primitive: ring; radiusInner: 0.01; radiusOuter: 0.015"
                  material="color: white; shader: flat"></a-entity>
      </a-entity>
    </a-scene>
  `;
  const scene = root.querySelector('a-scene');
  scene.addEventListener('click', (e)=>{
    const id = e.target && e.target.parentEl && e.target.parentEl.id;
    if(id==='modules') location.hash='#!modules';
    if(id==='quiz') location.hash='#!quiz';
    if(id==='dash') location.hash='#!dashboard';
  });
}
