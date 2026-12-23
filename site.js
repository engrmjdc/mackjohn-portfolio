const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// Film: a plain link to the video file until this turns it into a dialog
const film = $('#film');
if (film) {
  const video = $('video', film), err = $('.err', film);
  const failed = bad => { err.hidden = !bad; video.hidden = bad; };
  const opener = $('[data-film]');
  let timer;
  const play = () => {
    video.play().catch(() => {}); // load failures are handled below
    // Safari can stall without an error event, so give up after 8 seconds with no data
    clearTimeout(timer);
    timer = setTimeout(() => { if (!video.readyState) failed(true); }, 8000);
  };
  video.addEventListener('error', () => failed(true));
  video.addEventListener('loadeddata', () => { clearTimeout(timer); failed(false); });
  opener.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    film.showModal();
    play();
  });
  $('[data-retry]', film).addEventListener('click', () => { failed(false); video.load(); play(); video.focus(); });
  film.addEventListener('click', e => { if (e.target === film || e.target.closest('.close')) film.close(); });
  film.addEventListener('close', () => { clearTimeout(timer); video.pause(); opener.focus({ preventScroll: true }); });
}

// Pause the moving logo strip
$('[data-motion]')?.addEventListener('click', e => {
  const paused = document.body.classList.toggle('paused');
  e.currentTarget.setAttribute('aria-pressed', paused);
});

// Release gates: move the build along the rail as the page scrolls
const rail = $('.rail');
if (rail) {
  const gates = $$('.gate'), stops = $$('a', rail);
  let queued = false;
  const update = () => {
    queued = false;
    const y = innerHeight * .55, boxes = gates.map(g => g.getBoundingClientRect()), mid = boxes.map(b => b.top + b.height / 2);
    let p = 0;
    mid.forEach((m, i) => { if (m <= y) p = i < 4 ? i + Math.min(1, (y - m) / (mid[i + 1] - m)) : 4; });
    const at = Math.round(p);
    rail.style.setProperty('--p', (calm.matches ? at : p) / 4);
    stops.forEach((s, i) => {
      s.classList.toggle('ok', i < at || p > 3.95);
      i === at ? s.setAttribute('aria-current', 'step') : s.removeAttribute('aria-current');
    });
    boxes.forEach((b, i) => { if (b.top < innerHeight * .6) gates[i].classList.add('seen'); });
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();
}

// Apps: show one at a time
const tabs = $$('.apps button'), apps = $$('.app');
const showApp = i => {
  tabs.forEach((t, j) => t.setAttribute('aria-pressed', i === j));
  apps.forEach((a, j) => { a.hidden = i !== j; });
};
tabs.forEach((t, i) => t.addEventListener('click', () => showApp(i)));
if (tabs.length) showApp(0);

// Skills start closed on phones
if (innerWidth <= 860) $('.skills')?.removeAttribute('open');

// Case study: one bar per test, from the saved report of December 21, 2026
const bars = $('.bars');
if (bars) {
  const AREAS = [['Checkout', 9], ['Product pages', 7], ['Session', 6], ['Accessibility', 5], ['Product list', 5], ['Login', 5], ['Cart', 4], ['Visual checks', 4], ['Live Claude checks', 2, 'skipped']];
  const group = $('.areas');
  bars.innerHTML = AREAS.flatMap(([, count, skipped], i) => Array(count).fill(`<i data-area="${i}"${skipped ? ' class="skipped"' : ''}></i>`)).join('');
  group.innerHTML = AREAS.map(([name]) => `<button type="button">${name}</button>`).join('');
  const marks = $$('i', bars), buttons = $$('button', group);
  let current = -1;
  const pick = i => {
    if (i === current) return;
    current = i;
    marks.forEach(m => m.classList.toggle('on', +m.dataset.area === i));
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
    $('#read').textContent = `${AREAS[i][1]} tests, ${AREAS[i][2] || 'all passed'}`;
  };
  const point = e => {
    const r = bars.getBoundingClientRect(), n = Math.floor((e.clientX - r.left) / r.width * marks.length);
    pick(+marks[Math.min(marks.length - 1, Math.max(0, n))].dataset.area);
  };
  bars.addEventListener('pointermove', point);
  bars.addEventListener('pointerdown', point);
  buttons.forEach((b, i) => b.addEventListener('click', () => pick(i)));
  pick(0);
}
