// "Noche de paz" (melodía de dominio público) generada con Web Audio, sin archivos.
const Musica = (() => {
  let audio = null;
  const HZ = { C4:261.6, D4:293.7, E4:329.6, F4:349.2, G4:392, A4:440, B4:493.9, C5:523.3, D5:587.3, E5:659.3, F5:698.5 };
  const frase1 = 'G4:1.5 A4:.5 G4:1 E4:3 ';
  const frase3 = 'A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 ';
  const MELODIA = (frase1 + frase1 + 'D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 ' + frase3 + frase3 +
    'D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:5').trim().split(' ');

  function parar() { if (audio) { audio.close(); audio = null; } }

  function tocar() {
    parar();
    audio = new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    let t = audio.currentTime + 0.2;
    MELODIA.forEach(n => {
      const [nota, pulsos] = n.split(':');
      const dur = Number(pulsos) * 0.55;
      const osc = audio.createOscillator(), vol = audio.createGain();
      osc.type = 'triangle';
      osc.frequency.value = HZ[nota];
      vol.gain.setValueAtTime(0.001, t);
      vol.gain.exponentialRampToValueAtTime(0.18, t + 0.06);
      vol.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(vol).connect(audio.destination);
      osc.start(t);
      osc.stop(t + dur);
      t += dur;
    });
  }
  return { tocar, parar };
})();
