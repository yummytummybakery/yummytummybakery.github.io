// Icono animado del Menú (YT Menu): cupcake con cereza que rebota y destellos.
(function(){
  const N = 20, S = 64;
  function rr(x, c, y, w, h, r){ x.beginPath(); x.moveTo(c + r, y); x.arcTo(c + w, y, c + w, y + h, r); x.arcTo(c + w, y + h, c, y + h, r); x.arcTo(c, y + h, c, y, r); x.arcTo(c, y, c + w, y, r); x.closePath(); }
  function draw(x, f){
    const t = f / N, k = x.canvas.width / 64;
    x.save(); x.scale(k, k); x.clearRect(0, 0, 64, 64);
    // fondo rosado con esquinas curvas
    rr(x, 0, 0, 64, 64, 15); x.fillStyle = '#F1DBDD'; x.fill();
    x.save(); x.translate(32, 36.5); x.scale(.88, .88); x.translate(-32, -30);
    // capacillo
    x.beginPath(); x.moveTo(17, 38); x.lineTo(47, 38); x.lineTo(43, 55); x.lineTo(21, 55); x.closePath();
    x.fillStyle = '#C26878'; x.fill();
    x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1.6;
    [24, 29.5, 35, 40.5].forEach((v, i) => { x.beginPath(); x.moveTo(v - 1.5 + i * .3, 40); x.lineTo(v - 0.5 - i * .3 + i * .6, 53); x.stroke(); });
    // betún (tres capas)
    x.fillStyle = '#ffffff'; x.strokeStyle = '#1d1d1f'; x.lineWidth = 2.2;
    x.beginPath(); x.ellipse(32, 36, 17, 6.5, 0, 0, Math.PI * 2); x.fill(); x.stroke();
    x.beginPath(); x.ellipse(32, 29.5, 13, 6, 0, 0, Math.PI * 2); x.fill(); x.stroke();
    x.beginPath(); x.ellipse(32, 23.5, 8.5, 5, 0, 0, Math.PI * 2); x.fill(); x.stroke();
    // velita encendida
    x.save(); rr(x, 29.2, 7.5, 5.6, 13.5, 1.4); x.fillStyle = '#ffffff'; x.fill(); x.clip();
    x.strokeStyle = '#C26878'; x.lineWidth = 2.2;
    for (let v = 0; v < 4; v++){ x.beginPath(); x.moveTo(28, 10 + v * 4); x.lineTo(36, 6 + v * 4); x.stroke(); }
    x.restore();
    rr(x, 29.2, 7.5, 5.6, 13.5, 1.4); x.strokeStyle = '#1d1d1f'; x.lineWidth = 1.6; x.stroke();
    x.strokeStyle = '#1d1d1f'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(32, 7.5); x.lineTo(32, 5.4); x.stroke();
    const fl = Math.sin(t * Math.PI * 4) , sw = Math.sin(t * Math.PI * 2 + 1) * 1.3;
    const fh = 7.5 + fl * 1.2, fw = 3.1 - fl * .3;
    const g = x.createRadialGradient(32, 1.5, 0, 32, 1.5, 9); g.addColorStop(0, 'rgba(255,200,90,.55)'); g.addColorStop(1, 'rgba(255,200,90,0)');
    x.fillStyle = g; x.beginPath(); x.arc(32, 1.5, 9, 0, Math.PI * 2); x.fill();
    const flame = (w, h, c) => { x.beginPath(); x.moveTo(32 + sw, 5.6 - h); x.bezierCurveTo(32 + w + sw * .4, 5.6 - h * .45, 32 + w, 5.6, 32, 5.6); x.bezierCurveTo(32 - w, 5.6, 32 - w + sw * .4, 5.6 - h * .45, 32 + sw, 5.6 - h); x.fillStyle = c; x.fill(); };
    flame(fw, fh, '#F29A2E'); flame(fw * .55, fh * .6, '#FFE28A');
    x.restore();
    // destellos
    [[12, 16, 0], [52, 15, .5]].forEach(([sx, sy, o]) => {
      const a = Math.max(0, Math.sin((t + o) * Math.PI * 2)); if (a < .05) return;
      const r = 3.6 * a; x.fillStyle = '#C26878';
      x.beginPath(); x.moveTo(sx, sy - r); x.lineTo(sx + r * .3, sy - r * .3); x.lineTo(sx + r, sy); x.lineTo(sx + r * .3, sy + r * .3); x.lineTo(sx, sy + r); x.lineTo(sx - r * .3, sy + r * .3); x.lineTo(sx - r, sy); x.lineTo(sx - r * .3, sy - r * .3); x.closePath(); x.fill();
    });
    x.restore();
  }
  window.YTB_drawIcon = draw;
  if (window.YTB_ICON_STATIC) return;
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const cx = cv.getContext('2d'), frames = [];
  for (let i = 0; i < N; i++){ draw(cx, i); frames.push(cv.toDataURL('image/png')); }
  let link = document.querySelector('link[rel="icon"]');
  if (!link){ link = document.createElement('link'); link.rel = 'icon'; document.head.appendChild(link); }
  link.type = 'image/png';
  let i = 0, tm = null;
  const tick = () => { link.href = frames[i = (i + 1) % N]; };
  const go = () => { if (!tm) tm = setInterval(tick, 80); };
  const stop = () => { clearInterval(tm); tm = null; link.href = frames[0]; };
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) go(); else link.href = frames[0];
})();
