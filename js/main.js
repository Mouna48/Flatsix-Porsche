// Scroll choreography: paint changes, tachometer, and one idea per chapter.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasLibs = window.gsap && window.ScrollTrigger;
  const root = document.documentElement;
  const ignition = document.querySelector('.ignition');
  const needle = document.getElementById('tachNeedle');
  const yearLabel = document.getElementById('tachYear');

  /* ----- tachometer dial: 270 degrees, 0 to 8 ----- */
  const NS = 'http://www.w3.org/2000/svg';
  const ticks = document.getElementById('tachTicks');
  for (let i = 0; i <= 40; i++) {
    const angle = (-135 + i * 6.75) * Math.PI / 180;
    const major = i % 5 === 0;
    const point = r => [100 + Math.sin(angle) * r, 100 - Math.cos(angle) * r];
    const line = document.createElementNS(NS, 'line');
    const [x1, y1] = point(major ? 78 : 84);
    const [x2, y2] = point(90);
    Object.entries({ x1, y1, x2, y2, 'stroke-width': major ? 3 : 1 }).forEach(([k, v]) => line.setAttribute(k, v));
    ticks.append(line);
    if (major) {
      const label = document.createElementNS(NS, 'text');
      const [x, y] = point(65);
      label.setAttribute('x', x);
      label.setAttribute('y', y + 5);
      label.textContent = i / 5;
      ticks.append(label);
    }
  }
  const setNeedle = p => { needle.style.transform = `rotate(${-135 + p * 270}deg)`; };

  /* ----- repaint the page when a chapter reaches the middle ----- */
  function repaint(el) {
    root.style.setProperty('--paint', el.dataset.paint);
    root.style.setProperty('--ink', el.dataset.ink);
    yearLabel.textContent = el.dataset.year;
  }
  const chapterWatcher = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) repaint(e.target); });
  }, { rootMargin: '-50% 0px -50% 0px' });
  document.querySelectorAll('[data-paint]').forEach(el => chapterWatcher.observe(el));

  const yearWatcher = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) yearLabel.textContent = e.target.dataset.year; });
  }, { threshold: 0.55 });
  document.querySelectorAll('.gen, .legend').forEach(el => yearWatcher.observe(el));

  document.querySelectorAll('.legend').forEach(el => {
    el.style.setProperty('--bg', el.dataset.bg);
    el.style.setProperty('--fg', el.dataset.fg);
  });

  const onScroll = () => setNeedle(scrollY / Math.max(document.body.scrollHeight - innerHeight, 1));

  // Without motion (or if the libraries are missing) the page is still complete.
  if (reduced || !hasLibs) {
    root.classList.add('no-motion');
    root.querySelector('.turbo__track').style.cssText = reduced ? '' : 'flex-direction:column;width:auto;height:auto';
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ----- smooth scrolling ----- */
  let lenis;
  if (window.Lenis) {
    lenis = new Lenis({ anchors: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* ----- ignition: rev up, then reveal the hero ----- */
  const rpm = ignition.querySelector('b');
  const counter = { v: 0 };
  lenis?.stop();
  gsap.timeline({ onComplete: () => { ignition.remove(); lenis?.start(); } })
    .to(counter, { v: 7400, duration: 1.1, ease: 'power3.in', onUpdate: () => {
      rpm.textContent = Math.round(counter.v).toLocaleString('en');
      setNeedle(counter.v / 8000);
    } })
    .to('.ignition__bar span', { scaleX: 1, duration: 1.1, ease: 'power3.in' }, 0)
    .to(ignition, { yPercent: -100, duration: .7, ease: 'expo.inOut' })
    .from('.hero__title .line span', { yPercent: 110, duration: 1, ease: 'expo.out', stagger: .12 }, '-=.25')
    .from('.hero__media', { scale: 1.25, duration: 1.8, ease: 'expo.out' }, '<')
    .add(onScroll, '-=1');

  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: self => setNeedle(self.progress) });

  /* ----- hero: the title stretches wide as you leave ----- */
  const heroScroll = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.hero__title', { fontStretch: '125%', yPercent: -20, ease: 'none', scrollTrigger: heroScroll });
  gsap.to('.hero__media', { yPercent: 22, ease: 'none', scrollTrigger: { ...heroScroll } });

  /* ----- 356: the number drives in, photos open like a garage door ----- */
  gsap.fromTo('.giant span', { xPercent: 45 }, { xPercent: 0, ease: 'none',
    scrollTrigger: { trigger: '.giant', start: 'top bottom', end: 'center center', scrub: 1 } });

  document.querySelectorAll('.chapter .shot').forEach(shot => {
    gsap.fromTo(shot, { clipPath: 'inset(45% 12% 45% 12%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
      scrollTrigger: { trigger: shot, start: 'top 95%', end: 'top 30%', scrub: true } });
  });

  document.querySelectorAll('[data-count]').forEach(el => {
    const n = { v: 0 };
    gsap.to(n, { v: +el.dataset.count, duration: 1.6, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
      onStart: () => { el.textContent = '0'; },
      onUpdate: () => { el.textContent = Math.round(n.v).toLocaleString('en'); } });
  });

  /* ----- 901 becomes 911 ----- */
  gsap.to('.reel__strip', { y: () => -document.querySelector('.reel').offsetHeight, ease: 'power2.inOut',
    scrollTrigger: { trigger: '.rename__number', start: 'center 65%', end: 'center 30%', scrub: true, invalidateOnRefresh: true } });

  /* ----- Turbo: vertical scroll drives a horizontal road (wide screens) ----- */
  gsap.matchMedia().add('(min-width: 900px)', () => {
    const track = document.querySelector('.turbo__track');
    const distance = () => track.scrollWidth - innerWidth;
    const drive = gsap.to(track, { x: () => -distance(), ease: 'none',
      scrollTrigger: { trigger: '.turbo', pin: true, scrub: 1, end: () => '+=' + distance(), invalidateOnRefresh: true } });

    document.querySelectorAll('.gen').forEach(gen => {
      // containerAnimation lets these react to the horizontal movement.
      gsap.from(gen.querySelector('h3'), { xPercent: 60, ease: 'none',
        scrollTrigger: { trigger: gen, containerAnimation: drive, start: 'left right', end: 'left 20%', scrub: true } });
      gsap.fromTo(gen.querySelector('.shot'), { skewX: -12, scale: .82 }, { skewX: 0, scale: 1, ease: 'none',
        scrollTrigger: { trigger: gen, containerAnimation: drive, start: 'left right', end: 'left 25%', scrub: true } });
      ScrollTrigger.create({ trigger: gen, containerAnimation: drive, start: 'left center', end: 'right center',
        onToggle: self => { if (self.isActive) yearLabel.textContent = gen.dataset.year; } });
    });
  });

  /* ----- legends: photos zoom slowly while the cards stack ----- */
  document.querySelectorAll('.legend').forEach(card => {
    gsap.fromTo(card.querySelector('.shot'), { clipPath: 'inset(0% 18% 0% 18%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
      scrollTrigger: { trigger: card, start: 'top bottom', end: 'top top', scrub: true } });
  });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
