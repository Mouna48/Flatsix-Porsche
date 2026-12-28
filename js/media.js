// Loads photos, the optional hero video and the photo credits.
(() => {
  const filePage = name => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(name.replaceAll(' ', '_'));
  const fileSrc = (name, width) =>
    'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(name) + '?width=' + width;

  document.querySelectorAll('[data-img]').forEach(box => {
    const [file, label, width] = PHOTOS[box.dataset.img];
    const img = new Image();
    img.alt = 'Porsche ' + label;
    img.decoding = 'async';
    if (box.dataset.img !== 'hero') img.loading = 'lazy';
    img.addEventListener('error', () => { box.classList.add('is-missing'); img.remove(); });
    box.dataset.label = label;
    img.src = fileSrc(file, width);
    box.prepend(img);
  });

  // Put a clip you are allowed to use at assets/hero.mp4 and it replaces the hero photo.
  const video = document.querySelector('.hero__video');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (video && !reduced) {
        video.muted = true;
    video.addEventListener('playing', () => video.classList.add('is-ready'), { once: true });
    addEventListener('touchstart', () => video.play().catch(() => {}), { once: true, passive: true });
    video.src = 'assets/hero.mp4';
  }

  // Credits: show links right away, then add author and licence from the Commons API.
  const list = document.getElementById('credits');
  Object.values(PHOTOS).forEach(([file]) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = filePage(file);
    a.textContent = file;
    const info = document.createElement('span');
    li.append(a, info);
    list.append(li);

    const api = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*'
      + '&prop=imageinfo&iiprop=extmetadata&titles=' + encodeURIComponent('File:' + file);
    fetch(api)
      .then(r => r.json())
      .then(data => {
        const meta = Object.values(data.query.pages)[0].imageinfo[0].extmetadata;
        // The API returns HTML; DOMParser reads its text without running anything.
        const text = html => new DOMParser().parseFromString(html || '', 'text/html').body.textContent.trim();
        info.textContent = `, ${text(meta.Artist?.value)} (${text(meta.LicenseShortName?.value)})`;
      })
      .catch(() => {});
  });
})();
