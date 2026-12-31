// Plays a list of scenes {say, art}. Captions always show; the voice is the browser's own.
function mountExplainer(el, scenes, onEnd) {
  const secs = s => Math.max(5, s.say.split(/\s+/).length / 2.3 + 1.2);
  const total = scenes.reduce((a, s) => a + secs(s), 0);
  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
  let i = 0, t = 0, playing = false, prev = 0, raf = 0, voice = !!synth, talking = false, ended = false, alive = true, turn = 0;

  el.innerHTML = `<div class="player">
    <div class="stage" id="stage"></div>
    <p class="caption" id="cap" aria-live="polite"></p>
    <div class="bar">
      <button id="play" class="solid">Play</button>
      <button id="back" aria-label="Previous scene">Back</button>
      <button id="fwd" aria-label="Next scene">Next</button>
      ${synth ? '<button id="voice" aria-pressed="true">Voice on</button>' : ''}
      <span id="time"></span>
    </div>
    <div class="ticks">${scenes.map((_, n) => `<button data-n="${n}" aria-label="Go to scene ${n + 1}"><i></i></button>`).join('')}</div>
  </div>`;
  const $ = id => el.querySelector('#' + id);
  const fmt = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

  function hush() { turn++; talking = false; if (synth) synth.cancel(); }
  function speak() {
    hush();
    if (!voice || !playing) return;
    const mine = turn, u = new SpeechSynthesisUtterance(scenes[i].say);
    u.lang = 'en-US';
    u.onstart = () => { if (mine === turn) talking = true; };
    u.onend = u.onerror = () => { if (mine === turn) talking = false; };
    synth.speak(u);
  }
  function show(n) {
    i = n; t = 0; ended = false;
    $('stage').innerHTML = `<svg viewBox="0 0 640 360" role="img" aria-label="${esc(scenes[i].alt)}">${scenes[i].art}</svg>`;
    $('cap').textContent = scenes[i].say;
    speak(); paint();
  }
  function paint() {
    const before = scenes.slice(0, i).reduce((a, s) => a + secs(s), 0);
    $('time').textContent = fmt(before + Math.min(t, secs(scenes[i]))) + ' / ' + fmt(total);
    el.querySelectorAll('.ticks i').forEach((b, n) => b.style.width = (n < i ? 100 : n > i ? 0 : Math.min(100, t / secs(scenes[i]) * 100)) + '%');
    $('play').textContent = playing ? 'Pause' : ended ? 'Watch again' : 'Play';
    $('stage').classList.toggle('paused', !playing && t > 0 && !ended);
  }
  function loop(now) {
    if (!playing || !alive) return;
    t += Math.min(.25, (now - prev) / 1000); prev = now;
    const d = secs(scenes[i]);
    // Wait for the voice, but never longer than three times the caption time.
    if (t >= d && (!talking || t > d * 3)) {
      if (i < scenes.length - 1) show(i + 1);
      else { playing = false; ended = true; hush(); paint(); onEnd(); return; }
    }
    paint(); raf = requestAnimationFrame(loop);
  }
  function setPlay(on) {
    cancelAnimationFrame(raf);
    const fresh = on && ended;
    playing = on;
    if (fresh) show(0); else if (on) speak(); else hush();
    paint();
    if (on) { prev = performance.now(); raf = requestAnimationFrame(loop); }
  }
  $('play').onclick = () => setPlay(!playing);
  $('back').onclick = () => show(Math.max(0, i - 1));
  $('fwd').onclick = () => { if (i < scenes.length - 1) show(i + 1); else { cancelAnimationFrame(raf); playing = false; ended = true; hush(); paint(); onEnd(); } };
  if (synth) $('voice').onclick = e => {
    voice = !voice; e.target.textContent = voice ? 'Voice on' : 'Voice off'; e.target.setAttribute('aria-pressed', voice); speak();
  };
  el.querySelectorAll('.ticks button').forEach(b => b.onclick = () => show(+b.dataset.n));
  show(0);
  return () => { alive = false; playing = false; cancelAnimationFrame(raf); hush(); };
}
