/* ===== Our Cakes: collage de videos de nuestras creaciones ===== */
window.YTB_OC = { n: 8 };
window.YTB_renderOurCakes = function(lang, el){
  const es = lang === 'es', N = YTB_OC.n, v = 'v=1';
  const T = es ? {eb:'Desde 2010 · Humble y New Caney', h:'Hemos estado en tus mejores momentos', h2:'por 16 años.',
                  p:'Cumpleaños, bodas, quinceañeras, baby showers y cada celebración. Cada pastel, hecho a mano por nuestro equipo.',
                  cta:'Cotiza tu pastel', tap:'Toca un video para verlo en grande', close:'Cerrar'}
               : {eb:'Since 2010 · Humble & New Caney', h:'We’ve been part of your best moments', h2:'for 16 years.',
                  p:'Birthdays, weddings, quinceañeras, baby showers and every celebration. Every cake, handmade by our team.',
                  cta:'Request your cake', tap:'Tap a video to see it larger', close:'Close'};
  el.innerHTML = `<section class="oc-hero">
      <div class="oc-grid">${Array.from({length:N},(_,i)=>`<button class="oc-tile" type="button" data-oc="${i+1}" aria-label="Video ${i+1}">
        <video src="vid/oc/t${i+1}.mp4?${v}" poster="vid/oc/p${i+1}.jpg?${v}" muted loop playsinline preload="metadata"></video></button>`).join('')}</div>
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
  vids.forEach((vd,i) => { vd.style.animationDelay = (i*0.08)+'s'; });
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es2 => es2.forEach(x => { if (x.isIntersecting) x.target.play().catch(()=>{}); else x.target.pause(); }), {threshold:.15}) : null;
  vids.forEach(vd => io ? io.observe(vd) : vd.play().catch(()=>{}));
  el.querySelector('#ocCta').onclick = () => window.YTB_connect && YTB_connect.openOrder(es ? 'Pastel personalizado' : 'Custom cake');
  el.querySelectorAll('.oc-tile').forEach(b => b.onclick = () => openBig(+b.dataset.oc));
  function openBig(k){
    let lb = document.getElementById('ocLb');
    if (!lb){ lb = document.createElement('div'); lb.id = 'ocLb'; lb.className = 'oc-lb'; document.body.appendChild(lb); }
    const show = j => { k = (j - 1 + N) % N + 1;
      lb.innerHTML = `<button class="oc-x" type="button" aria-label="${T.close}">×</button>
        <button class="oc-nav l" type="button" aria-label="‹">‹</button>
        <video src="vid/oc/b${k}.mp4?${v}" poster="vid/oc/p${k}.jpg?${v}" autoplay muted loop playsinline></video>
        <button class="oc-nav r" type="button" aria-label="›">›</button>
        <div class="oc-dots">${Array.from({length:N},(_,i)=>`<i class="${i+1===k?'on':''}"></i>`).join('')}</div>`;
      lb.querySelector('.oc-x').onclick = close; lb.querySelector('.l').onclick = e => { e.stopPropagation(); show(k-1); };
      lb.querySelector('.r').onclick = e => { e.stopPropagation(); show(k+1); };
    };
    const close = () => { lb.hidden = true; lb.innerHTML = ''; document.documentElement.classList.remove('ytb-om-open'); };
    lb.onclick = e => { if (e.target === lb) close(); };
    let sx = null; lb.ontouchstart = e => sx = e.touches[0].clientX;
    lb.ontouchend = e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) show(dx < 0 ? k+1 : k-1); sx = null; };
    document.onkeydown = e => { if (lb.hidden) return; if (e.key==='Escape') close(); if (e.key==='ArrowRight') show(k+1); if (e.key==='ArrowLeft') show(k-1); };
    show(k); lb.hidden = false; document.documentElement.classList.add('ytb-om-open');
  }
};
