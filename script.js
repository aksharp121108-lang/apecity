(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const progress = $('.progress');
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
  };
  addEventListener('scroll', updateProgress, { passive: true }); updateProgress();

  const menu = $('.menu-btn'), nav = $('.nav');
  menu?.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open)); nav?.classList.toggle('open', open);
    menu.textContent = open ? 'Close' : 'Menu';
  });
  $$('.nav a').forEach(a => a.addEventListener('click', () => { nav?.classList.remove('open'); menu?.setAttribute('aria-expanded', 'false'); if (menu) menu.textContent = 'Menu'; }));

  const page = document.body.dataset.page || 'ApeCity';
  const intro = $('.intro');
  if (intro) {
    const key = `apecity-intro-${page}`;
    const finish = () => { intro.classList.add('done'); try { sessionStorage.setItem(key, 'seen'); } catch (_) {} };
    let seen = false; try { seen = sessionStorage.getItem(key) === 'seen'; } catch (_) {}
    if (seen || matchMedia('(prefers-reduced-motion: reduce)').matches) finish();
    $('.intro-skip', intro)?.addEventListener('click', finish);
    if (!seen) setTimeout(finish, 1350);
  }
  const curtain = $('.curtain');
  $$('a[href$=".html"]').forEach(a => a.addEventListener('click', e => {
    if (!curtain || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    const target = new URL(a.href, location.href);
    if (target.origin !== location.origin || target.pathname === location.pathname) return;
    e.preventDefault(); curtain.classList.add('go'); setTimeout(() => { location.href = a.href; }, 370);
  }));

  const reveal = $$('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
    }), { threshold: .1 }); reveal.forEach(el => io.observe(el));
  } else reveal.forEach(el => el.classList.add('visible'));

  $$('.zone-list button').forEach(button => button.addEventListener('click', () => {
    const panel = $('.zone-detail'); if (!panel) return;
    $$('.zone-list button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    const d = button.dataset;
    panel.querySelector('img').src = d.image; panel.querySelector('img').alt = d.alt || d.title;
    panel.querySelector('[data-zone-title]').textContent = d.title;
    panel.querySelector('[data-zone-copy]').textContent = d.copy;
    panel.querySelector('[data-zone-facts]').innerHTML = (d.facts || '').split('|').map(f => `<li>${f}</li>`).join('');
  }));

  const galleryItems = $$('[data-lightbox]'); let galleryIndex = 0;
  const box = $('.lightbox');
  const showGallery = index => {
    if (!galleryItems.length || !box) return;
    galleryIndex = (index + galleryItems.length) % galleryItems.length;
    const source = galleryItems[galleryIndex]; const img = $('img', source);
    $('.lightbox img', box).src = img.currentSrc || img.src;
    $('.lightbox img', box).alt = img.alt;
    box.classList.add('open'); box.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  };
  const closeGallery = () => { box?.classList.remove('open'); box?.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };
  galleryItems.forEach((item, i) => item.addEventListener('click', () => showGallery(i)));
  $('.lightbox .close')?.addEventListener('click', closeGallery);
  $('.lightbox .prev')?.addEventListener('click', () => showGallery(galleryIndex - 1));
  $('.lightbox .next')?.addEventListener('click', () => showGallery(galleryIndex + 1));
  box?.addEventListener('click', e => { if (e.target === box) closeGallery(); });
  addEventListener('keydown', e => { if (!box?.classList.contains('open')) return; if (e.key === 'Escape') closeGallery(); if (e.key === 'ArrowLeft') showGallery(galleryIndex - 1); if (e.key === 'ArrowRight') showGallery(galleryIndex + 1); });

  // Audio-only Spotify embed: music never opens or plays a YouTube video.
  const musicButton = $('.music-control'), dock = $('.music-dock'); let player;
  const tracks = [
    { uri: 'spotify:track:7sjuNUjWtSqhbxJ3RAUffm', label: 'Justice × Tame Impala — One Night / All Night' },
    { uri: 'spotify:track:4HCOHRCSQelz2GPX8iTamO', label: 'Justice — Flower in a Hurricane (GTA VI score)' }
  ];
  let wantsMusic = false;
  if (musicButton && dock) {
    musicButton.addEventListener('click', () => {
      const wasOpen = dock.classList.contains('open'); dock.classList.toggle('open');
      dock.setAttribute('aria-hidden', String(wasOpen));
      if (!wasOpen) {
        wantsMusic = true;
        musicButton.textContent = '♪ PLAYING / PAUSE';
        if (player) player.resume();
      } else { wantsMusic = false; musicButton.textContent = '♪ MUSIC / OFF'; player?.pause(); }
    });
    const iframe = $('#spotify-player');
    if (iframe) {
      const trackList = document.createElement('div'); trackList.className = 'music-tracklist';
      tracks.forEach((track, index) => {
        const button = document.createElement('button'); button.type = 'button'; button.textContent = track.label; button.setAttribute('aria-pressed', String(index === 0));
        button.addEventListener('click', () => { tracks.forEach((_, i) => trackList.children[i]?.setAttribute('aria-pressed', String(i === index))); player?.loadUri(track.uri); if (dock.classList.contains('open')) setTimeout(() => player?.resume(), 450); });
        trackList.append(button);
      });
      dock.insertBefore(trackList, iframe);
      window.onSpotifyIframeApiReady = api => api.createController(iframe, { uri: tracks[0].uri, width: '100%', height: 152 }, controller => { player = controller; if (wantsMusic && dock.classList.contains('open')) player.resume(); });
      const apiScript = document.createElement('script'); apiScript.src = 'https://open.spotify.com/embed/iframe-api/v1'; apiScript.async = true; document.head.append(apiScript);
    }
  }

  const videoToggle = $('[data-video-toggle]');
  videoToggle?.addEventListener('click', () => {
    const frame = $('.hero-media iframe'); if (!frame) return;
    const paused = videoToggle.getAttribute('aria-pressed') === 'false';
    frame.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: paused ? 'playVideo' : 'pauseVideo', args: [] }), '*');
    videoToggle.setAttribute('aria-pressed', String(!paused)); videoToggle.textContent = paused ? 'Pause video' : 'Play video';
  });

  const copyButton = $('[data-copy]'), toast = $('.toast');
  copyButton?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(copyButton.dataset.copy); copyButton.textContent = 'Copied'; if (toast) { toast.textContent = 'Address copied'; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1800); } }
    catch (_) { copyButton.textContent = copyButton.dataset.copy; }
  });
  // Gentle pointer parallax on large screens; no custom cursor or scroll hijacking.
  if (matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $$('.tilt').forEach(card => {
      card.addEventListener('pointermove', e => { const r = card.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5; const y = (e.clientY - r.top) / r.height - .5; card.style.transform = `perspective(900px) rotateX(${y * -3}deg) rotateY(${x * 4}deg) translateY(-2px)`; });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }
})();
