/* ===== Lista única de especiales (la usan el catálogo y la página de Especiales) =====
   Agregar uno nuevo = agregar un objeto arriba de la lista.
   status: 'open' (se muestra) · 'archived' (no se muestra en ningún lado; la página sigue existiendo)
   until:  fecha 'AAAA-MM-DD' opcional; al pasar esa fecha se archiva solo.
   qr:     imagen del QR en /img (opcional). */
window.YTB_SPECIALS = [
  { slug:'merry-christmas-cake', status:'open', until:'2026-12-22', qr:'img/qr-merry-christmas-cake.png',
    en:{e:'Christmas · Humble & Valley Ranch', t:'Berry Merry Cake', d:'Our Christmas cake. Raspberry, lemon and pistachio, serves up to 20. Order online and pick it up in Humble or Valley Ranch.', cta:'Order'},
    es:{e:'Navidad · Humble y Valley Ranch', t:'Berry Merry Cake', d:'Nuestro pastel de Navidad. Frambuesa, limón y pistacho, hasta 20 porciones. Ordénelo en línea y recójalo en Humble o Valley Ranch.', cta:'Ordenar'} },
  { slug:'gift-cards', status:'open', qr:'img/qr-gift-cards.png',
    en:{e:'Gift cards', t:'Gift Cards', d:'Give something sweet. Digital gift cards of $25, $50 and $100, valid in Humble and Valley Ranch.', cta:'See gift cards'},
    es:{e:'Gift cards', t:'Gift Cards', d:'Regale algo dulce. Gift cards digitales de $25, $50 y $100, válidas en Humble y Valley Ranch.', cta:'Ver gift cards'} },
  { slug:'my-first-job', status:'open', qr:'img/qr-my-first-job.png',
    en:{e:'We are hiring', t:'My First Job', d:'Join our Customer Service team in Humble or New Caney. No experience needed, we train you.', cta:'Apply'},
    es:{e:'Estamos contratando', t:'My First Job', d:'Únete a nuestro equipo de Atención al Cliente en Humble o New Caney. Sin experiencia, nosotros te entrenamos.', cta:'Aplicar'} },
  { slug:'santa-brunch', status:'archived',
    en:{t:'Santa Brunch', d:'This event has ended.'}, es:{t:'Santa Brunch', d:'Este evento ya pasó.'} },
  { slug:'santa-photos', status:'archived',
    en:{t:'Photos with Santa', d:'Registration is closed.'}, es:{t:'Fotos con Santa', d:'El registro ya cerró.'} },
  { slug:'thanksgiving', status:'archived',
    en:{t:'Thanksgiving Pie Collection', d:'Pre-orders are closed.'}, es:{t:'Thanksgiving Pie Collection', d:'Los pedidos ya cerraron.'} }
];
window.YTB_activeSpecials = function(){
  const d = new Date(), p = n => String(n).padStart(2,'0'), today = `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`;
  return window.YTB_SPECIALS.filter(s => s.status === 'open' && (!s.until || today <= s.until));
};
/* Compartir: usa el menú de compartir del teléfono; si no hay, copia el link. */
window.YTB_shareSpecial = async function(s, lang, btn){
  const url = 'https://yummytummybakery.github.io/specials/' + s.slug + '/?utm_source=share';
  const c = s[lang] || s.en;
  try {
    if (navigator.share) { await navigator.share({ title: c.t + ' · Yummy Tummy Bakery', text: c.d, url }); return; }
    await navigator.clipboard.writeText(url);
  } catch (e) {
    if (e && e.name === 'AbortError') return;
    try { await navigator.clipboard.writeText(url); } catch (x) { window.prompt('Link:', url); return; }
  }
  if (btn) { const o = btn.innerHTML; btn.innerHTML = lang === 'es' ? '✓ Link copiado' : '✓ Link copied'; setTimeout(() => btn.innerHTML = o, 2000); }
};
/* Email: abre la app de correo con asunto y link ya escritos. */
window.YTB_mailHref = function(s, lang){
  const c = s[lang] || s.en, url = 'https://yummytummybakery.github.io/specials/' + s.slug + '/?utm_source=email';
  const subj = c.t + ' · Yummy Tummy Bakery';
  const body = lang === 'es'
    ? `${c.d}\n\n${c.cta || 'Abrir'} aquí: ${url}\n\nYummy Tummy Bakery · Humble · Valley Ranch`
    : `${c.d}\n\n${c.cta || 'Open'} here: ${url}\n\nYummy Tummy Bakery · Humble · Valley Ranch`;
  return 'mailto:?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body);
};
