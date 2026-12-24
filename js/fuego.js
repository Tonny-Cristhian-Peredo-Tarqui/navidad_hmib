// Destrucción total: incendio, chispas, humo, derrumbe y cenizas.
let llamas = [], chispas = [], humo = [];
const apagar = () => { llamas = []; chispas = []; humo = []; };
const azar = (a, b) => a + Math.random() * (b - a);
const limitar = v => Math.min(Math.max(v, 0), 1);

function sprite(color) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), d = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  d.addColorStop(0, `rgba(${color},1)`); d.addColorStop(1, `rgba(${color},0)`);
  g.fillStyle = d; g.fillRect(0, 0, 64, 64);
  return c;
}
const S = [sprite('255,240,170'), sprite('255,140,20'), sprite('200,30,0')];
const GRIS = sprite('40,35,35');
const pintar = (img, x, y, r, a) => { ctx.globalAlpha = a; ctx.drawImage(img, x - r, y - r, r * 2, r * 2); };

// El árbol se parte en franjas; las de arriba caen primero.
const FRANJAS = Array.from({ length: 17 }, (_, i) => ({
  y: CIMA - 10 + i * 31, cae: 6 + i * 0.3 + azar(0, 0.5), giro: azar(-1, 1), lado: azar(-90, 90)
}));

function derrumbe(t, imagen, alfa) {
  if (alfa <= 0) return;
  FRANJAS.forEach(f => {
    const k = Math.max(t - f.cae, 0);
    const y = Math.min(f.y + 260 * k * k, 630);
    const resto = limitar(1 - (k - 1) / 2);
    if (resto <= 0) return;
    ctx.save();
    ctx.globalAlpha = alfa * resto;
    ctx.translate(CX + f.lado * Math.min(k, 1.3), y);
    ctx.rotate(f.giro * Math.min(k, 1.2));
    ctx.drawImage(imagen, 0, f.y, 600, 32, -CX, 0, 600, 32);
    ctx.restore();
  });
}

function destruccion(t, dt) {
  const fuerza = t < 3 ? 0 : t < 11 ? limitar((t - 3) / 1.5) : Math.max(1 - (t - 11) / 3, 0.12);
  const quemado = limitar((t - 3.5) / 3);
  ctx.save();
  if (t > 3 && t < 10) ctx.translate(azar(-4, 4) * fuerza, azar(-3, 3) * fuerza);

  if (t < 6) arbolLleno(t, quemado);
  else {
    derrumbe(t, PINO, 1 - quemado);
    derrumbe(t, CARBON, quemado);
  }

  const ceniza = limitar((t - 7) / 4);
  if (ceniza > 0) {
    ctx.fillStyle = '#17110f';
    ctx.beginPath(); ctx.ellipse(CX, 650, 180 * ceniza, 45 * ceniza, 0, Math.PI, 0); ctx.fill();
  }

  // La altura del incendio baja junto con el árbol.
  const alto = 500 * (1 - 0.8 * limitar((t - 6) / 5));
  for (let i = 0; i < 16 * fuerza; i++) {
    const p = Math.random();
    llamas.push({ x: CX + azar(-1, 1) * (40 + 180 * p), y: 630 - alto * (1 - p), vx: azar(-60, 60), vy: azar(-260, -90), r: azar(18, 52), vida: 1 });
  }
  for (let i = 0; i < 6 * fuerza; i++)
    chispas.push({ x: CX + azar(-150, 150), y: 630 - azar(0, alto), vx: azar(-220, 220), vy: azar(-420, -60), vida: 1 });
  if (Math.random() < 0.6 * limitar(t - 4))
    humo.push({ x: CX + azar(-110, 110), y: 630 - azar(alto * 0.4, alto), vx: azar(-20, 30), r: azar(30, 60), vida: 1 });

  humo = humo.filter(h => (h.vida -= dt * 0.35) > 0);
  humo.forEach(h => {
    h.x += h.vx * dt; h.y -= 70 * dt; h.r += 35 * dt;
    pintar(GRIS, h.x, h.y, h.r, h.vida * 0.7);
  });

  ctx.globalCompositeOperation = 'lighter';
  if (fuerza > 0) pintar(S[2], CX, 500, 330, 0.35 * fuerza + azar(0, 0.1));
  llamas = llamas.filter(f => (f.vida -= dt * 1.4) > 0);
  llamas.forEach(f => {
    f.x += (f.vx + Math.sin(f.y / 18 + t * 9) * 90) * dt; f.y += f.vy * dt;
    pintar(S[f.vida > 0.75 ? 0 : f.vida > 0.35 ? 1 : 2], f.x, f.y, f.r * f.vida + 4, f.vida * 0.65);
  });
  chispas = chispas.filter(s => (s.vida -= dt * 0.7) > 0);
  chispas.forEach(s => {
    s.vy += 260 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
    pintar(S[0], s.x, s.y, 5 * s.vida + 1, s.vida);
  });
  ctx.restore();
}
