/* ===== Our Cakes: collage de videos y fotos de nuestras creaciones =====
   Cada recuadro es un video (v) o un loop de fotos (f) que cambia cada 1.5 s con un flash blanco. */
window.YTB_OC = [
  {t:'v', s:'th',    big:'bh',  p:'phand'},             // manos llenando el pastel
  {t:'f', imgs:['a1','a2','a3','a4','a5','a6']},          // floral y elegante
  {t:'v', s:'tn1',   big:'bn1', p:'pn1'},              // pastel rosa vintage · parte 1
  {t:'f', imgs:['b1','b2','b3','b4','b5','b6']},          // drip y colores
  {t:'v', s:'tn2',   big:'bn2', p:'pn2'},              // parte 2
  {t:'v', s:'tg',    big:'bg',  p:'pg'},               // gender reveal
  {t:'f', imgs:['c1','c2','c3','c4','c5','c6']},          // celebraciones
  {t:'v', s:'tn3',   big:'bn3', p:'pn3'}               // parte 3: el final
];
(function(){
  const V = 'v=2', P = 'vid/oc/';
  const ph = n => `${P}ph/${n}.webp?${V}`;
  let timers = [];
  function loop(box, imgs, delay){
    let i = 0; const el = box.querySelectorAll('img'), fl = box.querySelector('.oc-flash');
    const step = () => {
      fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
      setTimeout(() => { el[i].classList.remove('on'); i = (i + 1) % el.length; el[i].classList.add('on'); }, 140);
    };
    const start = setTimeout(() => timers.push(setInterval(() => { if (!document.hidden && box.isConnected) step(); }, 1500)), delay);
    timers.push(start);
  }
  window.YTB_renderOurCakes = function(lang, el){
    timers.forEach(t => { clearInterval(t); clearTimeout(t); }); timers = [];
    const es = lang === 'es', L = YTB_OC;
    const T = es ? {eb:'Desde 2010 · Humble y New Caney', h:'Hemos estado en tus mejores momentos', h2:'por 16 años.',
                    p:'Cumpleaños, bodas, quinceañeras, baby showers y cada celebración. Cada pastel, hecho a mano por nuestro equipo.',
                    cta:'Cotiza tu pastel', tap:'Toca un recuadro para verlo en grande', close:'Cerrar'}
                 : {eb:'Since 2010 · Humble & New Caney', h:'We’ve been part of your best moments', h2:'for 16 years.',
                    p:'Birthdays, weddings, quinceañeras, baby showers and every celebration. Every cake, handmade by our team.',
                    cta:'Request your cake', tap:'Tap a tile to see it larger', close:'Close'};
    const tile = (it, k) => it.t === 'v'
      ? `<button class="oc-tile" type="button" data-oc="${k}"><video src="${P}${it.s}.mp4?${V}" poster="${P}${it.p}.jpg?${V}" muted loop playsinline preload="metadata"></video></button>`
      : `<button class="oc-tile oc-ph" type="button" data-oc="${k}">${it.imgs.map((n,j) => `<img src="${ph(n)}" alt="" loading="lazy" class="${j?'':'on'}">`).join('')}<i class="oc-flash"></i></button>`;
    el.innerHTML = `<section class="oc-hero">
        <div class="oc-grid">${L.map(tile).join('')}</div>
        <div class="oc-shade"></div>
        <div class="oc-card">
          <span class="oc-eb">${T.eb}</span>
          <h2>${T.h}<br><em>${T.h2}</em></h2>
          <p>${T.p}</p>
          <button class="oc-cta" type="button" id="ocCta">${T.cta} →</button>
        </div>
      </section>
      <p class="oc-tap">${T.tap}</p>`;
    const vids = el.querySelectorAll('.oc-tile video');
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(xs => xs.forEach(x => { if (x.isIntersecting) x.target.play().catch(()=>{}); else x.target.pause(); }), {threshold:.15}) : null;
    vids.forEach(vd => io ? io.observe(vd) : vd.play().catch(()=>{}));
    let n = 0; el.querySelectorAll('.oc-ph').forEach(b => loop(b, null, 300 + (n++) * 500));
    el.querySelector('#ocCta').onclick = () => window.YTB_connect && YTB_connect.openOrder(es ? 'Pastel personalizado' : 'Custom cake');
    el.querySelectorAll('.oc-tile').forEach(b => b.onclick = () => openBig(+b.dataset.oc));
    function openBig(k){
      let lb = document.getElementById('ocLb');
      if (!lb){ lb = document.createElement('div'); lb.id = 'ocLb'; lb.className = 'oc-lb'; document.body.appendChild(lb); }
      let lt = null;
      const show = j => { k = (j + L.length) % L.length; clearInterval(lt); const it = L[k];
        const media = it.t === 'v'
          ? `<video src="${P}${it.big}.mp4?${V}" poster="${P}${it.p}.jpg?${V}" autoplay muted loop playsinline></video>`
          : `<div class="oc-lbph">${it.imgs.map((n2,q) => `<img src="${ph(n2)}" alt="" class="${q?'':'on'}">`).join('')}<i class="oc-flash"></i></div>`;
        lb.innerHTML = `<button class="oc-x" type="button" aria-label="${T.close}">×</button>
          <button class="oc-nav l" type="button" aria-label="‹">‹</button>${media}
          <button class="oc-nav r" type="button" aria-label="›">›</button>
          <div class="oc-dots">${L.map((_,i)=>`<i class="${i===k?'on':''}"></i>`).join('')}</div>`;
        lb.querySelector('.oc-x').onclick = close;
        lb.querySelector('.l').onclick = e => { e.stopPropagation(); show(k-1); };
        lb.querySelector('.r').onclick = e => { e.stopPropagation(); show(k+1); };
        if (it.t === 'f'){ const box = lb.querySelector('.oc-lbph'), im = box.querySelectorAll('img'), fl = box.querySelector('.oc-flash'); let q = 0;
          lt = setInterval(() => { fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go'); setTimeout(() => { im[q].classList.remove('on'); q = (q+1) % im.length; im[q].classList.add('on'); }, 140); }, 1500); }
      };
      const close = () => { clearInterval(lt); lb.hidden = true; lb.innerHTML = ''; document.documentElement.classList.remove('ytb-om-open'); };
      lb.onclick = e => { if (e.target === lb) close(); };
      let sx = null; lb.ontouchstart = e => sx = e.touches[0].clientX;
      lb.ontouchend = e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) show(dx < 0 ? k+1 : k-1); sx = null; };
      document.onkeydown = e => { if (lb.hidden) return; if (e.key==='Escape') close(); if (e.key==='ArrowRight') show(k+1); if (e.key==='ArrowLeft') show(k-1); };
      show(k); lb.hidden = false; document.documentElement.classList.add('ytb-om-open');
    }
  };
})();
