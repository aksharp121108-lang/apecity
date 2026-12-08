// A bit of JavaScript for the finishing touches. The layout and most animation are plain CSS.
document.documentElement.classList.remove("no-js");
const fine = window.matchMedia("(hover: hover)").matches;
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const boot = document.querySelector(".boot");
const bootSkip = document.querySelector(".boot-skip");
if (boot && bootSkip) {
  bootSkip.addEventListener("click", () => boot.classList.add("is-done"));
  if (calm) boot.classList.add("is-done");
}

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
