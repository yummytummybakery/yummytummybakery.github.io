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
  { slug:'my-first-job', status:'open', kind:'job', qr:'img/qr-my-first-job.png',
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
  return window.YTB_SPECIALS.filter(s => s.status === 'open' && s.kind !== 'job' && (!s.until || today <= s.until));
};
/* Empleos: van aparte (botón Jobs del catálogo), no dentro de Especiales. */
window.YTB_jobs = function(){ return window.YTB_SPECIALS.filter(s => s.kind === 'job' && s.status === 'open'); };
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
/* ===== Enviar por email desde el iPad de la tienda =====
   El correo sale desde info@yummytummypastries.com (Apps Script "ENVIOS DE ESPECIALES").
   Modo iPad: abrir una vez https://yummytummybakery.github.io/?ipad=1 en el iPad (se queda guardado).
   Para quitarlo: abrir ...?ipad=0 */
window.YTB_SEND_API = '';   // pegar aquí el link /exec del Apps Script de envíos
window.YTB_isIpad = (function(){
  try {
    const q = new URLSearchParams(location.search).get('ipad');
    if (q === '1') localStorage.setItem('ytb-ipad', '1');
    if (q === '0') localStorage.removeItem('ytb-ipad');
    return localStorage.getItem('ytb-ipad') === '1';
  } catch (e) { return false; }
})();
window.YTB_openSend = function(s, lang){
  const es = lang === 'es', c = s[lang] || s.en;
  const T = es ? {h:'Enviar por email', sub:'Le llega al cliente desde info@yummytummypastries.com.', em:'Email del cliente', nm:'Nombre (opcional)', go:'Enviar', x:'Cancelar',
                  ok:'¡Enviado! Le llegó a', bad:'Revise el email.', err:'No se pudo enviar. Intente de nuevo.', off:'El envío por email todavía no está conectado.', more:'Enviar a otro'}
                : {h:'Send by email', sub:'The customer gets it from info@yummytummypastries.com.', em:'Customer email', nm:'Name (optional)', go:'Send', x:'Cancel',
                  ok:'Sent! Delivered to', bad:'Check the email address.', err:'Could not send. Please try again.', off:'Email sending is not connected yet.', more:'Send to another'};
  if (!document.getElementById('ytb-send-css')) {
    const st = document.createElement('style'); st.id = 'ytb-send-css';
    st.textContent = `.ytb-ov{position:fixed;inset:0;z-index:9999;background:rgba(26,26,26,.45);display:flex;align-items:center;justify-content:center;padding:18px;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.ytb-md{width:100%;max-width:420px;background:#fff;border-radius:24px;padding:26px 22px;box-shadow:0 20px 60px rgba(0,0,0,.25);font-family:-apple-system,Helvetica,Arial,sans-serif;color:#1A1A1A}
.ytb-md .k{font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#C26878}
.ytb-md h3{font-family:Georgia,serif;font-style:italic;font-weight:400;font-size:30px;margin:4px 0 4px}
.ytb-md .s{font-size:13px;color:#6B6B6B;margin:0 0 16px}
.ytb-md label{display:block;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6B6B6B;margin:12px 0 6px}
.ytb-md input{width:100%;box-sizing:border-box;border:1px solid #E4BEC1;border-radius:14px;padding:14px;font-size:17px;outline:none;background:#FBF3F4}
.ytb-md input:focus{border-color:#C26878;background:#fff}
.ytb-md .row{display:flex;gap:10px;margin-top:18px}
.ytb-md button{flex:1;border:0;border-radius:999px;padding:15px;font-size:15px;font-weight:700;cursor:pointer}
.ytb-md .go{background:#1A1A1A;color:#fff}.ytb-md .x{background:#F1DBDD;color:#1A1A1A}
.ytb-md .m{min-height:18px;margin-top:12px;font-size:14px;font-weight:600;text-align:center}`;
    document.head.appendChild(st);
  }
  const ov = document.createElement('div'); ov.className = 'ytb-ov';
  ov.innerHTML = `<div class="ytb-md" role="dialog" aria-modal="true"><span class="k">${T.h}</span><h3>${c.t}</h3><p class="s">${T.sub}</p>
    <label>${T.em}</label><input type="email" inputmode="email" autocomplete="off" autocapitalize="off" id="ytb-to">
    <label>${T.nm}</label><input type="text" autocomplete="off" id="ytb-nm">
    <input type="text" id="ytb-hp" tabindex="-1" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;border:0;padding:0;margin:0" aria-hidden="true">
    <div class="row"><button class="x" type="button">${T.x}</button><button class="go" type="button">${T.go}</button></div><p class="m"></p></div>`;
  document.body.appendChild(ov);
  const $ = q => ov.querySelector(q), msg = $('.m'), go = $('.go');
  const close = () => ov.remove();
  ov.addEventListener('click', e => { if (e.target === ov) close(); });
  $('.x').onclick = close;
  setTimeout(() => $('#ytb-to').focus(), 50);
  go.onclick = async () => {
    if (go.dataset.done) { $('#ytb-to').value = ''; $('#ytb-nm').value = ''; delete go.dataset.done; go.textContent = T.go; msg.textContent = ''; $('#ytb-to').focus(); return; }
    const to = $('#ytb-to').value.trim();
    if (!window.YTB_SEND_API) { msg.style.color = '#B3261E'; msg.textContent = T.off; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(to)) { msg.style.color = '#B3261E'; msg.textContent = T.bad; return; }
    go.disabled = true; go.textContent = '…'; msg.textContent = '';
    try {
      const r = await fetch(window.YTB_SEND_API, { method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'},
        body: JSON.stringify({ slug:s.slug, to, name:$('#ytb-nm').value.trim(), lang, from:'iPad', website:$('#ytb-hp').value }) });
      const j = await r.json(); if (!j.ok) throw new Error(j.error);
      msg.style.color = '#1E7A3A'; msg.textContent = `${T.ok} ${to}`; go.textContent = T.more; go.dataset.done = '1';
    } catch (e) { msg.style.color = '#B3261E'; msg.textContent = (e && e.message === 'email') ? T.bad : T.err; go.textContent = T.go; }
    go.disabled = false;
  };
};
