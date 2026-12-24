// Nieve en toda la pantalla, en un canvas propio detrás del contenido.
(() => {
  const c = document.getElementById('nieve'), g = c.getContext('2d');
  let copos = [], antes = 0;
  function ajustar() {
    c.width = innerWidth; c.height = innerHeight;
    // Menos copos en pantallas pequeñas para no cargar el celular.
    const total = Math.min(220, Math.round(innerWidth * innerHeight / 7000));
    copos = Array.from({ length: total }, () => ({
      x: Math.random() * c.width, y: Math.random() * c.height, r: 0.8 + Math.random() * 2.2
    }));
  }
  function caer(ahora) {
    const dt = Math.min((ahora - antes) / 1000, 0.05);
    antes = ahora;
    g.clearRect(0, 0, c.width, c.height);
    g.fillStyle = 'rgba(255,255,255,.6)';
    g.beginPath();
    copos.forEach(f => {
      f.y = (f.y + dt * 20 * f.r) % c.height;
      const x = f.x + Math.sin(f.y / 40 + f.r * 5) * 8;
      g.moveTo(x + f.r, f.y);
      g.arc(x, f.y, f.r, 0, 7);
    });
    g.fill();
    requestAnimationFrame(caer);
  }
  addEventListener('resize', ajustar);
  ajustar();
  requestAnimationFrame(caer);
})();
