// A bit of JavaScript for the finishing touches. The layout and most animation are plain CSS.
document.documentElement.classList.remove("no-js");
const fileName = location.pathname.split("/").pop().replace(".html", "");
const pageName = !fileName || fileName === "index" ? "home" : fileName;
document.body.dataset.page = pageName;
const fine = window.matchMedia("(hover: hover)").matches;
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Page-specific cinematic entry. Each page appears once per tab session.
const introTitles = { home: "ENTER APECITY", about: "MEET THE ARENA", zones: "CHOOSE YOUR ZONE", games: "LOAD YOUR NEXT GAME", cafe: "RESET & REFUEL", gallery: "ARENA / IN MOTION", contact: "FIND YOUR WAY IN" };
if (pageName !== "home" && !calm && !sessionStorage.getItem(`apecity-intro-${pageName}`)) {
  sessionStorage.setItem(`apecity-intro-${pageName}`, "seen");
  const intro = document.createElement("div");
  intro.className = `page-intro intro-${pageName}`;
  intro.setAttribute("role", "status");
  intro.innerHTML = `<div class="intro-mark"><span>APECITY</span><i></i><small>${introTitles[pageName] || "WELCOME TO APECITY"}</small><button type="button" class="intro-skip">Skip intro</button></div>`;
  document.body.prepend(intro);
  const leave = () => intro.classList.add("is-done");
  intro.querySelector(".intro-skip").addEventListener("click", leave);
  setTimeout(leave, 1150);
}

// A brief curtain wipe links the static pages without blocking modified clicks.
if (!calm) document.querySelectorAll('a[href$=".html"]').forEach((link) => link.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target) return;
  const destination = new URL(link.href, location.href);
  if (destination.origin !== location.origin || destination.pathname === location.pathname) return;
  event.preventDefault();
  const curtain = document.createElement("div"); curtain.className = "page-curtain"; document.body.append(curtain);
  setTimeout(() => location.assign(destination.href), 430);
}));

// Keep an ApeCity venue film available on each information page; Games has its own trailer.
if (!document.querySelector("[data-arena-video]") && !["home", "games"].includes(pageName)) {
  const existingTour = document.querySelector('iframe[src*="valIy6nTP80"]');
  if (existingTour) {
    existingTour.dataset.arenaVideo = "";
    existingTour.src = "https://www.youtube.com/embed/valIy6nTP80?autoplay=1&mute=1&loop=1&playlist=valIy6nTP80&controls=1&rel=0";
  }
  else {
    const film = document.createElement("section"); film.className = "arena-film";
    film.innerHTML = `<div class="wrap grid g2" style="align-items:center"><div><p class="num">APECITY / IN MOTION</p><h2>See the <em>arena</em></h2><p class="sub">A published Orangutan TV walkthrough of the ApeCity gaming floor and venue.</p></div><div class="media-frame"><iframe data-arena-video title="ApeCity esports arena tour by Orangutan TV" loading="lazy" src="https://www.youtube.com/embed/valIy6nTP80?autoplay=1&amp;mute=1&amp;loop=1&amp;playlist=valIy6nTP80&amp;controls=1&amp;rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div></div>`;
    const footer = document.querySelector(".site-foot"); if (footer) footer.before(film);
  }
}
const tourFrame = document.querySelector("[data-arena-video]");
if (tourFrame && !document.querySelector("[data-video-toggle]")) {
  const control = document.createElement("button"); control.type = "button"; control.className = "video-toggle"; control.dataset.videoToggle = ""; control.setAttribute("aria-pressed", "true"); control.textContent = "Pause arena film"; document.body.append(control);
}

document.querySelectorAll("[data-play-song]").forEach((button) => button.addEventListener("click", () => {
  const player = document.querySelector("[data-song-player]");
  if (!player) return;
  player.innerHTML = `<iframe title="GTA VI Justice and Tame Impala official trailer track" src="${button.dataset.playSong}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  player.hidden = false;
  button.textContent = "Track playing - use player controls to pause";
}));

document.querySelectorAll("[data-video-toggle]").forEach((button) => button.addEventListener("click", () => {
  const frame = document.querySelector("[data-arena-video]");
  const localVideo = document.querySelector(".vid-bg video");
  const paused = button.getAttribute("aria-pressed") === "false";
  if (localVideo) { if (paused) localVideo.play().catch(() => {}); else localVideo.pause(); }
  if (frame) frame.src = paused
    ? "https://www.youtube.com/embed/valIy6nTP80?autoplay=1&mute=1&loop=1&playlist=valIy6nTP80&controls=1&rel=0"
    : "https://www.youtube.com/embed/valIy6nTP80?controls=1&rel=0";
  button.setAttribute("aria-pressed", String(paused));
  button.textContent = paused ? "Pause arena film" : "Play arena film";
}));

// Browser-synthesized UI ticks; off by default and no external sound files.
const sfx = document.createElement("button");
sfx.type = "button"; sfx.className = "sfx-toggle"; sfx.textContent = "UI sound: off"; sfx.setAttribute("aria-pressed", "false");
document.body.append(sfx);
let audioContext; let soundOn = false;
sfx.addEventListener("click", () => { soundOn = !soundOn; sfx.textContent = `UI sound: ${soundOn ? "on" : "off"}`; sfx.setAttribute("aria-pressed", String(soundOn)); if (soundOn && !audioContext) { const AudioCtor = window.AudioContext || window.webkitAudioContext; if (AudioCtor) audioContext = new AudioCtor(); } });
document.querySelectorAll("a,button").forEach((control) => control.addEventListener("click", () => {
  if (!soundOn || !audioContext) return;
  const osc = audioContext.createOscillator(); const gain = audioContext.createGain();
  osc.type = "sine"; osc.frequency.value = 640; gain.gain.setValueAtTime(.035, audioContext.currentTime); gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + .07);
  osc.connect(gain); gain.connect(audioContext.destination); osc.start(); osc.stop(audioContext.currentTime + .07);
}));

const boot = document.querySelector(".boot");
const bootSkip = document.querySelector(".boot-skip");
if (boot && bootSkip) {
  const finishBoot = () => { boot.classList.add("is-done"); sessionStorage.setItem("apecity-intro-home", "seen"); };
  bootSkip.addEventListener("click", finishBoot);
  if (calm || sessionStorage.getItem("apecity-intro-home")) finishBoot();
  else setTimeout(finishBoot, 2100);
}

// The official trailer audio is loaded only after the visitor asks for it.
const musicToggle = document.createElement("button");
musicToggle.type = "button"; musicToggle.className = "music-toggle"; musicToggle.textContent = "♫ Play game music";
musicToggle.setAttribute("aria-expanded", "false"); musicToggle.setAttribute("aria-controls", "apecity-music-tray");
const musicTray = document.createElement("aside"); musicTray.id = "apecity-music-tray"; musicTray.className = "music-tray"; musicTray.hidden = true;
musicTray.setAttribute("aria-label", "Game music player");
musicTray.innerHTML = `<div class="music-tray-head"><span>GTA VI / JUSTICE × TAME IMPALA</span><button type="button" class="music-close" aria-label="Close music player">×</button></div><div class="media-frame"><iframe title="Official GTA VI trailer with Justice and Tame Impala track" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div><p class="note">Official trailer audio · playback begins after your click.</p>`;
document.body.append(musicTray, musicToggle);
musicToggle.addEventListener("click", () => {
  const opening = musicTray.hidden; musicTray.hidden = !opening; musicToggle.setAttribute("aria-expanded", String(opening));
  musicTray.querySelector("iframe").src = opening ? "https://www.youtube.com/embed/icy-lhqJhMQ?autoplay=1&mute=0&controls=1&rel=0" : "about:blank";
});
musicTray.querySelector(".music-close").addEventListener("click", () => { musicTray.hidden = true; musicToggle.setAttribute("aria-expanded", "false"); musicTray.querySelector("iframe").src = "about:blank"; });

// mobile menu
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");
  }));
  addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Open menu");
    }
  });
}

// if images/logo.png exists, show it next to the name
const brand = document.querySelector(".brand");
if (brand) {
  const logo = new Image();
  logo.alt = "";
  logo.onload = () => brand.prepend(logo);
  logo.src = "images/logo.png";
}

// blocks fade in as they scroll into view
const rises = document.querySelectorAll(".rise");
if ("IntersectionObserver" in window) {
  const seen = new IntersectionObserver((items) => {
    items.forEach((it) => {
      if (it.isIntersecting) { it.target.classList.add("in"); seen.unobserve(it.target); }
    });
  }, { threshold: 0.12 });
  rises.forEach((el) => seen.observe(el));
} else {
  rises.forEach((el) => el.classList.add("in"));
}

// count-up numbers
document.querySelectorAll("[data-count]").forEach((el) => {
  const end = Number(el.dataset.count);
  if (calm || !("IntersectionObserver" in window)) {
    el.textContent = end;
    return;
  }
  const watcher = new IntersectionObserver((items) => {
    if (!items[0].isIntersecting) return;
    watcher.disconnect();
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / 1300, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
  watcher.observe(el);
});

// scroll progress bar and a slow drift on the characters
const bar = document.querySelector(".progress");
const drifters = document.querySelectorAll("[data-speed]");
let ticking = false;
const onScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar && max > 0) bar.style.width = (scrollY / max) * 100 + "%";
    if (!calm) drifters.forEach((el) => { el.style.translate = "0 " + (-scrollY * Number(el.dataset.speed)) + "px"; });
    ticking = false;
  });
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

if (fine && !calm) {
  // soft light that follows the cursor
  const glow = document.querySelector(".glow");
  if (glow) {
    addEventListener("mousemove", (e) => {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
      glow.classList.add("on");
    });
  }

  // cards tilt toward the cursor
  document.querySelectorAll(".tilt").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = "perspective(700px) rotateY(" + x * 9 + "deg) rotateX(" + -y * 9 + "deg) translateY(-4px)";
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });

  // buttons lean toward the cursor
  document.querySelectorAll(".magnet").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * 0.18 + "px," + (e.clientY - r.top - r.height / 2) * 0.28 + "px)";
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });
}

// Zone selector: route the choice to its matching card and show practical guidance.
const zoneNotes = {
  pc: ["PC ARENA / 31 SYSTEMS", "Pick a station for a solo session, bring friends for a team match, or check with the venue about current games and rates."],
  console: ["PLAYSTATION / 9 CONSOLES", "Console play suits a quick head-to-head or a private group session in The Nest or The Pod."],
  racing: ["SIM RACING / TAKE THE WHEEL", "Try the dedicated simulator. Ask the venue about session duration and current charges."],
  watch: ["WATCH PARTY / LIVE SCREENINGS", "A shared screen and a room full of fans make tournament days a group event. Follow ApeCity for upcoming screenings."],
  cafe: ["CHUG & CHOW / FOOD & DRINKS", "Take a break between matches. Menu choices and prices can change, so call ahead for today's details."]
};
const zoneResult = document.querySelector("[data-zone-result]");
document.querySelectorAll("[data-zone-choice]").forEach((button) => button.addEventListener("click", () => {
  const key = button.dataset.zoneChoice; const note = zoneNotes[key];
  document.querySelectorAll("[data-zone-choice]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
  document.querySelectorAll("[data-zone-card]").forEach((card) => card.classList.toggle("is-selected", card.dataset.zoneCard === key));
  if (zoneResult && note) zoneResult.innerHTML = `<b>${note[0]}</b><p>${note[1]}</p>`;
}));

// Copy the venue address with a visible confirmation.
const copyAddress = document.querySelector("[data-copy-address-button]");
if (copyAddress) copyAddress.addEventListener("click", async () => {
  const address = document.querySelector("[data-copy-address]")?.textContent.trim();
  try { await navigator.clipboard.writeText(address); copyAddress.textContent = "Copied!"; }
  catch { copyAddress.textContent = address || "Copy unavailable"; }
  setTimeout(() => { copyAddress.textContent = "Copy address"; }, 2200);
});

// Accessible photo lightbox with keyboard and button navigation.
const galleryPhotos = [...document.querySelectorAll(".gal figure.photo")];
if (galleryPhotos.length) {
  const lightbox = document.createElement("dialog"); lightbox.className = "gallery-lightbox";
  lightbox.innerHTML = `<button class="lightbox-close" type="button" aria-label="Close gallery">×</button><button class="lightbox-prev" type="button" aria-label="Previous image">←</button><figure><img alt=""><figcaption></figcaption></figure><button class="lightbox-next" type="button" aria-label="Next image">→</button>`;
  document.body.append(lightbox);
  let imageIndex = 0;
  const showImage = (index) => {
    imageIndex = (index + galleryPhotos.length) % galleryPhotos.length;
    const photo = galleryPhotos[imageIndex]; const url = getComputedStyle(photo).backgroundImage.match(/url\(["']?(.*?)["']?\)/)?.[1];
    const image = lightbox.querySelector("img"); image.src = url || ""; image.alt = photo.querySelector(".cap")?.textContent || "ApeCity gaming venue";
    lightbox.querySelector("figcaption").textContent = `${image.alt} · ${imageIndex + 1} / ${galleryPhotos.length}`;
  };
  galleryPhotos.forEach((photo, index) => {
    photo.tabIndex = 0; photo.setAttribute("role", "button"); photo.setAttribute("aria-label", `Open ${photo.querySelector(".cap")?.textContent || "ApeCity photo"}`);
    const open = () => { showImage(index); if (lightbox.showModal) lightbox.showModal(); else lightbox.setAttribute("open", ""); };
    photo.addEventListener("click", open); photo.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); } });
  });
  lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showImage(imageIndex - 1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => showImage(imageIndex + 1));
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) lightbox.close(); });
  lightbox.addEventListener("keydown", (event) => { if (event.key === "ArrowLeft") showImage(imageIndex - 1); if (event.key === "ArrowRight") showImage(imageIndex + 1); });
}
