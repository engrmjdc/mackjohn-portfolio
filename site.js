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
