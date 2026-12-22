const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = s => document.querySelector(s);

// Phone menu
const menuBtn = $('.menu'), nav = $('#nav');
const setMenu = open => { nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
addEventListener('resize', () => { if (innerWidth > 860) setMenu(false); });

// Sticky header hairline
addEventListener('scroll', () => $('.top').classList.toggle('scrolled', scrollY > 8), { passive: true });

// Video
const box = $('#video'), vid = box.querySelector('video');
box.querySelector('.play').addEventListener('click', () => { vid.controls = true; vid.play(); vid.focus(); });
vid.addEventListener('play', () => box.classList.add('playing'));
vid.addEventListener('ended', () => box.classList.remove('playing'));

// Release gate: every line is from the resume or the current site.
const GATES = [
  { n: 'Manual QA', s: 'Manual', h: 'Manual and regression testing', w: 'Xerox · Accenture', l: ['<b>100+ regression scenarios</b> for inbound and outbound AI voice agents: functional, negative, boundary and exploratory.', '<b>150+ test cases</b> and 100+ scenarios designed for an insurance application.', '<b>100 to 300+ test cases</b> run per sprint across Salesforce UI and backend workflows.'] },
  { n: 'API', s: 'API', h: 'API testing', w: 'Xerox', l: ['Contact-enrollment API tests in <b>Postman</b>, with reusable environments and CLI reports.', 'Covers <b>HMAC authentication</b>, invalid inputs, sequence references, duplicate requests and idempotency.'] },
  { n: 'UI automation', s: 'UI', h: 'UI automation', w: 'Xerox · personal repo', l: ['<b>100+ conversation scenarios</b> automated with Python, Playwright and Pytest.', '<b>47 end-to-end tests</b> across Chromium, Firefox, WebKit and mobile in my AI-assisted Playwright framework.', 'Selenium WebDriver for browser automation.'] },
  { n: 'AI evaluation', s: 'AI', h: 'AI evaluation', w: 'Xerox · Accenture', l: ['Voice-agent answers checked for <b>grounding, intent and policy compliance</b>; transfers, callbacks and dispositions verified.', 'Gemini outputs evaluated for factual accuracy, with fixes retested.', 'Prompt injection and guardrail testing during an AI security hackathon.'] },
  { n: 'Release', s: 'Release', h: 'Release', w: 'Accenture', l: ['Contributed to <b>zero critical production defect leakage</b> on an insurance application.', 'Backend data verified with SQL and SOQL before sign-off.'] },
];
const track = $('.track'), fill = $('.fill'), det = $('.detail'), gst = $('#gstate');
track.insertAdjacentHTML('beforeend', GATES.map((g, i) => `<button class="node" type="button" aria-label="${g.n}"><i></i><span class="l" aria-hidden="true">${g.n}</span><span class="s" aria-hidden="true">${g.s}</span></button>`).join(''));
const nodes = [...track.querySelectorAll('.node')];
let auto = true;
const show = i => { nodes.forEach((n, j) => n.classList.toggle('sel', j === i)); const g = GATES[i]; det.innerHTML = `<div><h3>${g.h}</h3><span class="tag">${g.w}</span></div><ul>${g.l.map(x => `<li><span>${x}</span></li>`).join('')}</ul>`; };
const passTo = i => { nodes.forEach((n, j) => n.classList.toggle('pass', j <= i)); fill.style.width = (nodes[i].getBoundingClientRect().left - nodes[0].getBoundingClientRect().left) + 'px'; gst.textContent = `${i + 1} / 5 passed`; };
nodes.forEach((n, i) => n.addEventListener('click', () => { auto = false; show(i); }));
show(0);
if (reduce) { passTo(4); } else GATES.forEach((_, i) => setTimeout(() => { passTo(i); if (auto) show(i); }, 900 + i * 650));
addEventListener('resize', () => { const k = nodes.filter(n => n.classList.contains('pass')).length - 1; if (k >= 0) passTo(k); });

// Test run (sample of the 47 test names, from the current site)
const NAMES = ["log in with valid credentials", "block a locked-out user", "list the full catalog with prices", "sort products by price, high to low", "show the right detail for each product", "add several products to the cart", "keep the cart after a reload", "check item total, 8% tax and total", "place an order", "require a postal code at checkout", "protect pages after logout", "scan the cart page for accessibility", "match the checkout screen to its baseline", "Claude reviews the checkout screen"], AREAS = ["login", "login", "products", "products", "products", "cart", "cart", "checkout", "checkout", "checkout", "session", "a11y", "visual", "AI"], TOTAL = 47;
const log = $('#log'), count = $('#count'), pbar = $('#pbar');
let n = 0, paused = false;
const step = () => {
  const done = n % (NAMES.length + 4), k = Math.min(done, NAMES.length);
  count.textContent = Math.round(k / NAMES.length * TOTAL); pbar.style.width = Math.round(k / NAMES.length * 100) + '%';
  log.innerHTML = NAMES.slice(0, k).map((t, i) => `<div><span><b>✓</b> ${t}</span><em>${AREAS[i]}</em></div>`).slice(-5).join('');
};
if (reduce) { n = NAMES.length; step(); } else { step(); setInterval(() => { if (!paused) { n++; step(); } }, 900); }

// Project 70 blades (illustration)
const bl = $('#blades'); bl.innerHTML = '<i></i>'.repeat(100);
const blades = [...bl.children], LIT = 62;
const lightUp = () => blades.forEach((b, i) => setTimeout(() => b.classList.toggle('on', i < LIT), reduce ? 0 : i * 18));
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { lightUp(); o.disconnect(); } })).observe(bl);

// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Pause motion
const pb = $('.pause');
pb.addEventListener('click', () => { paused = !paused; document.body.classList.toggle('paused', paused); pb.setAttribute('aria-pressed', paused); pb.setAttribute('aria-label', paused ? 'Play motion' : 'Pause motion'); pb.innerHTML = paused ? '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M7 5h3v14H7zM14 5h3v14h-3z"/></svg>'; });

// SLCE: AI cursors do the edit, then the planned Claude chat (illustration)
(() => {
  const root = $('#cut'); if (!root) return;
  const track = root.querySelector('.track-cut');
  const segs = [...track.querySelectorAll('.seg')], steps = [...root.querySelectorAll('.cut-steps span')];
  const status = root.querySelector('.cut-status'), cap = root.querySelector('.cut-cap');
  const chat = root.querySelector('.cut-chat'), me = chat.querySelector('.me'), bot = chat.querySelector('.bot'), apply = chat.querySelector('.apply');
  const WORDS = ['so the build passed', 'but the agent', 'promised a refund', 'that policy', "doesn't exist"];
  const mark = (on = [], ok = []) => steps.forEach((s, i) => { s.classList.toggle('on', on.includes(i)); s.classList.toggle('ok', ok.includes(i)); });
  const finalState = () => { segs.forEach(s => { if (!s.classList.contains('talk')) s.classList.add('gone'); }); track.classList.add('tight'); mark([], [0, 1, 2, 3]); status.textContent = 'Exported · 9:16 · 0:31'; status.classList.add('done'); cap.textContent = WORDS[4]; cap.classList.add('on'); [chat, me, bot].forEach(e => e.classList.add('on')); };
  if (reduce) { finalState(); return; }
  const wait = ms => new Promise(r => { const t0 = performance.now(); const tick = () => { if (paused) { requestAnimationFrame(tick); return; } performance.now() - t0 >= ms ? r() : requestAnimationFrame(tick); }; tick(); });
  const ARROW = '<svg viewBox="0 0 16 20" aria-hidden="true"><path d="M1.5 1.5v15l4.2-3.9 2.6 6 2.6-1.1-2.6-5.9h5.7z" fill="#f5f5f2" stroke="#0b0b0d" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  const make = (name, tone) => { const c = document.createElement('span'); c.className = 'cur ' + tone; c.innerHTML = ARROW + '<b>' + name + '</b>'; root.appendChild(c); return c; };
  const C = { sil: make('Silences', 'warm'), fil: make('Fillers', 'warm up'), cap: make('Captions', 'ok'), out: make('Export', 'ink') };
  const park = () => Object.values(C).forEach((c, i) => { c.classList.remove('show', 'flip'); c.style.transform = `translate(${root.clientWidth * (.15 + i * .2)}px, ${root.clientHeight + 10}px)`; });
  const to = (c, el, fx = .5, fy = .55) => {
    const r = el.getBoundingClientRect(), R = root.getBoundingClientRect();
    const x = r.left - R.left + r.width * fx, y = r.top - R.top + r.height * fy;
    c.classList.add('show'); c.classList.toggle('flip', x > root.clientWidth * .62);
    c.style.transform = `translate(${x}px, ${y}px)`;
  };
  const click = async c => { c.classList.add('click'); await wait(170); c.classList.remove('click'); };
  const cutAll = async (c, kind) => {
    for (const s of segs.filter(s => s.classList.contains(kind))) {
      to(c, s); await wait(700); await click(c); s.classList.add('hit'); await wait(240); s.classList.remove('hit'); s.classList.add('gone'); await wait(520);
    }
    c.classList.remove('show');
  };
  const run = async () => {
    for (;;) {
      park(); segs.forEach(s => s.classList.remove('gone', 'hit')); track.classList.remove('tight'); status.classList.remove('done'); cap.classList.remove('on'); [chat, me, bot, apply].forEach(e => e.classList.remove('on', 'done')); apply.textContent = 'Apply'; mark();
      status.textContent = 'Raw take · 0:42'; await wait(900);
      status.textContent = 'Two cursors cutting'; mark([0, 1]);
      await Promise.all([cutAll(C.sil, 'gap'), wait(750).then(() => cutAll(C.fil, 'filler'))]);
      C.sil.classList.remove('show'); C.fil.classList.remove('show'); mark([2], [0, 1]); track.classList.add('tight');
      status.textContent = 'Adding captions'; to(C.cap, cap, .2, .6); await wait(600);
      for (const w of WORDS) { cap.classList.remove('on'); await wait(120); cap.textContent = w; cap.classList.add('on'); await click(C.cap); await wait(480); }
      C.cap.classList.remove('show'); mark([3], [0, 1, 2]); status.textContent = 'Exporting 9:16';
      to(C.out, steps[3]); await wait(700); await click(C.out); await wait(800);
      mark([], [0, 1, 2, 3]); status.textContent = 'Exported · 9:16 · 0:31'; status.classList.add('done'); await wait(900);
      chat.classList.add('on'); await wait(300); me.classList.add('on'); await wait(1000); bot.classList.add('on'); await wait(500);
      to(C.out, apply); await wait(800); await click(C.out); apply.classList.add('done'); apply.textContent = 'Applied'; await wait(2400);
      C.out.classList.remove('show'); await wait(500);
    }
  };
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { run(); o.disconnect(); } })).observe(root);
})();

// CRTVS: script to finished video (illustration)
(() => {
  const root = $('#rn'); if (!root) return;
  const panes = [...root.querySelectorAll('.rn-pane')], chips = [...root.querySelectorAll('#stages > div')];
  const word = root.querySelector('.word'), fill = root.querySelector('.bar i'), pct = root.querySelector('.pct'), film = root.querySelector('.film');
  const CAPS = ['Script in.', 'Voice on.', 'Captions timed.', 'Documentary out.'];
  const show = k => { panes.forEach((p, i) => p.classList.toggle('on', i === k)); chips.forEach((c, i) => { c.classList.toggle('on', i === k); c.classList.toggle('ok', i < k); }); };
  if (reduce) { show(3); chips[3].classList.add('ok'); chips[3].classList.remove('on'); fill.style.width = '100%'; pct.textContent = 'Done · 1080p'; film.classList.add('done'); word.textContent = CAPS[3]; return; }
  const wait = ms => new Promise(r => { const t0 = performance.now(); const tick = () => { if (paused) { requestAnimationFrame(tick); return; } performance.now() - t0 >= ms ? r() : requestAnimationFrame(tick); }; tick(); });
  const run = async () => {
    for (;;) {
      fill.style.width = '0%'; film.classList.remove('done'); word.textContent = '';
      show(0); root.classList.add('typing'); await wait(2600); root.classList.remove('typing');
      show(1); await wait(2600);
      show(2); for (const w of CAPS) { word.classList.remove('pop'); word.textContent = w; void word.offsetWidth; word.classList.add('pop'); await wait(650); }
      show(3);
      for (let p = 0; p <= 100; p += 4) { fill.style.width = p + '%'; pct.textContent = 'Rendering 1080p · ' + p + '%'; await wait(70); }
      pct.textContent = 'Done · 1080p'; film.classList.add('done'); chips[3].classList.add('ok'); chips[3].classList.remove('on'); await wait(2200);
    }
  };
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { run(); o.disconnect(); } })).observe(root);
})();
