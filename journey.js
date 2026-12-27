// ===== OUR JOURNEY =====
// The photos and text are in index.html, inside <section id="journey">.

(() => {
  const sec = document.getElementById("journey");
  if (!sec) return;
  sec.classList.remove("card");                 // keeps the extra.js card style off this section
  sec.querySelector(":scope > .vine")?.remove();

  const trail = sec.querySelector(".trail"), svg = trail.querySelector("svg");
  const dots = svg.querySelector(".dots"), line = svg.querySelector(".reveal-line"), heart = svg.querySelector(".heart");
  const stops = [...trail.querySelectorAll(".stop")];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let points = [], total = 0, reached = 0, waiting = false;

  // builds the path through every photo, however many there are
  function build() {
    const w = trail.clientWidth, h = trail.clientHeight;
    points = stops.map(s => {
      const t = s.querySelector("figure, .rings2");
      return [s.offsetLeft + t.offsetLeft + t.offsetWidth / 2, s.offsetTop + t.offsetTop + t.offsetHeight / 2];
    });
    let d = `M ${w / 2} 0`, prev = [w / 2, 0];
    points.forEach(([x, y]) => {
      const mid = (prev[1] + y) / 2;
      d += ` C ${prev[0]} ${mid}, ${x} ${mid}, ${x} ${y}`;
      prev = [x, y];
    });
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    const mask = svg.querySelector("mask");
    mask.setAttribute("x", 0); mask.setAttribute("y", 0);
    mask.setAttribute("width", w); mask.setAttribute("height", h);
    dots.setAttribute("d", d); line.setAttribute("d", d);
    total = line.getTotalLength();
    line.style.strokeDasharray = `${total} ${total}`;
    draw();
  }

  // the path follows the guest's scrolling
  function draw() {
    waiting = false;
    if (!total) return;
    const target = still ? Infinity : innerHeight * 0.72 - trail.getBoundingClientRect().top;
    reached = Math.max(reached, target);          // stays drawn when scrolling back up
    let lo = 0, hi = total;
    for (let i = 0; i < 18; i++) {
      const mid = (lo + hi) / 2;
      line.getPointAtLength(mid).y < reached ? lo = mid : hi = mid;
    }
    const p = line.getPointAtLength(lo);
    line.style.strokeDashoffset = total - lo;
    heart.setAttribute("x", p.x); heart.setAttribute("y", p.y);
    heart.style.opacity = lo > 1 && lo < total - 1 ? 1 : 0;
    stops.forEach((s, i) => { if (reached >= points[i][1] - 110) s.classList.add("show"); });
  }

  addEventListener("scroll", () => { if (!waiting) { waiting = true; requestAnimationFrame(draw); } }, { passive: true });
  new ResizeObserver(build).observe(trail);

  // title and flowers start when the section comes into view
  new IntersectionObserver((list, o) => list.forEach(e => {
    if (e.isIntersecting) { sec.classList.add("go"); o.disconnect(); }
  }), { rootMargin: "0px 0px -30% 0px" }).observe(sec.querySelector("header"));
})();
