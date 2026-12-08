(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // If only the HTML/CSS/JS files were uploaded, pull missing pictures from their public source.
  // Keeping images/ in the repo is still preferred: local copies load faster and do not rely on hotlinking.
  const imageFallbacks = {
    'apecity-orangutan-logo.jpg': 'https://akm-img-a-in.tosshub.com/sites/itgaming/resources/202504/untitled-design-79180425033124.jpeg?size=1200%3A675',
    'brand-sign.jpg': 'https://akm-img-a-in.tosshub.com/sites/itgaming/resources/202504/untitled-design-79180425033124.jpeg?size=1200%3A675',
    'orangutan-logo.png': 'https://orangutan.gg/frontend/images/logo.png',
    'pc-arena.jpg': 'https://img.gurugamer.com/resize/1200x-/2025/05/08/cyberpowerpc-is-powering-indias-first-org-led-espo-f2dc.jpg',
    'pc-event.jpg': 'https://media.assettype.com/outlook-respawn/2025-08-21/llzu7tsp/Gamers-playing-on-the-high-performance-systems-of-CyberPowerPC-India-at-ApeCity.JPG',
    'arena-orange.jpg': 'https://media.licdn.com/dms/image/sync/v2/D4D27AQGynRgHxwj-rA/articleshare-shrink_800/B4DZbFIE.RHEAI-/0/1747063951543?e=2147483647&t=v80zqz1YmraNSavJ9H0daCF2OIFhcs_Kl10R8w7U80w&v=beta',
    'console-lounge.jpg': 'https://media.licdn.com/dms/image/v2/D4D22AQHuZtKi4W8vTQ/feedshare-shrink_800/B4DZcgtHYxHMAg-/0/1748600390001?e=2147483647&t=4KaVVyk1PE0UcmK7qj9g1U3iZDA5oGjMuNGi_48GU0I&v=beta',
    'cafe-food.jpg': 'https://b.zmtcdn.com/data/pictures/chains/5/22028655/59b1ac9633529d511aa0f168f2610747.jpg',
    'watch-crowd-1.webp': 'https://in-exstatic-vivofs.vivo.com/bCy1HLzT9bUXp6Mb/IN-IQOO/threadResource/20260815/4da7b750eb9846adb33ce30825298d1c_w720_h1280.jpg_q1.webp',
    'watch-crowd-2.webp': 'https://in-exstatic-vivofs.vivo.com/bCy1HLzT9bUXp6Mb/IN-IQOO/threadResource/20260815/4da7b750eb9846adb33ce30825298d1c_w720_h1280.jpg_q1.webp',
    'watch-crowd-3.webp': 'https://in-exstatic-vivofs.vivo.com/bCy1HLzT9bUXp6Mb/IN-IQOO/threadResource/20260815/4da7b750eb9846adb33ce30825298d1c_w720_h1280.jpg_q1.webp',
    'watch-crowd-4.webp': 'https://in-exstatic-vivofs.vivo.com/bCy1HLzT9bUXp6Mb/IN-IQOO/threadResource/20260815/4da7b750eb9846adb33ce30825298d1c_w720_h1280.jpg_q1.webp',
    'watch-crowd-5.webp': 'https://in-exstatic-vivofs.vivo.com/bCy1HLzT9bUXp6Mb/IN-IQOO/threadResource/20260815/4da7b750eb9846adb33ce30825298d1c_w720_h1280.jpg_q1.webp',
    'watch-crowd-6.webp': 'https://in-exstatic-vivofs.vivo.com/bCy1HLzT9bUXp6Mb/IN-IQOO/threadResource/20260815/4da7b750eb9846adb33ce30825298d1c_w720_h1280.jpg_q1.webp',
    'gta-vi.jpg': 'https://img.youtube.com/vi/icy-lhqJhMQ/maxresdefault.jpg',
    'fortnite.jpg': 'https://img.youtube.com/vi/pPCOSEjlSkg/maxresdefault.jpg',
    'fc27.jpg': 'https://img.youtube.com/vi/MOclJJ7IpSY/maxresdefault.jpg',
    'codm-fallout.jpg': 'https://img.youtube.com/vi/HJb6-IPyCrY/maxresdefault.jpg',
    'valorant-cinematic.jpg': 'https://img.youtube.com/vi/F5qEtdVtsvo/maxresdefault.jpg',
    'wukong.jpg': 'https://img.youtube.com/vi/bzyMLoSwYvk/maxresdefault.jpg',
    'f1-25.jpg': 'https://img.youtube.com/vi/smwFJlL9wCU/maxresdefault.jpg'
  };
  function repairImages(root = document) {
    $$('img', root).forEach(img => {
      const filename = (img.getAttribute('src') || '').split('/').pop().split('?')[0];
      const fallback = imageFallbacks[filename];
      if (!fallback || img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = 'true';
      img.addEventListener('error', () => {
        if (img.dataset.fallbackUsed) return;
        img.dataset.fallbackUsed = 'true'; img.src = fallback;
      });
      if (img.complete && img.naturalWidth === 0) img.src = fallback;
    });
  }

  const progress = $('.progress');
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
  };
  addEventListener('scroll', updateProgress, { passive: true });

  const pageCopy = {
    home: ['APECITY', 'SANPADA · NAVI MUMBAI'], about: ['THE ARENA', 'ABOUT APECITY'],
    zones: ['CHOOSE YOUR ZONE', 'THE APECITY FLOOR'], games: ['SELECT GAME', 'YOUR NEXT MATCH STARTS HERE'],
    cafe: ['CHUG & CHOW', 'THE CAFÉ AT APECITY'], gallery: ['IN THE ARENA', 'APECITY PHOTO FILES'], visit: ['FIND APECITY', 'SECTOR 17 · SANPADA']
  };
  function setIntro(page, firstVisit = false) {
    const intro = $('.intro'); if (!intro) return;
    const [title, sub] = pageCopy[page] || pageCopy.home;
    const titleNode = $('.intro-mark', intro), subNode = $('small', intro);
    if (titleNode) titleNode.innerHTML = title.replace(/(APECITY|ARENA|ZONE|GAME|CHUG|CHOW|SANPADA|VISIT|FILES)/g, '<span>$1</span>');
    if (subNode) subNode.textContent = sub;
    if (!firstVisit || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      intro.classList.remove('done'); setTimeout(() => intro.classList.add('done'), reduceMotion ? 0 : 540); return;
    }
    const key = `apecity-intro-${page}`; let seen = false;
    try { seen = sessionStorage.getItem(key) === 'seen'; } catch (_) {}
    if (seen) intro.classList.add('done');
    else {
      intro.classList.remove('done');
      const finish = () => { intro.classList.add('done'); try { sessionStorage.setItem(key, 'seen'); } catch (_) {} };
      $('.intro-skip', intro)?.addEventListener('click', finish, { once: true }); setTimeout(finish, 1300);
    }
  }

  const header = $('.site-head'), nav = $('.nav'), menuButton = $('.menu-btn'), logoButton = $('.logo-menu-toggle');
  function toggleMenu(force) {
    if (!nav) return;
    const open = force ?? !nav.classList.contains('open');
    nav.classList.toggle('open', open); header?.classList.toggle('menu-open', open);
    menuButton?.setAttribute('aria-expanded', String(open)); logoButton?.setAttribute('aria-expanded', String(open));
    if (menuButton) menuButton.textContent = open ? 'Close' : 'Menu';
    logoButton?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuButton?.addEventListener('click', () => toggleMenu());
  logoButton?.addEventListener('click', () => toggleMenu());
  $$('.nav a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('click', event => {
    if (nav?.classList.contains('open') && !event.target.closest('.site-head')) toggleMenu(false);
  });

  let player, wantsMusic = false;
  const musicButton = $('.music-control'), dock = $('.music-dock'), playerMount = $('#spotify-player');
  const tracks = [
    { uri: 'spotify:track:2NliF6CtlWolNA0Jzkw4ba', label: 'Travis Scott — RHYNO (GTA VI)' },
    { uri: 'spotify:track:4HCOHRCSQelz2GPX8iTamO', label: 'Justice & Tame Impala — Flower in a Hurricane' },
    { uri: 'spotify:track:2dpRGNlaK0mmPhCDBdN3s4', label: 'Don Toliver & Doja Cat — Lose My Mind (F1)' },
    { uri: 'spotify:track:57GsLpRtEtrzcPGPop20rS', label: 'Drake — What Did I Miss?' }
  ];
  if (musicButton && dock && playerMount) {
    const list = document.createElement('div'); list.className = 'music-tracklist';
    tracks.forEach((track, index) => {
      const button = document.createElement('button'); button.type = 'button'; button.textContent = track.label; button.setAttribute('aria-pressed', String(index === 0));
      button.addEventListener('click', () => {
        tracks.forEach((_, i) => list.children[i]?.setAttribute('aria-pressed', String(i === index)));
        player?.loadUri(track.uri); wantsMusic = true;
        if (player && dock.classList.contains('open')) setTimeout(() => player.resume(), 450);
      }); list.append(button);
    }); dock.insertBefore(list, playerMount);
    musicButton.setAttribute('aria-label', 'Open music player and track list; closing stops playback');
    musicButton.addEventListener('click', () => {
      const opening = !dock.classList.contains('open'); dock.classList.toggle('open', opening);
      dock.setAttribute('aria-hidden', String(!opening)); musicButton.setAttribute('aria-pressed', String(opening));
      musicButton.textContent = opening ? '♪ PLAYER OPEN · CLOSE TO STOP' : '♪ MUSIC / OFF';
      wantsMusic = opening; if (player) opening ? player.resume() : player.pause();
    });
    window.onSpotifyIframeApiReady = api => api.createController(playerMount, { uri: tracks[0].uri, width: '100%', height: 152 }, controller => {
      player = controller; if (wantsMusic && dock.classList.contains('open')) player.resume();
    });
    const spotifyApi = document.createElement('script'); spotifyApi.src = 'https://open.spotify.com/embed/iframe-api/v1'; spotifyApi.async = true; document.head.append(spotifyApi);
  }

  function bindPageFeatures() {
    repairImages($('#main') || document);
    const reveal = $$('.reveal', $('#main') || document);
    if ('IntersectionObserver' in window && !reduceMotion) {
      const io = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
      }), { threshold: .1 }); reveal.forEach(el => io.observe(el));
    } else reveal.forEach(el => el.classList.add('visible'));

    $$('.zone-list button').forEach(button => button.addEventListener('click', () => {
      const panel = $('.zone-detail'); if (!panel) return;
      $$('.zone-list button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      const d = button.dataset; const image = $('img', panel);
      image.src = d.image; image.alt = d.alt || d.title; repairImages(panel);
      $('[data-zone-title]', panel).textContent = d.title; $('[data-zone-copy]', panel).textContent = d.copy;
      $('[data-zone-facts]', panel).innerHTML = (d.facts || '').split('|').map(f => `<li>${f}</li>`).join('');
    }));

    let galleryIndex = 0; const galleryItems = $$('[data-lightbox]'); const box = $('.lightbox');
    const showGallery = index => {
      if (!galleryItems.length || !box) return;
      galleryIndex = (index + galleryItems.length) % galleryItems.length;
      const img = $('img', galleryItems[galleryIndex]); const target = $('.lightbox img', box);
      target.src = img.currentSrc || img.src; target.alt = img.alt; repairImages(box);
      box.classList.add('open'); box.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
    };
    const closeGallery = () => { box?.classList.remove('open'); box?.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };
    galleryItems.forEach((item, i) => item.addEventListener('click', () => showGallery(i)));
    $('.lightbox .close')?.addEventListener('click', closeGallery); $('.lightbox .prev')?.addEventListener('click', () => showGallery(galleryIndex - 1));
    $('.lightbox .next')?.addEventListener('click', () => showGallery(galleryIndex + 1));
    box?.addEventListener('click', event => { if (event.target === box) closeGallery(); });

    $('[data-copy]')?.addEventListener('click', async event => {
      const button = event.currentTarget;
      try { await navigator.clipboard.writeText(button.dataset.copy); button.textContent = 'Copied'; const toast = $('.toast'); if (toast) { toast.textContent = 'Address copied'; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1800); } }
      catch (_) { button.textContent = button.dataset.copy; }
    });

    if (matchMedia('(pointer:fine)').matches && !reduceMotion) $$('.tilt').forEach(card => {
      card.addEventListener('pointermove', event => { const r = card.getBoundingClientRect(); const x = (event.clientX - r.left) / r.width - .5; const y = (event.clientY - r.top) / r.height - .5; card.style.transform = `perspective(900px) rotateX(${y * -3}deg) rotateY(${x * 4}deg) translateY(-2px)`; });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
    $('[data-video-toggle]')?.addEventListener('click', event => {
      const button = event.currentTarget, frame = $('.hero-media iframe'); if (!frame) return;
      const shouldPause = button.getAttribute('aria-pressed') === 'true';
      frame.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: shouldPause ? 'pauseVideo' : 'playVideo', args: [] }), '*');
      button.setAttribute('aria-pressed', String(!shouldPause)); button.textContent = shouldPause ? 'Play video' : 'Pause video';
    });
  }

  const intro = $('.intro'), curtain = $('.curtain');
  function updateActiveLink(path) {
    const current = path.endsWith('/') ? 'index.html' : path.split('/').pop();
    $$('.nav a').forEach(a => { const target = new URL(a.href, location.href).pathname.split('/').pop(); if (target === current) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  }
  let navigating = false;
  async function navigate(url, { push = true, scroll = true } = {}) {
    if (navigating) return; navigating = true;
    const destination = new URL(url, location.href);
    if (destination.origin !== location.origin) { navigating = false; location.href = destination.href; return; }
    if (curtain) { curtain.classList.remove('go'); void curtain.offsetWidth; curtain.classList.add('go'); }
    try {
      const response = await fetch(destination.href, { headers: { 'X-Requested-With': 'ApeCity-PJAX' } });
      if (!response.ok) throw new Error('Page could not be loaded');
      const html = await response.text(); const next = new DOMParser().parseFromString(html, 'text/html');
      const nextMain = $('#main', next); const currentMain = $('#main');
      if (!nextMain || !currentMain) throw new Error('Page body is missing');
      await new Promise(resolve => setTimeout(resolve, reduceMotion ? 0 : 260));
      currentMain.innerHTML = nextMain.innerHTML;
      document.title = next.title;
      const desc = $('meta[name="description"]', next); if (desc) $('meta[name="description"]')?.setAttribute('content', desc.content);
      document.body.dataset.page = next.body.dataset.page || 'home';
      if (push) history.pushState({}, '', `${destination.pathname}${destination.search}${destination.hash}`);
      updateActiveLink(destination.pathname); toggleMenu(false); bindPageFeatures(); updateProgress();
      if (scroll) {
        if (destination.hash) setTimeout(() => $(decodeURIComponent(destination.hash))?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }), 50);
        else scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
      setIntro(document.body.dataset.page, false);
    } catch (_) {
      navigating = false; location.href = destination.href; return;
    }
    setTimeout(() => { curtain?.classList.remove('go'); navigating = false; }, reduceMotion ? 0 : 620);
  }
  document.addEventListener('click', event => {
    const anchor = event.target.closest('a[href]'); if (!anchor || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || anchor.target === '_blank') return;
    const destination = new URL(anchor.href, location.href);
    if (destination.origin !== location.origin || !destination.pathname.endsWith('.html')) return;
    if (destination.pathname === location.pathname && destination.hash) return;
    event.preventDefault(); navigate(destination.href);
  });
  addEventListener('popstate', () => navigate(location.href, { push: false }));
  addEventListener('keydown', event => {
    if (event.key === 'Escape') { $('.lightbox.open')?.classList.remove('open'); document.body.style.overflow = ''; toggleMenu(false); }
    const box = $('.lightbox.open'); if (box && event.key === 'ArrowLeft') $('.lightbox .prev')?.click(); if (box && event.key === 'ArrowRight') $('.lightbox .next')?.click();
  });

  setIntro(document.body.dataset.page || 'home', true); bindPageFeatures(); updateProgress(); updateActiveLink(location.pathname);
})();
