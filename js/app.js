{
const main = document.getElementById('main'), top_ = document.getElementById('top');
const STEP = { watch: 'Watch', see: 'See', do: 'Do', quiz: 'Quiz' };
const ORDER = Store.STEPS;
let stop = null;
const ofModule = n => LESSONS.filter(l => l.module === n);
const modPct = n => { const ls = ofModule(n); return ls.length ? ls.reduce((a, l) => a + Store.lesson(l.id).steps.length, 0) / (ls.length * 4) : 0; };
// First unfinished step of a lesson
const resume = l => `${l.id}-${ORDER.find(s => !Store.lesson(l.id).steps.includes(s)) || 'watch'}`;
const embedsWork = /^https?:$/.test(location.protocol) && !/claude/i.test(location.hostname);

function planeMap() {
  const x0 = 62, w = 86;
  const secs = MODULES.map((m, i) => { const x = x0 + i * w, built = ofModule(m.n).length, p = modPct(m.n);
    return `<g><rect x="${x}" y="100" width="${w}" height="130" fill="${built ? '#5f7c5c' : '#33574a'}"/><rect x="${x}" y="100" width="${w * p}" height="130" fill="#c9cf4e"/>
      <path d="M${x + w} 100V230" stroke="#17332a" stroke-width="3" stroke-dasharray="${p === 1 ? '0' : '8 6'}"/></g>`; }).join('');
  const nums = MODULES.map((m, i) => `<text x="${x0 + i * w + w / 2}" y="205" text-anchor="middle" font-size="38" font-weight="700" fill="${modPct(m.n) > .55 ? '#17332a' : '#fff'}">${m.n}</text>`).join('');
  const full = MODULES.filter(m => modPct(m.n) === 1).length;
  return `<svg class="plane" viewBox="0 0 1000 330" role="img" aria-label="Airplane in assembly. ${full} of 10 sections complete.">
    <defs><clipPath id="body"><path d="M40 176 C52 132 110 112 180 110 L790 110 C870 112 940 122 966 134 C930 176 860 218 760 224 L170 224 C90 224 46 208 40 176Z"/></clipPath></defs>
    <path d="M0 300H1000V330H0Z" fill="#10261e"/><path d="M60 306 H940" stroke="#c9cf4e" stroke-width="3" stroke-dasharray="26 18"/>
    <path d="M770 114 L874 6 L936 6 L914 124Z" fill="${full === 10 ? '#c9cf4e' : '#466a5a'}"/><path d="M884 6 L936 6 L914 124 L880 116Z" fill="#000" opacity=".14"/>
    <g clip-path="url(#body)">${secs}<path d="M40 190 C300 224 700 220 966 140 L966 240 L40 240Z" fill="#000" opacity=".14"/>
    ${[...Array(28)].map((_, i) => i > 10 && i < 13 ? '' : `<rect x="${150 + i * 26}" y="134" width="12" height="16" rx="5" fill="#17332a"/>`).join('')}
    <path d="M52 156 L74 132 L112 124 L112 150 Z" fill="#bfe0e6"/></g>
    <path d="M400 216 L590 216 L700 292 L640 292Z" fill="#7d9a86"/><path d="M400 216 L590 216 L604 226 L432 226Z" fill="#a5bda9"/>
    <path d="M396 246 h86 c14 6 14 32 0 38 h-86 c-10 -8 -10 -30 0 -38Z" fill="#d8452b"/><ellipse cx="396" cy="265" rx="10" ry="19" fill="#10261e"/>
    <path d="M150 224 v66 M560 226 v62" stroke="#a5bda9" stroke-width="7"/><circle cx="150" cy="290" r="13" fill="#0b1a14"/><circle cx="560" cy="290" r="15" fill="#0b1a14"/>${nums}</svg>`;
}

function dashboard() {
  const total = LESSONS.length, done = LESSONS.filter(l => Store.done(l.id)).length;
  const avg = k => { const v = LESSONS.map(l => Store.lesson(l.id)[k]).filter(x => x !== null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) + '%' : 'None yet'; };
  const next = LESSONS.find(l => !Store.done(l.id)), weak = Store.weak(), started = LESSONS.some(l => Store.lesson(l.id).steps.length);
  main.innerHTML = `<section class="hero"><div class="wrap"><div class="lead"><h1>${done === total ? 'Module 2 is bolted on' : started ? 'Keep building' : 'Build the plane, learn the job'}</h1>
      <p>Each module you finish fills in a section of the airplane.</p>
      ${next ? `<a class="cta" href="#${resume(next)}">${Store.lesson(next.id).steps.length ? 'Continue' : 'Start'}: ${esc(next.t)}</a>` : `<a class="cta" href="#${LESSONS[0].id}-quiz">Retake a quiz</a>`}</div>${planeMap()}</div></section>
    <section class="wrap stats" aria-label="Your scores"><div><b>${done} of ${total}</b><span>lessons finished</span></div><div><b>${avg('quiz')}</b><span>average best quiz</span></div><div><b>${avg('exercise')}</b><span>average best exercise</span></div></section>
    <div class="wrap cols"><section><h2>Module 2: The procurement cycle</h2><div class="lessons">${LESSONS.map(l => { const s = Store.lesson(l.id);
      return `<a href="#${resume(l)}"><b>${esc(l.t)}</b><span>${l.mins} min${s.quiz !== null ? ` · best quiz ${s.quiz}%` : ''}</span><i class="dots">${ORDER.map(k => `<em class="${s.steps.includes(k) ? 'on' : ''}">${STEP[k]}</em>`).join('')}</i></a>`; }).join('')}</div>
      <h2>Rest of the course</h2><p>These unlock as they are built.</p><ul class="mods">${MODULES.filter(m => !ofModule(m.n).length).map(m => `<li><b>${m.n}</b><div>${esc(m.t)}<span>${esc(m.p)}</span></div></li>`).join('')}</ul></section>
    <aside><h2>Weak spots</h2>${weak.length ? `<ul class="weak">${weak.map(x => { const l = LESSONS.find(q => q.quiz.some(z => z.topic === x.t)); return `<li><div><b>${esc(TOPICS[x.t] || x.t)}</b><span>${Math.round(x.rate * 100)}% right lately</span></div>${l ? `<a href="#${l.id}-see">Review</a>` : ''}</li>`; }).join('')}</ul>`
      : `<p>${Object.keys(Store.topics).length ? 'Nothing below 75% right now. Nice work.' : 'Take a quiz and any shaky topics will show up here.'}</p>`}
      <h2>Move to another device</h2><p>Progress saves in this browser only. Copy the code here, then load it on your other device.</p>
      <div class="move"><button id="copy">Copy my code</button><textarea id="code" rows="3" aria-label="Progress code" placeholder="Paste a code from another device" spellcheck="false"></textarea><button id="load">Load this code</button><p id="moved" role="status"></p></div>
      <h2>Start over</h2><div id="wipe"><button id="reset">Erase progress</button></div></aside></div>`;
  const say = t => document.getElementById('moved').textContent = t;
  document.getElementById('copy').onclick = async () => {
    const box = document.getElementById('code'); box.value = Store.exportCode(); box.select();
    try { await navigator.clipboard.writeText(box.value); say('Copied. Paste it on your other device.'); } catch (e) { say('Select the code above and copy it.'); }
  };
  document.getElementById('load').onclick = () => {
    if (Store.importCode(document.getElementById('code').value)) { dashboard(); document.getElementById('moved').textContent = 'Loaded. Your best scores from both devices are kept.'; }
    else say('That code did not work. Copy the whole thing, starting with PT1.');
  };
  document.getElementById('reset').onclick = () => {
    document.getElementById('wipe').innerHTML = '<p>This erases every score on this device.</p><button id="yes" class="danger">Yes, erase</button> <button id="no">Keep it</button>';
    document.getElementById('yes').onclick = () => { Store.reset(); dashboard(); };
    document.getElementById('no').onclick = dashboard;
  };
}

function lessonPage(l, step) {
  Store.visit(`${l.id}-${step}`);
  const s = Store.lesson(l.id), n = LESSONS.filter(x => x.module === l.module).indexOf(l) + 1;
  main.innerHTML = `<section class="lhead"><div class="wrap"><p>Module ${l.module}, lesson ${n}</p><h1>${esc(l.t)}</h1>
    <nav aria-label="Lesson steps">${ORDER.map(k => `<a href="#${l.id}-${k}" class="${s.steps.includes(k) ? 'on' : ''}" ${k === step ? 'aria-current="step"' : ''}>${STEP[k]}</a>`).join('')}</nav></div></section>
    <div class="wrap lesson"><div id="body"></div><div id="onward"></div></div>`;
  const body = document.getElementById('body');
  const onward = () => {
    Store.step(l.id, step);
    main.querySelector('nav [aria-current]').classList.add('on');
    const k = ORDER[ORDER.indexOf(step) + 1];
    document.getElementById('onward').innerHTML = `<a class="cta" href="#${l.id}-${k}">${{ see: 'Next: see how it works', do: 'Next: try it yourself', quiz: 'Next: take the quiz' }[k]}</a>`;
  };
  if (step === 'watch') watch(l, body, onward);
  if (step === 'see') mountVisuals(body, l.visuals, onward);
  if (step === 'do') practice(l, body, onward);
  if (step === 'quiz') quiz(l, body);
}

function watch(l, body, onward) {
  const e = l.extra, url = 'https://www.youtube.com/watch?v=' + e.id;
  body.innerHTML = `<div id="exp"></div>${sourceTag()}<section class="extra"><h3>Want a second take?</h3><p>${esc(e.t)}, from ${esc(e.by)} (${e.len}). This one is optional.</p>
    <div id="yt">${embedsWork ? '<button id="here">Play it here</button> ' : ''}<a href="${url}" target="_blank" rel="noopener">Open on YouTube</a></div></section>`;
  stop = mountExplainer(document.getElementById('exp'), l.scenes, onward);
  if (Store.lesson(l.id).steps.includes('watch')) onward();
  const h = document.getElementById('here');
  if (h) h.onclick = () => document.getElementById('yt').innerHTML = `<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${e.id}" title="${esc(e.t)}" allow="encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><a href="${url}" target="_blank" rel="noopener">Not playing? Open on YouTube</a>`;
}

function practice(l, body, onward) {
  let i = 0; const scores = [];
  function show() {
    const x = l.exercises[i];
    body.innerHTML = `<section class="ex"><p class="count">Exercise ${i + 1} of ${l.exercises.length}</p><h2>${esc(x.t)}</h2><p>${esc(x.how)}</p><div id="ex"></div><div id="exn"></div></section>`;
    Exercises[x.type](document.getElementById('ex'), x, score => {
      scores.push(score); Store.topic(l.exTopic[i], score >= 75);
      const more = i < l.exercises.length - 1;
      document.getElementById('exn').innerHTML = `<p class="score">First-try score: <b>${Math.round(score)}%</b></p>${more ? '<button class="solid" id="nx">Next exercise</button>' : '<button id="again">Do the exercises again</button>'}`;
      if (more) document.getElementById('nx').onclick = () => { i++; show(); scrollTo(0, 0); };
      else { Store.score(l.id, 'exercise', scores.reduce((a, b) => a + b, 0) / scores.length); onward(); document.getElementById('again').onclick = () => lessonPage(l, 'do'); }
    });
  }
  show();
}

function quiz(l, body) {
  mountQuiz(body, l.quiz, (right, n) => {
    const pass = right >= 4; Store.score(l.id, 'quiz', right / n * 100); if (pass) Store.step(l.id, 'quiz');
    if (pass) main.querySelector('nav [aria-current]').classList.add('on');
    const next = LESSONS[LESSONS.indexOf(l) + 1], left = ORDER.filter(s => !Store.lesson(l.id).steps.includes(s));
    body.innerHTML = `<div class="result"><p class="huge">${right} of ${n}</p><h2>${pass ? 'You passed' : 'Not yet, and that is fine'}</h2>
      <p>${pass ? (left.length ? `Still to do in this lesson: ${left.map(s => STEP[s]).join(', ')}.` : 'This lesson is complete.') : 'You need 4 of 5 to finish the lesson. Look at the pictures again, then retake it.'}</p>
      <blockquote><b>Say it in an interview</b>${esc(l.say)}</blockquote>
      <div class="acts">${pass ? (next ? `<a class="cta" href="#${resume(next)}">Next lesson: ${esc(next.t)}</a>` : '<a class="cta" href="#home">Back to dashboard</a>') : `<a class="cta" href="#${l.id}-see">Review the pictures</a>`}<button id="re">Retake the quiz</button></div></div>`;
    document.getElementById('re').onclick = () => lessonPage(l, 'quiz'); scrollTo(0, 0);
  });
}

function route(e) {
  if (location.hash === '#main') return;
  if (stop) { stop(); stop = null; }
  const m = /^#(m\d+-l\d+)-(watch|see|do|quiz)$/.exec(location.hash), l = m && LESSONS.find(x => x.id === m[1]);
  top_.innerHTML = `<div class="wrap"><a href="#home">Procurement trainer</a>${l ? '<a href="#home">Dashboard</a>' : ''}</div>${Store.canSave ? '' : '<p class="warn">This browser is blocking saved data, so progress will be lost when you close the page.</p>'}`;
  document.title = l ? `${l.t} | Procurement trainer` : 'Procurement trainer';
  if (l) lessonPage(l, m[2]); else dashboard();
  if (e) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
}
addEventListener('hashchange', route);
route();
}
