(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const readStore=(store,key)=>{try{return store.getItem(key)}catch{return null}};
  const writeStore=(store,key,value)=>{try{store.setItem(key,value)}catch{}}

  // Each featured page gets one short, skippable intro per browser session.
  const introCopy = {
    home: ['WELCOME TO<br>LEONIDA // APECITY','JASON & LUCIA · LEONIDA','DUO SIGNAL / LIVE','images/gta-vi-intro.jpg'],
    games: ['FORMULA 1 // LIGHTS OUT','APECITY ESPORTS · SIM RACING','PIT WALL / TELEMETRY','images/f1-25.jpg'],
    zones: ['CITY SWING // ZONE SELECT','APECITY · NAVI MUMBAI','WEBLINE / TRAJECTORY','images/arena-orange.jpg'],
    about: ['THUNDER // THE ARENA','APECITY · NAVI MUMBAI','STORM SYSTEM / ONLINE','images/brand-sign.jpg'],
    esports: ['ESPORTS // HALL OF LEGENDS','INDIA · COMMUNITY · COMPETITION','ROSTER SIGNAL / LOCKED','images/watch-crowd-4.webp']
  };  const introTimes = {home:8500,games:8200,zones:7800,about:7800,esports:9500};
  const runPageIntro = page => {
    const copy=introCopy[page]; if(!copy)return;
    // Version the session key so the refreshed intro is shown after this release.
    const key=`apecity-intro-v7-${page}`; document.querySelector('.intro')?.remove();
    if(readStore(sessionStorage,key))return;
    writeStore(sessionStorage,key,'1');
    const overlay=document.createElement('div'); overlay.className=`intro page-intro page-intro-${page}`; overlay.setAttribute('role','dialog'); overlay.setAttribute('aria-label',`${page} page intro`);
    const names=page==='esports'?'<div class="intro-roster" aria-label="Indian esports players"><div><img src="images/player-jonathan.jpg" alt="Jonathan Amaral"><b>JONATHAN</b><small>ENTRY FRAGGER</small></div><div><img src="images/player-scout.png" alt="ScoutOP"><b>SCOUT</b><small>CLUTCH PLAYER</small></div><div><img src="images/player-mortal.png" alt="MortaL"><b>MORTAL</b><small>TEAM CAPTAIN</small></div><div><img src="images/player-snax.jpg" alt="Snax"><b>SNAX</b><small>ESPORTS COMPETITOR</small></div><div><img src="images/player-goblin.jpg" alt="Goblin"><b>GOBLIN</b><small>BGMI COMPETITOR</small></div></div>':'';    const lights=page==='games'?'<div class="start-gantry" aria-label="Formula racing start lights"><i></i><i></i><i></i><i></i><i></i></div><strong class="lights-call">LIGHTS OUT<br>AND AWAY WE GO</strong><div class="intro-telemetry"><span>SPEED <b>312</b></span><span>RPM <b>14,200</b></span><span>GEAR <b>8</b></span><span>ERS <b>50%</b></span></div>':'';
    const electric=page==='about'?'<div class="storm-bolt storm-bolt-a"></div><div class="storm-bolt storm-bolt-b"></div><div class="shock-ring"></div>':'';
    const web=page==='zones'?'<svg class="intro-web" viewBox="0 0 800 600" aria-hidden="true"><path d="M0 0 Q400 500 800 0 M0 140 Q400 590 800 140 M400 0 Q280 300 0 600 M400 0 Q520 300 800 600"/></svg><div class="intro-swing-silhouette">SPIDER<br><i>ZONE</i></div><div class="skyline"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>':'';
    const duo=page==='home'?'<div class="intro-duo"><i>JASON</i><b>&</b><i>LUCIA</i></div>':'';
    const sceneImage=copy[3];
    const atmosphere=page==='home'?'':'<div class="intro-atmosphere"></div>';
    const footage=page==='games'
      ? '<div class="intro-footage intro-f1-footage"><video class="intro-f1-video" autoplay muted loop playsinline preload="auto" poster="images/f1-25.jpg"><source src="videos/f1-car-intro.mp4" type="video/mp4"></video></div>'
      : page==='esports'
      ? '<div class="intro-footage intro-esports-footage"><video class="intro-esports-video" autoplay muted loop playsinline preload="metadata" poster="images/watch-crowd-4.webp"><source src="videos/esports-lan-intro.mp4" type="video/mp4"></video><iframe class="intro-esports-youtube" title="Indian esports LAN event footage" src="https://www.youtube-nocookie.com/embed/bsVF9BV_Zd0?autoplay=1&amp;mute=1&amp;controls=0&amp;loop=1&amp;playlist=bsVF9BV_Zd0&amp;playsinline=1&amp;modestbranding=1&amp;rel=0&amp;iv_load_policy=3&amp;disablekb=1" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" tabindex="-1"></iframe></div>'
      : page==='home'
        ? '<div class="intro-footage intro-home-footage"><img class="intro-backdrop" src="'+sceneImage+'" alt="" aria-hidden="true"><img class="intro-poster" src="'+sceneImage+'" alt="" aria-hidden="true"></div>'
        : '<div class="intro-footage"><img class="intro-poster" src="'+sceneImage+'" alt="" aria-hidden="true"></div>';
    const audioControl=page==='games'?'<button class="intro-audio-toggle" type="button" aria-pressed="false">Enable engine audio</button>':'';
    const countdown=page==='home'?'<div class="intro-countdown"><span>LEONIDA SIGNAL / LOCK-ON</span><b>00D : 00H : 00M : 09S</b></div>':'';
    overlay.innerHTML=`${footage}${atmosphere}${electric}${web}<div class="intro-frame"><span>${copy[2]}</span><span>APECITY // ${page.toUpperCase()}</span></div><div class="intro-core"><p class="intro-kicker">${copy[1]}</p><h2>${copy[0]}</h2>${duo}${names}${lights}${audioControl}${countdown}<div class="intro-progress"><i></i></div><small class="intro-status">APECITY OS · ${copy[2]}</small></div><button class="intro-skip" type="button">Skip intro <span>↗</span></button>`;
    document.body.append(overlay); const duration=reduceMotion?2200:(introTimes[page]||7800), started=performance.now(); let raf=0, closed=false;
    const raceVideo=$('.intro-f1-video',overlay), audioToggle=$('.intro-audio-toggle',overlay), homeImages=$$('.page-intro-home .intro-home-footage img',overlay);
    homeImages.forEach(img=>img.addEventListener('error',()=>{if(img.dataset.fallback)return;img.dataset.fallback='used';img.src='images/gta-vi.jpg';}));
    let engineSound=null;
    const stopEngineSound=()=>{if(!engineSound)return;const sound=engineSound;engineSound=null;const now=sound.context.currentTime;sound.gain.gain.cancelScheduledValues(now);sound.gain.gain.setTargetAtTime(0,now,.08);setTimeout(()=>{try{sound.engine.stop();sound.lfo.stop();sound.context.close()}catch{}},350);};
    const startEngineSound=async()=>{const AudioContextClass=window.AudioContext||window.webkitAudioContext;if(!AudioContextClass){raceVideo.muted=false;await raceVideo.play();return false;}const context=new AudioContextClass(),gain=context.createGain(),filter=context.createBiquadFilter(),engine=context.createOscillator(),lfo=context.createOscillator(),lfoDepth=context.createGain();filter.type='lowpass';filter.frequency.value=260;filter.Q.value=.7;gain.gain.value=0;engine.type='sawtooth';engine.frequency.value=68;lfo.type='sine';lfo.frequency.value=2.4;lfoDepth.gain.value=17;lfo.connect(lfoDepth);lfoDepth.connect(engine.frequency);engine.connect(filter);filter.connect(gain);gain.connect(context.destination);engine.start();lfo.start();engineSound={context,gain,engine,lfo};await context.resume();gain.gain.setTargetAtTime(.075,context.currentTime,.18);return true;};
    audioToggle?.addEventListener('click',async()=>{if(!raceVideo)return;if(audioToggle.getAttribute('aria-pressed')==='true'){stopEngineSound();raceVideo.muted=true;audioToggle.textContent='Enable engine audio';audioToggle.setAttribute('aria-pressed','false');return;}try{await startEngineSound();raceVideo.volume=.24;raceVideo.muted=false;audioToggle.textContent='Engine audio on · tap to mute';audioToggle.setAttribute('aria-pressed','true');}catch{raceVideo.muted=false;try{await raceVideo.play();audioToggle.textContent='Engine audio on · tap to mute';audioToggle.setAttribute('aria-pressed','true');}catch{audioToggle.textContent='Audio unavailable';}}});
    const finish=()=>{if(closed)return;closed=true;raceVideo?.pause();stopEngineSound();cancelAnimationFrame(raf);overlay.classList.add('intro-out');setTimeout(()=>overlay.remove(),720);};
    const tick=now=>{if(closed)return;const elapsed=now-started,remaining=Math.max(0,duration-elapsed);overlay.style.setProperty('--boot-progress',`${Math.min(100,elapsed/duration*100)}%`);const clock=$('.intro-countdown b',overlay);if(clock){const total=Math.ceil(remaining/1000),days=Math.floor(total/86400),hours=Math.floor(total/3600)%24,minutes=Math.floor(total/60)%60,seconds=total%60;clock.textContent=`${String(days).padStart(2,'0')}D : ${String(hours).padStart(2,'0')}H : ${String(minutes).padStart(2,'0')}M : ${String(seconds).padStart(2,'0')}S`;}if(elapsed>=duration)finish();else raf=requestAnimationFrame(tick);};
    overlay.querySelector('.intro-skip')?.addEventListener('click',finish,{once:true});raf=requestAnimationFrame(tick);
  };
  runPageIntro(document.body.dataset.page||'home');

  // The ApeCity logo is also the menu button, including on touch screens.
  const header = $('.site-head'), nav = $('.nav');
  const setMenu = open => { header?.classList.toggle('menu-open', open); $$('.logo-menu-toggle,.menu-btn').forEach(b => b.setAttribute('aria-expanded', String(open))); };
  $$('.logo-menu-toggle,.menu-btn').forEach(b => b.addEventListener('click', () => setMenu(!header?.classList.contains('menu-open'))));
  $$('.nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', e => { if (header?.classList.contains('menu-open') && !e.target.closest('.site-head')) setMenu(false); });

  // Light mode is optional and remembered; the site always starts in dark mode.
  const headInner=$('.head-inner'), themeButton=document.createElement('button');
  themeButton.type='button';themeButton.className='theme-toggle';themeButton.setAttribute('aria-label','Switch to light mode');
  headInner?.append(themeButton);
  const applyTheme=theme=>{const light=theme==='light';document.body.classList.toggle('theme-light',light);themeButton.textContent=light?'☾ Dark':'☼ Light';themeButton.setAttribute('aria-pressed',String(light));themeButton.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');};
  applyTheme(readStore(localStorage,'apecity-theme')||'dark');
  themeButton.addEventListener('click',()=>{const next=document.body.classList.contains('theme-light')?'dark':'light';writeStore(localStorage,'apecity-theme',next);applyTheme(next);});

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
  // Turn every embedded YouTube clip (except the full-screen hero) into a muted
  // scroll reel so F1 and the other trailers start automatically when visible.
  const videoPosters={'valIy6nTP80':'images/pc-arena.jpg','icy-lhqJhMQ':'images/gta-vi.jpg','VQRLujxTm3c':'images/gta-vi.jpg','bzyMLoSwYvk':'images/wukong.jpg','smwFJlL9wCU':'images/f1-25.jpg','F5qEtdVtsvo':'images/valorant-cinematic.jpg','0GE8YCIQF2M':'images/fc27.jpg'};
  $$('iframe[src*="youtube-nocookie.com/embed/"]').filter(frame=>!frame.closest('.hero-media')).forEach(frame=>{
    const source=new URL(frame.src),match=source.pathname.match(/\/embed\/([^/]+)/),id=match?.[1];if(!id)return;
    const reel=document.createElement('div');reel.className='autoplay-reel video-reel';reel.dataset.youtube=id;reel.dataset.label=frame.title||'Game artwork';reel.dataset.poster=videoPosters[id]||'images/arena-orange.jpg';
    const poster=document.createElement('img');poster.src=reel.dataset.poster;poster.alt=`${frame.title||'Game artwork'} preview`;poster.loading='lazy';reel.append(poster);
    const mark=document.createElement('span');mark.className='play-mark';mark.textContent='▶';reel.append(mark);frame.replaceWith(reel);
  });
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
    ['WATCH PARTY','One room.<br>One final.','ApeCity hosts community viewing around major esports moments. Follow official channels for the next announced screening.','images/watch-crowd-2.webp','Events','71%'],
    ['CHUG & CHOW','Reset.<br>Refuel.','The in-house café brings snacks, meals and drinks into the same visit. Menu items and current prices can change.','images/cafe-food.jpg','Café','68%']
  ];
  let zoneIndex = 0;
  const showZone = index => {
    zoneIndex = (index + zones.length) % zones.length; const [label,title,copy,image,spec,fill] = zones[zoneIndex];
    const img = $('.floor-photo img'), n = $('.floor-number'), tag = $('.floor-tag'), h = $('.floor-title'), p = $('.floor-copy'), vals = $$('.spec-row b'), bars = $$('.spec-row u');
    if (img) { img.classList.add('image-shift'); setTimeout(() => { img.src = image; img.alt = `${label} at ApeCity`; img.style.objectPosition = label === 'WATCH PARTY' ? 'center 64%' : ''; img.classList.remove('image-shift'); }, 140); }
    if (n) n.textContent = String(zoneIndex + 1).padStart(2,'0'); if (tag) tag.textContent = `${String(zoneIndex + 1).padStart(2,'0')} / ${label}`; if (h) h.innerHTML = title; if (p) p.textContent = copy; if (vals[0]) vals[0].textContent = spec; if (vals[1]) vals[1].textContent = zoneIndex < 2 ? 'Ask' : zoneIndex === 4 ? 'Check' : '10—03'; if (bars[0]) bars[0].style.setProperty('--fill', fill); if (bars[1]) bars[1].style.setProperty('--fill', `${Math.max(35, parseInt(fill) - 10)}%`);
    $$('.floor-dot').forEach((d,i) => d.classList.toggle('active', i === zoneIndex));
  };
  document.addEventListener('click', event => { const button=event.target.closest('.floor-dot'); if(button) showZone(Number(button.dataset.zone || $$('.floor-dot').indexOf(button))); });
  document.addEventListener('click', event => { const button=event.target.closest('.floor-tab'); if(!button)return;
    $$('.floor-tab').forEach(tab => { const on = tab === button; tab.classList.toggle('active', on); tab.setAttribute('aria-selected', String(on)); });
    showZone(button.dataset.floor === 'play' ? 0 : 4);
  });

  // Keep one Spotify controller alive while page content changes. The site's own
  // Play button handles the delayed-player case, so nobody has to hunt for Spotify.
  const tracks = [
    { uri:'spotify:track:3B4cjvGlPvyBLNG3AzEgkZ', label:'Don Toliver — E85' },
    { uri:'spotify:track:4HCOHRCSQelz2GPX8iTamO', label:'Justice & Tame Impala — Flower in a Hurricane' },
    { uri:'spotify:track:2dpRGNlaK0mmPhCDBdN3s4', label:'Don Toliver & Doja Cat — Lose My Mind' },
    { uri:'spotify:track:57GsLpRtEtrzcPGPop20rS', label:'Drake — What Did I Miss?' }
  ];
  const musicButton=$('.music-control'),dock=$('.music-dock'),mini=$('.music-mini'),list=$('.music-tracklist'),mount=$('#spotify-player');
  let player,playerReady=false,pendingTrack=null,playing=false,apiRequested=false,playbackTimer;
  const status=$('.music-status');
  const playButton=document.createElement('button');
  playButton.type='button';playButton.className='music-play';playButton.textContent='Choose a track';playButton.disabled=true;
  if(dock&&mount){dock.insertBefore(list,mount);dock.insertBefore(playButton,mount);}
  const setMusicDrawer=open=>{dock?.classList.toggle('open',open);dock?.setAttribute('aria-hidden',String(!open));musicButton?.setAttribute('aria-expanded',String(open));};
  const ensureSpotify=()=>{if(apiRequested||player||!mount)return;apiRequested=true;const api=document.createElement('script');api.src='https://open.spotify.com/embed/iframe-api/v1';api.async=true;api.onerror=()=>{apiRequested=false;if(status)status.textContent='Spotify did not load. Check your connection and try again.';playButton.disabled=true;playButton.textContent='Spotify unavailable';};document.head.append(api);};
  const loadSelectedTrack=track=>{if(!playerReady||!track)return;player.loadEntity(track.uri,false,track.startAt||0);};
  const playSelectedTrack=()=>{
    if(!pendingTrack){if(status)status.textContent='Choose a track first.';return;}
    if(!playerReady){if(status)status.textContent='Player is still loading. This button will be ready here.';ensureSpotify();return;}
    try{loadSelectedTrack(pendingTrack);player.play();if(status)status.textContent='Starting '+pendingTrack.label+'…';}
    catch{try{player.resume();}catch{}if(status)status.textContent='Tap Play in the Spotify player below if playback does not start.';}
  };
  const stopMusic=()=>{clearTimeout(playbackTimer);player?.pause();playing=false;pendingTrack=null;playButton.disabled=true;playButton.textContent='Choose a track';mini?.setAttribute('hidden','');mini?.classList.remove('playing');musicButton?.classList.remove('is-playing');if(musicButton){musicButton.hidden=false;musicButton.setAttribute('aria-label','Open music controls');}setMusicDrawer(false);if(status)status.textContent='Music stopped.';};
  const selectTrack=track=>{
    pendingTrack=track;playing=false;musicButton?.classList.remove('is-playing');setMusicDrawer(true);mini?.setAttribute('hidden','');mini?.classList.remove('playing');
    if(musicButton){musicButton.hidden=false;musicButton.setAttribute('aria-label','Open music controls');}
    if($('.now-playing'))$('.now-playing').textContent=track.label;
    playButton.disabled=!playerReady;playButton.textContent=playerReady?'Play selected track':'Preparing player…';
    if(status)status.textContent=playerReady?'Starting '+track.label+'…':'Preparing '+track.label+'…';
    ensureSpotify();
    if(playerReady)playSelectedTrack();
    clearTimeout(playbackTimer);
    playbackTimer=setTimeout(()=>{if(pendingTrack===track&&!playing){playButton.disabled=!playerReady;playButton.textContent='Tap to play here';if(status)status.textContent=playerReady?'If it did not start, tap the Play button here.':'Player is loading. Tap Play here as soon as it is ready.';}},1800);
  };
  if(list)tracks.forEach((track,index)=>{const b=document.createElement('button');b.type='button';b.innerHTML='<span>0'+(index+1)+'</span>'+track.label+'<i>PLAY ↗</i>';b.addEventListener('click',()=>selectTrack(track));list.append(b);});
  playButton.addEventListener('click',playSelectedTrack);
  musicButton?.addEventListener('click',()=>{const opening=!dock?.classList.contains('open');setMusicDrawer(opening);if(opening){ensureSpotify();if(status&&!pendingTrack)status.textContent='Choose a track to start.';}});
  $('.music-close')?.addEventListener('click',stopMusic);$('.music-stop')?.addEventListener('click',stopMusic);$('.music-change')?.addEventListener('click',()=>{mini?.setAttribute('hidden','');setMusicDrawer(true);ensureSpotify();});
  window.onSpotifyIframeApiReady=api=>{if(!mount)return;api.createController(mount,{uri:tracks[0].uri,width:'100%',height:'80'},controller=>{
    player=controller;
    player.addListener('ready',()=>{playerReady=true;if(pendingTrack){loadSelectedTrack(pendingTrack);playButton.disabled=false;playButton.textContent='Tap to play here';if(status)status.textContent='Player ready. Tap Play here if your track has not started.';}else{playButton.disabled=true;playButton.textContent='Choose a track';}});
    player.addListener('playback_started',()=>{clearTimeout(playbackTimer);playing=true;setMusicDrawer(false);mini?.setAttribute('hidden','');musicButton?.classList.add('is-playing');if(musicButton){musicButton.hidden=false;musicButton.setAttribute('aria-label','Music is playing. Open controls to change track or stop.');}if($('.now-playing'))$('.now-playing').textContent=pendingTrack?.label||'Music playing';if(status)status.textContent='Playing: '+(pendingTrack?.label||'selected track');});
    player.addListener('playback_paused',()=>{playing=false;musicButton?.classList.remove('is-playing');if(musicButton){musicButton.hidden=false;musicButton.setAttribute('aria-label','Open music controls');}if(pendingTrack){playButton.disabled=false;playButton.textContent='Resume music';if(status)status.textContent='Paused. Tap Resume music to continue.';}});
  });};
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
  const destinations=[['Home','index.html'],['Arena zones','zones.html'],['Games and trailers','games.html'],['Esports & player stories','esports.html'],['Chug & Chow café','cafe.html'],['Gallery','gallery.html'],['Visit ApeCity','contact.html'],['GTA VI showcase','#universes'],['Price guide','#price-guide'],['Arena selector','#arena'],['Watch parties','gallery.html#watch-parties']];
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
      const response=await fetch(url,{cache:'no-store',headers:{'X-Requested-With':'ApeCity'} }); if(!response.ok)throw new Error('Page unavailable');
      const markup=await response.text(), parsed=new DOMParser().parseFromString(markup,'text/html');
      const nextMain=$('#main',parsed), nextFooter=$('.footer',parsed), currentMain=$('#main'), currentFooter=$('.footer');
      if(!nextMain||!currentMain)throw new Error('Missing page content');
      currentMain.replaceWith(nextMain); if(nextFooter&&currentFooter)currentFooter.replaceWith(nextFooter);
      document.title=parsed.title||document.title; document.body.dataset.page=parsed.body.dataset.page||'page';
      runPageIntro(document.body.dataset.page);
      const path=new URL(url,location.href).pathname.split('/').pop(); $$('.nav a').forEach(a=>{const selected=new URL(a.href,location.href).pathname.split('/').pop()===path; if(selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
      history.pushState({},'',url); scrollTo({top:0,behavior:reduceMotion?'instant':'smooth'}); setMenu(false);
      if($('.universe-shell')){renderWorld('gta');startWorldCycle();}
      $$('iframe[src*="youtube-nocookie.com/embed/"]',nextMain).filter(frame=>!frame.closest('.hero-media')).forEach(frame=>{const u=new URL(frame.src),id=u.pathname.match(/\/embed\/([^/]+)/)?.[1];if(!id)return;const reel=document.createElement('div');reel.className='autoplay-reel video-reel';reel.dataset.youtube=id;reel.dataset.label=frame.title||'Game artwork';reel.dataset.poster=videoPosters[id]||'images/arena-orange.jpg';const img=document.createElement('img');img.src=reel.dataset.poster;img.alt=`${reel.dataset.label} preview`;img.loading='lazy';reel.append(img);frame.replaceWith(reel);});
      $$('[data-youtube]',nextMain).forEach(reel=>{const poster=$('img',reel);if(poster)reel.dataset.poster=poster.getAttribute('src');reelObserver?.observe(reel);});
      observeReveals();
      $$('.btn').forEach(button=>button.addEventListener('pointermove',e=>{if(reduceMotion||matchMedia('(pointer: coarse)').matches)return;const r=button.getBoundingClientRect();button.style.setProperty('--pull-x',`${(e.clientX-r.left-r.width/2)*.045}px`);button.style.setProperty('--pull-y',`${(e.clientY-r.top-r.height/2)*.045}px`);}));
    }catch(error){location.href=url;return;}
    setTimeout(()=>{curtain?.classList.remove('go');pageBusy=false;},reduceMotion?0:500);
  };
  document.addEventListener('click',event=>{const a=event.target.closest('a[href]');if(!a||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||a.target||a.hasAttribute('download'))return;const u=new URL(a.href,location.href);if(u.origin!==location.origin||!u.pathname.endsWith('.html')||u.pathname===location.pathname&&u.hash)return;event.preventDefault();navigatePage(u.href);});
  addEventListener('popstate',()=>navigatePage(location.href));
})();
