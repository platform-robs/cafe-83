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
  // Escala el contenido para que quepa completo, sin scroll
  const main=document.querySelector('main'),cabeza=document.querySelector('header');
  function ajustar(){
    main.style.width=main.style.transform='';
    if(!raiz.classList.contains('pc'))return;
    const alto=innerHeight-cabeza.offsetHeight,ancho=raiz.clientWidth;
    let z=1;
    for(let i=0;i<6;i++){
      main.style.width=ancho/z+'px';
      z=(z+Math.min(1.8,Math.max(.4,alto/main.offsetHeight)))/2;
    }
    main.style.width=ancho/z+'px';
    z=Math.min(z,alto/main.offsetHeight);
    main.style.transform=`scale(${z})`;
  }
  const pronto=()=>requestAnimationFrame(ajustar);
  new MutationObserver(pronto).observe(main,{childList:true,subtree:true});
  addEventListener('resize',pronto);
  addEventListener('load',pronto);
  pc.addEventListener('change',pronto);
  document.fonts?.ready.then(pronto);
  pronto();
  if(!fija)return;
  // Pantalla del local: se actualiza sola cada 10 minutos
  const libre=()=>!document.querySelector('dialog[open]');
  setInterval(()=>{if(libre()&&navigator.onLine)location.reload()},600000);
})();
