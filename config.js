// Número que recibe las bajas (52 = México + 10 dígitos). Modifícalo aquí.
const WHATSAPP_BAJA='524495165882';

document.querySelectorAll('[data-baja]').forEach(a=>{
  a.href=`https://wa.me/${WHATSAPP_BAJA}?text=`+encodeURIComponent('Hola, quiero cancelar mi suscripción a las promociones de Café 83.');
  a.target='_blank';a.rel='noopener';
});
