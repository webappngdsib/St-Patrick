(() => {
  const hero = document.querySelector(".hero");
  const button = document.querySelector(".portrait-motion-toggle");
  if (!hero || !button) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const video = hero.querySelector(".portrait-video");
  if (video) {
    video.muted = true;
    video.addEventListener("playing", () => hero.classList.add("portrait-video-ready"));
    video.addEventListener("error", () => hero.classList.remove("portrait-video-ready"));
  }
  let paused = false;
  let visible = true;
  function refresh() {
    hero.classList.toggle("portrait-enhanced", !reduced.matches);
    hero.classList.toggle("portrait-paused", paused || !visible || document.hidden);
    button.hidden = reduced.matches;
    if (video) {
      if (paused || !visible || document.hidden || reduced.matches) video.pause();
      else video.play().catch(() => { hero.classList.remove("portrait-video-ready"); });
    }
    button.setAttribute("aria-pressed", String(paused));
    const greek = document.documentElement.lang.startsWith("el");
    button.textContent = greek
      ? (paused ? "Συνέχιση κίνησης" : "Παύση κίνησης")
      : (paused ? "Resume animation" : "Pause animation");
  }
  button.addEventListener("click", () => { paused = !paused; refresh(); });
  document.addEventListener("visibilitychange", refresh);
  reduced.addEventListener("change", refresh);
  new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; refresh(); }, { threshold: 0 }).observe(hero);
  }
  refresh();
})();
