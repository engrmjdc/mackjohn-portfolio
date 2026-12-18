const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = s => document.querySelector(s);
const body = document.body;
let paused = false;

// Headline settles from scrambled letters.
const lines = [[$("#l1"), "I test software.", 0], [$("#l2"), "I test AI.", 3], [$("#l3"), "I build apps.", 6]];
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

// Pointer glow in the hero.
const hero = $(".hero");
const pct = (e, el) => { const r = el.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * 100), Math.round((e.clientY - r.top) / r.height * 100)]; };
if (matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce) {
  hero.addEventListener("pointermove", e => { const [x, y] = pct(e, hero); hero.style.setProperty("--hx", x + "%"); hero.style.setProperty("--hy", y + "%"); });
  hero.addEventListener("pointerleave", () => { hero.style.removeProperty("--hx"); hero.style.removeProperty("--hy"); });
}

// Illustrations driven by one clock.
// The 11 test cases in github.com/engrmjdc/playwright-ecommerce-testing, in file order.
const names = ["log in with valid credentials", "reject wrong username and password", "reject missing username", "reject missing password", "sort products by price, low to high", "add several products to the cart", "remove a product from the cart", "complete checkout", "reject missing first name", "reject missing last name", "reject missing postal code"];
const areas = ["login", "login", "login", "login", "products", "cart", "cart", "checkout", "checkout", "checkout", "checkout"];
const labels = ["Checking fields", "Drafting with Gemini", "Ready for review"];
const log = $("#log"), count = $("#count"), bar = $("#bar"), sheet = $("#sheet"), stages = [...document.querySelectorAll("#stages li")];
sheet.replaceChildren(...[0, 1, 2].map(i => { const d = document.createElement("div"); d.append(document.createTextNode("Product row " + (i + 1)), document.createElement("span")); return d; }));

function show(n) {
  const done = Math.min(n % 15, 11);
  count.textContent = done;
  bar.style.width = Math.round(done / 11 * 100) + "%";
  log.replaceChildren(...names.slice(0, done).map((t, i) => [t, areas[i]]).slice(-5).map(([t, s]) => {
    const d = document.createElement("div"), a = document.createElement("span"), b = document.createElement("b"), e = document.createElement("em");
    b.textContent = "\u2713"; a.append(b, " " + t); e.textContent = s; d.append(a, e); return d;
  }));
  [...sheet.children].forEach((row, i) => { const k = (Math.floor(n / 2) + i) % 3, s = row.lastChild; s.textContent = labels[k]; s.className = "s" + k; });
  stages.forEach((li, i) => li.classList.toggle("on", i === n % 4));
}
if (reduce) {
  count.textContent = 11; bar.style.width = "100%";
  log.replaceChildren(...names.slice(-5).map((t, i) => { const d = document.createElement("div"); d.textContent = "\u2713 " + t; return d; }));
  [...sheet.children].forEach((row, i) => { row.lastChild.textContent = labels[i]; row.lastChild.className = "s" + i; });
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

