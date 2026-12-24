const lienzo = document.getElementById('escena');
const ctx = lienzo.getContext('2d');
const CX = 300, CIMA = 110, BASE = 600, ALTO = BASE - CIMA;

const circulo = (x, y, r, color) => {
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
};

function estrella(alfa, t) {
  if (alfa <= 0) return;
  ctx.save();
  ctx.globalAlpha = Math.min(alfa, 1);
  ctx.shadowColor = '#ffd66b';
  ctx.shadowBlur = 30 + 10 * Math.sin(t * 3);
  ctx.fillStyle = '#ffd66b';
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 13 : 32, a = -Math.PI / 2 + i * Math.PI / 5;
    ctx.lineTo(CX + r * Math.cos(a), CIMA - 12 + r * Math.sin(a));
  }
  ctx.fill();
  ctx.restore();
}

// Espiral sobre un cono: lo de atrás se ve tenue, lo de adelante brillante.
function espiral(progreso, desfase, color) {
  if (progreso <= 0) return;
  const punto = p => {
    const a = p * 7 * Math.PI * 2 + desfase, r = 190 * (1 - p);
    return { x: CX + r * Math.cos(a), y: BASE - ALTO * p + r * 0.25 * Math.sin(a), frente: Math.sin(a) };
  };
  ctx.save();
  ctx.lineCap = 'round';
  ctx.shadowColor = color;
  ctx.strokeStyle = color;
  const fin = Math.min(progreso, 1);
  let antes = punto(0);
  for (let p = 0.002; p <= fin; p += 0.002) {
    const ahora = punto(p);
    ctx.globalAlpha = 0.65 + 0.35 * ahora.frente;
    ctx.lineWidth = 2.5 + ahora.frente;
    ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.moveTo(antes.x, antes.y); ctx.lineTo(ahora.x, ahora.y); ctx.stroke();
    if (Math.round(p * 500) % 6 === 0) circulo(ahora.x, ahora.y, 2.2 + ahora.frente, '#fff1c9');
    antes = ahora;
  }
  if (progreso < 1) circulo(antes.x, antes.y, 6, '#fff');
  ctx.restore();
}

function crearPino(tonos) {
  const c = document.createElement('canvas'); c.width = 600; c.height = 700;
  const g = c.getContext('2d'); g.lineCap = 'round';
  g.fillStyle = '#3b2314'; g.fillRect(CX - 16, BASE - 60, 32, 100);
  for (let y = CIMA + 25; y <= BASE - 10; y += 17) {
    const ancho = 195 * (y - CIMA) / ALTO;
    for (let b = 0; b < 16; b++) {
      const dx = (b / 15 * 2 - 1) * ancho * (0.8 + Math.random() * 0.3);
      const caida = 12 + Math.random() * 18;
      for (let i = 0; i < 70; i++) {
        const p = Math.random(), x = CX + dx * p, ny = y - 18 + (18 + caida) * p * p;
        g.strokeStyle = tonos[Math.random() * tonos.length | 0];
        g.lineWidth = 1.3;
        g.beginPath(); g.moveTo(x, ny);
        g.lineTo(x + (Math.random() - 0.5) * 14 + Math.sign(dx) * 4, ny + Math.random() * 11 - 3);
        g.stroke();
      }
    }
  }
  return c;
}
const PINO = crearPino(['#0b2e1c', '#12452a', '#1d5c38', '#2f7a4a', '#0f3823']);
const CARBON = crearPino(['#0d0907', '#1c130d', '#2b1d12', '#140e0a']);

function pino(progreso, alfa, imagen = PINO) {
  const h = (ALTO + 20) * Math.min(Math.max(progreso, 0), 1);
  if (h <= 0 || alfa <= 0) return;
  ctx.save();
  ctx.globalAlpha = alfa;
  ctx.beginPath(); ctx.rect(0, BASE + 40 - h - 40, 600, h + 80); ctx.clip();
  ctx.drawImage(imagen, 0, 0);
  ctx.restore();
}

function esfera(x, y, r, tono) {
  const g = ctx.createRadialGradient(x - r / 3, y - r / 3, 1, x, y, r);
  g.addColorStop(0, '#fff'); g.addColorStop(0.3, tono); g.addColorStop(1, '#1a0508');
  circulo(x, y, r, g);
}

function arbolLleno(t, quemado) {
  pino(1, 1);
  pino(1, quemado, CARBON);
  for (let i = 0; i < 26; i++) {
    const p = (i + 3) / 30, y = CIMA + ALTO * p, x = CX + Math.sin(i * 2.4) * 160 * p;
    ctx.globalAlpha = 1 - quemado;
    esfera(x, y, 9, ['#b3122b', '#d8a63a', '#c9d3e0'][i % 3]);
    ctx.shadowColor = '#ffcf70'; ctx.shadowBlur = 14;
    circulo(x + 18 * Math.cos(i), y - 16, 2.5 + Math.sin(t * 3 + i), '#ffe6ad');
    ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  }
  estrella(1 - quemado, t);
}

function gato(x, lado, alfa, t) {
  ctx.save();
  ctx.globalAlpha = alfa;
  ctx.translate(x, 645);
  ctx.scale(lado, 1);
  const piel = ctx.createRadialGradient(10, -35, 5, 0, -5, 75);
  piel.addColorStop(0, '#3a3a42'); piel.addColorStop(1, '#050506');
  ctx.fillStyle = piel; ctx.strokeStyle = '#0a0a0c'; ctx.lineCap = 'round';
  ctx.shadowColor = '#000a'; ctx.shadowBlur = 12;
  ctx.lineWidth = 14; // cola
  ctx.beginPath(); ctx.moveTo(-50, 10);
  ctx.bezierCurveTo(-105, 25, -80, 38 + 4 * Math.sin(t * 2), -5, 27); ctx.stroke();
  ctx.beginPath(); // cuerpo
  ctx.moveTo(-58, 18);
  ctx.bezierCurveTo(-68, -35, -5, -38, 25, -22);
  ctx.bezierCurveTo(60, -10, 62, 24, 35, 24);
  ctx.closePath(); ctx.fill();
  ctx.beginPath(); // cabeza y orejas
  ctx.moveTo(18, -30); ctx.lineTo(19, -68); ctx.lineTo(34, -54);
  ctx.quadraticCurveTo(43, -58, 52, -54); ctx.lineTo(68, -68); ctx.lineTo(68, -32);
  ctx.bezierCurveTo(72, -3, 50, 0, 42, 0); ctx.bezierCurveTo(28, 0, 14, -8, 18, -30);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.beginPath(); ctx.ellipse(48, 22, 13, 7, 0, 0, 7); ctx.fill(); // pata
  [33, 54].forEach(ox => { // ojos ambar
    ctx.fillStyle = '#e0a526';
    ctx.beginPath(); ctx.ellipse(ox, -30, 6, 4.2, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.ellipse(ox, -30, 1.5, 4, 0, 0, 7); ctx.fill();
    circulo(ox + 2, -32, 1.2, '#fff');
  });
  circulo(43.5, -18, 2.8, '#4a3035');
  ctx.strokeStyle = '#cfd6e688'; ctx.lineWidth = 0.8;
  [-1, 1].forEach(s => [-4, 0, 4].forEach(dy => {
    ctx.beginPath(); ctx.moveTo(43 + 6 * s, -14 + dy / 2);
    ctx.quadraticCurveTo(43 + 20 * s, -17 + dy, 43 + 34 * s, -12 + dy * 1.8); ctx.stroke();
  }));
  ctx.restore();
}

function suelo() {
  const g = ctx.createRadialGradient(CX, 660, 20, CX, 670, 290);
  g.addColorStop(0, '#f4f7ff'); g.addColorStop(0.7, '#aab8d8'); g.addColorStop(1, 'rgba(120,140,190,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(CX, 672, 295, 40, 0, 0, 7); ctx.fill();
}
