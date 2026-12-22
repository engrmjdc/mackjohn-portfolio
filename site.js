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
  $('#stages').querySelectorAll('div').forEach((d, i) => d.classList.toggle('on', i === n % 4));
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

// Cutlab: a looping edit (illustration)
(() => {
  const root = $('#cut'); if (!root) return;
  const track = root.querySelector('.track-cut'), head = root.querySelector('.head');
  const segs = [...track.querySelectorAll('.seg')], steps = [...root.querySelectorAll('.cut-steps span')];
  const status = root.querySelector('.cut-status'), cap = root.querySelector('.cut-cap');
  const WORDS = ['so the build passed', 'but the agent', 'promised a refund', 'that policy', "doesn't exist"];
  const setStep = (k, done) => steps.forEach((s, i) => { s.classList.toggle('on', i === k && !done); s.classList.toggle('ok', i < k || (!!done && i <= k)); });
  const finalState = () => { segs.forEach(s => { if (!s.classList.contains('talk')) s.classList.add('gone'); }); track.classList.add('tight'); setStep(3, true); status.textContent = 'Exported · 9:16 · 0:31'; status.classList.add('done'); cap.textContent = WORDS[4]; cap.classList.add('on'); };
  if (reduce) { finalState(); return; }
  const wait = ms => new Promise(r => { const t0 = performance.now(); const tick = () => { if (paused) { requestAnimationFrame(tick); return; } performance.now() - t0 >= ms ? r() : requestAnimationFrame(tick); }; tick(); });
  const sweep = async (kind, k, label) => {
    setStep(k); status.textContent = label; head.classList.add('on');
    for (const s of segs) {
      if (s.classList.contains('gone')) continue;
      head.style.setProperty('--x', (s.offsetLeft + s.offsetWidth / 2) + 'px');
      await wait(kind && s.classList.contains(kind) ? 380 : 170);
      if (kind && s.classList.contains(kind)) { s.classList.add('hit'); await wait(260); s.classList.remove('hit'); s.classList.add('gone'); await wait(380); }
    }
    head.classList.remove('on'); head.style.setProperty('--x', '0px'); await wait(350);
  };
  const run = async () => {
    for (;;) {
      segs.forEach(s => s.classList.remove('gone', 'hit')); track.classList.remove('tight'); status.classList.remove('done'); cap.classList.remove('on'); setStep(-1);
      status.textContent = 'Raw take · 0:42'; await wait(900);
      await sweep('gap', 0, 'Cutting silences');
      await sweep('filler', 1, 'Cutting filler words');
      setStep(2); status.textContent = 'Adding captions'; track.classList.add('tight');
      for (const w of WORDS) { cap.classList.remove('on'); await wait(140); cap.textContent = w; cap.classList.add('on'); await wait(620); }
      setStep(3); status.textContent = 'Exporting 9:16'; await wait(900);
      setStep(3, true); status.textContent = 'Exported · 9:16 · 0:31'; status.classList.add('done'); await wait(2600);
    }
  };
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { run(); o.disconnect(); } })).observe(root);
})();
