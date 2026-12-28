// The "turbo lag" toy: hold the pedal, boost builds slowly and then surges.
(() => {
  const section = document.querySelector('.boost');
  const canvas = section.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const pedal = section.querySelector('.pedal');
  const value = section.querySelector('.boost__value');
  const bar = section.querySelector('.boost__bar i');
  const meter = section.querySelector('[role="meter"]');
  const soundToggle = document.getElementById('soundToggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let held = false, held_for = 0, boost = 0, last = 0, frame = 0, visible = false;
  let audio, osc, gain;
const whistle = new Audio('assets/turbo.mp3');
  // Speed streaks, placed by angle and distance from the centre.
  const streaks = Array.from({ length: 140 }, () => ({ a: Math.random() * Math.PI * 2, d: Math.random() }));

  function resize() {
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = canvas.clientWidth * ratio;
    canvas.height = canvas.clientHeight * ratio;
  }

function startSound() {
  if (!soundToggle.checked) return;
  whistle.currentTime = 0;
  whistle.play();
}
  function press(on) {
    if (on === held) return;
    held = on;
    held_for = 0;
    pedal.classList.toggle('is-down', on);
    if (on) startSound(); else whistle.pause();
  }

  function tick(now) {
    const dt = Math.min((now - last) / 1000 || 0, 0.05);
    last = now;
    if (held) held_for += dt;

    // Lag: almost nothing for the first 0.8 s, then a fast climb.
    const target = held ? (held_for < 0.8 ? 0.12 : 0.8) : 0;
    const speed = held ? (held_for < 0.8 ? 1.2 : 3.2) : 4;
    boost += (target - boost) * Math.min(speed * dt, 1);

    value.textContent = boost.toFixed(2);
    bar.style.transform = `scaleX(${boost / 0.8})`;
    meter.setAttribute('aria-valuenow', boost.toFixed(2));

    if (gain) {
      const on = soundToggle.checked;
      gain.gain.setTargetAtTime(on ? boost * 0.05 : 0, audio.currentTime, 0.05);
      osc.frequency.setTargetAtTime(400 + boost * 2600, audio.currentTime, 0.08);
    }
    if (!reduced) draw(dt);

    frame = visible || boost > 0.01 ? requestAnimationFrame(tick) : 0;
  }

  function draw(dt) {
    const { width: w, height: h } = canvas;
    const reach = Math.hypot(w, h) / 2;
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 2;
    for (const s of streaks) {
      s.d += dt * (0.04 + boost * 1.6) * (0.3 + s.d);
      if (s.d > 1) { s.d = 0.08 + Math.random() * 0.2; s.a = Math.random() * Math.PI * 2; }
      const near = s.d * reach;
      const far = near + 2 + boost * s.d * 260;
      ctx.strokeStyle = `rgba(243, 241, 236, ${s.d * 0.55})`;
      ctx.beginPath();
      ctx.moveTo(w / 2 + Math.cos(s.a) * near, h / 2 + Math.sin(s.a) * near);
      ctx.lineTo(w / 2 + Math.cos(s.a) * far, h / 2 + Math.sin(s.a) * far);
      ctx.stroke();
    }
  }

  pedal.addEventListener('pointerdown', e => { pedal.setPointerCapture(e.pointerId); press(true); });
  ['pointerup', 'pointercancel', 'blur'].forEach(type => pedal.addEventListener(type, () => press(false)));
  pedal.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); press(true); } });
  pedal.addEventListener('keyup', () => press(false));
  pedal.addEventListener('contextmenu', e => e.preventDefault());

  // Only animate while the section is on screen.
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) press(false);
    if (visible && !frame) { resize(); last = performance.now(); frame = requestAnimationFrame(tick); }
  }).observe(section);
  addEventListener('resize', resize);
  resize();
})();
