// Vines and flowers that grow along the journey border as the guest scrolls
(() => {
  const sec = document.getElementById("journey");
  if (!sec) return;

  const style = document.createElement("style");
  style.textContent = `
    #journey{margin:20px 6px}
    #journey .bloom{display:none}
    .vframe{position:absolute;inset:0;pointer-events:none}
    .vine-side{position:absolute;top:0;width:48px;height:100%;overflow:visible}
    .vine-side.l{left:0}.vine-side.r{right:0;transform:scaleX(-1)}
    .stem{fill:none;stroke:#7d9672;stroke-linecap:round}
    .pop{scale:0;transition:scale .9s cubic-bezier(.3,1.6,.5,1)}
    .pop.grown{scale:1}
    .grown .sway{animation:breeze 3.5s ease-in-out infinite alternate}
    @keyframes breeze{from{rotate:-7deg}to{rotate:9deg}}
    .corner{position:absolute;width:150px;height:150px}
    .corner span{display:block;width:100%;height:100%;background:url(images/floral.svg) center/contain no-repeat;transform-origin:0 0;scale:0;opacity:0;rotate:-25deg;transition:scale 2s cubic-bezier(.3,1.4,.5,1),rotate 2s ease-out,opacity .6s}
    .corner.grown span{scale:1;rotate:0deg;opacity:1}
    .c1{top:0;left:0}
    .c2{top:0;right:0;transform:scaleX(-1)}
    .c3{bottom:0;left:0;transform:scaleY(-1)}
    .c4{bottom:0;right:0;transform:scale(-1)}
    @media (prefers-reduced-motion:reduce){.vframe *{transition:none!important;animation:none!important}}`;
  document.head.appendChild(style);

  const frame = document.createElement("div");
  frame.className = "vframe";
  sec.prepend(frame);

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let vines = [], built = 0, reached = 0, waiting = false;

  const corners = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("grown"); corners.unobserve(e.target); }
  }), { rootMargin: "0px 0px -12% 0px" });

  const wrap = (x, y, angle, size, delay, shape) =>
    `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size})"><g class="pop" data-y="${y}">` +
    `<g class="sway" style="animation-delay:-${delay}s">${shape}</g></g></g>`;
  const leaf = c => `<path d="M0 0C5-9 15-10 22-1C15 7 6 8 0 0Z" fill="${c}"/><path d="M1 0Q10-2 18-1" stroke="#f4f1e8" stroke-width=".7" fill="none"/>`;
  const bloom = c => [0, 72, 144, 216, 288].map(a => `<ellipse cy="-6" rx="4.5" ry="6" fill="${c}" transform="rotate(${a})"/>`).join("") + `<circle r="2.5" fill="#d8b35a"/>`;

  // a wavy stem with curls, leaves and small flowers
  function vine(h, phase) {
    const top = 100, end = h - 100;
    const wave = y => 17 + 9 * Math.sin(y / 47 + phase) + 4 * Math.sin(y / 19 + phase * 2);
    let d = `M${wave(top)} ${top}`, extra = "";
    for (let y = top + 8; y <= end; y += 8) d += ` L${wave(y).toFixed(1)} ${y}`;
    for (let y = top + 14, i = 0; y < end; y += 27, i++) {
      const x = +wave(y).toFixed(1), out = i % 2 ? 1 : -1;
      const angle = (out > 0 ? 25 : 155) + Math.round(22 * Math.sin(i * 2.3 + phase));
      extra += wrap(x, y, angle, (out > 0 ? .95 : .7) + .2 * Math.abs(Math.sin(i * 1.7)), i % 5 * .6,
                    leaf(["#8fa882", "#a9bd9c", "#6f8b66"][i % 3]));
      if (i % 4 === 1) extra += wrap(x, y + 10, 0, .8, 0,
        `<path class="stem" stroke-width="1.2" d="M0 0C10 2 22-4 20-13C18-20 9-18 11-12C12-9 16-10 16-12"/>`);
      if (i % 6 === 3) extra += wrap(x + 4, y + 14, 0, 1, 1, bloom(i % 12 === 3 ? "#b9a1cf" : "#d5aec0"));
    }
    return `<path class="stem main" stroke-width="2.4" d="${d}"/>${extra}`;
  }

  // the stems follow the scroll, and each leaf opens when the stem reaches it
  function draw() {
    waiting = false;
    reached = Math.max(reached, still ? Infinity : innerHeight * 0.85 - sec.getBoundingClientRect().top);
    vines.forEach(v => {
      const part = Math.min(1, Math.max(0, (reached - 100) / (built - 200)));
      v.stem.style.strokeDashoffset = v.length * (1 - part);
      v.pieces.forEach(p => { if (reached >= +p.dataset.y) p.classList.add("grown"); });
    });
  }

  function build() {
    const h = sec.offsetHeight;
    if (Math.abs(h - built) < 40) return;
    built = h;
    frame.innerHTML =
      `<svg class="vine-side l">${vine(h, 0)}</svg><svg class="vine-side r">${vine(h, 2.4)}</svg>` +
      [1, 2, 3, 4].map(n => `<div class="corner c${n}"><span></span></div>`).join("");
    vines = [...frame.querySelectorAll("svg")].map(svg => {
      const stem = svg.querySelector(".main"), length = stem.getTotalLength();
      stem.style.strokeDasharray = `${length} ${length}`;
      stem.style.strokeDashoffset = length;
      return { stem, length, pieces: svg.querySelectorAll(".pop") };
    });
    frame.querySelectorAll(".corner").forEach(el => corners.observe(el));
    draw();
  }
  addEventListener("scroll", () => { if (!waiting) { waiting = true; requestAnimationFrame(draw); } }, { passive: true });
  new ResizeObserver(build).observe(sec);
})();
