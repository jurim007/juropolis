(() => {
  "use strict";

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasIO = "IntersectionObserver" in window;

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // tmux clock, local time.
  const clock = document.getElementById("clock");
  if (clock) {
    const tick = () => {
      const d = new Date();
      clock.textContent = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    };
    tick();
    setInterval(tick, 15000);
  }

  // Type out shell commands as they scroll into view.
  const cmds = [...document.querySelectorAll(".cmd[data-type]")];
  const type = (el) => {
    if (el.dataset.started) return;
    el.dataset.started = "1";
    const text = el.textContent;
    el.textContent = "";
    el.classList.add("is-typing");
    let i = 0;
    const step = () => {
      el.textContent = text.slice(0, ++i);
      if (i < text.length) {
        setTimeout(step, 26 + Math.random() * 40);
      } else {
        setTimeout(() => { el.classList.remove("is-typing"); el.classList.add("is-typed"); }, 260);
      }
    };
    setTimeout(step, 140);
  };
  if (reduced || !hasIO) {
    cmds.forEach((el) => el.classList.add("is-typed"));
  } else {
    const typeIo = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        type(e.target);
        typeIo.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    cmds.forEach((el) => typeIo.observe(el));
  }

  // Reveal on scroll, staggering siblings that enter together.
  const reveals = document.querySelectorAll(".reveal");
  if (hasIO && !reduced) {
    const io = new IntersectionObserver((entries) => {
      let i = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.style.setProperty("--stagger", `${i++ * 80}ms`);
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  // Highlight the tmux window for the section in view.
  const wins = [...document.querySelectorAll(".tmux a[data-win]")];
  const sections = wins.map((a) => document.getElementById(a.dataset.win)).filter(Boolean);
  const setActive = (id) => wins.forEach((a) => a.classList.toggle("is-active", a.dataset.win === id));
  setActive("home");
  if (hasIO && sections.length) {
    const navIo = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach((s) => navIo.observe(s));
  }

  if (reduced) return;

  // Spotlight border follows the cursor.
  if (finePointer) {
    document.querySelectorAll(".spot").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  // Phones drift at different speeds as the app window scrolls past.
  const phones = document.querySelectorAll(".phone[data-depth]");
  if (phones.length) {
    const card = phones[0].closest(".app");
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = card.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      const p = (r.top + r.height / 2 - vh / 2) / vh;
      phones.forEach((ph) => {
        ph.style.transform = `translate3d(0, ${p * 56 * parseFloat(ph.dataset.depth)}px, 0)`;
      });
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }
})();
