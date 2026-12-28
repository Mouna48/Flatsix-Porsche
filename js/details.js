// Model details: adds a button to every car photo and opens an animated full-screen sheet.
(() => {
  // power, 0-100, top speed, engine, cooling, story, facts
  const MODELS = {
    356: { name: '356', years: '1948–1965', stats: ['35 PS', null, '135 km/h'], engine: '1.1 L flat-four (No. 1 Roadster)', cooling: 'Air',
      story: 'The first Porsche. The No. 1 Roadster carried its engine in the middle; the production 356 moved it behind the rear axle. Figures above are for No. 1.',
      facts: ['Early cars were built in Gmünd, Austria', 'Production moved to Stuttgart in 1950', 'About 76,000 were made'] },
    911: { name: '911 2.0', years: '1964', stats: ['130 PS', '9.1 s', '210 km/h'], engine: '2.0 L flat-six', cooling: 'Air',
      story: 'The successor to the 356 brought two more cylinders and a longer, sharper body with 2+2 seating.',
      facts: ['Shown as the 901', 'Renamed after Peugeot objected', 'Series production began in 1964'] },
    930: { name: '930 Turbo', years: '1975–1977 (3.0)', stats: ['260 PS', '5.4 s', '250 km/h'], engine: '3.0 L turbocharged flat-six', cooling: 'Air',
      story: 'The first series 911 Turbo brought racing turbocharging to the road, with wide rear arches and a large fixed wing.',
      facts: ['Shown at the Paris Motor Show in 1974', 'Grew to 3.3 L and 300 PS later', 'Known for strong turbo lag'] },
    964: { name: '964 Turbo 3.3', years: '1991–1993', stats: ['320 PS', '5.0 s', '270 km/h'], engine: '3.3 L turbocharged flat-six', cooling: 'Air',
      story: 'The first Turbo on the 964 body kept a developed version of the 3.3 litre engine.',
      facts: ['Followed in 1993 by a 3.6 L Turbo', 'The 3.6 made 360 PS'] },
    993: { name: '993 Turbo', years: '1995–1998', stats: ['408 PS', '4.5 s', '290 km/h'], engine: '3.6 L twin-turbo flat-six', cooling: 'Air',
      story: 'Two turbochargers and all-wheel drive made the power far easier to use.',
      facts: ['The last air-cooled 911 Turbo'] },
    992: { name: '911 Turbo S (992.2)', years: '2025', stats: ['711 PS', '2.5 s', '322 km/h'], engine: '3.6 L flat-six T-Hybrid', cooling: 'Water',
      story: 'Electric turbochargers and a motor inside the gearbox fill the gaps that turbo lag used to leave.',
      facts: ['800 Nm of torque', '0–200 km/h in 8.4 s', 'All-wheel drive with PDK'] },
    959: { name: '959', years: '1986–1993', stats: ['450 PS', '3.7 s', '317 km/h'], engine: '2.85 L twin-turbo flat-six', cooling: 'Air and water',
      story: 'A technology showcase with sequential turbos and adjustable all-wheel drive. Its cylinders were air-cooled and its heads water-cooled.',
      facts: ['337 built including prototypes', '29 were the lighter 959 S', 'The 0–100 time was measured on an upgraded car'] },
    cgt: { name: 'Carrera GT', years: '2003–2006', stats: ['612 PS', '3.9 s', '330 km/h'], engine: '5.7 L V10, naturally aspirated', cooling: 'Water',
      story: 'A mid-engined supercar with a carbon-fibre chassis and a manual gearbox.',
      facts: ['1,270 built', 'Assembled in Leipzig'] },
    918: { name: '918 Spyder', years: '2013–2015', stats: ['887 PS', '2.6 s', '345 km/h'], engine: '4.6 L V8 plus two electric motors', cooling: 'Water',
      story: 'A plug-in hybrid hypercar that can also drive on electricity alone.',
      facts: ['Exactly 918 built', '1,280 Nm of combined torque'] },
  };
  const PHOTO_TO_MODEL = { p356: 356, p356b: 356, p911: 911, t930: 930, t964: 964, t993: 993, t992: 992, l959: 959, lcgt: 'cgt', l918: 918 };

    const animate = window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const src = f => 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(f) + '?width=1920';
  const page = f => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(f.replaceAll(' ', '_'));

  const EXTRA = {
    356: { photos: ['Porsche 356 pre A coupes Classic-Gala 2021 1X7A0169.jpg', '1952 Porsche 356 1500 Super in Black (Greenwich), front right.jpg', '1954 Porsche 356 convertible (9596133395).jpg', 'Porsche 356 B 1600 GS Carrera GTL Abarth in the Porsche-Museum (2009) 1X7A0332.jpg'],
      text: ['Erwin Komenda shaped the smooth body that made a small engine feel quick.', 'The lightweight Speedster came after US importer Max Hoffman asked for a simpler, cheaper open car.'],
      facts: ['Class win at Le Mans in 1951', 'Sold as coupé, cabriolet and Speedster'] },
    911: { photos: ['1964 Porsche 911.jpg', '1964 Porsche 911 - yellow - fvl.jpg', 'Stuttgart Jul 2012 20 (Porsche Museum - 1965 Porsche 911 2.0 Coupe).jpg'],
      text: ['Ferdinand Alexander Porsche, grandson of the founder of the family firm, led the design.', 'Its outline, with round headlamps and a sloping rear, is still recognisable in every 911 today.'],
      facts: ['The Targa version followed', 'It led to the Carrera RS 2.7 of 1973'] },
    930: { photos: ['Porsche 930 Turbo Toyo Tires.jpg', '1976 Porsche 930 Turbo, Emerald Green met, front left.jpg', '1988 Porsche 911 930 Turbo.jpg', '1987 Porsche 930 Turbo Flatnose in white, front left.jpg', 'Porsche 930 Turbo (15711333517).jpg'],
      text: ['Porsche learned turbocharging on the racetrack, above all with the 917 in Can-Am.', 'A short wheelbase, an engine behind the rear axle and sudden boost made it a car that demanded respect.'],
      facts: ['The 3.3 added an intercooler', 'A slant-nose version could be ordered'] },
    964: { photos: ['Porsche 911 (964) Turbo (10317085456).jpg', 'Porsche 964 Turbo.jpg'],
      text: ['The 964 kept the classic 911 shape but replaced most of what was underneath.', 'The later 3.6 Turbo became a film star in Bad Boys (1995).'],
      facts: ['Five-speed manual gearbox', 'Rear-wheel drive'] },
    993: { photos: ['1998 Porsche 993 Turbo WLS2 in Polar Silver Metallic, front left.jpg', 'White Porsche 993 turbo coupé.jpg', 'Porsche 911 Turbo (993) (26472850115).jpg', '993 TT in Westend Frankfurt.JPG'],
      text: ['Many enthusiasts see it as the most beautiful shape the air-cooled 911 ever had.', 'In 1998 the 911 moved to water cooling, which made this generation the end of an era.'],
      facts: ['Six-speed manual gearbox', 'First 911 Turbo with standard all-wheel drive'] },
    992: { photos: ['Porsche 992 Turbo S 1X7A0363.jpg', 'Porsche 992 Turbo S 1X7A0413.jpg', 'Porsche 992 Turbo S 1X7A0411.jpg', 'Porsche 992 Turbo S 1X7A6046.jpg', 'Porsche 992 Turbo S convertible DSC 8316.jpg'],
      text: ['A 400 volt system spins the turbochargers up before exhaust gas alone could.', 'Photos show the earlier 992.1 Turbo S. The figures are for the 992.2.'],
      facts: ['Nürburgring lap: 7:03.92', 'First hybrid 911 Turbo S'] },
    959: { photos: ['1988 Porsche 959 Coupe.jpg', 'Porsche 959.jpg', '1993 Porsche 959.jpg', 'Porsche 959 White (10).jpg', 'Porsche 959 interior.jpg'],
      text: ['It began as a project for Group B competition and became a road car full of ideas from the future.', 'A version of it won the Paris–Dakar rally in 1986.'],
      facts: ['Six-speed manual gearbox', 'Tyre pressure monitoring'] },
    cgt: { photos: ['Porsche Carrera GT Front 3-4.JPG', 'Porsche carrera gt front.jpg', 'Porsche carrera gt rear.jpg', 'Porsche Carrera GT (IAA 2007).jpg'],
      text: ['Its V10 grew out of a racing engine project that never reached the grid.', 'With no roof panels in place and a high-revving engine right behind you, it is remembered as raw and demanding.'],
      facts: ['Ceramic clutch', 'Removable roof panels'] },
    918: { photos: ['Porsche 918 Spyder IAA 2013.jpg', 'Porsche 918 Spyder Blue.jpg', 'Porsche 918 Spyder at 2014 NY Auto Show.jpg'],
      text: ['Its exhaust pipes exit on top of the engine cover, close to the engine.', 'It showed that electric power could make a sports car faster, not only cleaner.'],
      facts: ['Nürburgring lap: 6:57', 'Electric motors on both axles'] },
  };

  const sheet = document.createElement('dialog');
  sheet.className = 'sheet';
  sheet.setAttribute('data-lenis-prevent', '');
  sheet.setAttribute('aria-labelledby', 'sheetName');
  sheet.innerHTML = `
    <button type="button" class="sheet__close" aria-label="Close"></button>
    <div class="stage">
      <div class="slices"></div>
      <div class="ghost" aria-hidden="true"></div>
      <h2 id="sheetName"></h2>
      <div class="hud">
        <button type="button" data-step="-1" aria-label="Previous photo">‹</button>
        <button type="button" data-step="1" aria-label="Next photo">›</button>
        <output></output>
        <a target="_blank" rel="noopener">Photo credit and licence</a>
      </div>
      <div class="sweep"></div>
    </div>
    <div class="sheet__body">
      <p class="sheet__years"></p>
      <dl class="stats sheet__stats"></dl>
      <div class="sheet__story"></div>
      <dl class="sheet__spec"></dl>
      <ul class="sheet__facts"></ul>
    </div>`;
  document.body.append(sheet);
  const $ = s => sheet.querySelector(s);
  const pair = (dt, dd) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`;
  let photos = [], index = 0;
    let timer;

  // Each photo arrives in 6 vertical strips, alternating from top and bottom.
  function show(step) {
        clearTimeout(timer);
    if (animate) timer = setTimeout(() => show(1), 4000);
    index = (index + step + photos.length) % photos.length;
    const file = photos[index];
    const layer = document.createElement('div');
    layer.className = 'layer';
    for (let i = 0; i < 6; i++) {
      const slice = document.createElement('div');
      slice.className = 'slice';
      slice.style.backgroundImage = `url("${src(file)}")`;
      slice.style.clipPath = `inset(0 ${Math.max(83.33 - i * 16.66, 0)}% 0 ${i * 16.66}%)`;
      layer.append(slice);
    }
    $('.slices').append(layer);
    $('.hud output').textContent = `${index + 1} / ${photos.length}`;
    $('.hud a').href = page(file);
    const trim = () => { while ($('.slices').children.length > 1) $('.slices').firstChild.remove(); };
    if (!animate) return trim();
    gsap.fromTo(layer.children, { yPercent: i => (i % 2 ? 101 : -101), scale: 1.25 },
      { yPercent: 0, scale: 1, duration: 1.1, ease: 'expo.inOut', stagger: .06, onComplete: trim });
  }

  const watcher = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('in');
  }), { root: sheet, threshold: .2 });

  function open(key) {
    const car = MODELS[key], more = EXTRA[key];
    photos = more.photos;
    index = 0;
    $('.slices').innerHTML = '';
    $('#sheetName').setAttribute('aria-label', car.name);
    $('#sheetName').innerHTML = [...car.name].map(c => `<span aria-hidden="true">${c}</span>`).join('');
    $('.ghost').textContent = `${car.name}   ${car.name}`;
    $('.sheet__years').textContent = `${car.years}. ${car.story}`;
    $('.sheet__stats').innerHTML = ['Power', '0–100 km/h', 'Top speed']
      .map((label, i) => car.stats[i] ? pair(label, car.stats[i]) : '').join('');
    $('.sheet__story').innerHTML = more.text.map(t => `<p>${t}</p>`).join('');
    $('.sheet__spec').innerHTML = pair('Engine', car.engine) + pair('Cooling', car.cooling);
    $('.sheet__facts').innerHTML = [...car.facts, ...more.facts].map(f => `<li>${f}</li>`).join('');

    sheet.showModal();
    sheet.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
    sheet.querySelectorAll('.sheet__body > *, .sheet__facts li').forEach(el => {
      el.classList.remove('in');
      el.classList.add('reveal');
      watcher.observe(el);
    });
    show(0);
    if (!animate) return;

    gsap.timeline()
      .fromTo('.sweep', { xPercent: 0, x: 0 }, { xPercent: 101, duration: .9, ease: 'expo.inOut' })
      .fromTo('#sheetName span', { yPercent: 120, rotationX: -100, opacity: 0 },
        { yPercent: 0, rotationX: 0, opacity: 1, duration: .9, stagger: .04, ease: 'back.out(1.8)' }, .7)
      .fromTo('.hud > *', { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: .08 }, 1);
    gsap.fromTo('.ghost', { x: '10vw' }, { x: '-70vw', duration: 25, ease: 'none', repeat: -1, yoyo: true });
  }

  sheet.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    if (animate) gsap.killTweensOf('.ghost');
  });
  $('.sheet__close').addEventListener('click', () => sheet.close());
  sheet.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => show(+b.dataset.step)));
  sheet.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') show(1);
    if (e.key === 'ArrowLeft') show(-1);
  });
    sheet.addEventListener('close', () => clearTimeout(timer));
  // Click the right half for the next photo, the left half to go back.
  $('.stage').addEventListener('click', e => {
    if (!e.target.closest('a')) show(e.clientX > innerWidth / 2 ? 1 : -1);
  });
  // Depth effect: the photo drifts against the mouse.
  $('.stage').addEventListener('pointermove', e => {
    if (!animate) return;
    $('.slices').style.translate = `${(.5 - e.clientX / innerWidth) * 30}px ${(.5 - e.clientY / innerHeight) * 20}px`;
  });

  document.querySelectorAll('[data-img]').forEach(figure => {
    const key = PHOTO_TO_MODEL[figure.dataset.img];
    if (!key) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'shot__more';
    button.textContent = 'Explore';
    button.setAttribute('aria-label', 'Explore ' + MODELS[key].name);
    figure.append(button);
    figure.style.cursor = 'pointer';
    figure.addEventListener('click', () => open(key));
  });
})();