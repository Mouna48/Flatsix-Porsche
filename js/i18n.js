// English <-> Spanish. The HTML stays in English; this swaps the text.
(() => {
  const ES = {
    'Legends': 'Leyendas', 'Compare': 'Comparar',
    'Seventy-seven': 'Setenta y siete', 'years, flat out': 'años a fondo',
    'From a sawmill in Gmünd to a 711 PS hybrid Turbo. Scroll to drive.': 'De un aserradero en Gmünd a un Turbo híbrido de 711 CV. Desliza para conducir.',
    'The first car to carry the Porsche name was light, rounded and slow by today\'s numbers.': 'El primer coche con el nombre Porsche era ligero, redondeado y lento para las cifras de hoy.',
    'Ferry Porsche could not find the sports car he wanted, so he built it. The first 356 used a small air-cooled engine based on Volkswagen parts. Early bodies were shaped by hand in aluminium.': 'Ferry Porsche no encontraba el deportivo que quería, así que lo construyó. El primer 356 usaba un pequeño motor refrigerado por aire basado en piezas Volkswagen. Las primeras carrocerías se moldeaban a mano en aluminio.',
    'Power, No. 1 Roadster': 'Potencia, Roadster n.º 1', 'Built until': 'Fabricado hasta', 'Cars made, about': 'Unidades, aprox.', 'PS': 'CV',
    'It was going to be called the 901.': 'Se iba a llamar 901.',
    'Peugeot objected to car names with a zero in the middle. Porsche swapped one digit and kept the shape for six decades.': 'Peugeot se opuso a los nombres con un cero en medio. Porsche cambió una cifra y mantuvo la forma durante seis décadas.',
    'Flat-six': 'Seis cilindros bóxer', 'Power': 'Potencia', 'Engine position': 'Posición del motor', 'Rear': 'Trasero',
    'One word that changed the 911. Keep scrolling to move through four generations.': 'Una palabra que cambió el 911. Sigue deslizando para recorrer cuatro generaciones.',
    'Wide hips, a huge rear wing and a long pause before all the power arrived at once.': 'Caderas anchas, un alerón enorme y una larga pausa antes de que llegara toda la potencia de golpe.',
    'A smoother body over a developed version of the old 3.3 litre engine.': 'Una carrocería más suave sobre una evolución del antiguo motor de 3,3 litros.',
    'Two turbos and all-wheel drive. The last air-cooled Turbo.': 'Dos turbos y tracción total. El último Turbo refrigerado por aire.',
    'A 3.6 litre flat-six with electric turbochargers. The most powerful production 911 at its launch.': 'Un bóxer de 3,6 litros con turbos eléctricos. El 911 de serie más potente en su lanzamiento.',
    '0–100 km/h': '0–100 km/h', 'Top speed': 'Velocidad máxima',
    'Feel the turbo lag': 'Siente el retardo del turbo',
    'Hold the pedal. Nothing much happens, then everything does.': 'Mantén el pedal. Al principio no pasa casi nada, y luego pasa todo.',
    'Hold to accelerate': 'Mantén para acelerar', 'Turbo whistle sound': 'Silbido del turbo',
    'A playful simulation, not engineering data.': 'Una simulación por diversión, no son datos técnicos.',
    'Air, then water': 'Primero aire, luego agua',
    'Air-cooled, until 1998.': 'Refrigeración por aire, hasta 1998.',
    'A fan and metal fins carry the heat away. Simple, light, and with a sound of its own.': 'Un ventilador y aletas metálicas evacúan el calor. Simple, ligero y con un sonido propio.',
    'Water-cooled, from the 996.': 'Refrigeración por agua, desde el 996.',
    'Coolant circles the engine and loses heat in radiators. Steadier temperatures allow more power and lower emissions.': 'El refrigerante rodea el motor y pierde calor en los radiadores. Una temperatura más estable permite más potencia y menos emisiones.',
    'Three that broke the rules': 'Tres que rompieron las reglas',
    'A rolling laboratory: twin turbos, adjustable all-wheel drive and active suspension.': 'Un laboratorio rodante: dos turbos, tracción total regulable y suspensión activa.',
    'A naturally aspirated V10, a manual gearbox and a carbon-fibre chassis. 1,270 were built.': 'Un V10 atmosférico, cambio manual y chasis de fibra de carbono. Se fabricaron 1.270.',
    'A V8 working with two electric motors. Exactly 918 were made.': 'Un V8 junto a dos motores eléctricos. Se fabricaron exactamente 918.',
    'Put two side by side': 'Compara dos', 'First car': 'Primer coche', 'Second car': 'Segundo coche',
    '0–100 km/h (shorter is faster)': '0–100 km/h (menos es más rápido)',
    'Keep it flat.': 'A fondo.',
    'Unofficial fan project for a developer portfolio. Not affiliated with or endorsed by Porsche AG.': 'Proyecto no oficial de un fan para un portfolio de desarrollo. Sin relación ni respaldo de Porsche AG.',
    'Photo credits (Wikimedia Commons)': 'Créditos de las fotos (Wikimedia Commons)',
    'Explore': 'Explorar', 'Photo credit and licence': 'Autor y licencia de la foto', 'Engine': 'Motor', 'Cooling': 'Refrigeración',
    'Air': 'Aire', 'Water': 'Agua', 'Air and water': 'Aire y agua',
    // detail sheets: stories
    'The first Porsche. The No. 1 Roadster carried its engine in the middle; the production 356 moved it behind the rear axle. Figures above are for No. 1.': 'El primer Porsche. El Roadster n.º 1 llevaba el motor en el centro; el 356 de serie lo pasó detrás del eje trasero. Las cifras son del n.º 1.',
    'The successor to the 356 brought two more cylinders and a longer, sharper body with 2+2 seating.': 'El sucesor del 356 trajo dos cilindros más y una carrocería más larga y afilada con plazas 2+2.',
    'The first series 911 Turbo brought racing turbocharging to the road, with wide rear arches and a large fixed wing.': 'El primer 911 Turbo de serie llevó el turbo de competición a la calle, con aletas traseras anchas y un gran alerón fijo.',
    'The first Turbo on the 964 body kept a developed version of the 3.3 litre engine.': 'El primer Turbo de la serie 964 mantuvo una evolución del motor de 3,3 litros.',
    'Two turbochargers and all-wheel drive made the power far easier to use.': 'Dos turbos y tracción total hacían la potencia mucho más fácil de usar.',
    'Electric turbochargers and a motor inside the gearbox fill the gaps that turbo lag used to leave.': 'Los turbos eléctricos y un motor en la caja de cambios cubren los huecos que dejaba el retardo del turbo.',
    'A technology showcase with sequential turbos and adjustable all-wheel drive. Its cylinders were air-cooled and its heads water-cooled.': 'Un escaparate tecnológico con turbos secuenciales y tracción total regulable. Cilindros refrigerados por aire y culatas por agua.',
    'A mid-engined supercar with a carbon-fibre chassis and a manual gearbox.': 'Un superdeportivo de motor central con chasis de carbono y cambio manual.',
    'A plug-in hybrid hypercar that can also drive on electricity alone.': 'Un hiperdeportivo híbrido enchufable que también puede circular solo con electricidad.',
    // detail sheets: longer text
    'Erwin Komenda shaped the smooth body that made a small engine feel quick.': 'Erwin Komenda diseñó la carrocería suave que hacía ágil a un motor pequeño.',
    'The lightweight Speedster came after US importer Max Hoffman asked for a simpler, cheaper open car.': 'El ligero Speedster nació cuando el importador Max Hoffman pidió un descapotable más sencillo y barato.',
    'Ferdinand Alexander Porsche, grandson of the founder of the family firm, led the design.': 'Ferdinand Alexander Porsche, nieto del fundador de la empresa familiar, dirigió el diseño.',
    'Its outline, with round headlamps and a sloping rear, is still recognisable in every 911 today.': 'Su silueta, con faros redondos y trasera inclinada, se reconoce en cualquier 911 actual.',
    'Porsche learned turbocharging on the racetrack, above all with the 917 in Can-Am.': 'Porsche aprendió a usar el turbo en los circuitos, sobre todo con el 917 en la Can-Am.',
    'A short wheelbase, an engine behind the rear axle and sudden boost made it a car that demanded respect.': 'Batalla corta, motor tras el eje trasero y empuje repentino: un coche que exigía respeto.',
    'The 964 kept the classic 911 shape but replaced most of what was underneath.': 'El 964 conservó la forma clásica del 911 pero cambió casi todo lo de debajo.',
    'The later 3.6 Turbo became a film star in Bad Boys (1995).': 'El posterior Turbo 3.6 fue estrella de cine en Bad Boys (1995).',
    'Many enthusiasts see it as the most beautiful shape the air-cooled 911 ever had.': 'Muchos aficionados lo ven como la forma más bonita del 911 refrigerado por aire.',
    'In 1998 the 911 moved to water cooling, which made this generation the end of an era.': 'En 1998 el 911 pasó a la refrigeración por agua: esta generación cerró una era.',
    'A 400 volt system spins the turbochargers up before exhaust gas alone could.': 'Un sistema de 400 voltios acelera los turbos antes de lo que podrían los gases de escape.',
    'Photos show the earlier 992.1 Turbo S. The figures are for the 992.2.': 'Las fotos muestran el anterior Turbo S 992.1. Las cifras son del 992.2.',
    'It began as a project for Group B competition and became a road car full of ideas from the future.': 'Empezó como proyecto para el Grupo B y acabó siendo un coche de calle lleno de ideas del futuro.',
    'A version of it won the Paris–Dakar rally in 1986.': 'Una versión ganó el rally París–Dakar en 1986.',
    'Its V10 grew out of a racing engine project that never reached the grid.': 'Su V10 nació de un motor de carreras que nunca llegó a la parrilla.',
    'With no roof panels in place and a high-revving engine right behind you, it is remembered as raw and demanding.': 'Sin techo y con un motor muy revolucionado detrás, se recuerda como puro y exigente.',
    'Its exhaust pipes exit on top of the engine cover, close to the engine.': 'Los escapes salen por encima de la tapa del motor.',
    'It showed that electric power could make a sports car faster, not only cleaner.': 'Demostró que la electricidad podía hacer un deportivo más rápido, no solo más limpio.',
    // facts
    'Early cars were built in Gmünd, Austria': 'Los primeros se fabricaron en Gmünd, Austria', 'Production moved to Stuttgart in 1950': 'La producción pasó a Stuttgart en 1950', 'About 76,000 were made': 'Se fabricaron unos 76.000',
    'Class win at Le Mans in 1951': 'Victoria de clase en Le Mans en 1951', 'Sold as coupé, cabriolet and Speedster': 'Vendido como coupé, cabrio y Speedster',
    'Shown as the 901': 'Presentado como 901', 'Renamed after Peugeot objected': 'Renombrado por la objeción de Peugeot', 'Series production began in 1964': 'La producción en serie empezó en 1964', 'The Targa version followed': 'Después llegó la versión Targa', 'It led to the Carrera RS 2.7 of 1973': 'Dio origen al Carrera RS 2.7 de 1973',
    'Shown at the Paris Motor Show in 1974': 'Presentado en el Salón de París de 1974', 'Grew to 3.3 L and 300 PS later': 'Después creció a 3,3 L y 300 CV', 'Known for strong turbo lag': 'Famoso por su fuerte retardo del turbo', 'The 3.3 added an intercooler': 'El 3.3 añadió un intercooler', 'A slant-nose version could be ordered': 'Se podía pedir con morro plano',
    'Followed in 1993 by a 3.6 L Turbo': 'En 1993 llegó un Turbo de 3,6 L', 'The 3.6 made 360 PS': 'El 3.6 daba 360 CV', 'Five-speed manual gearbox': 'Cambio manual de cinco marchas', 'Rear-wheel drive': 'Tracción trasera',
    'The last air-cooled 911 Turbo': 'El último 911 Turbo refrigerado por aire', 'Six-speed manual gearbox': 'Cambio manual de seis marchas', 'First 911 Turbo with standard all-wheel drive': 'Primer 911 Turbo con tracción total de serie',
    '800 Nm of torque': '800 Nm de par', '0–200 km/h in 8.4 s': '0–200 km/h en 8,4 s', 'All-wheel drive with PDK': 'Tracción total con PDK', 'Nürburgring lap: 7:03.92': 'Vuelta en Nürburgring: 7:03,92', 'First hybrid 911 Turbo S': 'Primer 911 Turbo S híbrido',
    '337 built including prototypes': '337 fabricados, con prototipos', '29 were the lighter 959 S': '29 fueron 959 S, más ligeros', 'The 0–100 time was measured on an upgraded car': 'El 0–100 se midió en un coche potenciado', 'Tyre pressure monitoring': 'Control de presión de neumáticos',
    '1,270 built': '1.270 fabricados', 'Assembled in Leipzig': 'Ensamblado en Leipzig', 'Ceramic clutch': 'Embrague cerámico', 'Removable roof panels': 'Paneles de techo desmontables',
    'Exactly 918 built': 'Exactamente 918 unidades', '1,280 Nm of combined torque': '1.280 Nm de par combinado', 'Nürburgring lap: 6:57': 'Vuelta en Nürburgring: 6:57', 'Electric motors on both axles': 'Motores eléctricos en ambos ejes',
    // engines
    '1.1 L flat-four (No. 1 Roadster)': '1.1 L bóxer de 4 (Roadster n.º 1)', '2.0 L flat-six': '2.0 L bóxer de 6', '3.0 L turbocharged flat-six': '3.0 L bóxer de 6 turbo', '3.3 L turbocharged flat-six': '3.3 L bóxer de 6 turbo', '3.6 L twin-turbo flat-six': '3.6 L bóxer de 6 biturbo', '3.6 L flat-six T-Hybrid': '3.6 L bóxer de 6 T-Hybrid', '2.85 L twin-turbo flat-six': '2.85 L bóxer de 6 biturbo', '5.7 L V10, naturally aspirated': '5.7 L V10 atmosférico', '4.6 L V8 plus two electric motors': '4.6 L V8 y dos motores eléctricos',
  };

  let lang = 'en';
  try { lang = localStorage.getItem('lang') || 'en'; } catch {}

  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = lang === 'en' ? 'ES' : 'EN';
  button.setAttribute('aria-label', lang === 'en' ? 'Cambiar a español' : 'Switch to English');
  button.style.cssText = 'font:800 .85rem inherit;color:inherit;background:none;border:2px solid currentColor;border-radius:99px;padding:.2rem .7rem;margin:auto .5rem;cursor:pointer';
  button.addEventListener('click', () => {
    try { localStorage.setItem('lang', lang === 'en' ? 'es' : 'en'); } catch {}
    location.reload();
  });
  document.querySelector('.nav__links').append(button);
  if (lang !== 'es') return;

  document.documentElement.lang = 'es';
  document.title = 'Flat Six: un viaje por la historia de Porsche';

  const translate = node => {
    const text = node.nodeValue.replace(/\s+/g, ' ').trim();
    if (!text) return;
    let result = ES[text];
    if (!result) { // "years. story" lines in the detail sheet
      const key = Object.keys(ES).find(k => k.length > 40 && text.endsWith(k));
      if (key) result = text.slice(0, -key.length) + ES[key];
    }
    if (result && result !== text) node.nodeValue = node.nodeValue.replace(node.nodeValue.trim(), () => result);
  };
  const walk = root => {
    if (root.nodeType === 3) return translate(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) translate(walker.currentNode);
  };
  walk(document.body);
  new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(walk)))
    .observe(document.body, { childList: true, subtree: true });
})();