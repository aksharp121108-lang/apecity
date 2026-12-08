(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Keep the first boot cinematic, then let returning visitors straight into the site.
  const intro = $('.intro');
  if (intro) {
    const skip = $('.intro-skip', intro), counter = $('.boot-count', intro);
    const firstVisit = !sessionStorage.getItem('apecity-booted');
    let start = performance.now(), raf;
    const finish = () => { cancelAnimationFrame(raf); intro.classList.add('intro-out'); sessionStorage.setItem('apecity-booted', '1'); setTimeout(() => intro.remove(), 850); };
    if (!firstVisit || reduceMotion) finish();
    else {
      const tick = now => { const progress = Math.min(100, Math.round((now - start) / 30)); if (counter) counter.textContent = `${String(progress).padStart(2, '0')}%`; if (progress < 100) raf = requestAnimationFrame(tick); else finish(); };
      raf = requestAnimationFrame(tick); skip?.addEventListener('click', finish, { once: true });
    }
  }

  // The ApeCity logo is also the menu button, including on touch screens.
  const header = $('.site-head'), nav = $('.nav');
  const setMenu = open => { header?.classList.toggle('menu-open', open); $$('.logo-menu-toggle,.menu-btn').forEach(b => b.setAttribute('aria-expanded', String(open))); };
  $$('.logo-menu-toggle,.menu-btn').forEach(b => b.addEventListener('click', () => setMenu(!header?.classList.contains('menu-open'))));
  $$('.nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', e => { if (header?.classList.contains('menu-open') && !e.target.closest('.site-head')) setMenu(false); });

  // Autoplay game/venue reels only while in view. They are always muted; music is separate.
  const reelObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => entries.forEach(entry => {
    const reel = entry.target, id = reel.dataset.youtube; if (!id) return;
    if (entry.isIntersecting && !reel.querySelector('iframe')) {
      const frame = document.createElement('iframe');
      frame.title = reel.dataset.label || 'Muted gaming footage'; frame.allow = 'autoplay; encrypted-media; picture-in-picture';
      frame.referrerPolicy = 'strict-origin-when-cross-origin'; frame.loading = 'eager';
      frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&mute=1&playsinline=1&controls=0&loop=1&playlist=${encodeURIComponent(id)}&start=${Number(reel.dataset.start || 0)}&rel=0`;
      reel.replaceChildren(frame); reel.classList.add('is-playing');
    } else if (!entry.isIntersecting) {
      const frame = reel.querySelector('iframe'); if (frame) { frame.src = 'about:blank'; frame.remove(); reel.classList.remove('is-playing'); }
      const poster = document.createElement('img'); poster.src = reel.dataset.poster || reel.dataset.fallback || ''; poster.alt = reel.dataset.label || 'Video preview'; poster.loading = 'lazy'; if (poster.src && !reel.querySelector('img')) reel.prepend(poster);
    }
  }), { rootMargin: '150px 0px', threshold: .15 }) : null;
  $$('[data-youtube]').forEach(reel => { const poster = $('img', reel); if (poster) reel.dataset.poster = poster.getAttribute('src'); reelObserver?.observe(reel); });
  $$('[data-video-toggle]').forEach(button => button.addEventListener('click', () => {
    const frame = $('.hero-media iframe'); if (!frame) return;
    const pause = button.getAttribute('aria-pressed') === 'true';
    frame.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: pause ? 'pauseVideo' : 'playVideo', args: [] }), '*');
    button.setAttribute('aria-pressed', String(!pause)); button.textContent = pause ? 'Play arena video' : 'Pause arena video';
  }));

  // Universe card: one featured world at a time, with restrained automatic rotation.
  const universe = $('.universe-shell');
  const worlds = {
    gta: { name: 'GTA VI', image: 'images/gta-vi.jpg', alt: 'Grand Theft Auto VI official trailer artwork', title: 'Two lives.<br>One long night.', copy: 'A sun-faded coast, neon after dark and a story built around Jason and Lucia. Take a look at the official trailer, then jump back into the real-world arena.', link: 'https://www.youtube.com/watch?v=VQRLujxTm3c', label: 'Leonida after dark', theme: 'gta', visual: 'JASON<br><i>&</i><br>LUCIA' },
    valorant: { name: 'VALORANT', image: 'images/valorant-cinematic.jpg', alt: 'VALORANT agents in official game artwork', title: 'Read the room.<br>Win the round.', copy: 'Tactical rounds reward good comms, sharp timing and a squad that knows when to move. Browse the official cinematic and game page.', link: 'https://www.youtube.com/watch?v=F5qEtdVtsvo', label: 'Precision, in motion', theme: 'valorant', visual: 'ROUND<br><i>01</i><br>LOCKED' },
    cs2: { name: 'Counter-Strike 2', image: 'images/codm-fallout.jpg', alt: 'First-person shooter game artwork', title: 'Clean callouts.<br>Closer rounds.', copy: 'A competitive shooter showcase built around teamwork and clutch moments. The pictured artwork is illustrative; check current venue game availability.', link: 'https://www.youtube.com/results?search_query=Counter-Strike+2+official+trailer', label: 'The final round', theme: 'cs2', visual: 'TEAM<br><i>VS</i><br>TEAM' },
    fc: { name: 'EA SPORTS FC', image: 'images/fc27.jpg', alt: 'EA SPORTS FC official football gameplay artwork', title: 'One match.<br>All bragging rights.', copy: 'Bring the rivalry to the couch and settle the score head-to-head. Ask which edition and console setup are available on the day.', link: 'https://www.youtube.com/watch?v=0GE8YCIQF2M', label: 'Kick-off, together', theme: 'fc', visual: '90:00<br><i>+</i><br>ONE' },
    watch: { name: 'Watch party', image: 'images/watch-crowd-2.webp', alt: 'ApeCity community gathered for a live esports event', title: 'The room<br>plays too.', copy: 'Big-screen fixtures turn spectators into a crowd. Follow ApeCity for public watch-party announcements and event timings.', link: 'gallery.html#watch-parties', label: 'One room, one final', theme: 'watch', visual: 'ONE<br><i>ROOM</i><br>LOUD' }
  };
  let activeWorld = 'gta', worldTimer;
  const renderWorld = key => {
    const item = worlds[key]; if (!item || !universe) return;
    activeWorld = key; universe.dataset.universe = item.theme;
    const img = $('.universe-image', universe); if (img) { img.src = item.image; img.alt = item.alt; }
    const title = $('.universe-title', universe), copy = $('.universe-copy', universe), caption = $('.universe-caption h3', universe), link = $('.universe-watch', universe), cutout = $('.universe-cutout', universe);
    if (title) title.innerHTML = item.title; if (copy) copy.textContent = item.copy; if (caption) caption.innerHTML = `${item.label.split(' ')[0]}<br><em>${item.label.split(' ').slice(1).join(' ')}</em>`; if (link) { link.href = item.link; link.textContent = key === 'watch' ? 'View event gallery ↗' : 'Watch official preview ↗'; } if (cutout) cutout.innerHTML = `<span>${item.visual}</span>`;
    $$('.universe-choice', universe).forEach(button => { const selected = button.dataset.universeChoice === key; button.classList.toggle('active', selected); button.setAttribute('aria-pressed', String(selected)); });
  };
  document.addEventListener('click', event => { const button=event.target.closest('.universe-choice'); if(button){renderWorld(button.dataset.universeChoice);startWorldCycle();} });
  const startWorldCycle = () => { clearInterval(worldTimer); worldTimer = setInterval(() => { if (!universe || !universe.matches(':hover') && document.visibilityState === 'visible') { const keys = Object.keys(worlds); renderWorld(keys[(keys.indexOf(activeWorld) + 1) % keys.length]); } }, 8000); };
  if (universe) { renderWorld('gta'); startWorldCycle(); }

  // Six real venue areas, grouped as play and gather rather than claiming a floor plan.
  const zones = [
    ['PC ARENA','The main<br>event.','High-performance PC stations for team queues, co-op and long-form play. Launch coverage reported 31 CyberPowerPC systems; ask the venue what is currently available.','images/pc-event.jpg','31*','84%'],
    ['THE NEST','Your squad.<br>Your corner.','Private console pods offer a more contained setting for small-group sessions. Check which pods are available and how sessions are priced.','images/console-lounge.jpg','Private','62%'],
    ['SIM RACING','Take the<br>inside line.','A dedicated racing setup gives the group a change of pace. Ask which simulator is currently running and what a turn costs.','images/f1-25.jpg','Rig','56%'],
    ['PLAYSTATION','Pass the<br>controller.','Console play suits head-to-head sports, co-op campaigns and casual rounds between PC sessions. Confirm the current game selection.','images/console-lounge.jpg','9*','74%'],
    ['WATCH PARTY','One room.<br>One final.','ApeCity hosts community viewing around major esports moments. Follow official channels for the next announced screening.','images/watch-crowd-1.webp','Events','71%'],
    ['CHUG & CHOW','Reset.<br>Refuel.','The in-house café brings snacks, meals and drinks into the same visit. Menu items and current prices can change.','images/cafe-food.jpg','Café','68%']
  ];
  let zoneIndex = 0;
  const showZone = index => {
    zoneIndex = (index + zones.length) % zones.length; const [label,title,copy,image,spec,fill] = zones[zoneIndex];
    const img = $('.floor-photo img'), n = $('.floor-number'), tag = $('.floor-tag'), h = $('.floor-title'), p = $('.floor-copy'), vals = $$('.spec-row b'), bars = $$('.spec-row u');
    if (img) { img.classList.add('image-shift'); setTimeout(() => { img.src = image; img.alt = `${label} at ApeCity`; img.classList.remove('image-shift'); }, 140); }
    if (n) n.textContent = String(zoneIndex + 1).padStart(2,'0'); if (tag) tag.textContent = `${String(zoneIndex + 1).padStart(2,'0')} / ${label}`; if (h) h.innerHTML = title; if (p) p.textContent = copy; if (vals[0]) vals[0].textContent = spec; if (vals[1]) vals[1].textContent = zoneIndex < 2 ? 'Ask' : zoneIndex === 4 ? 'Check' : '10—03'; if (bars[0]) bars[0].style.setProperty('--fill', fill); if (bars[1]) bars[1].style.setProperty('--fill', `${Math.max(35, parseInt(fill) - 10)}%`);
    $$('.floor-dot').forEach((d,i) => d.classList.toggle('active', i === zoneIndex));
  };
  document.addEventListener('click', event => { const button=event.target.closest('.floor-dot'); if(button) showZone(Number(button.dataset.zone || $$('.floor-dot').indexOf(button))); });
  document.addEventListener('click', event => { const button=event.target.closest('.floor-tab'); if(!button)return;
    $$('.floor-tab').forEach(tab => { const on = tab === button; tab.classList.toggle('active', on); tab.setAttribute('aria-selected', String(on)); });
    showZone(button.dataset.floor === 'play' ? 0 : 4);
  });

  // A small Spotify control never opens a video. Track selection collapses the list;
  // the slim control stays visible for change/stop while playback persists across pages.
  const tracks = [
    { uri:'spotify:track:2NliF6CtlWolNA0Jzkw4ba', label:'Travis Scott — RHYNO' },
    { uri:'spotify:track:4HCOHRCSQelz2GPX8iTamO', label:'Justice & Tame Impala — Flower in a Hurricane' },
    { uri:'spotify:track:2dpRGNlaK0mmPhCDBdN3s4', label:'Don Toliver & Doja Cat — Lose My Mind' },
    { uri:'spotify:track:57GsLpRtEtrzcPGPop20rS', label:'Drake — What Did I Miss?' }
  ];
  const musicButton = $('.music-control'), dock = $('.music-dock'), mini = $('.music-mini'), list = $('.music-tracklist'), mount = $('#spotify-player');
  if(mount) document.body.append(mount);
  let player, pendingTrack, playing = false, spotifyApiRequested = false;
  if (list) tracks.forEach((track,index) => { const b = document.createElement('button'); b.type='button'; b.innerHTML=`<span>0${index+1}</span>${track.label}<i>PLAY ↗</i>`; b.addEventListener('click', () => selectTrack(track)); list.append(b); });
  const setMusicDrawer = open => { dock?.classList.toggle('open',open); dock?.setAttribute('aria-hidden',String(!open)); musicButton?.setAttribute('aria-expanded',String(open)); };
  const stopMusic = () => { player?.pause(); playing=false; mini?.setAttribute('hidden',''); mini?.classList.remove('playing'); setMusicDrawer(false); if ($('.music-status')) $('.music-status').textContent='Music stopped.'; };
  const ensureSpotify = () => { if(spotifyApiRequested||player)return; spotifyApiRequested=true; const api=document.createElement('script'); api.src='https://open.spotify.com/embed/iframe-api/v1'; api.async=true; document.head.append(api); };
  const selectTrack = track => { pendingTrack=track; playing=true; setMusicDrawer(false); mini?.removeAttribute('hidden'); mini?.classList.add('playing'); if ($('.now-playing')) $('.now-playing').textContent=track.label; if ($('.music-status')) $('.music-status').textContent=`Selected: ${track.label}`; if (player) { player.loadUri(track.uri); player.resume(); } else ensureSpotify(); };
  musicButton?.addEventListener('click', () => { if (playing) setMusicDrawer(false); else { const opening=!dock.classList.contains('open'); setMusicDrawer(opening); if(opening)ensureSpotify(); } });
  $('.music-close')?.addEventListener('click', stopMusic); $('.music-stop')?.addEventListener('click', stopMusic); $('.music-change')?.addEventListener('click', () => setMusicDrawer(true));
  window.onSpotifyIframeApiReady = api => api.createController(mount, { uri: (pendingTrack || tracks[0]).uri, width: '300', height: '80' }, controller => { player=controller; if (pendingTrack && playing) { player.loadUri(pendingTrack.uri); player.resume(); } });
  ensureSpotify();

  // Reveal movement only when the user has not asked for reduced motion.
  const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('seen'); revealObserver.unobserve(entry.target); } }), { threshold:.12 }) : null;
  const observeReveals = (root=document) => $$('.reveal,.section-head,.footage-card,.price-card,.visit-card',root).forEach(el => { if (!reduceMotion && !el.classList.contains('reveal-ready')) { el.classList.add('reveal-ready'); revealObserver?.observe(el); } });
  observeReveals();
  const progress = $('.progress');
  const updateProgress = () => { if (progress) progress.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`; };
  addEventListener('scroll', updateProgress, { passive:true }); updateProgress();
  $$('.tilt,.footage-card,.panel').forEach(card => { card.addEventListener('pointermove', event => { if (reduceMotion || matchMedia('(pointer: coarse)').matches) return; const r=card.getBoundingClientRect(), x=(event.clientX-r.left)/r.width-.5, y=(event.clientY-r.top)/r.height-.5; card.style.setProperty('--mx',`${(x+.5)*100}%`); card.style.setProperty('--my',`${(y+.5)*100}%`); if (card.matches('.tilt')) card.style.transform=`perspective(900px) rotateX(${-y*3}deg) rotateY(${x*3}deg) translateY(-3px)`; }); card.addEventListener('pointerleave', () => { card.style.removeProperty('transform'); }); });

  // Quick launcher: Ctrl/Cmd+K searches the pages and sections already on this site.
  const overlay=$('.command-overlay'), input=$('.command-box input'), results=$('.command-results');
  const destinations=[['Home','index.html'],['Arena zones','zones.html'],['Games and trailers','games.html'],['Chug & Chow café','cafe.html'],['Gallery','gallery.html'],['Visit ApeCity','contact.html'],['GTA VI showcase','#universes'],['Price guide','#price-guide'],['Arena selector','#arena'],['Watch parties','gallery.html#watch-parties']];
  const renderResults = query => { if (!results) return; results.replaceChildren(); destinations.filter(([name])=>name.toLowerCase().includes(query.toLowerCase())).forEach(([name,url],i)=>{ const b=document.createElement('button'); b.type='button'; b.innerHTML=`<span>0${i+1}</span>${name}<i>↗</i>`; b.addEventListener('click',()=>{ if(url.startsWith('#')) document.querySelector(url)?.scrollIntoView({behavior:reduceMotion?'instant':'smooth'}); else location.href=url; closeLauncher(); }); results.append(b); }); };
  const closeLauncher=()=>{ overlay?.classList.remove('open'); overlay?.setAttribute('aria-hidden','true'); };
  const openLauncher=()=>{ overlay?.classList.add('open'); overlay?.setAttribute('aria-hidden','false'); renderResults(''); input?.focus(); };
  $('.launcher-open')?.addEventListener('click',openLauncher); $('.command-head button')?.addEventListener('click',closeLauncher); input?.addEventListener('input',()=>renderResults(input.value)); overlay?.addEventListener('click',e=>{if(e.target===overlay)closeLauncher();});
  document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openLauncher();} if(e.key==='Escape'){closeLauncher();setMenu(false);}}); renderResults('');

  // Small magnetic nudge on desktop, with no change to the button's hit area.
  $$('.btn').forEach(button=>button.addEventListener('pointermove',e=>{if(reduceMotion||matchMedia('(pointer: coarse)').matches)return;const r=button.getBoundingClientRect();button.style.setProperty('--pull-x',`${(e.clientX-r.left-r.width/2)*.045}px`);button.style.setProperty('--pull-y',`${(e.clientY-r.top-r.height/2)*.045}px`);}));
  $$('.btn').forEach(button=>button.addEventListener('pointerleave',()=>{button.style.removeProperty('--pull-x');button.style.removeProperty('--pull-y');}));

  // Swap page content without unloading the Spotify controller, so chosen music
  // continues while visitors move between the site's information pages.
  const curtain=$('.curtain'); let pageBusy=false;
  const navigatePage=async url=>{
    if(pageBusy)return; pageBusy=true; curtain?.classList.add('go');
    try{
      const response=await fetch(url,{headers:{'X-Requested-With':'ApeCity'} }); if(!response.ok)throw new Error('Page unavailable');
      const markup=await response.text(), parsed=new DOMParser().parseFromString(markup,'text/html');
      const nextMain=$('#main',parsed), nextFooter=$('.footer',parsed), currentMain=$('#main'), currentFooter=$('.footer');
      if(!nextMain||!currentMain)throw new Error('Missing page content');
      currentMain.replaceWith(nextMain); if(nextFooter&&currentFooter)currentFooter.replaceWith(nextFooter);
      document.title=parsed.title||document.title; document.body.dataset.page=parsed.body.dataset.page||'page';
      const path=new URL(url,location.href).pathname.split('/').pop(); $$('.nav a').forEach(a=>{const selected=new URL(a.href,location.href).pathname.split('/').pop()===path; if(selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
      history.pushState({},'',url); scrollTo({top:0,behavior:reduceMotion?'instant':'smooth'}); setMenu(false);
      if($('.universe-shell')){renderWorld('gta');startWorldCycle();}
      $$('[data-youtube]').forEach(reel=>{const poster=$('img',reel);if(poster)reel.dataset.poster=poster.getAttribute('src');reelObserver?.observe(reel);});
      observeReveals();
      $$('.btn').forEach(button=>button.addEventListener('pointermove',e=>{if(reduceMotion||matchMedia('(pointer: coarse)').matches)return;const r=button.getBoundingClientRect();button.style.setProperty('--pull-x',`${(e.clientX-r.left-r.width/2)*.045}px`);button.style.setProperty('--pull-y',`${(e.clientY-r.top-r.height/2)*.045}px`);}));
    }catch(error){location.href=url;return;}
    setTimeout(()=>{curtain?.classList.remove('go');pageBusy=false;},reduceMotion?0:500);
  };
  document.addEventListener('click',event=>{const a=event.target.closest('a[href]');if(!a||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||a.target||a.hasAttribute('download'))return;const u=new URL(a.href,location.href);if(u.origin!==location.origin||!u.pathname.endsWith('.html')||u.pathname===location.pathname&&u.hash)return;event.preventDefault();navigatePage(u.href);});
  addEventListener('popstate',()=>navigatePage(location.href));
})();
