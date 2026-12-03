// Sweeper Keeper landing page: top bar, on-screen-only loops, reveals and the screenshot lightbox.
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const bar = document.getElementById("topbar");
  const onScroll = () => bar.classList.toggle("solid", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Muted loops play only while on screen, and never with reduced motion (the poster stays).
  const loops = [...document.querySelectorAll("video[data-loop]")];
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const v = e.target;
        if (e.isIntersecting) {
          if (v.preload === "none") v.preload = "auto";
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      }
    }, { threshold: 0.25 });
    loops.forEach((v) => io.observe(v));
  }

  const reveals = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("in"));
  } else {
    const ro = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); }
    }, { threshold: 0.15 });
    reveals.forEach((el) => ro.observe(el));
  }

  // Screenshots open full size in a dialog; Escape, the button or a click outside closes it.
  const box = document.getElementById("lightbox");
  if (box && box.showModal) {
    const img = box.querySelector("img");
    const cap = box.querySelector("p");
    document.querySelectorAll("#stills button").forEach((b) => b.addEventListener("click", () => {
      const thumb = b.querySelector("img");
      img.src = b.dataset.full;
      img.alt = thumb.alt;
      cap.textContent = thumb.alt;
      box.showModal();
    }));
    box.querySelector("[data-close]").addEventListener("click", () => box.close());
    box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
  }
})();
