// Modo claro / oscuro para todas las páginas
(()=>{
  const raiz=document.documentElement;
  const leer=()=>{try{return localStorage.getItem('tema')}catch{return null}};
  let tema=leer()||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'),boton;
  function pintar(){
    raiz.dataset.theme=tema;
    if(!boton)return;
    boton.textContent=tema==='dark'?'☀️':'🌙';
    boton.setAttribute('aria-pressed',tema==='dark');
  }
  pintar();
  document.addEventListener('DOMContentLoaded',()=>{
    boton=document.createElement('button');
    boton.type='button';boton.className='tema';boton.setAttribute('aria-label','Modo oscuro');
    boton.onclick=()=>{tema=tema==='dark'?'light':'dark';try{localStorage.setItem('tema',tema)}catch{}pintar()};
    document.querySelector('header').append(boton);
    pintar();
  });
  // Al volver con el botón "atrás" se aplica la última elección
  addEventListener('pageshow',()=>{tema=leer()||tema;pintar()});
})();
