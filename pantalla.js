// Vista de computadora y pantalla del local. Para forzarla en una TV: index.html?pantalla
(()=>{
  const fija=new URLSearchParams(location.search).has('pantalla');
  const pc=matchMedia('(min-width:1100px) and (hover:hover)');
  const raiz=document.documentElement;
  const aplicar=()=>raiz.classList.toggle('pc',fija||pc.matches);
  raiz.classList.toggle('pantalla',fija);
  pc.addEventListener('change',aplicar);
  aplicar();
  // QR con la dirección de esta misma página, sin parámetros
  new QRCode(document.querySelector('#qrpagina'),{text:location.origin+location.pathname,width:220,height:220});
  if(!fija)return;
  // Pantalla del local: recorre el menú y se actualiza sola
  const libre=()=>!document.querySelector('dialog[open]');
  setInterval(()=>{
    if(!libre())return;
    const fin=innerHeight+scrollY>=document.body.scrollHeight-5;
    scrollTo({top:fin?0:scrollY+innerHeight*.7,behavior:'smooth'});
  },12000);
  setInterval(()=>{if(libre()&&navigator.onLine)location.reload()},600000);
})();
