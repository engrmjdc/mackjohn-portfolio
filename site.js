const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = s => document.querySelector(s);
const body = document.body;
let paused = false;

// Headline settles from scrambled letters.
const lines = [[$("#l1"), "I test AI.", 0], [$("#l2"), "I build apps.", 4]];
const pool = "abcdefghkmnopqrstuvwxyz#%&*+=";
if (!reduce) {
  let f = 0;
  const timer = setInterval(() => {
    f++;
    for (const [el, text, off] of lines) {
      el.textContent = [...text].map((ch, i) => ch === " " || ch === "." || f >= off + i * 1.6 + 4 ? ch : pool[(f * 7 + i * 13) % pool.length]).join("");
    }
    if (f > 60) clearInterval(timer);
  }, 38);
  lines.forEach(([el, text]) => { el.textContent = [...text].map(ch => (ch === " " || ch === "." ? ch : "·")).join(""); });
}

// Pointer effects on the portrait and the hero glow.
const hero = $(".hero"), frame = $("#frame");
const pct = (e, el) => { const r = el.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * 100), Math.round((e.clientY - r.top) / r.height * 100)]; };
if (matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce) {
  hero.addEventListener("pointermove", e => { const [x, y] = pct(e, hero); hero.style.setProperty("--hx", x + "%"); hero.style.setProperty("--hy", y + "%"); });
  hero.addEventListener("pointerleave", () => { hero.style.removeProperty("--hx"); hero.style.removeProperty("--hy"); });
  frame.addEventListener("pointermove", e => { const [x, y] = pct(e, frame); frame.style.setProperty("--mx", x + "%"); frame.style.setProperty("--my", y + "%"); frame.classList.add("hover"); });
  frame.addEventListener("pointerleave", () => frame.classList.remove("hover"));
}

// Illustrations driven by one clock.
const names = ["login with valid user", "login with locked user", "add item to cart", "remove item from cart", "cart keeps its items", "checkout with details", "checkout without details", "checkout rejects empty zip", "order summary total", "order confirmation page", "logout returns to login"];
const times = ["0.9s", "0.7s", "1.1s", "0.8s", "1.0s", "1.6s", "0.9s", "0.8s", "1.2s", "1.3s", "0.6s"];
const labels = ["Checking fields", "Drafting with Gemini", "Ready for review"];
const log = $("#log"), count = $("#count"), bar = $("#bar"), sheet = $("#sheet"), stages = [...document.querySelectorAll("#stages li")];
const chips = [$(".c1"), $(".c2"), $(".c3")];
sheet.replaceChildren(...[0, 1, 2].map(i => { const d = document.createElement("div"); d.append(document.createTextNode("Product row " + (i + 1)), document.createElement("span")); return d; }));

function show(n) {
  const done = Math.min(n % 15, 11);
  count.textContent = done;
  bar.style.width = Math.round(done / 11 * 100) + "%";
  log.replaceChildren(...names.slice(0, done).map((t, i) => [t, times[i]]).slice(-5).map(([t, s]) => {
    const d = document.createElement("div"), a = document.createElement("span"), b = document.createElement("b"), e = document.createElement("em");
    b.textContent = "\u2713"; a.append(b, " " + t); e.textContent = s; d.append(a, e); return d;
  }));
  [...sheet.children].forEach((row, i) => { const k = (Math.floor(n / 2) + i) % 3, s = row.lastChild; s.textContent = labels[k]; s.className = "s" + k; });
  stages.forEach((li, i) => li.classList.toggle("on", i === n % 4));
  const c = n % 12;
  chips[0].hidden = !(c >= 2 && c < 11); chips[1].hidden = !(c >= 4 && c < 11); chips[2].hidden = !(c >= 6 && c < 11);
}
if (reduce) {
  count.textContent = 11; bar.style.width = "100%";
  log.replaceChildren(...names.slice(-5).map((t, i) => { const d = document.createElement("div"); d.textContent = "\u2713 " + t; return d; }));
  [...sheet.children].forEach((row, i) => { row.lastChild.textContent = labels[i]; row.lastChild.className = "s" + i; });
  chips.forEach(c => { c.hidden = false; });
} else {
  let n = 0; show(0);
  setInterval(() => { if (!paused) show(++n); }, 1100);
}

// Pause control for all motion.
const pause = $("#pause");
pause.addEventListener("click", () => {
  paused = !paused;
  body.classList.toggle("paused", paused);
  pause.setAttribute("aria-pressed", String(paused));
  const label = paused ? "Play motion" : "Pause motion";
  pause.setAttribute("aria-label", label);
  pause.title = label;
});

// Portfolio video: one big play button, then the native controls take over.
const reel = $("#reel");
if (reel) {
  const frame = reel.closest(".reel-frame");
  const playBtn = frame.querySelector(".reel-play");
  reel.controls = false; // the big button first; native controls once it plays
  playBtn.addEventListener("click", () => { reel.play(); reel.focus(); });
  reel.addEventListener("play", () => { frame.classList.add("playing"); reel.controls = true; });
  reel.addEventListener("ended", () => frame.classList.remove("playing"));
}

