/* ===== Eventos y Booking (catálogo) =====
   Para llenar datos: cambia price (ej. 'Desde $250'), cap, img (ej. 'img/ev-bradley-1.webp').
   Vacío = no se muestra. Las reservas usan el mismo Apps Script del catálogo (connect.js). */
window.YTB_EVENTS = [
  { id:'bradley', icon:'room', img:'', price:'', where:'Humble',
    es:{o:'Bradley Room (salón)', e:'Salón privado · Humble', t:'Bradley Room', d:'Nuestro salón privado inspirado en el High-Tea, en Yummy Tummy Humble. Para cumpleaños, brunches, baby showers, tea parties y más.',
        pts:['De 10 a 50 personas','Tea Tower: café o té, scones, mini postres y mini sándwiches','Menú para niños disponible'], cta:'Reservar el salón'},
    en:{o:'Bradley Room (private room)', e:'Private room · Humble', t:'Bradley Room', d:'Our private High-Tea inspired room at Yummy Tummy Humble. For birthdays, brunches, baby showers, tea parties and more.',
        pts:['10 to 50 guests','Tea Tower: coffee or tea, scones, mini desserts and mini sandwiches','Kids menu available'], cta:'Book the room'} },
  { id:'photo', icon:'camera', img:'', price:'', where:'Humble',
    es:{o:'Sesión de fotos', e:'Sesión de fotos', t:'Sesión de fotos', d:'Use nuestro salón rosa como estudio. Ideal para maternidad, quinceañeras, smash cake, marca personal o contenido para redes.',
        pts:['El salón decorado como fondo','Agregue un pastel o postres para la sesión','Pregunte por horarios disponibles'], cta:'Reservar sesión'},
    en:{o:'Photo session', e:'Photo session', t:'Photo Session', d:'Use our pink salon as your studio. Perfect for maternity, quinceañeras, smash cakes, personal branding or social content.',
        pts:['Our decorated room as your backdrop','Add a cake or desserts to your shoot','Ask about available times'], cta:'Book a session'} },
  { id:'celebration', icon:'party', img:'', price:'', where:'Humble',
    es:{o:'Evento o celebración', e:'Celebraciones', t:'Su evento con nosotros', d:'Nosotros ponemos el lugar, el pastel y los postres. Usted solo llega a celebrar.',
        chips:['Baby showers','Cumpleaños','Bridal showers','Gender reveals','Tea parties','Brunch'], cta:'Reservar mi evento'},
    en:{o:'Event or celebration', e:'Celebrations', t:'Celebrate with us', d:'We bring the place, the cake and the desserts. You just come and celebrate.',
        chips:['Baby showers','Birthdays','Bridal showers','Gender reveals','Tea parties','Brunch'], cta:'Book my event'} },
  { id:'class', icon:'whisk', img:'', price:'', where:'',
    es:{o:'Clase o curso', e:'Clases y cursos', t:'Aprenda con nuestras chefs', d:'Clases de repostería y decoración con el equipo de Yummy Tummy. Déjenos sus datos y le avisamos de las próximas fechas.',
        pts:['Repostería y decoración de pasteles, cupcakes y galletas','Le avisamos cuando abran las próximas fechas'], cta:'Quiero inscribirme'},
    en:{o:'Class or workshop', e:'Classes & workshops', t:'Learn with our chefs', d:'Baking and decorating classes with the Yummy Tummy team. Leave your details and we will let you know the next dates.',
        pts:['Baking and decorating cakes, cupcakes and cookies','We will let you know when the next dates open'], cta:'Sign me up'} }
];

window.YTB_EV_ICON = {
  room:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 40V20l14-10 14 10v20"/><path d="M19 40V29h10v11"/><path d="M6 40h36"/><circle cx="24" cy="21" r="2.4"/></svg>',
  camera:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="14" width="36" height="25" rx="5"/><path d="M17 14l3-5h8l3 5"/><circle cx="24" cy="26.5" r="7"/><circle cx="35.5" cy="20" r="1.2" fill="currentColor"/></svg>',
  party:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39l8-22 14 14-22 8z"/><path d="M27 8c1 3-1 5-3 6M36 13c-3 0-4 2-4 4M40 23c-3-1-5 1-6 3"/><circle cx="31" cy="7" r="1" fill="currentColor"/><circle cx="41" cy="16" r="1" fill="currentColor"/></svg>',
  whisk:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 28l-9 13"/><path d="M22 27c-6-5-6-17 2-21 8 4 8 16 2 21z"/><path d="M24 6v21M19 10c1 6 2 12 5 17M29 10c-1 6-2 12-5 17"/><path d="M30 33h12M33 37h9M36 41h6"/></svg>'
};

window.YTB_renderEvents = function(lang, el){
  const T = lang === 'es'
    ? {soon:'Fotos muy pronto', price:'Pregunte por precios y paquetes', ask:'Más info'}
    : {soon:'Photos coming soon', price:'Ask about prices and packages', ask:'More info'};
  el.innerHTML = `<div class="ev-grid">` + YTB_EVENTS.map(ev => {
    const c = ev[lang] || ev.en;
    return `<article class="ev-card" id="ev-${ev.id}">
      <div class="ev-ph">${ev.img ? `<img src="${ev.img}" alt="${c.t}" loading="lazy">` : `<div class="ev-ph-in"><span>${YTB_EV_ICON[ev.icon]}</span><small>${T.soon}</small></div>`}</div>
      <div class="ev-body">
        <span class="ev-eb">${c.e}</span>
        <h3>${c.t}</h3>
        <p>${c.d}</p>
        ${c.pts ? `<ul>${c.pts.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
        ${c.chips ? `<div class="ev-chips">${c.chips.map(x => `<span>${x}</span>`).join('')}</div>` : ''}
        <div class="ev-price">${ev.price || T.price}</div>
        <button class="ev-cta" type="button" data-book="${ev.id}">${c.cta} →</button>
      </div></article>`;
  }).join('') + `</div>`;
};
