function mountQuiz(el, qs, onEnd) {
  let i = 0, right = 0;
  function show() {
    const q = qs[i], opts = shuffle(q.a);
    el.innerHTML = `<div class="quiz"><p class="count">Question ${i + 1} of ${qs.length}</p><h3>${esc(q.q)}</h3>
      <div class="opts">${opts.map((o, n) => `<button data-n="${n}">${esc(o.t)}</button>`).join('')}</div><div class="fb" aria-live="polite"></div></div>`;
    el.querySelectorAll('.opts button').forEach(b => b.onclick = () => {
      const o = opts[+b.dataset.n], good = opts.find(x => x.ok);
      if (o.ok) right++;
      Store.topic(q.topic, !!o.ok);
      el.querySelectorAll('.opts button').forEach((x, n) => { x.disabled = true; if (opts[n].ok) x.className = 'right'; });
      if (!o.ok) b.className = 'wrong';
      el.querySelector('.fb').innerHTML = `<div class="${o.ok ? 'yes' : 'no'}"><b>${o.ok ? 'Correct' : 'Not quite'}</b><p>${esc(o.why)}</p></div>
        ${o.ok ? '' : `<div class="yes"><b>Better answer: ${esc(good.t)}</b><p>${esc(good.why)}</p></div>`}
        <button id="qn" class="solid">${i < qs.length - 1 ? 'Next question' : 'See my score'}</button>`;
      const n = el.querySelector('#qn');
      n.onclick = () => { if (++i < qs.length) show(); else onEnd(right, qs.length); };
      n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' });
    });
  }
  show();
}
