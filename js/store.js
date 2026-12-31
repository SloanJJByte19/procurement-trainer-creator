// Saves progress in this browser. Falls back to memory if storage is blocked.
const Store = (() => {
  const KEY = 'procurement-trainer.v1';
  const STEPS = ['watch', 'see', 'do', 'quiz'];
  const blank = () => ({ lessons: {}, topics: {}, last: null });
  const pct = n => Number.isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : null;

  // Accept only the shape we expect, so a damaged save or a bad code can't break the app.
  function clean(raw) {
    const out = blank();
    if (!raw || typeof raw !== 'object') return out;
    for (const [id, l] of Object.entries(raw.lessons || {})) {
      if (!/^m\d+-l\d+$/.test(id) || !l || typeof l !== 'object') continue;
      out.lessons[id] = {
        steps: STEPS.filter(s => Array.isArray(l.steps) && l.steps.includes(s)),
        quiz: pct(l.quiz), exercise: pct(l.exercise)
      };
    }
    for (const [t, r] of Object.entries(raw.topics || {}))
      if (/^[a-z-]{2,30}$/.test(t) && Array.isArray(r)) out.topics[t] = r.filter(x => x === 0 || x === 1).slice(-5);
    if (/^m\d+-l\d+-(watch|see|do|quiz)$/.test(raw.last || '')) out.last = raw.last;
    return out;
  }

  let state = blank(), saved = true;
  try { state = clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) { /* start fresh */ }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); saved = true; } catch (e) { saved = false; }
  }
  const lesson = id => state.lessons[id] || { steps: [], quiz: null, exercise: null };
  const edit = id => state.lessons[id] = state.lessons[id] || { steps: [], quiz: null, exercise: null };
  const best = (a, b) => a === null ? b : b === null ? a : Math.max(a, b);

  return {
    STEPS, lesson,
    get last() { return state.last; },
    get canSave() { return saved; },
    get topics() { return state.topics; },
    visit(route) { state.last = route; save(); },
    step(id, s) { const l = edit(id); if (!l.steps.includes(s)) l.steps.push(s); save(); },
    score(id, kind, value) { const l = edit(id); l[kind] = best(l[kind], pct(value)); save(); },
    topic(t, ok) { state.topics[t] = [...(state.topics[t] || []), ok ? 1 : 0].slice(-5); save(); },
    done: id => STEPS.every(s => lesson(id).steps.includes(s)),
    weak() {
      return Object.entries(state.topics)
        .map(([t, r]) => ({ t, rate: r.reduce((a, b) => a + b, 0) / (r.length || 1), n: r.length }))
        .filter(x => x.n && x.rate < 0.75).sort((a, b) => a.rate - b.rate);
    },
    exportCode: () => 'PT1.' + btoa(JSON.stringify(state)),
    // Merges, keeping the best of both devices.
    importCode(code) {
      const m = /^PT1\.([A-Za-z0-9+/=]+)$/.exec(code.replace(/\s+/g, ''));
      if (!m) return false;
      let inc;
      try { inc = clean(JSON.parse(atob(m[1]))); } catch (e) { return false; }
      for (const [id, l] of Object.entries(inc.lessons)) {
        const mine = edit(id);
        mine.steps = STEPS.filter(s => mine.steps.includes(s) || l.steps.includes(s));
        mine.quiz = best(mine.quiz, l.quiz); mine.exercise = best(mine.exercise, l.exercise);
      }
      for (const [t, r] of Object.entries(inc.topics))
        if (r.length > (state.topics[t] || []).length) state.topics[t] = r;
      state.last = state.last || inc.last;
      save(); return true;
    },
    reset() { state = blank(); save(); }
  };
})();

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
