// Captioned visuals. Each has a type, a title, a caption and a source label.
const Visuals = {
  flow: v => `<ol class="flow">${v.steps.map(s => `<li class="${s.out ? 'out' : ''}"><b>${esc(s.t)}</b><span>${esc(s.who)}</span></li>`).join('')}</ol>
    ${v.key ? `<p class="key"><i></i>${esc(v.key[0])}<i class="out"></i>${esc(v.key[1])}</p>` : ''}`,
  doc: v => `<div class="labelled"><div class="sheet"><h4>${esc(v.head)}</h4>${v.rows.map((r, i) =>
      `<button data-i="${i}" aria-pressed="${i === 0}"><em>${i + 1}</em><span>${esc(r.k)}</span><b>${esc(r.v)}</b></button>`).join('')}</div>
    <div class="note" aria-live="polite"><strong></strong><p></p><small>Tap each line to see what it does.</small></div></div>`,
  split: v => `<div class="split">${v.cols.map(c => `<section><h4>${esc(c.t)}</h4><p class="big">${esc(c.big)}</p><p>${esc(c.p)}</p></section>`).join('')}</div>`,
  tree: v => `<div class="tree"><p class="ask">${esc(v.ask)}</p><div>${v.arms.map(a => `<section><span>${esc(a.if)}</span><b>${esc(a.then)}</b><p>${esc(a.p)}</p></section>`).join('')}</div></div>`,
  bars: v => { const max = Math.max(...v.rows.map(r => r.parts.reduce((a, p) => a + p[1], 0)));
    return `<div class="bars">${v.rows.map(r => { const sum = r.parts.reduce((a, p) => a + p[1], 0);
      return `<div class="${r.win ? 'win' : ''}"><p><b>${esc(r.t)}</b><strong>$${sum.toLocaleString('en-US')}</strong></p>
      <div class="track">${r.parts.map((p, i) => `<i class="p${i}" style="width:${p[1] / max * 100}%"></i>`).join('')}</div>
      <p class="sub">${r.parts.filter(p => p[1]).map(p => `${esc(p[0])} $${p[1].toLocaleString('en-US')}`).join(' + ')}</p><p class="${r.win ? 'good' : 'bad'}">${esc(r.note)}</p></div>`; }).join('')}</div>`; },
  match: v => `<div class="match"><div class="three">${v.docs.map(d => `<section><h4>${esc(d.t)}</h4>${d.l.map(x => `<p>${esc(x)}</p>`).join('')}</section>`).join('')}</div>
    <p class="verdict">${esc(v.verdict)}</p></div>`,
  line: v => `<ol class="line">${v.pts.map(p => `<li><b>${esc(p.d)}</b><span>${esc(p.t)}</span></li>`).join('')}</ol>`
};
function sourceTag(s) {
  return s && s.url ? `<p class="src official"><b>Official source</b> <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.t)}</a></p>`
    : `<p class="src"><b>General industry practice</b> Every company sets its own details.</p>`;
}
function mountVisuals(el, list, onEnd) {
  let i = 0;
  function show() {
    const v = list[i];
    el.innerHTML = `<article class="visual"><h3>${esc(v.title)}</h3><div class="fig">${Visuals[v.type](v)}</div>
      <p class="cap">${esc(v.cap)}</p>${sourceTag(v.src)}</article>
      <div class="pager"><button id="vb" ${i ? '' : 'disabled'}>Back</button><span>${i + 1} of ${list.length}</span>
      <button id="vn" class="${i < list.length - 1 ? 'solid' : ''}" ${i < list.length - 1 ? '' : 'disabled'}>Next picture</button></div>`;
    if (v.type === 'doc') {
      const pick = n => {
        el.querySelectorAll('.sheet button').forEach((b, k) => b.setAttribute('aria-pressed', k === n));
        el.querySelector('.note strong').textContent = v.rows[n].k;
        el.querySelector('.note p').textContent = v.rows[n].n;
      };
      el.querySelectorAll('.sheet button').forEach(b => b.onclick = () => pick(+b.dataset.i));
      pick(0);
    }
    el.querySelector('#vb').onclick = () => { i--; show(); };
    el.querySelector('#vn').onclick = () => { i++; show(); };
    if (i === list.length - 1) onEnd();
  }
  show();
}
