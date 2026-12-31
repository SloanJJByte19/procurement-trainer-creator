// Each exercise: (el, data, done) and calls done(percent) once, based on the first try.
// Drag with a finger or mouse, or tap an item and then tap where it goes.
function enableDrag(root, itemSel, onDrop) {
  let held = null;
  const drop = (item, target) => { held = null; onDrop(item, target); };
  const clear = () => { held = null; root.querySelectorAll('.held').forEach(x => x.classList.remove('held')); };
  root.querySelectorAll(itemSel).forEach(item => {
    item.onpointerdown = e => {
      if (e.button) return;
      const x0 = e.clientX, y0 = e.clientY; let ghost = null;
      const move = ev => {
        if (!ghost && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 6) {
          ghost = item.cloneNode(true); ghost.classList.add('ghost'); ghost.style.width = item.offsetWidth + 'px';
          document.body.append(ghost); item.classList.add('lifting');
        }
        if (ghost) ghost.style.transform = `translate(${ev.clientX - item.offsetWidth / 2}px,${ev.clientY - 22}px)`;
        if (ghost) { const t = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-drop]');
          root.querySelectorAll('.over').forEach(o => o !== t && o.classList.remove('over')); if (t) t.classList.add('over'); }
      };
      const up = ev => {
        removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
        item.classList.remove('lifting'); root.querySelectorAll('.over').forEach(o => o.classList.remove('over'));
        if (!ghost) return; // a tap: the click handler deals with it
        ghost.remove(); item.dataset.dragged = '1'; setTimeout(() => delete item.dataset.dragged, 0);
        const t = ev.type === 'pointerup' && document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-drop]');
        if (t && root.contains(t)) { clear(); drop(item, t); }
      };
      addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    };
    item.onclick = e => {
      if (item.dataset.dragged) return;
      e.stopPropagation(); const again = held === item; clear();
      if (!again) { held = item; item.classList.add('held'); }
    };
  });
  root.querySelectorAll('[data-drop]').forEach(t => t.onclick = () => { if (held) { const h = held; clear(); drop(h, t); } });
}

const Exercises = {
  // Put steps in order
  order(el, x, done) {
    let list = shuffle(x.items); let tries = 0;
    while (list.every((v, i) => v === x.items[i])) list = shuffle(x.items);
    function draw(marks) {
      el.innerHTML = `<ol class="sort">${list.map((s, i) => `<li data-i="${i}" class="${marks ? (marks[i] ? 'ok' : 'off') : ''}">
        <span class="grip" aria-hidden="true"></span><div><b>${esc(s.t)}</b>${marks ? `<small>${esc(marks[i] ? s.why : s.hint)}</small>` : ''}</div>
        <button data-m="-1" aria-label="Move ${esc(s.t)} up" ${i ? '' : 'disabled'}>↑</button><button data-m="1" aria-label="Move ${esc(s.t)} down" ${i < list.length - 1 ? '' : 'disabled'}>↓</button></li>`).join('')}</ol>
        <div class="fb" aria-live="polite">${marks ? (marks.every(Boolean) ? `<div class="yes"><b>That's the full cycle</b><p>${esc(x.win)}</p></div>`
          : `<div class="no"><b>${marks.filter(Boolean).length} of ${list.length} in the right place</b><p>Read the hints on the red cards, move them, then check again.</p></div>`) : ''}</div>
        ${marks && marks.every(Boolean) ? '' : '<button class="solid" id="check">Check my order</button>'}`;
      const c = el.querySelector('#check');
      if (c) c.onclick = () => {
        const m = list.map((s, i) => s === x.items[i]); tries++;
        if (tries === 1) el.first = m.filter(Boolean).length / list.length * 100;
        draw(m); if (m.every(Boolean)) done(el.first);
      };
      el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => {
        const i = +b.closest('li').dataset.i, d = +b.dataset.m; [list[i], list[i + d]] = [list[i + d], list[i]]; draw();
        const n = el.querySelector(`li[data-i="${i + d}"] [data-m="${d}"]`); (n.disabled ? n.parentNode.querySelector('[data-m]:not(:disabled)') : n).focus();
      });
      el.querySelectorAll('.sort li').forEach(li => li.querySelector('.grip').onpointerdown = e => {
        e.preventDefault(); li.classList.add('drag'); let y = e.clientY;
        const move = ev => {
          li.style.transform = `translateY(${ev.clientY - y}px)`;
          const p = li.previousElementSibling, n = li.nextElementSibling, top = li.offsetTop;
          const mid = q => { const r = q.getBoundingClientRect(); return r.top + r.height / 2; };
          if (p && ev.clientY < mid(p)) { p.before(li); y += li.offsetTop - top; }
          else if (n && ev.clientY > mid(n)) { n.after(li); y += li.offsetTop - top; }
          li.style.transform = `translateY(${ev.clientY - y}px)`;
        };
        const up = () => {
          removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
          list = [...el.querySelectorAll('.sort li')].map(q => list[+q.dataset.i]); draw();
        };
        addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
      });
    }
    draw();
  },

  // Tap the bad lines, then choose the fix
  inspect(el, x, done) {
    const bad = x.rows.filter(r => r.fixes).length; const fixed = new Set(); let slips = 0, open = null, msg = '';
    function draw() {
      el.innerHTML = `<p class="tally">${fixed.size} of ${bad} problems fixed</p><div class="form"><h4>${esc(x.head)}</h4>${x.rows.map((r, i) =>
        `<button data-i="${i}" class="${fixed.has(i) ? 'ok' : open === i ? 'open' : ''}" ${fixed.has(i) ? 'disabled' : ''}><span>${esc(r.k)}</span><b>${esc(fixed.has(i) ? r.fixes.find(f => f.ok).t : r.v)}</b></button>`).join('')}</div>
        <div class="fb" aria-live="polite">${msg}${open !== null ? `<div class="choose"><b>Good catch. ${esc(x.rows[open].ask)}</b>${x.rows[open].opts.map((f, n) => `<button data-f="${n}">${esc(f.t)}</button>`).join('')}</div>` : ''}</div>`;
      el.querySelectorAll('.form button').forEach(b => b.onclick = () => {
        const i = +b.dataset.i, r = x.rows[i];
        if (r.fixes) { open = i; r.opts = shuffle(r.fixes); msg = ''; }
        else { open = null; slips++; msg = `<div class="no"><b>This line is fine</b><p>${esc(r.fine)}</p></div>`; }
        draw(); el.querySelector('.fb').scrollIntoView({ block: 'nearest' });
      });
      el.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
        const f = x.rows[open].opts[+b.dataset.f];
        if (f.ok) { fixed.add(open); open = null; msg = `<div class="yes"><b>Fixed</b><p>${esc(f.why)}</p></div>`; }
        else { slips++; msg = `<div class="no"><b>Try another fix</b><p>${esc(f.why)}</p></div>`; }
        if (fixed.size === bad) { msg += `<div class="yes"><b>Ready to go</b><p>${esc(x.win)}</p></div>`; draw(); done(100 * bad / (bad + slips)); } else draw();
        el.querySelector('.fb').scrollIntoView({ block: 'nearest' });
      });
    }
    draw();
  },

  // Drag chips into slots. Works for sorting into groups and for filling in a form.
  place(el, x, done) {
    const chips = shuffle(x.chips.map((c, id) => ({ ...c, id }))); const where = {}; let first = null, marks = false;
    const single = x.mode === 'form', need = x.chips.filter(c => c.to !== null).length;
    function draw(msg = '') {
      const chip = c => `<button class="chip ${marks ? (c.to === where[c.id] ? 'ok' : 'off') : ''}" data-c="${c.id}">${esc(c.t)}</button>`;
      const placed = Object.values(where).filter(v => v !== undefined).length;
      el.innerHTML = `<div class="${single ? 'pofields' : 'buckets'}">${x.slots.map((s, i) => `<div class="slot" data-drop="${i}" role="button" tabindex="0" aria-label="Place in ${esc(s)}"><h4>${esc(s)}</h4>
          ${chips.filter(c => where[c.id] === i).map(chip).join('') || '<i>Drop here</i>'}</div>`).join('')}</div>
        <div class="tray" data-drop="tray"><h4>${esc(x.tray)}</h4>${chips.filter(c => where[c.id] === undefined).map(chip).join('') || '<i>All placed</i>'}</div>
        <div class="fb" aria-live="polite">${msg}</div>${el.won ? '' : `<button class="solid" id="check" ${placed < need ? 'disabled' : ''}>${placed < need ? `Place ${need - placed} more` : 'Check my work'}</button>`}`;
      if (!el.won) enableDrag(el, '.chip', (item, t) => {
        const id = +item.dataset.c, to = t.dataset.drop === 'tray' ? undefined : +t.dataset.drop;
        if (single && to !== undefined) for (const k in where) if (where[k] === to) where[k] = undefined;
        where[id] = to; marks = false; draw();
      });
      el.querySelectorAll('.slot').forEach(s => s.onkeydown = e => { if (e.target === s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); s.click(); } });
      const ch = el.querySelector('#check');
      if (ch) ch.onclick = () => {
        const good = x.chips.filter((c, id) => c.to !== null && where[id] === c.to).length; marks = true;
        if (first === null) first = good / need * 100;
        if (good === need) { el.won = true; draw(`<div class="yes"><b>All correct</b><p>${esc(x.win)}</p></div>`); done(first); }
        else {
          const wrong = chips.filter(c => where[c.id] !== undefined && c.to !== where[c.id]);
          draw(`<div class="no"><b>${good} of ${need} right</b>${wrong.slice(0, 3).map(c => `<p>${esc(c.t)}: ${esc(c.why)}</p>`).join('')}</div>`);
        }
        el.querySelector('.fb').scrollIntoView({ block: 'nearest' });
      };
    }
    draw();
  },

  // Three-way match desk
  desk(el, x, done) {
    let i = 0, right = 0;
    const money = n => '$' + n.toLocaleString('en-US');
    function show() {
      const c = x.cases[i]; let clean = true;
      el.innerHTML = `<p class="tally">Invoice ${i + 1} of ${x.cases.length}</p>
        <table class="desk"><thead><tr><th></th><th>PO</th><th>Receipt</th><th>Invoice</th></tr></thead><tbody>
        ${c.rows.map(r => `<tr><th>${esc(r[0])}</th>${r.slice(1).map(v => `<td>${v === null ? '<span class="na">not listed</span>' : typeof v === 'number' ? money(v) : esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>
        <p class="memo"><b>Note:</b> ${esc(c.note)}</p>
        <div class="decide"><button data-d="pay">Approve payment</button><button data-d="hold">Put on hold</button></div><div class="fb" aria-live="polite"></div>`;
      const fb = el.querySelector('.fb');
      const next = () => {
        if (clean) right++;
        fb.insertAdjacentHTML('beforeend', `<button class="solid" id="dn">${i < x.cases.length - 1 ? 'Next invoice' : 'Finish'}</button>`);
        const b = fb.querySelector('#dn'); b.scrollIntoView({ block: 'nearest' });
        b.onclick = () => { if (++i < x.cases.length) { show(); el.scrollIntoView({ block: 'start' }); } else {
          const s = right / x.cases.length * 100;
          el.innerHTML = `<div class="fb"><div class="yes"><b>${right} of ${x.cases.length} handled right the first time</b><p>${esc(x.win)}</p></div></div>`; done(s); } };
      };
      el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
        el.querySelectorAll('[data-d]').forEach(q => { q.disabled = true; if (q.dataset.d === c.ans) q.classList.add('right'); });
        if (b.dataset.d !== c.ans) { clean = false; b.classList.add('wrong'); }
        fb.innerHTML = `<div class="${clean ? 'yes' : 'no'}"><b>${clean ? 'Right call' : 'Not this one'}</b><p>${esc(c.why)}</p></div>`;
        if (c.ans === 'pay') return next();
        const o = shuffle(c.next);
        fb.insertAdjacentHTML('beforeend', `<div class="choose"><b>What do you do next?</b>${o.map((q, n) => `<button data-o="${n}">${esc(q.t)}</button>`).join('')}</div>`);
        fb.querySelectorAll('[data-o]').forEach(q => q.onclick = () => {
          const p = o[+q.dataset.o]; if (!p.ok) clean = false;
          fb.querySelectorAll('[data-o]').forEach((z, n) => { z.disabled = true; if (o[n].ok) z.classList.add('right'); });
          if (!p.ok) q.classList.add('wrong');
          fb.insertAdjacentHTML('beforeend', `<div class="${p.ok ? 'yes' : 'no'}"><b>${p.ok ? 'Good next step' : 'There is a better step'}</b><p>${esc(p.why)}</p></div>`); next();
        });
        fb.scrollIntoView({ block: 'nearest' });
      });
    }
    show();
  }
};
