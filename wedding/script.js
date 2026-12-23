// ====== SETTINGS ======
const RSVP_URL = "https://script.google.com/macros/s/AKfycbyyXwzzYFAWJXDwBms66JWJ4VR6FXNHdW6vVqXazEr8rzlvXs_vaL9t8-CL7Dt2_6Jo/exec";  // paste your Apps Script web app URL between the quotes
const WEDDING  = new Date("2027-07-29T16:00:00+08:00");
const DAY_END  = new Date("2027-07-30T00:00:00+08:00");
const DEADLINE = new Date("2027-07-29T00:00:00+08:00"); // open through July 28

const $ = id => document.getElementById(id);
const song = $("song"), musicBtn = $("musicBtn");

// ----- opening -----
function petals(n) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement("i");
    p.className = "petal";
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = 3 + Math.random() * 3 + "s";
    p.style.animationDelay = Math.random() * 1.5 + "s";
    p.style.background = ["#c7b0da", "#e2c6d3", "#a9bd9c"][i % 3];
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 8000);
  }
}
function setMusicLabel() { musicBtn.textContent = song.paused ? "♫ Music Off" : "♫ Music On"; }
song.onplay = song.onpause = setMusicLabel;

$("openBtn").onclick = () => {
  song.play().catch(setMusicLabel);
  $("intro").classList.add("opening");
  petals(30);
  setTimeout(() => {
    $("intro").remove();
    document.body.classList.remove("locked");
    musicBtn.hidden = false;
  }, 2700);
};
musicBtn.onclick = () => song.paused ? song.play() : song.pause();

// ----- countdown -----
let timer;
function tick() {
  const now = new Date(), left = WEDDING - now;
  if (left > 0) {
    $("d").textContent = Math.floor(left / 864e5);
    $("h").textContent = Math.floor(left / 36e5) % 24;
    $("m").textContent = Math.floor(left / 6e4) % 60;
    $("s").textContent = Math.floor(left / 1e3) % 60;
    return;
  }
  const live = now < DAY_END;
  $("countdown").hidden = true;
  $("calButtons").hidden = true;
  $("liveMsg").hidden = false;
  $("countTitle").textContent = live ? "Today is the day" : "Happily ever after";
  $("liveMsg").innerHTML = live
    ? '<div class="rings">💍</div>Shh... two hearts are becoming one right now.'
    : "And so their forever began.<br>Thank you for being part of our story.";
  if (!live) clearInterval(timer);
}
timer = setInterval(tick, 1000);
tick();

// ----- scroll reveal -----
const seen = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("show"); seen.unobserve(e.target); }
}), { threshold: 0.05 });
document.querySelectorAll(".reveal").forEach(el => seen.observe(el));

// ----- photo zoom -----
document.querySelectorAll(".zoom").forEach(img => img.onclick = () => {
  $("lightbox").querySelector("img").src = img.src;
  $("lightbox").hidden = false;
});
$("lightbox").onclick = () => $("lightbox").hidden = true;

// ----- RSVP -----
const form = $("rsvpForm"), btn = $("sendBtn"), status = $("status");
form.onchange = () => {
  btn.textContent = form.attending.value === "Declines" ? "Send My Regrets" : "Count Me In";
};
if (new Date() >= DEADLINE) {
  btn.disabled = true;
  status.textContent = "RSVP is now closed. Thank you!";
}
form.onsubmit = async e => {
  e.preventDefault();
  if (!RSVP_URL) { status.textContent = "RSVP is not connected yet."; return; }
  btn.disabled = true;
  status.textContent = "Sending...";
  try {
    const res = await fetch(RSVP_URL, { method: "POST", body: new URLSearchParams(new FormData(form)) });
    const out = await res.json();
    if (!out.ok) throw new Error();
    const yes = form.attending.value === "Accepts";
    status.textContent = yes ? "Thank you! We can't wait to see you." : "Thank you for letting us know. You will be missed.";
    if (yes) petals(30);
    btn.textContent = "Sent ✓";
    form.querySelectorAll("input, textarea").forEach(x => x.disabled = true);
  } catch {
    btn.disabled = false;
    status.textContent = "Something went wrong. Please try again.";
  }
};
