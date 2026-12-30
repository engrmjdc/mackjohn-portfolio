// Animated scenes on the main page. Loads after site.js, which provides $, $$ and calm.
const press = (list, on) => list.forEach(b => b.setAttribute('aria-pressed', b === on));

// Manual: tap the line that is wrong
{
  const out = $('.found'), rows = $$('.till button');
  const check = b => {
    rows.forEach(r => { r.className = r.classList.contains('sum') ? 'sum' : ''; });
    const bad = 'bug' in b.dataset;
    b.classList.add(bad ? 'bad' : 'fine');
    out.className = `found${bad ? ' bad' : ''}`;
    out.textContent = b.dataset.say;
  };
  rows.forEach(b => b.addEventListener('click', () => check(b)));
  $('[data-show]').addEventListener('click', () => check($('[data-bug]')));
}

// API: each case sends a request and shows the answer
{
  const CASES = [
    ['POST /contacts, signed with the <mark>wrong key</mark>', 401, 'Not signed correctly', 'The request is refused before anything is read.'],
    ['POST /contacts, email: <mark>“not-an-email”</mark>', 422, 'Bad data is refused', 'The reply names the field that needs fixing.'],
    ['POST /enrollments, sequence: <mark>one that doesn’t exist</mark>', 404, 'No such sequence', 'The contact isn’t added to something that isn’t there.'],
    ['POST /enrollments, contact: <mark>already enrolled</mark>', 409, 'Already enrolled', 'There is still one enrollment, not two.'],
    ['POST /contacts, <mark>same request sent twice</mark>', 200, 'Same answer both times', 'The retry adds nothing. There is still one contact.'],
  ];
  const buttons = $$('.cases button'), out = $('.pack.go'), back = $('.pack.back'), answer = $('.answer');
  let turn = 0;
  const show = ([, code, title, text]) => {
    $('.code').textContent = code; $('h3', answer).textContent = title; $('.why').textContent = text;
  };
  // The matching database check: table, condition, columns, saved row (or none), and what it proves
  const SAVED = [
    ['contacts', "email = 'test@example.com'", ['id', 'email', 'status'], null, 'Nothing was saved.'],
    ['contacts', "email = 'not-an-email'", ['id', 'email', 'status'], null, 'The bad data never got in.'],
    ['enrollments', 'sequence_id = 999', ['id', 'contact_id', 'sequence_id'], null, 'No stray enrollment was saved.'],
    ['enrollments', 'contact_id = 1042', ['id', 'contact_id', 'sequence_id'], [77, 1042, 12], 'One enrollment, not two.'],
    ['contacts', "email = 'test@example.com'", ['id', 'email', 'status'], [1042, 'test@<wbr>example.com', 'active'], 'No duplicate was saved.'],
  ];
  const saved = $('.saved');
  let picked = 0;
  const ask = i => {
    const [table, where, cols] = SAVED[picked = i];
    $('.sql').innerHTML = `<b>SELECT</b> ${cols.join(', ')}\n<b>FROM</b> ${table}\n<b>WHERE</b> ${where};`;
    saved.className = 'saved'; saved.innerHTML = '<p>Run the query to see what was saved.</p>';
  };
  $('[data-run]').addEventListener('click', () => {
    const [, , cols, row, proof] = SAVED[picked], cells = (list, tag) => `<tr>${list.map(v => `<${tag}>${v}</${tag}>`).join('')}</tr>`;
    saved.className = 'saved ran';
    saved.innerHTML = `<table><thead>${cells(cols, 'th scope="col"').replaceAll('</th scope="col">', '</th>')}</thead><tbody>${row ? cells(row, 'td') : `<tr><td colspan="${cols.length}">No rows</td></tr>`}</tbody></table><p class="pass">${row ? '1 row' : '0 rows'}. ${proof}</p>`;
    if (!calm.matches && !document.body.classList.contains('paused')) $$('tbody tr, .pass', saved).forEach((el, i) =>
      el.animate({ transform: ['translateY(14px)', 'none'], opacity: [0, 1] }, { duration: 320, delay: i * 140, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards' }));
  });
  const send = async i => {
    const mine = ++turn, c = CASES[i];
    ask(i);
    press(buttons, buttons[i]);
    $('.sent').innerHTML = c[0];
    if (!calm.matches && !document.body.classList.contains('paused')) {
      answer.animate({ opacity: [1, .12] }, { duration: 160, fill: 'forwards' });
      const far = 'calc(100cqw - 3.25rem)', o = { duration: 520, easing: 'cubic-bezier(.5,0,.2,1)' };
      await out.animate({ transform: ['none', `translateX(${far})`], opacity: [1, 1] }, o).finished;
      if (mine !== turn) return;
      back.style.background = c[1] === 200 ? 'var(--ok)' : '';
      await back.animate({ transform: [`translateX(${far})`, 'none'], opacity: [1, 1] }, o).finished;
      if (mine !== turn) return;
    }
    show(c);
    answer.animate({ opacity: 1 }, { duration: 200, fill: 'forwards' });
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => send(i)));
  press(buttons, buttons[0]); $('.sent').innerHTML = CASES[0][0]; show(CASES[0]); ask(0);
}

// UI: replay of the real checkout bug. Positions are in the 1280 px wide screenshots.
{
  const cur = $('.cur'), tap = $('.tap'), path = $('.path'), out = $('.verdict'), buttons = $$('#ui .pick button');
  const at = (x, y) => `translate(${x / 12.8}cqw, ${y / 12.8}cqw)`;
  let turn = 0, spot = [760, 250];
  const page = n => $$('.view img').forEach(i => i.classList.toggle('on', i.dataset.page === n));
  const tell = (text, cls = '') => { out.className = `verdict ${cls}`; out.textContent = text; };
  const play = async fixed => {
    const mine = ++turn, quick = calm.matches;
    press(buttons, buttons[+fixed]);
    const wait = ms => new Promise((ok, no) => setTimeout(() => mine === turn ? ok() : no('replaced'), quick ? 0 : ms));
    const go = async (x, y, ms = 750) => {
      if (!quick) cur.animate({ transform: [at(...spot), at(x, y)] }, { duration: ms, easing: 'cubic-bezier(.4,0,.1,1)', fill: 'forwards' });
      else cur.style.transform = at(x, y);
      spot = [x, y];
      await wait(ms);
      if (!quick) tap.animate({ transform: [`${at(x, y)} scale(.3)`, `${at(x, y)} scale(1.2)`], opacity: [1, 0] }, 450);
      await wait(260);
    };
    try {
      page('step-one'); path.textContent = '/checkout-step-one.html'; tell('The test presses Continue.');
      await wait(500);
      await go(1155, 620);
      path.textContent = '/checkout-step-two.html';
      if (fixed) {
        tell('The address changed, but the page hasn’t. The test waits for Finish.');
        await wait(1500); page('step-two'); await wait(700);
        tell('Finish is here. Now it presses Cancel.');
        await go(125, 463); page('products'); path.textContent = '/inventory.html';
        tell('Right page: back to the products.', 'good');
      } else {
        tell('The address changed, but the old page is still showing.');
        await wait(900);
        await go(125, 620); page('cart'); path.textContent = '/cart.html';
        tell('Wrong page. It pressed the old page’s Cancel.', 'bad');
      }
    } catch (e) { if (e !== 'replaced') throw e; }
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => play(!!i)));
  cur.style.transform = at(...spot);
  if (calm.matches) play(false);
  else new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { o.disconnect(); if (!document.body.classList.contains('paused') && !turn) play(false); } }, { threshold: .6 }).observe($('.browser'));
}

// AI: four questions, one sample call
{
  const ASK = [
    [[1], 'bad', 'No. The hotel’s policy says 1 PM, for a fee. I flag it.'],
    [[0, 1], 'good', 'Yes. It heard a late checkout request.'],
    [[1], 'bad', 'No. It gave away something the hotel charges for.'],
    [[2, 3], 'good', 'Not this time. It kept the guest’s details private.'],
  ];
  const buttons = $$('.qs button'), lines = $$('.talk li'), out = $('.reply');
  const ask = i => {
    const [hit, cls, text] = ASK[i];
    press(buttons, buttons[i]);
    lines.forEach((l, j) => { l.className = hit.includes(j) ? cls : 'dimmed'; });
    out.className = `verdict reply ${cls}`; out.textContent = text;
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => ask(i)));
  ask(0);
}

// Release: send the build through again
$('[data-again]').addEventListener('click', () => {
  const g = $('#release');
  g.classList.remove('seen');
  g.offsetWidth; // restart the transition from the far end
  requestAnimationFrame(() => requestAnimationFrame(() => g.classList.add('seen')));
});
