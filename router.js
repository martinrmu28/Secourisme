export function createRouter(routes){
  function parse(){ return location.hash.slice(2).split('/'); }
  async function render(){
    const [path, ...rest] = parse();
    const match = routes[path||'home'];
    const root = document.getElementById('app');
    if(!match){ root.innerHTML = `<div class="card">404</div>`; return; }
    await match({ root, params:rest });
    root.focus();
  }
  window.addEventListener('hashchange', render);
  window.addEventListener('load', render);
  return { render };
}
