// Builds the two selects and the comparison bars from CARS.
(() => {
  const selects = [document.getElementById('carA'), document.getElementById('carB')];
  const rows = document.getElementById('rows');
  const metrics = [
    { key: 'power',  title: 'Power',                        unit: 'PS' },
    { key: 'sprint', title: '0–100 km/h (shorter is faster)', unit: 's' },
    { key: 'top',    title: 'Top speed',                    unit: 'km/h' },
  ];

  selects.forEach((select, i) => {
    CARS.forEach((car, n) => select.add(new Option(car.name, n)));
    select.value = i === 0 ? 1 : CARS.length - 1;
    select.addEventListener('change', update);
  });

  // Build the rows once, then only change widths so the CSS transition can run.
  const bars = metrics.map(m => {
    const row = document.createElement('div');
    row.className = 'row';
    row.innerHTML = `<h3>${m.title}</h3>
      <div class="bar a"><i></i><span></span></div>
      <div class="bar b"><i></i><span></span></div>`;
    rows.append(row);
    return row.querySelectorAll('.bar');
  });

  function update() {
    metrics.forEach((m, i) => {
      const max = Math.max(...CARS.map(c => c[m.key]));
      selects.forEach((select, side) => {
        const car = CARS[select.value];
        const bar = bars[i][side];
        bar.querySelector('i').style.transform = `scaleX(${car[m.key] / max})`;
        bar.querySelector('span').textContent = `${car[m.key]} ${m.unit}`;
      });
    });
  }
  update();
})();
// Air vs water engine, plus a depth effect on car photos.
(() => {
  const section = document.querySelector('.engine');
  const svg = section.querySelector('svg');
  const rect = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${c}"/>`;
  let base = rect(260, 60, 80, 220, 'case'), air = '', water = '';

  [80, 145, 210].forEach((y, i) => {
    [-1, 1].forEach(side => {
      const x = side < 0 ? 130 : 340;
      base += rect(x, y, 130, 50, 'cyl');
      const head = side < 0 ? 165 : 395;
      const rod = side < 0 ? 205 : 325;
      base += `<g class="piston" style="--d:${side * 28}px; animation-delay:${-i * .3}s">${rect(head, y + 5, 40, 40, 'head')}${rect(rod, y + 20, 70, 10, 'rod')}</g>`;
      for (let f = 0; f < 8; f++) air += rect(x + 8 + f * 15, y - 9, 4, 68, 'fin');
    });
  });
  [110, 180, 420, 490].forEach(x => air += `<path class="flow wind" d="M${x} 10 V330"/>`);
  water += rect(120, 68, 140, 204, 'jacket') + rect(340, 68, 140, 204, 'jacket');
  water += '<path class="flow pipe" d="M120 170 H60 V355 H220"/><path class="flow pipe" d="M380 355 H540 V170 H480"/>';
  for (let i = 0; i < 16; i++) water += rect(222 + i * 10, 325, 5, 60, 'radiator');
  svg.innerHTML = `<g class="water">${water}</g>${base}<g class="air">${air}</g>`;

  const update = () => {
    const box = section.getBoundingClientRect();
    section.classList.toggle('is-water', -box.top / (box.height - innerHeight) > .5);
  };
  addEventListener('scroll', update, { passive: true });
  update();

  // Depth: each photo drifts inside its frame, following the mouse.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.shot').forEach(shot => {
    const move = (x, y, s) => {
      const img = shot.querySelector('img');
      if (!img) return;
      img.style.transition = 'translate .3s, scale .5s';
      img.style.translate = `${x}px ${y}px`;
      img.style.scale = s;
    };
    shot.addEventListener('pointermove', e => {
      const b = shot.getBoundingClientRect();
      move((.5 - (e.clientX - b.left) / b.width) * 30, (.5 - (e.clientY - b.top) / b.height) * 20, 1.1);
    });
    shot.addEventListener('pointerleave', () => move(0, 0, 1));
  });
})();