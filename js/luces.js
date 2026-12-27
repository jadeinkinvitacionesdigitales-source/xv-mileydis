/* Bosque encantado: destellos dorados, pétalos y unas pocas mariposas, sin bloquear los toques */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const lienzo = document.createElement('canvas');
  lienzo.className = 'luces';
  lienzo.setAttribute('aria-hidden', 'true');
  document.body.append(lienzo);
  const g = lienzo.getContext('2d');
  const az = (a, b) => a + Math.random() * (b - a);
  let W = 0, H = 0, antes = 0, destellos = [], petalos = [], mariposas = [];

  const destello = () => ({ x: az(0, W), y: az(0, H), r: az(1, 4.2), v: az(4, 14), fase: az(0, 7), ritmo: az(.8, 2.4) });
  const petalo = arriba => ({ x: az(0, W), y: arriba ? -20 : az(0, H), t: az(5, 9), v: az(18, 34), fase: az(0, 7) });
  const mariposa = i => ({ x: az(0, W), y: az(0, H), t: az(9, 15), v: az(12, 24), dir: i % 2 ? 1 : -1,
    fase: az(0, 7), aleteo: az(7, 11), color: ['#f7c3cd', '#ffe2b0', '#fbe9e2'][i % 3] });

  function medir() {
    const dpr = Math.min(devicePixelRatio || 1, 2), a = lienzo.clientWidth, h = lienzo.clientHeight;
    lienzo.width = a * dpr; lienzo.height = h * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const reiniciar = a !== W;
    W = a; H = h;
    if (reiniciar) {
      destellos = Array.from({ length: 40 }, destello);
      petalos = Array.from({ length: 9 }, () => petalo(false));
      mariposas = Array.from({ length: 6 }, (_, i) => mariposa(i));
    }
  }

  // Estrella de cuatro puntas
  function estrella(x, y, r) {
    g.beginPath();
    g.moveTo(x, y - r * 2);
    g.quadraticCurveTo(x, y, x + r * 2, y);
    g.quadraticCurveTo(x, y, x, y + r * 2);
    g.quadraticCurveTo(x, y, x - r * 2, y);
    g.quadraticCurveTo(x, y, x, y - r * 2);
    g.fill();
  }
  function ala(t) {
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(t * .5, -t * 1.2, t * 1.5, -t * .8, t * .9, 0);
    g.bezierCurveTo(t * 1.3, t * .5, t * .5, t, 0, t * .15);
    g.fill();
  }

  function dibujar(ahora) {
    const dt = Math.min((ahora - antes) / 1000 || 0, .05), s = ahora / 1000;
    antes = ahora;
    g.clearRect(0, 0, W, H);

    g.shadowColor = '#ffcf7a'; g.shadowBlur = 10; g.fillStyle = '#fff4d6';
    for (const d of destellos) {
      d.y -= d.v * dt;
      if (d.y < -8) Object.assign(d, destello(), { y: H + 8 });
      g.globalAlpha = Math.pow(Math.abs(Math.sin(s * d.ritmo + d.fase)), 2) * .9;
      estrella(d.x + Math.sin(s * .4 + d.fase) * 8, d.y, d.r);
    }

    g.shadowBlur = 0; g.fillStyle = '#f4bfc8'; g.globalAlpha = .6;
    for (const p of petalos) {
      p.y += p.v * dt;
      if (p.y > H + 20) Object.assign(p, petalo(true));
      g.save();
      g.translate(p.x + Math.sin(s + p.fase) * 18, p.y);
      g.rotate(s * .5 + p.fase);
      g.beginPath(); g.ellipse(0, 0, p.t, p.t * .6, 0, 0, 7); g.fill();
      g.restore();
    }

    g.shadowColor = '#ffd9a0'; g.shadowBlur = 12;
    for (const m of mariposas) {
      m.x += m.v * m.dir * dt;
      m.y += Math.sin(s * 1.1 + m.fase) * 18 * dt - 6 * dt;
      if (m.x < -30 || m.x > W + 30 || m.y < -30) {
        m.dir = Math.random() < .5 ? -1 : 1;
        m.x = m.dir > 0 ? -25 : W + 25;
        m.y = az(H * .15, H);
      }
      const abre = .2 + .8 * Math.abs(Math.sin(s * m.aleteo + m.fase));
      g.save();
      g.translate(m.x, m.y);
      g.rotate(m.dir * .25);
      g.fillStyle = m.color; g.globalAlpha = .75;
      g.save(); g.scale(abre, 1); ala(m.t); g.restore();
      g.save(); g.scale(-abre, 1); ala(m.t); g.restore();
      g.fillStyle = '#8a5c4e';
      g.beginPath(); g.ellipse(0, 0, 1.3, m.t * .45, 0, 0, 7); g.fill();
      g.restore();
    }
    g.globalAlpha = 1; g.shadowBlur = 0;
    requestAnimationFrame(dibujar);
  }

  medir();
  addEventListener('resize', medir);
  requestAnimationFrame(dibujar);
})();
