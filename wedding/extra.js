// Extra decorations
(() => {
  const add = (parent, tag, cls, html = "") => {
    const el = document.createElement(tag);
    el.className = cls;
    el.innerHTML = html;
    parent.appendChild(el);
    return el;
  };
  const hero = document.querySelector(".hero");
  add(hero, "div", "arch");
  add(hero, "div", "scroll", "SCROLL ▾");

  // sparkles around the names
  for (let i = 0; i < 14; i++) {
    const s = add(hero, "span", "spark", "✦");
    s.style.left = 8 + Math.random() * 84 + "%";
    s.style.top = 8 + Math.random() * 80 + "%";
    s.style.animationDelay = Math.random() * 2.4 + "s";
  }

  // vine with rings above each section
  const leaves = [20, 40, 60, 80].map((x, i) =>
    [x, 240 - x].map((px, side) =>
      `<ellipse cx="${px}" cy="${i % 2 ? 24 : 12}" rx="9" ry="4" fill="#8fa882" transform="rotate(${(i % 2 ? 30 : -30) * (side ? -1 : 1)} ${px} ${i % 2 ? 24 : 12})"/>`
    ).join("")).join("");
  const vine = `<svg class="vine" viewBox="0 0 240 36" aria-hidden="true">
    <path d="M8 18H96M144 18H232" stroke="#b8934a" fill="none"/>${leaves}
    <g fill="none" stroke="#c9a24e" stroke-width="2.5"><circle cx="113" cy="18" r="10"/><circle cx="127" cy="18" r="10"/></g></svg>`;

  document.querySelectorAll("main > section:not(.hero)").forEach(sec => {
    sec.insertAdjacentHTML("afterbegin", vine);
    if (sec.id !== "rsvp") sec.classList.add("card");
  });

  // gentle petals
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (let i = 0; i < 10; i++) {
      const p = add(document.body, "i", "drift");
      p.style.left = Math.random() * 95 + "vw";
      p.style.background = ["#c7b0da", "#e2c6d3", "#a9bd9c"][i % 3];
      p.style.animationDuration = 9 + Math.random() * 8 + "s";
      p.style.animationDelay = -Math.random() * 15 + "s";
    }
  }
})();
