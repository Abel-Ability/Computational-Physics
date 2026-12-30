(() => {
  const state = {
    pyodide: null,
    currentWeek: null,
    started: false,
    progress: loadProgress(),
    sliderVals: {}
  };

  const app = document.getElementById('app');
  const weekNav = document.getElementById('weekNav');
  const pointsEl = document.getElementById('points');
  const badgesEl = document.getElementById('badges');
  const startBtn = document.getElementById('startBtn');

  function loadProgress() {
    try { return JSON.parse(localStorage.getItem('cp_progress') || '{}'); }
    catch (e) { return {}; }
  }
  function saveProgress() {
    localStorage.setItem('cp_progress', JSON.stringify(state.progress));
  }
  if (!state.progress.points) state.progress.points = 0;
  if (!state.progress.completed) state.progress.completed = {};
  if (!state.progress.badges) state.progress.badges = [];

  function updateProgressUI() {
    pointsEl.textContent = (state.progress.points || 0) + ' pts';
    badgesEl.textContent = (state.progress.badges || []).map(b => '🏅 ' + b).join(' ');
  }

  // ---- Pyodide loading ----
  async function loadPyodideIfNeeded() {
    if (state.pyodide) return state.pyodide;
    if (!window.loadPyodide) {
      await new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
        s.onload = resolve;
        s.onerror = () => reject(new Error('Failed to load Pyodide'));
        document.head.appendChild(s);
      });
    }
    state.pyodide = await window.loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'
    });
    return state.pyodide;
  }

  function needsLib(code, needsPlot) {
    const libs = [];
    if (/numpy|\bnp\b/.test(code) || needsPlot) libs.push('numpy');
    if (/matplotlib|plt\./.test(code) || needsPlot) libs.push('matplotlib');
    return [...new Set(libs)];
  }

  async function runPython(code, needsPlot) {
    const py = await loadPyodideIfNeeded();
    const libs = needsLib(code, needsPlot);
    if (libs.length) await py.loadPackage(libs);
    const stdout = [];
    const stderr = [];
    py.setStdout({ batched: (s) => stdout.push(s) });
    py.setStderr({ batched: (s) => stderr.push(s) });
    if (/matplotlib|plt\./.test(code) || needsPlot) {
      try {
        await py.runPythonAsync(`
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt, io, base64
def _show_plot():
    try:
        buf = io.BytesIO()
        plt.savefig(buf, format='png', bbox_inches='tight')
        buf.seek(0)
        print("__PLOT__:" + base64.b64encode(buf.read()).decode())
        plt.close('all')
    except Exception as e:
        print("plot error:", e)
plt.show = _show_plot
`);
      } catch (e) { /* ignore */ }
    }
    let err = null;
    try {
      await py.runPythonAsync(code);
    } catch (e) {
      err = e && e.message ? e.message : String(e);
    }
    return { stdout: stdout.join(''), stderr: stderr.join('') + (err ? '\n' + err : '') };
  }

  // ---- Rendering helpers ----
  function el(tag, attrs = {}, children = []) {
    const e = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else e.setAttribute(k, v);
    });
    children.forEach(c => e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));
    return e;
  }

  function renderOutput(container, result) {
    container.innerHTML = '';
    const lines = (result.stdout || '').split('\n');
    let buf = [];
    function flush() {
      if (buf.length) {
        const pre = document.createElement('pre');
        pre.textContent = buf.join('\n');
        container.appendChild(pre);
        buf = [];
      }
    }
    for (const line of lines) {
      if (line.startsWith('__PLOT__:')) {
        flush();
        const img = document.createElement('img');
        img.src = 'data:image/png;base64,' + line.slice('__PLOT__:'.length);
        container.appendChild(img);
      } else {
        buf.push(line);
      }
    }
    flush();
    if (result.stderr) {
      const pre = document.createElement('pre');
      pre.style.color = '#f87171';
      pre.textContent = result.stderr;
      container.appendChild(pre);
    }
  }

  // ---- Week / exercise rendering ----
  function renderWeeks() {
    weekNav.innerHTML = '';
    Object.keys(window.EXERCISES).forEach((wk, i) => {
      const b = el('button', { text: 'Week ' + (i + 1), 'data-week': wk });
      if (wk === state.currentWeek) b.classList.add('active');
      b.addEventListener('click', () => { state.currentWeek = wk; render(); });
      weekNav.appendChild(b);
    });
  }

  function render() {
    renderWeeks();
    updateProgressUI();
    if (!state.started) {
      app.innerHTML = '';
      const sec = el('section', { class: 'intro' });
      sec.appendChild(el('h2', { text: 'Welcome' }));
      sec.appendChild(el('p', { text: 'Practice Python in your browser. No install. No login. Tap Start to load Python.' }));
      const btn = el('button', { class: 'btn primary', text: 'Start practice' });
      btn.addEventListener('click', start);
      sec.appendChild(btn);
      sec.appendChild(el('p', { class: 'small', text: 'First load downloads Python (about 8 MB). Plotting loads only when needed.' }));
      app.appendChild(sec);
      return;
    }
    if (!state.currentWeek) state.currentWeek = Object.keys(window.EXERCISES)[0];
    const w = window.EXERCISES[state.currentWeek];
    app.innerHTML = '';
    app.appendChild(el('h2', { text: w.title }));
    w.items.forEach((ex) => app.appendChild(renderExercise(ex)));
  }

  async function start() {
    startBtn && (startBtn.disabled = true);
    app.innerHTML = '<div class="loading"><div class="spinner"></div><p>Loading Python...</p></div>';
    try {
      await loadPyodideIfNeeded();
      state.started = true;
      const wparam = new URLSearchParams(window.location.search).get('week');
      const wkey = wparam ? ('week' + wparam) : null;
      state.currentWeek = (wkey && window.EXERCISES[wkey]) ? wkey : Object.keys(window.EXERCISES)[0];
      render();
    } catch (e) {
      app.innerHTML = '<p style="color:#dc2626">Failed to load Python: ' + e.message + '</p>';
    }
  }

  // start button on intro (top-level) not present after render; handle via render's button.

  function renderExercise(ex) {
    const card = el('div', { class: 'card exercise', 'data-id': ex.id });
    card.appendChild(el('h3', { text: ex.title }));
    card.appendChild(el('p', { class: 'desc', text: ex.desc }));

    const textarea = el('textarea', { class: 'editor' });
    textarea.value = ex.code;
    const originalCode = ex.code;
    card.appendChild(textarea);

    // sliders
    const sliderVals = state.sliderVals[ex.id] || {};
    if (ex.params) {
      ex.params.forEach((p) => {
        if (sliderVals[p.name] === undefined) sliderVals[p.name] = p.default;
        const row = el('div', { class: 'row' });
        const label = el('label', { text: p.name + ': ' + sliderVals[p.name] });
        const input = el('input', { type: 'range', class: 'slider', min: p.min, max: p.max, step: p.step, value: sliderVals[p.name] });
        input.addEventListener('input', () => {
          sliderVals[p.name] = parseFloat(input.value);
          label.textContent = p.name + ': ' + sliderVals[p.name];
          state.sliderVals[ex.id] = sliderVals;
          // reflect in editor for clarity
          const re = new RegExp('(^|\\n)\\s*' + p.name + '\\s*=.*', 'm');
          if (re.test(textarea.value)) {
            textarea.value = textarea.value.replace(re, (m) => m.startsWith('\n') ? '\n' + p.name + ' = ' + sliderVals[p.name] : p.name + ' = ' + sliderVals[p.name]);
          }
        });
        row.appendChild(label);
        row.appendChild(input);
        card.appendChild(row);
      });
      state.sliderVals[ex.id] = sliderVals;
    }

    const gated = (ex.type === 'predict' || ex.type === 'race');

    // prediction
    const predWrap = el('div', { class: 'prediction' });
    const predInput = el('input', { type: 'text', placeholder: ex.predictPrompt || 'Predict the output' });
    const predBtn = el('button', { class: 'btn secondary', text: 'Submit prediction' });
    let predictionSubmitted = !gated;
    predBtn.addEventListener('click', () => {
      if (!predInput.value.trim()) { alert('Please enter a prediction first.'); return; }
      predictionSubmitted = true;
      runBtn.disabled = false;
      predInput.disabled = true;
      predBtn.disabled = true;
      const note = el('div', { class: 'compare', text: 'Your prediction: ' + predInput.value.trim() });
      card.appendChild(note);
    });
    predWrap.appendChild(predInput);
    predWrap.appendChild(predBtn);
    if (gated) card.appendChild(predWrap);

    // buttons
    const btnRow = el('div', { class: 'row' });
    const runBtn = el('button', { class: 'btn primary', text: 'Run', disabled: gated });
    const hintBtn = el('button', { class: 'btn secondary', text: 'Hint' });
    const solBtn = el('button', { class: 'btn secondary', text: 'Show solution' });
    const resetBtn = el('button', { class: 'btn secondary', text: 'Reset' });
    btnRow.appendChild(runBtn);
    btnRow.appendChild(hintBtn);
    btnRow.appendChild(solBtn);
    btnRow.appendChild(resetBtn);
    card.appendChild(btnRow);

    const hintsDiv = el('div', { class: 'hints' });
    card.appendChild(hintsDiv);
    const output = el('div', { class: 'output', text: 'Output will appear here.' });
    card.appendChild(output);

    const locked = (ex.type === 'fill' || ex.type === 'fix');
    const panel = el('details', { class: 'explain' });
    panel.appendChild(el('summary', { text: 'Explain this code' }));
    const body = el('div');
    panel.appendChild(body);
    card.appendChild(panel);
    function fillExplain(open) {
      body.innerHTML = '';
      if (!open) {
        body.appendChild(el('p', { text: 'Click "Show solution" to unlock the explanation.' }));
        return;
      }
      const src = locked ? ex.solution : originalCode;
      const notes = window.EXPLANATIONS[ex.id].trim().split('\n');
      src.split('\n').filter(l => l.trim() && !l.trim().startsWith('#')).forEach((line, i) => {
        body.appendChild(el('pre', { text: line }));
        body.appendChild(el('p', { text: notes[i] || '' }));
      });
    }
    fillExplain(!locked);

    let hintIndex = 0;
    hintBtn.addEventListener('click', () => {
      const hints = ex.hints || [];
      if (hintIndex < hints.length) {
        const h = el('div', { class: 'hint', text: hints[hintIndex++] });
        hintsDiv.appendChild(h);
      } else {
        const h = el('div', { class: 'hint', text: 'No more hints.' });
        hintsDiv.appendChild(h);
      }
    });
    solBtn.addEventListener('click', () => {
      textarea.value = ex.solution || originalCode;
      fillExplain(true);
    });
    resetBtn.addEventListener('click', () => {
      textarea.value = originalCode;
      predictionSubmitted = false;
      predInput.disabled = false;
      predBtn.disabled = false;
      runBtn.disabled = gated;
      output.textContent = 'Output will appear here.';
      hintsDiv.innerHTML = '';
      hintIndex = 0;
      fillExplain(!locked);
    });

    runBtn.addEventListener('click', async () => {
      if (gated && !predictionSubmitted) { alert('Submit a prediction first.'); return; }
      runBtn.disabled = true;
      output.textContent = 'Running...';
      // inject slider values
      let code = textarea.value;
      if (ex.params) {
        const vals = state.sliderVals[ex.id] || {};
        Object.keys(vals).forEach((name) => {
          const re = new RegExp('^\\s*' + name + '\\s*=.*$', 'm');
          code = code.replace(re, '');
          code = name + ' = ' + vals[name] + '\n' + code;
        });
      }
      try {
        const result = await runPython(code, ex.needsPlot);
        renderOutput(output, result);
        const ok = !result.stderr || result.stderr.trim() === '';
        if (ok && !state.progress.completed[ex.id]) {
          state.progress.completed[ex.id] = true;
          state.progress.points = (state.progress.points || 0) + 10;
          // badge check
          const week = window.EXERCISES[state.currentWeek];
          const allDone = week.items.every((it) => state.progress.completed[it.id]);
          const label = 'Week ' + (Object.keys(window.EXERCISES).indexOf(state.currentWeek) + 1);
          if (allDone && !(state.progress.badges || []).includes(label)) {
            state.progress.badges.push(label);
          }
          saveProgress();
          updateProgressUI();
          const note = el('div', { class: 'compare', text: 'Nice work! +10 points.' });
          output.appendChild(note);
        }
      } catch (e) {
        output.textContent = 'Error: ' + e.message;
      } finally {
        runBtn.disabled = false;
      }
    });

    return card;
  }

  // initial
  updateProgressUI();
  render();

  // service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('assets/sw.js').catch(() => {});
  }

  // fullscreen link
  const fs = document.getElementById('fullscreenLink');
  if (fs) fs.href = window.location.href;
})();
