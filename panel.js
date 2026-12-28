// Tableros de cumpleaños y promociones de temporada (usa adm, cli y ver de admin.html)
document.querySelector('#ing').parentElement.insertAdjacentHTML('beforebegin',
 `<section><button id="bcum">Cumpleaños de la semana</button><div id="cum" class="card" style="overflow-x:auto" hidden></div></section>
  <section><button id="btem">Promo de temporada</button><div id="tem" class="card" style="overflow-x:auto" hidden></div></section>`);

const chico='style="min-height:36px;margin:2px 0;padding:6px 10px;font-size:13px"';
function enlace(c,texto,tipo){
  const msg=texto.replaceAll('{nombre}',c.nombre.split(' ')[0]);
  return `<a class="btn sec" ${chico} target="_blank" rel="noopener" data-marcar="${tipo}" data-id="${esc(c.id)}" href="https://wa.me/52${esc(c.telefono)}?text=${encodeURIComponent(msg)}">WhatsApp</a>`;
}
const boton=(c,attr,txt)=>`<button class="ghost" ${chico} ${attr} data-id="${esc(c.id)}">${txt}</button>`;

async function cargar(sel){
  const el=$(sel);el.hidden=false;el.textContent='Cargando…';
  try{
    const p=await adm('panel');
    if(sel==='#cum'){
      const l=p.clientes.filter(c=>c.dias<=6).sort((a,b)=>a.dias-b.dias);
      el.innerHTML=l.length?'<table><tr><th>Cliente<th>Cumple<th>Mensaje</tr>'+l.map(c=>`<tr><td>${esc(c.nombre)}<br>${c.cumpleEnviado?'Enviado':'Pendiente'}<td>${c.dias?esc(c.cumple):'Hoy'}<td>${c.promos?enlace(c,p.mensajes.cumple,'cumple'):'No acepta promos'}`).join('')+'</table>':'No hay cumpleaños en los próximos 7 días.';
    }else{
      const l=p.clientes.filter(c=>c.promos);
      el.innerHTML=`<h3>${esc(p.mensajes.temporada)}</h3>`+(l.length?'<table><tr><th>Cliente<th>Estado<th>Acción</tr>'+l.map(c=>`<tr><td>${esc(c.nombre)}<td>${c.temporadaEnviada?'Enviada':'Pendiente'}<td>${enlace(c,p.mensajes.texto,'temporada')}${c.temporadaEnviada?boton(c,'data-desmarcar','Desmarcar'):''}${boton(c,'data-quitar','Dar de baja')}`).join('')+'</table>':'Aún no hay clientes que acepten promociones.');
    }
  }catch(e){el.textContent=e.message}
}
$('#bcum').onclick=()=>cargar('#cum');$('#btem').onclick=()=>cargar('#tem');

['#cum','#tem'].forEach(sel=>$(sel).addEventListener('click',async e=>{
  const b=e.target.closest('[data-marcar],[data-desmarcar],[data-quitar]');if(!b)return;
  const d=b.dataset;
  try{
    if('quitar' in d){
      if(b.textContent!=='Confirmar baja')return b.textContent='Confirmar baja';
      await adm('promos',{id:d.id,valor:false});
    }else await adm('marcar',{id:d.id,tipo:d.marcar||'temporada',valor:!!d.marcar});
    cargar(sel);
  }catch(x){alert(x.message)}
}));

// Activar o quitar promociones desde la ficha del cliente
function botonPromos(){
  const b=document.createElement('button');b.className='ghost';b.style.marginBottom='16px';
  const pinta=()=>b.textContent=cli.promos?'Quitar promociones':'Activar promociones (el cliente lo pidió)';
  b.onclick=async()=>{try{await adm('promos',{id:cli.id,valor:!cli.promos});cli.promos=!cli.promos;pinta()}catch(e){alert(e.message)}};
  pinta();$('#res').append(b);
}
