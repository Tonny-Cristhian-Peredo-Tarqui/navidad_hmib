const mensaje = document.getElementById('mensaje');
const CARTA = 'Feliz navidad Helen, sé que estos días no fueron los mejores para ti, aunque espero que este día puedas esbozar una grata sonrisa.';

let modo = 'inicio', inicio = 0, anterior = 0;

function texto(contenido, visible = true, grande = false) {
  if (mensaje.textContent !== contenido) mensaje.textContent = contenido;
  mensaje.classList.toggle('oculto', !visible);
  mensaje.classList.toggle('grande', grande);
}
const escribir = (frase, t, velocidad) => frase.slice(0, Math.max(0, Math.floor(t * velocidad)));

function empezar(nuevo) {
  modo = nuevo;
  inicio = performance.now();
  apagar();
  texto('');
  if (nuevo === 'vida') Musica.tocar(); else Musica.parar();
}

function escenaQuemar(t, dt) {
  destruccion(t, dt);
  if (t < 3) texto('Qué bonito arbolito, ¿no?');
  else if (t < 13) texto(escribir('Siuuuuuu, quememos todo', t - 3, 12));
  else texto('Tranquila, ningún árbol real salió herido. Lo que quieras soltar, que se vaya con el humo. Ahora prueba el otro botón.');
}

function escenaVida(t) {
  pino(t / 12, 0.8);
  espiral(t / 12, 0, '#ff3b4e');
  espiral((t - 5) / 12, Math.PI, '#3ddc84');
  estrella(t - 17, t);
  if (t < 18) texto('');
  else if (t < 31) texto(escribir(CARTA, t - 18, 20));
  else if (t < 33) texto(CARTA, false);
  else {
    texto('TÚ PUEDES', t > 33.3, true);
    const alfa = Math.min((t - 33) / 3, 1);
    gato(150, 1, alfa, t);
    gato(450, -1, alfa, t + 1);
  }
}

function cuadro(ahora) {
  const dt = Math.min((ahora - anterior) / 1000, 0.05);
  anterior = ahora;
  const t = (ahora - inicio) / 1000;
  ctx.clearRect(0, 0, 600, 700);
  suelo();
  if (modo === 'inicio') arbolLleno(ahora / 1000, 0);
  if (modo === 'quemar') escenaQuemar(t, dt);
  if (modo === 'vida') escenaVida(t);
  requestAnimationFrame(cuadro);
}

document.getElementById('quemar').onclick = () => empezar('quemar');
document.getElementById('vida').onclick = () => empezar('vida');
requestAnimationFrame(cuadro);
