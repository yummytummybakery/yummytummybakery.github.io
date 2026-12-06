/* Medición de visitas (Google Analytics 4) para el catálogo y los especiales.
   Para activar: poner el ID de medición de GA4 (G-XXXXXXX) abajo. Vacío = no mide nada. */
(function(){
  var GA_ID = '';
  if (!GA_ID) return;
  var s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID);
})();
