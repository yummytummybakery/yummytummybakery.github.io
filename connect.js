/* Yummy Tummy — Síguenos + Ordenar en línea (catálogo)
   API: pegar aquí el link /exec del Apps Script "PEDIDOS CATÁLOGO YTB".
   Mientras esté vacío, el pedido se abre como email ya escrito a info@. */
(function(){
const API   = '';
const EMAIL = 'info@yummytummypastries.com';
const SOCIAL = [
  {k:'instagram', n:'Instagram', u:'https://www.instagram.com/yummytummypastries/'},
  {k:'facebook',  n:'Facebook',  u:'https://www.facebook.com/YummyTummyPastriesTX'},
  {k:'tiktok',    n:'TikTok',    u:''}   // pegar el link de TikTok y aparece solo
].filter(s => s.u);

const ICON = {
  instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="5.2"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" stroke="none"/></svg>',
  facebook:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.6 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21h3.1z"/></svg>',
  tiktok:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v3.1c-1.4.1-2.6-.3-3.9-1.1v5.6c0 7-7.6 9.2-10.7 4.2-2-3.2-.8-8.9 5.7-9.1v3.3c-.5.1-1 .2-1.5.4-1.4.5-2.2 1.4-2 3 .4 3 6 3.9 5.5-2V3h3z"/></svg>',
  bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};

const TX = {
  es:{follow:'Síguenos', order:'Ordenar en línea', orderThis:'Ordenar este producto',
      title:'Ordena en línea', sub:'Déjanos tus datos y lo que quieres. Nuestro equipo te contacta para confirmar los detalles.',
      name:'Nombre completo', phone:'Teléfono', email:'Email', product:'¿Qué quieres ordenar?', productPh:'Ej. Red Velvet 8", 12 cupcakes…',
      qty:'Cantidad', store:'¿Dónde lo recoges?', date:'Fecha de retiro', pick:'Elige una fecha', notes:'Notas (opcional)', notesPh:'Mensaje en el pastel, colores, alergias…',
      send:'Enviar pedido', sending:'Enviando…', req:'Completa los campos marcados.',
      thanksH:'¡Gracias por su pedido!', thanks:'Gracias por realizar su pedido en Yummy Tummy Bakery. Nuestro equipo se comunicará con usted y recibirá la opción de pago en línea en menos de 24 horas. ¡Gracias por preferirnos!',
      mailNote:'Se abrió su app de correo con el pedido ya escrito. Solo toque Enviar.', num:'Su número de pedido', close:'Cerrar', err:'No se pudo enviar. Intente de nuevo o llámenos.',
      bTitle:'Reservar', bSub:'Cuéntenos qué necesita. Nuestro equipo le confirma la disponibilidad y el precio.', bWhat:'¿Qué quiere reservar?', bKind:'Tipo de evento', bDate:'Fecha', bDatePref:'Fecha preferida (opcional)', bTime:'Hora', bAny:'Cualquier hora',
      bGuests:'Número de personas', bSend:'Enviar solicitud', bNum:'Su número de solicitud', bThanksH:'¡Gracias por su solicitud!',
      bThanks:'Recibimos su solicitud en Yummy Tummy Bakery. Nuestro equipo se comunicará con usted en menos de 24 horas para confirmar la disponibilidad, el precio y los detalles. ¡Gracias por preferirnos!', other:'Otro'},
  en:{follow:'Follow us', order:'Order online', orderThis:'Order this item',
      title:'Order online', sub:'Leave your details and what you would like. Our team will contact you to confirm the details.',
      name:'Full name', phone:'Phone', email:'Email', product:'What would you like to order?', productPh:'E.g. Red Velvet 8", 12 cupcakes…',
      qty:'Quantity', store:'Where will you pick it up?', date:'Pickup date', pick:'Choose a date', notes:'Notes (optional)', notesPh:'Message on the cake, colors, allergies…',
      send:'Send order', sending:'Sending…', req:'Please complete the highlighted fields.',
      thanksH:'Thank you for your order!', thanks:'Thank you for placing your order with Yummy Tummy Bakery. Our team will contact you, and you will receive your online payment link within 24 hours. Thank you for choosing us!',
      mailNote:'Your email app opened with the order already written. Just tap Send.', num:'Your order number', close:'Close', err:'We could not send it. Please try again or call us.',
      bTitle:'Book', bSub:'Tell us what you need. Our team will confirm availability and price.', bWhat:'What would you like to book?', bKind:'Type of event', bDate:'Date', bDatePref:'Preferred date (optional)', bTime:'Time', bAny:'Any time',
      bGuests:'Number of guests', bSend:'Send request', bNum:'Your request number', bThanksH:'Thank you for your request!',
      bThanks:'We received your request at Yummy Tummy Bakery. Our team will contact you within 24 hours to confirm availability, price and details. Thank you for choosing us!', other:'Other'}
};
const lang = () => { try { return (JSON.parse(localStorage.getItem('ytb-cat')||'{}').lang) === 'en' ? 'en' : 'es'; } catch(e){ return 'es'; } };
const src = (() => { const q = new URLSearchParams(location.search); return (q.get('utm_source') || q.get('src') || '').toLowerCase(); })();
const device = () => /iPad|Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1 ? 'ipad' : /Mobi|Android|iPhone/.test(navigator.userAgent) ? 'celular' : 'computadora';
function send(d){
  if (!API) return Promise.resolve(null);
  return fetch(API, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify(Object.assign({src, lang:lang(), device:device()}, d)), keepalive:true})
    .then(r => r.json()).catch(() => null);
}
function track(target){ send({type:'click', target}); }
try { if (!sessionStorage.getItem('ytb-v')) { sessionStorage.setItem('ytb-v','1'); send({type:'visit'}); } } catch(e) {}

/* ---------- Dock ---------- */
const dock = document.createElement('div');
dock.className = 'ytb-dock';
dock.innerHTML = `
  <div class="ytb-soc" id="ytbSoc">
    <button class="ytb-soc-main" id="ytbSocMain" type="button" aria-expanded="false">
      <span class="ytb-rot">${SOCIAL.map((s,i) => `<i class="${i?'':'on'}">${ICON[s.k]}</i>`).join('')}</span>
      <span id="ytbFollow"></span>
    </button>
    <div class="ytb-soc-list">${SOCIAL.map(s => `<a href="${s.u}" target="_blank" rel="noopener" data-net="${s.k}" aria-label="${s.n}">${ICON[s.k]}</a>`).join('')}
      <button class="ytb-soc-x" id="ytbSocX" type="button" aria-label="Close">${ICON.x}</button></div>
  </div>
  <button class="ytb-order" id="ytbOrder" type="button">${ICON.bag}<span id="ytbOrderLbl"></span></button>`;
document.body.appendChild(dock);

let rot = 0;
const icons = dock.querySelectorAll('.ytb-rot i');
if (icons.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches)
  setInterval(() => { icons[rot].classList.remove('on'); rot = (rot + 1) % icons.length; icons[rot].classList.add('on'); }, 2600);

function show(){ dock.classList.add('in'); }
addEventListener('scroll', () => { if (scrollY > 160) show(); }, {passive:true});
setTimeout(show, 2500);

const soc = dock.querySelector('#ytbSoc');
dock.querySelector('#ytbSocMain').onclick = () => { soc.classList.add('open'); dock.querySelector('#ytbSocMain').setAttribute('aria-expanded','true'); track('social_open'); };
dock.querySelector('#ytbSocX').onclick = () => { soc.classList.remove('open'); dock.querySelector('#ytbSocMain').setAttribute('aria-expanded','false'); };
dock.querySelectorAll('[data-net]').forEach(a => a.addEventListener('click', () => track(a.dataset.net)));
dock.querySelector('#ytbOrder').onclick = () => openOrder('');

/* ---------- Order modal ---------- */
const m = document.createElement('div');
m.className = 'ytb-om'; m.hidden = true;
document.body.appendChild(m);

function iso(d){ return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); }
function pretty(v, l){
  if (!v) return '';
  const [y,mo,da] = v.split('-').map(Number), dt = new Date(y, mo-1, da);
  return dt.toLocaleDateString(l === 'es' ? 'es-US' : 'en-US', {weekday:'long', month:'long', day:'numeric'});
}
function openOrder(product){
  const t = TX[lang()], l = lang(), tm = new Date(); tm.setDate(tm.getDate() + 1);
  m.innerHTML = `<div class="ytb-om-card" role="dialog" aria-modal="true" aria-labelledby="ytbOmH">
    <button class="ytb-om-x" type="button" data-close aria-label="${t.close}">${ICON.x}</button>
    <form id="ytbForm" novalidate>
      <h2 id="ytbOmH">${t.title}</h2><p class="ytb-om-sub">${t.sub}</p>
      <label>${t.product}<input name="product" required maxlength="200" placeholder="${t.productPh}"></label>
      <div class="ytb-two"><label>${t.qty}<input name="qty" type="number" inputmode="numeric" min="1" max="200" value="1"></label>
        <label>${t.store}<select name="store" required><option value="Humble">Humble</option><option value="Valley Ranch">Valley Ranch · New Caney</option></select></label></div>
      <label>${t.date}<span class="ytb-date"><span class="ytb-date-v" data-ph="${t.pick}">${t.pick}</span><input name="date" type="date" required min="${iso(tm)}"></span></label>
      <label>${t.name}<input name="name" required maxlength="100" autocomplete="name"></label>
      <div class="ytb-two"><label>${t.phone}<input name="phone" type="tel" required maxlength="30" autocomplete="tel" inputmode="tel"></label>
        <label>${t.email}<input name="email" type="email" required maxlength="120" autocomplete="email"></label></div>
      <label>${t.notes}<textarea name="notes" rows="2" maxlength="300" placeholder="${t.notesPh}"></textarea></label>
      <input name="website" class="ytb-hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <p class="ytb-om-err" hidden></p>
      <button class="ytb-om-send" type="submit">${t.send}</button>
    </form></div>`;
  const f = m.querySelector('form');
  f.product.value = product || '';
  const dv = m.querySelector('.ytb-date-v');
  f.date.addEventListener('input', () => { dv.textContent = f.date.value ? pretty(f.date.value, l) : dv.dataset.ph; dv.classList.toggle('set', !!f.date.value); });
  f.onsubmit = e => { e.preventDefault(); submit(f, t, l); };
  m.hidden = false; document.documentElement.classList.add('ytb-om-open');
  track(product ? 'order_product' : 'order_open');
  setTimeout(() => (product ? f.qty : f.product).focus({preventScroll:true}), 60);
}
function closeOrder(){ m.hidden = true; document.documentElement.classList.remove('ytb-om-open'); }
m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) closeOrder(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !m.hidden) closeOrder(); });

function submit(f, t, l){
  const err = f.querySelector('.ytb-om-err');
  let bad = false;
  ['product','date','name','phone','email'].forEach(k => {
    const ok = k === 'email' ? /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f[k].value.trim()) : f[k].value.trim().length > 1;
    f[k].closest('label').classList.toggle('bad', !ok); if (!ok) bad = true;
  });
  if (bad){ err.textContent = t.req; err.hidden = false; return; }
  err.hidden = true;
  const d = {type:'order'}; ['product','qty','store','date','name','phone','email','notes','website'].forEach(k => d[k] = f[k].value.trim());
  const btn = f.querySelector('.ytb-om-send'); btn.disabled = true; btn.textContent = t.sending;
  if (!API){
    const storeTxt = d.store === 'Valley Ranch' ? 'Valley Ranch (New Caney)' : 'Humble';
    const body = `Pedido en línea — Catálogo Yummy Tummy\n\nProducto: ${d.product}\nCantidad: ${d.qty}\nSucursal: ${storeTxt}\nFecha de retiro: ${pretty(d.date, 'es')}\n\nNombre: ${d.name}\nTeléfono: ${d.phone}\nEmail: ${d.email}\nNotas: ${d.notes || '—'}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Pedido en línea · ' + d.product)}&body=${encodeURIComponent(body)}`;
    done(t, null, true); return;
  }
  send(d).then(r => {
    if (r && r.ok) done(t, r.order, false);
    else { btn.disabled = false; btn.textContent = t.send; err.textContent = t.err; err.hidden = false; }
  });
}
function done(t, order, viaMail){
  m.querySelector('.ytb-om-card').innerHTML = `<button class="ytb-om-x" type="button" data-close aria-label="${t.close}">${ICON.x}</button>
    <div class="ytb-om-done"><div class="ytb-ok">✓</div><h2>${t.thanksH}</h2>
    ${order ? `<p class="ytb-num">${t.num}<b>${order}</b></p>` : ''}
    <p>${viaMail ? t.mailNote + '<br><br>' : ''}${t.thanks}</p>
    <button class="ytb-om-send" type="button" data-close>${t.close}</button></div>`;
}


/* ---------- Booking (Eventos) ---------- */
function openBooking(id){
  const t = TX[lang()], l = lang(), EV = window.YTB_EVENTS || [], tm = new Date(); tm.setDate(tm.getDate() + 1);
  const ev = EV.find(e => e.id === id) || EV[0];
  const cel = (EV.find(e => e.id === 'celebration') || {})[l];
  const hours = []; for (let h = 9; h <= 19; h++) hours.push(h);
  const hh = h => l === 'es' ? `${h > 12 ? h - 12 : h}:00 ${h >= 12 ? 'PM' : 'AM'}` : `${h > 12 ? h - 12 : h}:00 ${h >= 12 ? 'PM' : 'AM'}`;
  m.innerHTML = `<div class="ytb-om-card" role="dialog" aria-modal="true" aria-labelledby="ytbOmH">
    <button class="ytb-om-x" type="button" data-close aria-label="${t.close}">${ICON.x}</button>
    <form id="ytbForm" novalidate>
      <h2 id="ytbOmH">${t.bTitle}</h2><p class="ytb-om-sub">${t.bSub}</p>
      <label>${t.bWhat}<select name="service">${EV.map(e => `<option value="${e.id}"${e.id === ev.id ? ' selected' : ''}>${(e[l] || e.en).o || (e[l] || e.en).t}</option>`).join('')}</select></label>
      <label class="b-kind">${t.bKind}<select name="kind">${cel ? cel.chips.map(c => `<option>${c}</option>`).join('') : ''}<option>${t.other}</option></select></label>
      <label class="b-date"><span class="b-dlbl">${t.bDate}</span><span class="ytb-date"><span class="ytb-date-v" data-ph="${t.pick}">${t.pick}</span><input name="date" type="date" min="${iso(tm)}"></span></label>
      <div class="ytb-two"><label class="b-time">${t.bTime}<select name="time"><option value="">${t.bAny}</option>${hours.map(h => `<option value="${hh(h)}">${hh(h)}</option>`).join('')}</select></label>
        <label>${t.bGuests}<input name="guests" type="number" inputmode="numeric" min="1" max="200" placeholder="10"></label></div>
      <label>${t.name}<input name="name" required maxlength="100" autocomplete="name"></label>
      <div class="ytb-two"><label>${t.phone}<input name="phone" type="tel" required maxlength="30" autocomplete="tel" inputmode="tel"></label>
        <label>${t.email}<input name="email" type="email" required maxlength="120" autocomplete="email"></label></div>
      <label>${t.notes}<textarea name="notes" rows="2" maxlength="300"></textarea></label>
      <input name="website" class="ytb-hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <p class="ytb-om-err" hidden></p>
      <button class="ytb-om-send" type="submit">${t.bSend}</button>
    </form></div>`;
  const f = m.querySelector('form'), dv = m.querySelector('.ytb-date-v');
  const sync = () => {
    const sv = f.service.value, cls = sv === 'class';
    m.querySelector('.b-kind').hidden = sv !== 'celebration';
    m.querySelector('.b-time').hidden = cls;
    m.querySelector('.b-dlbl').textContent = cls ? t.bDatePref : t.bDate;
  };
  f.service.addEventListener('change', sync); sync();
  f.date.addEventListener('input', () => { dv.textContent = f.date.value ? pretty(f.date.value, l) : dv.dataset.ph; dv.classList.toggle('set', !!f.date.value); });
  f.onsubmit = e => { e.preventDefault(); submitBooking(f, t, l); };
  m.hidden = false; document.documentElement.classList.add('ytb-om-open');
  track('book_' + ev.id);
}
function submitBooking(f, t, l){
  const err = f.querySelector('.ytb-om-err'), cls = f.service.value === 'class';
  let bad = false;
  const need = ['name','phone','email'].concat(cls ? [] : ['date']);
  ['name','phone','email','date'].forEach(k => f[k].closest('label').classList.remove('bad'));
  need.forEach(k => {
    const ok = k === 'email' ? /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f[k].value.trim()) : f[k].value.trim().length > 1;
    if (!ok){ f[k].closest('label').classList.add('bad'); bad = true; }
  });
  if (bad){ err.textContent = t.req; err.hidden = false; return; }
  err.hidden = true;
  const EV = window.YTB_EVENTS || [], ev = EV.find(e => e.id === f.service.value);
  const d = {type:'booking', service: ev ? (ev.es.o || ev.es.t) : f.service.value, serviceId: f.service.value,
    kind: f.service.value === 'celebration' ? f.kind.value : '', time: cls ? '' : f.time.value};
  ['date','guests','name','phone','email','notes','website'].forEach(k => d[k] = f[k].value.trim());
  const btn = f.querySelector('.ytb-om-send'); btn.disabled = true; btn.textContent = t.sending;
  if (!API){
    const body = `Solicitud de reserva — Catálogo Yummy Tummy\n\nServicio: ${d.service}${d.kind ? ' · ' + d.kind : ''}\nFecha: ${d.date ? pretty(d.date, 'es') : '—'}\nHora: ${d.time || '—'}\nPersonas: ${d.guests || '—'}\n\nNombre: ${d.name}\nTeléfono: ${d.phone}\nEmail: ${d.email}\nNotas: ${d.notes || '—'}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Reserva · ' + d.service)}&body=${encodeURIComponent(body)}`;
    doneB(t, null, true); return;
  }
  send(d).then(r => {
    if (r && r.ok) doneB(t, r.order, false);
    else { btn.disabled = false; btn.textContent = t.bSend; err.textContent = t.err; err.hidden = false; }
  });
}
function doneB(t, order, viaMail){
  m.querySelector('.ytb-om-card').innerHTML = `<button class="ytb-om-x" type="button" data-close aria-label="${t.close}">${ICON.x}</button>
    <div class="ytb-om-done"><div class="ytb-ok">✓</div><h2>${t.bThanksH}</h2>
    ${order ? `<p class="ytb-num">${t.bNum}<b>${order}</b></p>` : ''}
    <p>${viaMail ? t.mailNote + '<br><br>' : ''}${t.bThanks}</p>
    <button class="ytb-om-send" type="button" data-close>${t.close}</button></div>`;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-book]'); if (b) openBooking(b.dataset.book); });

/* ---------- Text + hooks ---------- */
function render(){
  const t = TX[lang()];
  dock.querySelector('#ytbFollow').textContent = t.follow;
  dock.querySelector('#ytbOrderLbl').textContent = t.order;
  const pb = document.getElementById('p-order'); if (pb) pb.querySelector('span').textContent = t.orderThis;
}
render();
window.YTB_connect = {render, openOrder, openBooking};
})();
