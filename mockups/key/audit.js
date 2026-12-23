// Quick check used while reviewing the mock-ups: contrast, text size, tap size, overflow, headings, names.
window.audit = () => {
  const lum = c => { const [r, g, b] = c.map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  const rgb = s => (s.match(/[\d.]+/g) || []).map(Number);
  const bg = e => { for (; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c.length && (c[3] ?? 1) > .9) return c.slice(0, 3); } return [11, 11, 13]; };
  const vis = e => e.checkVisibility({ visibilityProperty: true }) && !e.closest('[aria-hidden=true],.sr,.toast');
  const low = [], sizes = [];
  for (const e of document.querySelectorAll('body *')) {
    if (e.matches('script,style,symbol *,svg *') || !vis(e) || ![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
    const s = getComputedStyle(e), a = lum(rgb(s.color).slice(0, 3)), b = lum(bg(e)), r = (Math.max(a, b) + .05) / (Math.min(a, b) + .05), px = parseFloat(s.fontSize);
    sizes.push(px);
    if (r < (px >= 24 || (px >= 18.66 && s.fontWeight >= 700) ? 3 : 4.5)) low.push([e.textContent.trim().slice(0, 30), +r.toFixed(2)]);
  }
  const ctl = [...document.querySelectorAll('a,button,summary')].filter(vis);
  return {
    low, minText: Math.min(...sizes),
    smallTaps: ctl.filter(e => { const r = e.getBoundingClientRect(); return r.height < 44 || r.width < 44; }).map(e => [e.textContent.trim().slice(0, 24), Math.round(e.offsetWidth), Math.round(e.offsetHeight)]),
    unnamed: ctl.filter(e => !(e.textContent.trim() || e.ariaLabel)).length, noAlt: [...document.images].filter(i => !i.hasAttribute('alt')).length,
    h1: document.querySelectorAll('h1').length, main: document.querySelectorAll('main').length,
    overflow: document.documentElement.scrollWidth - innerWidth, screens: +(document.documentElement.scrollHeight / innerHeight).toFixed(1),
  };
};
