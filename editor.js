// Menú > Actualizar datos (usa adm, menu, money y tams de admin.html)
(()=>{
const TABLAS={
  BEBIDAS:['Bebidas',['Bebida','Chico','Mediano','Grande','Extra grande']],
  EXTRAS:['Extras',['Extra','Costo']],
  OFERTAS:['Ofertas',['Título','Detalle']],
  MENSAJES:['Mensajes de promos',['Tipo','Nombre','Mensaje']],
  CLIENTES:['Clientes',['ID','Nombre','Cumpleaños (día/mes)','WhatsApp','Correo']]
};
let B,tabla='BEBIDAS',filtro='';
$('#ing').insertAdjacentHTML('beforebegin','<button class="ghost" id="bdatos">Actualizar datos</button>');
$('#panel').insertAdjacentHTML('beforeend',`<dialog id="ddatos"><h2>Actualizar datos</h2>
 <nav id="lados">${Object.entries(TABLAS).map(([k,v])=>`<button class="ghost" data-t2="${k}">${v[0]}</button>`).join('')}</nav>
 <select id="cual" aria-label="Qué quieres actualizar">${Object.entries(TABLAS).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select>
 <div id="filas"></div><p id="dmsg" role="status" style="text-align:center"></p><button class="ghost" id="dcerrar">Cerrar</button></dialog>`);
const msg=t=>$('#dmsg').textContent=t;
function tarjetas(){
  const cli=tabla==='CLIENTES',men=tabla==='MENSAJES',cols=TABLAS[tabla][1];
  return B[tabla].map((f,i)=>({f,i})).filter(x=>!cli||x.f.join(' ').toLowerCase().includes(filtro.toLowerCase())).slice(0,cli?15:200).map(({f,i})=>
    `<div class="card">${cols.map((c,j)=>(cli&&!j)||(men&&!j)?`<b>${esc(f[j])}</b>`:c==='Mensaje'||c==='Detalle'?`<label>${c}<textarea rows="3" data-i="${i}" data-j="${j}">${esc(f[j])}</textarea></label>`:`<label>${c}<input data-i="${i}" data-j="${j}" value="${esc(f[j])}"></label>`).join('')}
    ${cli?`<button data-cliente="${i}">Guardar cliente</button>`:men?'':`<button class="ghost" data-borrar="${i}">Eliminar</button>`}</div>`).join('')||'<p>Sin resultados.</p>';
}
function dibujar(){
  const cli=tabla==='CLIENTES',fija=cli||tabla==='MENSAJES';
  $('#filas').innerHTML=(cli?`<input id="buscar" placeholder="Buscar por nombre, ID o teléfono" value="${esc(filtro)}">`:'')+`<div id="tarjetas" data-tabla="${tabla}">${tarjetas()}</div>`+
    (fija?'':'<button class="ghost" data-nuevo>+ Agregar</button>')+(cli?'':'<button class="sec" data-guardar>Guardar cambios</button>');
}
$('#bdatos').onclick=async()=>{
  // En computadora se abre dentro del panel; en teléfono y tablet, como ventana
  const d=$('#ddatos'),amplio=matchMedia('(min-width:900px)').matches;
  if(d.open)d.close();
  amplio?d.show():d.showModal();
  $('#panel').classList.toggle('editando',amplio);
  $('#dcerrar').textContent=amplio?'Volver al cobro':'Cerrar';
  marcar();msg('');
  if(amplio)scrollTo(0,0);$('#filas').textContent='Cargando…';
  try{B=(await adm('leer')).tablas;dibujar()}catch(e){$('#filas').textContent=e.message}
};
function marcar(){$('#cual').value=tabla;document.querySelectorAll('[data-t2]').forEach(b=>b.classList.toggle('activa',b.dataset.t2===tabla))}
function elegir(t){tabla=t;filtro='';msg('');marcar();if(B)dibujar()}
$('#cual').onchange=e=>elegir(e.target.value);
$('#lados').onclick=e=>{if(e.target.dataset.t2)elegir(e.target.dataset.t2)};
$('#filas').oninput=e=>{
  if(e.target.id==='buscar'){filtro=e.target.value;return $('#tarjetas').innerHTML=tarjetas()}
  const {i,j}=e.target.dataset;B[tabla][i][j]=e.target.value;msg('Tienes cambios sin guardar.');
};
$('#filas').onclick=async e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('nuevo' in d){B[tabla].push(TABLAS[tabla][1].map(()=>''));return dibujar()}
  if('borrar' in d){
    if(b.textContent!=='Confirmar eliminación')return b.textContent='Confirmar eliminación';
    B[tabla].splice(d.borrar,1);msg('Falta guardar los cambios.');return dibujar();
  }
  b.disabled=true;msg('Guardando…');
  try{
    if('cliente' in d)await adm('editarcliente',{fila:B.CLIENTES[d.cliente]});
    else{
      await adm('guardar',{tabla,filas:B[tabla]});
      if(tabla==='BEBIDAS'||tabla==='EXTRAS'){ // refresca el ticket
        menu=await api('menu');
        $('#beb').innerHTML=menu.bebidas.map((x,i)=>`<option value="${i}">${esc(x[0])}</option>`).join('');
        $('#ext').innerHTML=menu.extras.map((x,i)=>`<label><input type="checkbox" value="${i}"> ${esc(x[0])} +${money(x[1])}</label>`).join('');
        tams();
      }
    }
    msg('Guardado.');
  }catch(x){msg(x.message)}
  b.disabled=false;
};
$('#dcerrar').onclick=()=>{$('#ddatos').close();$('#panel').classList.remove('editando')};
$('#ddatos').addEventListener('cancel',()=>$('#panel').classList.remove('editando'));
})();
