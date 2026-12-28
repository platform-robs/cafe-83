// EDITA ESTOS 3 DATOS
const API='https://script.google.com/macros/s/AKfycby3SBhG6kak5rU5CR-tufyYDcpo2Q-veyzX_aZlkiNjJQ0qBf8TsSKQouG-wpvK-J3w/exec';
const CUENTA={numero:'4741743879588201',nombre:'Salvador Robles Velázquez'};

const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const money=n=>'$'+Number(n||0).toFixed(2);
async function api(action,data={}){
  const r=await fetch(API,{method:'POST',body:JSON.stringify({action,...data})}).then(r=>r.json()).catch(()=>({error:'Sin conexión. Intenta de nuevo.'}));
  if(r.error)throw Error(r.error);
  return r;
}
let timer;
function ficha(c,el){
  clearInterval(timer);
  el.innerHTML=`<div class="card pass"><h2>${esc(c.nombre)}</h2><p>${esc(c.id)}</p><div class="big">${+c.puntos} de 83 puntos</div><progress max="83" value="${+c.puntos}" style="width:100%;accent-color:var(--mostaza)"></progress><p>${c.puntos>=83?'¡Ya puedes canjear tu premio!':`Te faltan ${83-c.puntos} puntos para tu premio`}${c.vence?`<br>Tus puntos vencen el ${esc(c.vence)} si no compras antes`:''}</p><p>Compras: ${+c.compras}<br>Bebida favorita: ${esc(c.favorita||'Aún por descubrir')}</p></div><div class="card">Espera tu regalo de cumpleaños<div class="big" data-t></div></div>`;
  const [d,m]=c.cumple.split('/').map(Number),t=el.querySelector('[data-t]');
  const tick=()=>{
    const a=new Date();
    if(a.getDate()==d&&a.getMonth()==m-1)return t.textContent='¡Feliz cumpleaños!';
    let f=new Date(a.getFullYear(),m-1,d);
    if(f<a)f=new Date(a.getFullYear()+1,m-1,d);
    const s=Math.floor((f-a)/1000);
    t.textContent=`${Math.floor(s/86400)} d ${Math.floor(s/3600)%24} h ${Math.floor(s/60)%60} min`;
  };
  tick();timer=setInterval(tick,1000);
}
// El QR puede contener la URL completa o solo el ID
const leerCodigo=t=>(t.match(/[?&]id=([\w-]+)/)||[0,t])[1].trim();
function escanear(cb){
  const s=new Html5QrcodeScanner('lector',{fps:10,qrbox:220});
  s.render(t=>{s.clear();cb(leerCodigo(t))});
}
