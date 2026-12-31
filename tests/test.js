// Plays the whole app at phone and laptop size, in parallel.
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), shots = process.env.SHOTS; const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split('?')[0] === '/' ? 'index.html' : q.url.split('?')[0]);
  fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' }[path.extname(f)] || 'text/plain' }); r.end(d); }); });
const drag = async (p, a, b) => { const A = await a.boundingBox(), B = await b.boundingBox(); await p.mouse.move(A.x + A.width / 2, A.y + A.height / 2); await p.mouse.down(); await p.mouse.move(B.x + B.width / 2, B.y + 20, { steps: 6 }); await p.mouse.up(); };

async function open(b, base, name, opt) {
  const c = await b.newContext(opt), p = await c.newPage(); p.on('pageerror', e => fails.push(name + ' error: ' + e.message));
  await p.route(/googleapis|gstatic|youtube/, r => r.abort());
  p.fits = async w => { const o = await p.evaluate(() => { const W = document.documentElement.clientWidth; return document.documentElement.scrollWidth > W ? 'page' : [...document.querySelectorAll('main *')].filter(e => !e.closest('svg') && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline' && e.clientWidth).map(e => e.className || e.tagName).slice(0, 3).join(); }); ok(!o, `${name} ${w} overflows: ${o}`); };
  p.shot = n => shots ? p.screenshot({ path: `${shots}/${name}-${n}.png`, fullPage: true }) : 0;
  await p.goto(base); return p;
}
async function exercise(p, x, name, big) {
  const el = p.locator('#ex');
  if (x.type === 'order') {
    if (big) { const g = el.locator('.grip'); const t = await el.locator('li b').first().textContent(); await drag(p, g.nth(0), g.nth(3)); ok(await el.locator('li b').first().textContent() !== t, name + ' sort drag did nothing'); }
    await el.locator('#check').click(); ok(await el.locator('.fb .no').count() === 1 || await el.locator('.fb .yes').count() === 1, name + ' order feedback');
    for (let i = 0; i < x.items.length; i++) for (;;) { const ts = await el.locator('li b').allTextContents(), at = ts.indexOf(x.items[i].t); if (at === i) break; await el.locator('li').nth(at).locator('[data-m="-1"]').click(); }
    if (await el.locator('#check').count()) await el.locator('#check').click();
  } else if (x.type === 'inspect') {
    await el.locator('.form button').nth(x.rows.findIndex(r => !r.fixes)).click(); ok(await el.locator('.no').count() === 1, name + ' fine-line feedback');
    for (let i = 0; i < x.rows.length; i++) { const r = x.rows[i]; if (!r.fixes) continue; await el.locator('.form button').nth(i).click(); await el.locator('[data-f]', { hasText: r.fixes.find(f => !f.ok).t }).first().click(); ok(await el.locator('.no').count() === 1, name + ' wrong-fix feedback'); await el.getByRole('button', { name: r.fixes.find(f => f.ok).t, exact: true }).click(); }
  } else if (x.type === 'place') {
    const put = async (c, to) => { const chip = el.locator(`[data-c="${c}"]`), slot = el.locator(`[data-drop="${to}"]`); if (big) { await slot.evaluate(e => e.scrollIntoView({ block: 'center' })); await drag(p, chip, slot); } else { await chip.click(); await slot.locator('h4').click(); } };
    const right = x.chips.map((c, i) => [i, c.to]).filter(c => c[1] !== null), n = right.length;
    for (let i = 0; i < n; i++) await put(right[i][0], right[(i + (x.mode === 'form' ? 1 : 2)) % n][1]);
    await el.locator('#check').click(); ok(await el.locator('.fb .no').count() === 1, name + ' wrong placement feedback');
    if (x.mode === 'form') for (const [i] of right) await put(i, 'tray');
    for (const [i, t] of right) await put(i, t); await el.locator('#check').click(); ok(await el.locator('.fb .yes').count() === 1, name + ' place win');
  } else for (const c of x.cases) {
    await el.locator(`[data-d="${c.ans}"]`).click(); if (c.next) await el.getByRole('button', { name: c.next.find(o => o.ok).t }).click(); await p.fits('desk'); await el.locator('#dn').click();
  }
  ok(await p.locator('.score').count() === 1, name + ' ' + x.type + ' finishes');
}
async function run(b, base, name, opt) {
  const p = await open(b, base, name, opt), big = name === 'laptop'; await p.fits('home'); await p.shot('home');
  const L = await p.evaluate(() => JSON.parse(JSON.stringify(LESSONS)));
  for (const l of L) {
    await p.evaluate(h => location.hash = h, l.id + '-watch'); await p.waitForSelector('.stage svg');
    for (let i = 0; i < l.scenes.length; i++) { await p.fits(l.id + ' scene'); if (shots && big) { await p.waitForTimeout(80); await p.addStyleTag({ content: '.an{animation:none!important}' }); await p.locator('.stage').screenshot({ path: `${shots}/${l.id}-s${i}.png` }); } await p.click('#fwd'); }
    await p.shot(l.id + '-watch'); await p.click('#onward a');
    for (let i = 0; i < l.visuals.length; i++) { await p.fits(l.id + ' visual ' + i); await p.shot(l.id + '-v' + i); if (l.visuals[i].type === 'doc') { await p.locator('.sheet button').last().click(); ok(await p.locator('.note p').textContent() === l.visuals[i].rows.at(-1).n, 'hotspot'); } if (i < l.visuals.length - 1) await p.click('#vn'); }
    await p.click('#onward a');
    for (let i = 0; i < l.exercises.length; i++) { await p.fits(l.id + ' ex ' + i); await p.shot(l.id + '-x' + i); await exercise(p, l.exercises[i], `${name} ${l.id}`, big); await p.fits(l.id + ' ex done ' + i); await p.shot(l.id + '-xd' + i); if (i < l.exercises.length - 1) await p.click('#nx'); }
    await p.click('#onward a');
    const take = async wrong => { for (let i = 0; i < 5; i++) { const o = l.quiz[i].a, pick = i < wrong ? o.find(a => !a.ok) : o.find(a => a.ok); await p.locator('.opts').getByRole('button', { name: pick.t, exact: true }).click(); ok((await p.locator('.fb').textContent()).includes(pick.why), 'explains'); if (i === 0) { await p.fits(l.id + ' quiz'); await p.shot(l.id + '-q'); } await p.click('#qn'); } };
    await take(2); ok(await p.locator('.huge').textContent() === '3 of 5', 'score 3'); ok(await p.evaluate(i => !Store.done(i), l.id), 'fail does not complete');
    await p.evaluate(() => location.hash = 'home'); await p.waitForSelector('.stats'); ok(await p.locator('.weak li').count() > 0, name + ' weak spots appear');
    await p.shot('mid-' + l.id); await p.evaluate(h => location.hash = h, l.id + '-quiz'); await p.waitForSelector('.quiz'); await take(0); ok(await p.evaluate(i => Store.done(i), l.id), l.id + ' completes'); await p.shot(l.id + '-r');
  }
  await p.reload(); await p.evaluate(() => location.hash = 'home'); await p.waitForSelector('.stats'); ok((await p.locator('.stats b').first().textContent()) === '3 of 3', name + ' saved after reload'); await p.fits('home end'); await p.shot('end');
  const code = await p.evaluate(() => Store.exportCode()); const q = await open(b, base, name + '2', opt);
  await q.fill('#code', 'PT1.bad!'); await q.click('#load'); ok((await q.textContent('#moved')).includes('did not work'), 'bad code refused');
  await q.fill('#code', code); await q.click('#load'); ok(await q.locator('.stats b').first().textContent() === '3 of 3', 'code moves progress');
  await q.click('#reset'); await q.click('#yes'); ok(await q.locator('.stats b').first().textContent() === '0 of 3', 'reset');
}
async function timing(b, base) { // real playback, voice off, sped-up clock
  const c = await b.newContext(), p = await c.newPage(); await p.clock.install(); await p.route(/googleapis|gstatic/, r => r.abort()); await p.goto(base + '#m2-l1-watch');
  if (await p.locator('#voice').count()) await p.click('#voice'); await p.click('#play'); await p.clock.runFor(8000); await p.click('#play'); const t = await p.textContent('#time'); await p.clock.runFor(5000); ok(await p.textContent('#time') === t, 'pause holds'); ok(!t.startsWith('0:00'), 'clock runs ' + t);
  await p.click('#play'); await p.clock.runFor(110000); ok(await p.locator('#onward a').count() === 1, 'explainer plays to the end: ' + await p.textContent('#time'));
}
async function content(b, base) {
  const c = await b.newContext(), p = await c.newPage(); await p.route(/googleapis/, r => r.abort()); await p.goto(base);
  const bad = await p.evaluate(() => { const out = []; const n = s => (s.replace(/\bvs\./g, '').match(/[.?!]["']?(\s|$)/g) || []).length;
    const walk = o => { if (typeof o === 'string') { if (n(o) > 3 && !o.startsWith('<')) out.push(o); } else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (k !== 'art') walk(v); }; walk(LESSONS);
    for (const l of LESSONS) { if (l.quiz.length !== 5) out.push('quiz count'); for (const q of l.quiz) if (q.a.filter(a => a.ok).length !== 1 || q.a.some(a => !a.why)) out.push(q.q); for (const s of l.scenes) if (n(s.say) > 3) out.push(s.say); } return out; });
  ok(!bad.length, 'content: ' + bad.join(' | '));
}
(async () => { await new Promise(r => srv.listen(0, r)); const base = `http://localhost:${srv.address().port}/`, b = await chromium.launch();
  const safe = f => f.catch(e => fails.push(e.message.slice(0, 600)));
  await Promise.all([safe(run(b, base, 'phone', { viewport: { width: 375, height: 740 }, hasTouch: true, isMobile: true })), safe(run(b, base, 'laptop', { viewport: { width: 1280, height: 800 } })), safe(timing(b, base)), safe(content(b, base))]);
  await b.close(); srv.close(); console.log(`${checks} checks, ${fails.length} failures`); [...new Set(fails)].forEach(f => console.log('FAIL', f)); process.exit(fails.length ? 1 : 0); })();
