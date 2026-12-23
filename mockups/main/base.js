// Shared wording and small behaviours. Facts come from the live site, the resume and the 21 Dec 2026 test report.
document.body.insertAdjacentHTML('afterbegin', SPRITE);
const D = {
  apps: [
    ['CRTVS', 'Script to finished documentary', 'A studio I run with AI. It turns a script into a finished short documentary on my own computer.', 'Python · Whisper · Remotion · TypeScript'],
    ['SLCE', 'Video editor that cuts silences', 'Drop in a raw talking-head video and it cuts the silences and filler words, adds captions and exports a 9:16 edit. A Claude chat inside the editor is planned.', 'Electron · React · TypeScript · private'],
    ['STSH', 'Budget app that works offline', 'A personal budget app that replaced my spreadsheet. It works on my phone and computer.', 'Next.js · TypeScript · Supabase · private'],
    ['HRZN', 'Planner that finds free time', 'A calendar, tasks, and a Today view that suggests when to do each task.', 'React · Rust · PostgreSQL · private'],
    ['Project 70', 'Study app for ECE board exams', 'For Filipino electronics engineering reviewees, from one ECE to the next.', 'In design · mock-ups only'],
  ],
  skills: [
    ['Manual QA', 'Regression, functional, negative, boundary and exploratory testing, test design'],
    ['Automation', 'Python, Playwright, Pytest, Selenium WebDriver'],
    ['API and data', 'REST APIs, Postman, JSON schema validation, SQL, PostgreSQL, SOQL'],
    ['AI evaluation', 'Voice agents, transcript analysis, hallucination detection, guardrails'],
    ['Delivery', 'Azure DevOps, CI/CD, Git, ServiceNow, HP ALM, Buganizer'],
  ],
  creds: [
    ['Certified AI-Empowered SAFe 6 Practitioner', 'Scaled Agile, valid through Oct 19, 2027'],
    ['Licensed Electronics Engineer (ECE)', 'Professional Regulation Commission'],
    ['BS Electronics Engineering', 'Bataan Peninsula State University'],
  ],
  jobs: [
    ['AI Test Engineer', 'Xerox Philippines (Lexmark)', 'May 2026 – present', 'I test inbound and outbound AI voice agents and an AI-powered CRM, and automate the checks with Python, Playwright and Postman.'],
    ['Quality Engineering Analyst', 'Accenture', 'Aug 2024 – May 2026', 'I ran 100 to 300+ test cases per sprint across Salesforce UI, backend workflows and AI-driven features.'],
  ],
  areas: [['Checkout', 9], ['Product pages', 7], ['Session', 6], ['Accessibility', 5], ['Product list', 5], ['Login', 5], ['Cart', 4], ['Visual checks', 4], ['Live Claude checks', 2, 'skipped']],
};
const REPO = 'https://github.com/engrmjdc/playwright-ecommerce-testing';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TOOLS = [['claude', 'Claude'], ['openai', 'ChatGPT'], ['playwright', 'Playwright'], ['selenium', 'Selenium'], ['python', 'Python'], ['pytest', 'Pytest'], ['postman', 'Postman'], ['sql', 'SQL'], ['copilot', 'Microsoft Copilot'], ['gemini', 'Google Gemini']];
const tools = TOOLS.map(([i, n]) => `<span><svg aria-hidden="true"><use href="#i-${i}"/></svg>${n}</span>`).join('');
const PAUSE = '<path d="M7 5h3v14H7zM14 5h3v14h-3z"/>', PLAY = '<path d="M8 5l11 7-11 7z"/>';
const fill = (sel, html) => { const e = $(sel); if (e) e.innerHTML = html; };
fill('[data-strip]', `<div class="strip"><div>${tools}<div style="display:flex" aria-hidden="true" class="dup">${tools}</div></div></div>`);
document.body.insertAdjacentHTML('beforeend', '<div class="toast" role="status"></div><dialog id="film" aria-label="49-second film"><button type="button" data-close>Close</button><div class="err" role="alert" hidden><b>The film didn’t load.</b><p>Check your connection and try again. Everything it says is also on this page.</p><button class="btn" type="button" data-retry>Try again</button></div><video controls playsinline preload="none" poster="../../assets/media/mack-john-portfolio-poster.jpg" src="../../assets/media/mack-john-portfolio.mp4"></video></dialog>');
let toastTimer;
const toast = m => { const t = $('.toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 3200); };
const film = $('#film');
const filmState = bad => { $('.err', film).hidden = !bad; $('video', film).hidden = bad; };
$('video', film).addEventListener('error', () => filmState(true));
film.addEventListener('close', () => $('video', film).pause());
document.addEventListener('click', e => {
  if (e.target.closest('[data-cv]')) { const a = document.createElement('a'); a.href = '../key/mack-john-dela-cruz-resume.pdf'; a.download = ''; a.click(); toast('Résumé downloading.'); }
  if (e.target.closest('[data-retry]')) { filmState(false); $('video', film).load(); $('video', film).play().catch(() => {}); }
  if (e.target.closest('[data-film]')) { film.showModal(); $('video', film).play().catch(() => {}); }
  if (e.target === film || e.target.closest('[data-close]')) film.close();
  const m = e.target.closest('[data-motion]');
  if (m) { const p = document.body.classList.toggle('paused'); m.setAttribute('aria-label', p ? 'Play motion' : 'Pause motion'); $('svg', m).innerHTML = p ? PLAY : PAUSE; }
});
$$('[data-motion]').forEach(b => { b.type = 'button'; b.setAttribute('aria-label', 'Pause motion'); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${PAUSE}</svg>`; });
addEventListener('keydown', e => { if (!film.open && !e.metaKey && !e.ctrlKey && !e.altKey && parent !== window) parent.postMessage({ key: e.key }, '*'); });
