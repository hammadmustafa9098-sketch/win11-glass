/* ============================================================
   WIN11 GLASS — 64 INTERACTIVE TOOLS SUITE
   Zero external dependencies · Pure Vanilla JS
   ============================================================ */
(function () {
  const TOOL_CATS = [
    'All',
    'Math & Calc',
    'Converters',
    'Time & Productivity',
    'Text & Writing',
    'Dev & Code',
    'Color & Design',
    'Windows & System',
    'Fun & Random'
  ];

  const TOOLS = [
    // 1. Math & Calc (8)
    { id: 'calc', cat: 'Math & Calc', name: 'Scientific Calculator', desc: 'Safe arithmetic & scientific expression calculator with history.', tag: 'Calc' },
    { id: 'pct', cat: 'Math & Calc', name: 'Percentage Calculator', desc: 'Compute X% of Y, ratios, and percentage change instantly.', tag: '%' },
    { id: 'emi', cat: 'Math & Calc', name: 'Loan / EMI Calculator', desc: 'Monthly payment, total interest, and total loan cost.', tag: 'Finance' },
    { id: 'compound', cat: 'Math & Calc', name: 'Compound Interest', desc: 'Project savings growth with custom compounding frequency.', tag: 'Finance' },
    { id: 'tip', cat: 'Math & Calc', name: 'Tip & Split Bill', desc: 'Split restaurant bills evenly with custom tip percentages.', tag: 'Bill' },
    { id: 'discount', cat: 'Math & Calc', name: 'Discount Calculator', desc: 'Final price after percentage discount and optional sales tax.', tag: 'Sale' },
    { id: 'bmi', cat: 'Math & Calc', name: 'BMI Calculator', desc: 'Body Mass Index for metric or imperial units with category.', tag: 'Health' },
    { id: 'stats', cat: 'Math & Calc', name: 'Statistics Calculator', desc: 'Mean, median, mode, min, max, sum, range & std dev.', tag: 'Stats' },

    // 2. Converters (8)
    { id: 'len', cat: 'Converters', name: 'Length Converter', desc: 'Convert mm, cm, m, km, inches, feet, yards, and miles.', tag: 'Length' },
    { id: 'mass', cat: 'Converters', name: 'Weight Converter', desc: 'Convert mg, g, kg, metric tons, oz, lb, and stone.', tag: 'Mass' },
    { id: 'temp', cat: 'Converters', name: 'Temperature Converter', desc: 'Instant Celsius, Fahrenheit, and Kelvin conversion.', tag: '°C/°F' },
    { id: 'data', cat: 'Converters', name: 'Data Storage Converter', desc: 'Convert B, KB, MB, GB, TB, KiB, MiB, and GiB.', tag: 'Bytes' },
    { id: 'speed', cat: 'Converters', name: 'Speed Converter', desc: 'Convert m/s, km/h, mph, knots, and Mach.', tag: 'Speed' },
    { id: 'area', cat: 'Converters', name: 'Area Converter', desc: 'Convert m², km², hectares, acres, ft², and mi².', tag: 'Area' },
    { id: 'vol', cat: 'Converters', name: 'Volume Converter', desc: 'Convert ml, L, m³, tsp, tbsp, cups, pints, and gallons.', tag: 'Volume' },
    { id: 'energy', cat: 'Converters', name: 'Energy & Power', desc: 'Convert Joules, kcal, Wh, kWh, Watts, kW, and hp.', tag: 'Energy' },

    // 3. Time & Productivity (8)
    { id: 'pomo', cat: 'Time & Productivity', name: 'Pomodoro Timer', desc: 'Focus / Short / Long break timer with subtle completion chime.', tag: 'Focus' },
    { id: 'stopwatch', cat: 'Time & Productivity', name: 'Stopwatch & Laps', desc: 'High-precision stopwatch with split lap recording.', tag: 'Timer' },
    { id: 'countdown', cat: 'Time & Productivity', name: 'Countdown Timer', desc: 'Set custom hours, minutes, and seconds with alarm chime.', tag: 'Timer' },
    { id: 'worldclock', cat: 'Time & Productivity', name: 'World Clock', desc: 'Live times across Karachi, UTC, London, New York, Dubai & Tokyo.', tag: 'Clock' },
    { id: 'age', cat: 'Time & Productivity', name: 'Age Calculator', desc: 'Exact age in years, months, days & next birthday countdown.', tag: 'Date' },
    { id: 'datediff', cat: 'Time & Productivity', name: 'Date Difference', desc: 'Calculate exact days, weeks, and hours between two dates.', tag: 'Date' },
    { id: 'dateadd', cat: 'Time & Productivity', name: 'Add / Subtract Days', desc: 'Jump forward or back by N days from any starting date.', tag: 'Date' },
    { id: 'wpm', cat: 'Time & Productivity', name: 'Typing Speed Test', desc: 'Measure live WPM and typing accuracy in seconds.', tag: 'WPM' },

    // 4. Text & Writing (8)
    { id: 'wordcount', cat: 'Text & Writing', name: 'Word & Char Counter', desc: 'Words, characters, sentences, paragraphs & reading time.', tag: 'Count' },
    { id: 'caseconv', cat: 'Text & Writing', name: 'Case Converter', desc: 'UPPER, lower, Title, camelCase, snake_case, kebab-case.', tag: 'Case' },
    { id: 'reverse', cat: 'Text & Writing', name: 'Text Reverser', desc: 'Reverse characters, word order, or entire line order.', tag: 'Text' },
    { id: 'dedupe', cat: 'Text & Writing', name: 'Remove Duplicate Lines', desc: 'Strip duplicate lines with case-sensitivity & trim options.', tag: 'Clean' },
    { id: 'sortlines', cat: 'Text & Writing', name: 'Sort Lines', desc: 'Sort alphabetically, numerically, by length, or shuffle.', tag: 'Sort' },
    { id: 'replace', cat: 'Text & Writing', name: 'Find & Replace', desc: 'Replace text or regex patterns across large text blocks.', tag: 'Edit' },
    { id: 'slug', cat: 'Text & Writing', name: 'URL Slug Generator', desc: 'Turn any headline into a clean SEO-friendly URL slug.', tag: 'SEO' },
    { id: 'lorem', cat: 'Text & Writing', name: 'Lorem Ipsum Generator', desc: 'Generate clean placeholder paragraphs for mockups.', tag: 'Copy' },

    // 5. Dev & Code (8)
    { id: 'jsonfmt', cat: 'Dev & Code', name: 'JSON Formatter', desc: 'Validate, pretty-print, or minify JSON locally.', tag: 'JSON' },
    { id: 'base64', cat: 'Dev & Code', name: 'Base64 Encoder', desc: 'UTF-8 safe Base64 encode and decode.', tag: 'B64' },
    { id: 'urlenc', cat: 'Dev & Code', name: 'URL Encoder / Decoder', desc: 'Safely encode or decode query strings and URLs.', tag: 'URL' },
    { id: 'htmlent', cat: 'Dev & Code', name: 'HTML Entity Tool', desc: 'Escape or unescape HTML special characters.', tag: 'HTML' },
    { id: 'numbase', cat: 'Dev & Code', name: 'Number Base Converter', desc: 'Sync Binary, Octal, Decimal, and Hexadecimal live.', tag: 'Hex' },
    { id: 'jwt', cat: 'Dev & Code', name: 'JWT Decoder', desc: 'Inspect JWT header and payload claims offline.', tag: 'JWT' },
    { id: 'regex', cat: 'Dev & Code', name: 'Regex Tester', desc: 'Test regular expressions live and list all matches.', tag: 'Regex' },
    { id: 'ai_api', cat: 'Dev & Code', name: 'Local AI API Playground', desc: 'Test /v1/chat/completions, /v1/responses, /v1/messages & /v1/embeddings against 127.0.0.1:31415.', tag: 'AI' },
    { id: 'uuid', cat: 'Dev & Code', name: 'UUID v4 Generator', desc: 'Generate batches of cryptographically random UUIDs.', tag: 'UUID' },

    // 6. Color & Design (8)
    { id: 'colorconv', cat: 'Color & Design', name: 'Color Converter', desc: 'Convert HEX ↔ RGB ↔ HSL with live color swatch.', tag: 'HEX' },
    { id: 'gradient', cat: 'Color & Design', name: 'CSS Gradient Studio', desc: 'Visual linear-gradient builder with one-click CSS copy.', tag: 'CSS' },
    { id: 'shadow', cat: 'Color & Design', name: 'Box Shadow Generator', desc: 'Craft soft layered CSS shadows with live preview.', tag: 'CSS' },
    { id: 'glassgen', cat: 'Color & Design', name: 'Glassmorphism CSS', desc: 'Design frosted liquid-glass cards and copy the CSS.', tag: 'Glass' },
    { id: 'radius', cat: 'Color & Design', name: 'Border Radius Studio', desc: 'Fine-tune all 4 corners with live visual preview.', tag: 'CSS' },
    { id: 'contrast', cat: 'Color & Design', name: 'WCAG Contrast Checker', desc: 'Check AA/AAA readability ratio between two colors.', tag: 'A11y' },
    { id: 'palette', cat: 'Color & Design', name: 'Color Palette Generator', desc: 'Create harmonious palettes from any base color.', tag: 'Color' },
    { id: 'aspect', cat: 'Color & Design', name: 'Aspect Ratio Calc', desc: 'Simplify resolutions or calculate missing width/height.', tag: 'Ratio' },

    // 7. Windows & System (8)
    { id: 'dltime', cat: 'Windows & System', name: 'Download Time Calc', desc: 'Estimate download duration from file size and Mbps.', tag: 'Net' },
    { id: 'transfer', cat: 'Windows & System', name: 'File Transfer Time', desc: 'USB, SATA, NVMe & Wi-Fi transfer time estimates.', tag: 'Disk' },
    { id: 'battery', cat: 'Windows & System', name: 'Battery Life Estimator', desc: 'Estimate laptop runtime from Wh capacity and watt draw.', tag: 'Power' },
    { id: 'psu', cat: 'Windows & System', name: 'PC PSU Wattage Calc', desc: 'Quick recommended power supply estimate for your build.', tag: 'Build' },
    { id: 'ppi', cat: 'Windows & System', name: 'Display PPI Calculator', desc: 'Compute monitor pixel density from resolution and size.', tag: 'Screen' },
    { id: 'subnet', cat: 'Windows & System', name: 'IPv4 Subnet Calc', desc: 'Network address, broadcast, mask, and usable hosts.', tag: 'IP' },
    { id: 'chmod', cat: 'Windows & System', name: 'Chmod Calculator', desc: 'Toggle r/w/x permissions to get octal & symbolic modes.', tag: 'Shell' },
    { id: 'winget', cat: 'Windows & System', name: 'Winget Command Builder', desc: 'Build a one-line Windows 11 app installer command.', tag: 'Win11' },

    // 8. Fun & Random (8)
    { id: 'pwgen', cat: 'Fun & Random', name: 'Password Generator', desc: 'Crypto-random strong passwords with entropy score.', tag: 'Pass' },
    { id: 'passphrase', cat: 'Fun & Random', name: 'Passphrase Generator', desc: 'Memorable multi-word passphrases with custom separator.', tag: 'Pass' },
    { id: 'randnum', cat: 'Fun & Random', name: 'Random Number Gen', desc: 'Pick random numbers in any range with unique mode.', tag: 'RNG' },
    { id: 'dice', cat: 'Fun & Random', name: 'Dice Roller', desc: 'Roll d4, d6, d8, d10, d12, or d20 with instant totals.', tag: 'Game' },
    { id: 'coin', cat: 'Fun & Random', name: 'Coin Flipper', desc: 'Flip Heads or Tails and track win streaks.', tag: 'Flip' },
    { id: 'picker', cat: 'Fun & Random', name: 'Random Picker', desc: 'Paste options and pick a random winner instantly.', tag: 'Pick' },
    { id: 'morse', cat: 'Fun & Random', name: 'Morse Code Translator', desc: 'Convert plain text to Morse code and back again.', tag: 'Morse' },
    { id: 'caesar', cat: 'Fun & Random', name: 'Caesar Cipher', desc: 'Encrypt or decrypt text with shift values 1–25.', tag: 'Cipher' }
  ];

  // Safe arithmetic/scientific evaluator (no eval / no Function)
  function safeEvalMath(expr) {
    const clean = expr
      .replace(/\s+/g, '')
      .replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')
      .replace(/π/g, String(Math.PI));
    if (!clean || !/^[0-9+\-*/().^%a-zA-Z]+$/.test(clean)) throw new Error('Invalid characters');

    const tokens = [];
    let i = 0;
    while (i < clean.length) {
      const ch = clean[i];
      if (/[0-9.]/.test(ch)) {
        let num = '';
        while (i < clean.length && /[0-9.]/.test(clean[i])) num += clean[i++];
        const val = Number(num);
        if (Number.isNaN(val)) throw new Error('Bad number');
        tokens.push({ t: 'num', v: val });
      } else if (/[a-zA-Z]/.test(ch)) {
        let id = '';
        while (i < clean.length && /[a-zA-Z]/.test(clean[i])) id += clean[i++];
        tokens.push({ t: 'fn', v: id.toLowerCase() });
      } else if ('+-*/^%()'.includes(ch)) {
        tokens.push({ t: 'op', v: ch });
        i++;
      } else {
        throw new Error('Unexpected token');
      }
    }

    let pos = 0;
    const peek = () => tokens[pos];
    const consume = () => tokens[pos++];

    function parseExpr() {
      let left = parseTerm();
      while (peek() && peek().t === 'op' && (peek().v === '+' || peek().v === '-')) {
        const op = consume().v;
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }
    function parseTerm() {
      let left = parsePower();
      while (peek() && peek().t === 'op' && (peek().v === '*' || peek().v === '/' || peek().v === '%')) {
        const op = consume().v;
        const right = parsePower();
        if (op === '*') left *= right;
        else if (op === '/') left /= right;
        else left %= right;
      }
      return left;
    }
    function parsePower() {
      let left = parseUnary();
      if (peek() && peek().t === 'op' && peek().v === '^') {
        consume();
        left = Math.pow(left, parsePower());
      }
      return left;
    }
    function parseUnary() {
      if (peek() && peek().t === 'op' && (peek().v === '+' || peek().v === '-')) {
        const op = consume().v;
        return op === '-' ? -parseUnary() : parseUnary();
      }
      return parsePrimary();
    }
    function parsePrimary() {
      const tok = peek();
      if (!tok) throw new Error('Incomplete');
      if (tok.t === 'num') { consume(); return tok.v; }
      if (tok.t === 'fn') {
        consume();
        if (tok.v === 'pi') return Math.PI;
        if (tok.v === 'e') return Math.E;
        const arg = parsePrimary();
        const fns = {
          sin: x => Math.sin(x * Math.PI / 180),
          cos: x => Math.cos(x * Math.PI / 180),
          tan: x => Math.tan(x * Math.PI / 180),
          sqrt: Math.sqrt,
          abs: Math.abs,
          log: Math.log10,
          ln: Math.log,
          round: Math.round,
          floor: Math.floor,
          ceil: Math.ceil
        };
        if (!fns[tok.v]) throw new Error('Unknown function: ' + tok.v);
        return fns[tok.v](arg);
      }
      if (tok.t === 'op' && tok.v === '(') {
        consume();
        const val = parseExpr();
        if (!peek() || peek().v !== ')') throw new Error('Missing )');
        consume();
        return val;
      }
      throw new Error('Syntax error');
    }

    const res = parseExpr();
    if (pos < tokens.length) throw new Error('Unexpected trailing input');
    return res;
  }

  // Utilities
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const copyText = async txt => {
    try { await navigator.clipboard.writeText(txt); } catch (_) {}
    if (typeof showToast === 'function') showToast('Copied to clipboard');
  };
  const playBeep = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 660;
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.45);
    } catch (_) {}
  };
  const fmtNum = n => Number.isFinite(n) ? (Math.abs(n) >= 1e9 || (Math.abs(n) > 0 && Math.abs(n) < 1e-5) ? n.toExponential(4) : Number(n.toFixed(6)).toString()) : '—';

  // Generic unit converter helper
  function mountUnitConverter(body, units, defaultFrom, defaultTo, defaultVal = 1) {
    const opts = Object.keys(units).map(u => `<option value="${u}">${u}</option>`).join('');
    body.innerHTML = `
      <div class="tool-grid-2">
        <div class="tool-field"><label>Value</label><input type="number" step="any" class="tool-input" id="u-val" value="${defaultVal}"></div>
        <div class="tool-field"><label>From</label><select class="tool-select" id="u-from">${opts}</select></div>
      </div>
      <div class="tool-grid-2">
        <div class="tool-field"><label>To</label><select class="tool-select" id="u-to">${opts}</select></div>
        <div class="tool-field"><label>Result</label><div class="tool-result-box" id="u-res">—</div></div>
      </div>
      <div class="tool-chip-row" id="u-all"></div>
      <div class="tool-btn-row"><button class="tool-btn" id="u-swap">Swap Units</button><button class="tool-btn primary" id="u-copy">Copy Result</button></div>
    `;
    const elV = body.querySelector('#u-val'), elF = body.querySelector('#u-from'), elT = body.querySelector('#u-to');
    elF.value = defaultFrom; elT.value = defaultTo;
    const calc = () => {
      const v = parseFloat(elV.value);
      if (Number.isNaN(v)) { body.querySelector('#u-res').textContent = '—'; return; }
      const base = v * units[elF.value];
      const out = base / units[elT.value];
      body.querySelector('#u-res').textContent = `${fmtNum(out)} ${elT.value}`;
      body.querySelector('#u-all').innerHTML = Object.keys(units).map(u =>
        `<span class="tool-stat"><strong>${fmtNum(base / units[u])}</strong> ${u}</span>`
      ).join('');
    };
    elV.oninput = elF.onchange = elT.onchange = calc;
    body.querySelector('#u-swap').onclick = () => { const t = elF.value; elF.value = elT.value; elT.value = t; calc(); };
    body.querySelector('#u-copy').onclick = () => copyText(body.querySelector('#u-res').textContent);
    calc();
  }

  let activeTimer = null;
  function clearActiveTimer() {
    if (activeTimer) { clearInterval(activeTimer); activeTimer = null; }
  }

  // Tool renderers
  const RENDERERS = {
    calc(b) {
      let history = [];
      b.innerHTML = `
        <div class="tool-field">
          <input class="tool-input" id="c-expr" placeholder="e.g. (12 + 8) * 3 or sqrt(144) + sin(30)" style="font-family:var(--font-mono);font-size:1.05rem;">
        </div>
        <div class="tool-result-box" id="c-res" style="font-size:1.35rem;font-weight:700;margin-bottom:10px;">0</div>
        <div class="calc-pad" id="c-pad">
          ${['7','8','9','÷','sqrt(','4','5','6','×','^','1','2','3','−','(','0','.','π','+',')','sin(','cos(','tan(','log(','C','Back','%','='].map(k =>
            `<button class="calc-key ${k==='='?'eq':''}" data-k="${k}">${k}</button>`
          ).join('')}
        </div>
        <div id="c-hist" style="margin-top:10px;font-size:0.8rem;color:var(--text-muted);font-family:var(--font-mono);max-height:70px;overflow-y:auto;"></div>
      `;
      const input = b.querySelector('#c-expr'), res = b.querySelector('#c-res'), hist = b.querySelector('#c-hist');
      const run = save => {
        try {
          if (!input.value.trim()) { res.textContent = '0'; return; }
          const out = safeEvalMath(input.value);
          res.textContent = fmtNum(out);
          if (save) {
            history.unshift(`${input.value} = ${fmtNum(out)}`);
            hist.innerHTML = history.slice(0, 5).map(esc).join('<br>');
          }
        } catch (e) {
          if (save) res.textContent = 'Error: ' + e.message;
        }
      };
      input.oninput = () => run(false);
      input.onkeydown = e => { if (e.key === 'Enter') run(true); };
      b.querySelector('#c-pad').onclick = e => {
        const k = e.target.closest('button')?.dataset.k;
        if (!k) return;
        if (k === 'C') { input.value = ''; res.textContent = '0'; }
        else if (k === 'Back') { input.value = input.value.slice(0, -1); run(false); }
        else if (k === '=') { run(true); }
        else { input.value += k; run(false); }
        input.focus();
      };
    },

    pct(b) {
      b.innerHTML = `
        <div class="tool-card-sub">
          <div class="tool-inline">What is <input class="tool-input sm" id="p1a" type="number" value="15"> % of <input class="tool-input sm" id="p1b" type="number" value="240"> ? <strong class="tool-hl" id="p1r">36</strong></div>
        </div>
        <div class="tool-card-sub">
          <div class="tool-inline"><input class="tool-input sm" id="p2a" type="number" value="45"> is what % of <input class="tool-input sm" id="p2b" type="number" value="180"> ? <strong class="tool-hl" id="p2r">25%</strong></div>
        </div>
        <div class="tool-card-sub">
          <div class="tool-inline">% change from <input class="tool-input sm" id="p3a" type="number" value="80"> to <input class="tool-input sm" id="p3b" type="number" value="100"> : <strong class="tool-hl" id="p3r">+25%</strong></div>
        </div>
      `;
      const go = () => {
        const g = id => parseFloat(b.querySelector('#' + id).value) || 0;
        b.querySelector('#p1r').textContent = fmtNum(g('p1a') / 100 * g('p1b'));
        b.querySelector('#p2r').textContent = g('p2b') ? fmtNum(g('p2a') / g('p2b') * 100) + '%' : '—';
        const d = g('p3a') ? ((g('p3b') - g('p3a')) / g('p3a') * 100) : 0;
        b.querySelector('#p3r').textContent = (d > 0 ? '+' : '') + fmtNum(d) + '%';
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go);
      go();
    },

    emi(b) {
      b.innerHTML = `
        <div class="tool-grid-3">
          <div class="tool-field"><label>Loan Amount</label><input class="tool-input" id="e-p" type="number" value="50000"></div>
          <div class="tool-field"><label>Annual Rate (%)</label><input class="tool-input" id="e-r" type="number" step="0.1" value="8.5"></div>
          <div class="tool-field"><label>Term (Years)</label><input class="tool-input" id="e-y" type="number" value="5"></div>
        </div>
        <div class="tool-grid-3">
          <div class="tool-stat-card"><span>Monthly EMI</span><strong id="e-m">—</strong></div>
          <div class="tool-stat-card"><span>Total Interest</span><strong id="e-i">—</strong></div>
          <div class="tool-stat-card"><span>Total Payment</span><strong id="e-t">—</strong></div>
        </div>
      `;
      const go = () => {
        const P = +b.querySelector('#e-p').value || 0, r = (+b.querySelector('#e-r').value || 0) / 1200, n = (+b.querySelector('#e-y').value || 0) * 12;
        if (!P || !n) return;
        const emi = r === 0 ? P / n : P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
        const tot = emi * n;
        b.querySelector('#e-m').textContent = emi.toLocaleString(undefined, { maximumFractionDigits: 2 });
        b.querySelector('#e-i').textContent = (tot - P).toLocaleString(undefined, { maximumFractionDigits: 2 });
        b.querySelector('#e-t').textContent = tot.toLocaleString(undefined, { maximumFractionDigits: 2 });
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go); go();
    },

    compound(b) {
      b.innerHTML = `
        <div class="tool-grid-2">
          <div class="tool-field"><label>Principal</label><input class="tool-input" id="ci-p" type="number" value="10000"></div>
          <div class="tool-field"><label>Annual Rate (%)</label><input class="tool-input" id="ci-r" type="number" step="0.1" value="7"></div>
          <div class="tool-field"><label>Years</label><input class="tool-input" id="ci-y" type="number" value="10"></div>
          <div class="tool-field"><label>Compounds / Year</label><select class="tool-select" id="ci-n"><option value="1">Yearly</option><option value="4">Quarterly</option><option value="12" selected>Monthly</option><option value="365">Daily</option></select></div>
        </div>
        <div class="tool-grid-2">
          <div class="tool-stat-card"><span>Final Balance</span><strong id="ci-tot">—</strong></div>
          <div class="tool-stat-card"><span>Interest Earned</span><strong id="ci-int">—</strong></div>
        </div>
      `;
      const go = () => {
        const P = +b.querySelector('#ci-p').value || 0, r = (+b.querySelector('#ci-r').value || 0) / 100, t = +b.querySelector('#ci-y').value || 0, n = +b.querySelector('#ci-n').value;
        const A = P * Math.pow(1 + r / n, n * t);
        b.querySelector('#ci-tot').textContent = A.toLocaleString(undefined, { maximumFractionDigits: 2 });
        b.querySelector('#ci-int').textContent = (A - P).toLocaleString(undefined, { maximumFractionDigits: 2 });
      };
      b.querySelectorAll('input,select').forEach(i => i.oninput = go); go();
    },

    tip(b) {
      b.innerHTML = `
        <div class="tool-grid-3">
          <div class="tool-field"><label>Bill Subtotal</label><input class="tool-input" id="tb-b" type="number" value="120"></div>
          <div class="tool-field"><label>Tip (%)</label><input class="tool-input" id="tb-t" type="number" value="15"></div>
          <div class="tool-field"><label>People</label><input class="tool-input" id="tb-p" type="number" min="1" value="4"></div>
        </div>
        <div class="tool-grid-3">
          <div class="tool-stat-card"><span>Tip Amount</span><strong id="tb-tip">—</strong></div>
          <div class="tool-stat-card"><span>Total Bill</span><strong id="tb-tot">—</strong></div>
          <div class="tool-stat-card"><span>Per Person</span><strong id="tb-each">—</strong></div>
        </div>
      `;
      const go = () => {
        const bill = +b.querySelector('#tb-b').value || 0, tip = bill * (+b.querySelector('#tb-t').value || 0) / 100, p = Math.max(1, +b.querySelector('#tb-p').value || 1);
        b.querySelector('#tb-tip').textContent = tip.toFixed(2);
        b.querySelector('#tb-tot').textContent = (bill + tip).toFixed(2);
        b.querySelector('#tb-each').textContent = ((bill + tip) / p).toFixed(2);
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go); go();
    },

    discount(b) {
      b.innerHTML = `
        <div class="tool-grid-3">
          <div class="tool-field"><label>Original Price</label><input class="tool-input" id="d-p" type="number" value="199"></div>
          <div class="tool-field"><label>Discount (%)</label><input class="tool-input" id="d-d" type="number" value="25"></div>
          <div class="tool-field"><label>Tax (%)</label><input class="tool-input" id="d-t" type="number" value="0"></div>
        </div>
        <div class="tool-grid-2">
          <div class="tool-stat-card"><span>You Save</span><strong id="d-save">—</strong></div>
          <div class="tool-stat-card"><span>Final Price</span><strong id="d-fin">—</strong></div>
        </div>
      `;
      const go = () => {
        const p = +b.querySelector('#d-p').value || 0, save = p * (+b.querySelector('#d-d').value || 0) / 100, sub = p - save, fin = sub * (1 + (+b.querySelector('#d-t').value || 0) / 100);
        b.querySelector('#d-save').textContent = save.toFixed(2);
        b.querySelector('#d-fin').textContent = fin.toFixed(2);
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go); go();
    },

    bmi(b) {
      b.innerHTML = `
        <div class="tool-grid-2">
          <div class="tool-field"><label>Weight (kg)</label><input class="tool-input" id="bmi-w" type="number" value="70"></div>
          <div class="tool-field"><label>Height (cm)</label><input class="tool-input" id="bmi-h" type="number" value="175"></div>
        </div>
        <div class="tool-grid-2">
          <div class="tool-stat-card"><span>BMI Score</span><strong id="bmi-v">—</strong></div>
          <div class="tool-stat-card"><span>Category</span><strong id="bmi-c">—</strong></div>
        </div>
      `;
      const go = () => {
        const w = +b.querySelector('#bmi-w').value || 0, h = (+b.querySelector('#bmi-h').value || 0) / 100;
        if (!w || !h) return;
        const v = w / (h * h);
        const cat = v < 18.5 ? 'Underweight' : v < 25 ? 'Normal' : v < 30 ? 'Overweight' : 'Obese';
        b.querySelector('#bmi-v').textContent = v.toFixed(1);
        b.querySelector('#bmi-c').textContent = cat;
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go); go();
    },

    stats(b) {
      b.innerHTML = `
        <div class="tool-field"><label>Numbers (comma or space separated)</label><textarea class="tool-area" id="st-in" rows="2">12, 18, 25, 25, 30, 42, 58</textarea></div>
        <div class="tool-grid-3" id="st-out"></div>
      `;
      const go = () => {
        const nums = b.querySelector('#st-in').value.split(/[\s,;]+/).map(Number).filter(n => !Number.isNaN(n)).sort((a, z) => a - z);
        if (!nums.length) { b.querySelector('#st-out').innerHTML = ''; return; }
        const sum = nums.reduce((a, z) => a + z, 0), mean = sum / nums.length;
        const mid = Math.floor(nums.length / 2), med = nums.length % 2 ? nums[mid] : (nums[mid - 1] + nums[mid]) / 2;
        const freq = {}; let mode = nums[0], maxF = 0;
        nums.forEach(n => { freq[n] = (freq[n] || 0) + 1; if (freq[n] > maxF) { maxF = freq[n]; mode = n; } });
        const std = Math.sqrt(nums.reduce((a, n) => a + Math.pow(n - mean, 2), 0) / nums.length);
        const pairs = [['Count', nums.length], ['Sum', fmtNum(sum)], ['Mean', fmtNum(mean)], ['Median', fmtNum(med)], ['Mode', mode], ['Range', fmtNum(nums[nums.length - 1] - nums[0])], ['Min', nums[0]], ['Max', nums[nums.length - 1]], ['Std Dev', fmtNum(std)]];
        b.querySelector('#st-out').innerHTML = pairs.map(([k, v]) => `<div class="tool-stat-card"><span>${k}</span><strong>${v}</strong></div>`).join('');
      };
      b.querySelector('#st-in').oninput = go; go();
    },

    // Converters
    len: b => mountUnitConverter(b, { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344 }, 'km', 'mi', 5),
    mass: b => mountUnitConverter(b, { mg: 0.000001, g: 0.001, kg: 1, t: 1000, oz: 0.028349523, lb: 0.45359237, st: 6.35029318 }, 'kg', 'lb', 10),
    data: b => mountUnitConverter(b, { B: 1, KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12, KiB: 1024, MiB: 1048576, GiB: 1073741824, TiB: 1099511627776 }, 'GB', 'GiB', 500),
    speed: b => mountUnitConverter(b, { 'm/s': 1, 'km/h': 1 / 3.6, mph: 0.44704, knots: 0.514444, Mach: 343 }, 'km/h', 'mph', 100),
    area: b => mountUnitConverter(b, { 'mm²': 1e-6, 'cm²': 1e-4, 'm²': 1, 'km²': 1e6, ha: 1e4, acre: 4046.856422, 'ft²': 0.09290304, 'mi²': 2589988.11 }, 'm²', 'ft²', 100),
    vol: b => mountUnitConverter(b, { ml: 0.001, L: 1, 'm³': 1000, tsp: 0.00492892, tbsp: 0.0147868, cup: 0.236588, pt: 0.473176, gal: 3.78541 }, 'L', 'gal', 10),
    energy: b => mountUnitConverter(b, { J: 1, kJ: 1000, cal: 4.184, kcal: 4184, Wh: 3600, kWh: 3.6e6 }, 'kWh', 'kcal', 1),

    temp(b) {
      b.innerHTML = `
        <div class="tool-grid-3">
          <div class="tool-field"><label>Celsius (°C)</label><input class="tool-input" id="t-c" type="number" step="any" value="25"></div>
          <div class="tool-field"><label>Fahrenheit (°F)</label><input class="tool-input" id="t-f" type="number" step="any" value="77"></div>
          <div class="tool-field"><label>Kelvin (K)</label><input class="tool-input" id="t-k" type="number" step="any" value="298.15"></div>
        </div>
      `;
      const c = b.querySelector('#t-c'), f = b.querySelector('#t-f'), k = b.querySelector('#t-k');
      c.oninput = () => { const v = +c.value; f.value = fmtNum(v * 9 / 5 + 32); k.value = fmtNum(v + 273.15); };
      f.oninput = () => { const v = (+f.value - 32) * 5 / 9; c.value = fmtNum(v); k.value = fmtNum(v + 273.15); };
      k.oninput = () => { const v = +k.value - 273.15; c.value = fmtNum(v); f.value = fmtNum(v * 9 / 5 + 32); };
    },

    // Time & Productivity
    pomo(b) {
      let secs = 25 * 60, running = false;
      b.innerHTML = `
        <div class="tool-btn-row" style="justify-content:center;">
          <button class="tool-btn" data-m="25">Focus 25m</button>
          <button class="tool-btn" data-m="5">Short 5m</button>
          <button class="tool-btn" data-m="15">Long 15m</button>
        </div>
        <div class="tool-big-display" id="pm-disp">25:00</div>
        <div class="tool-btn-row" style="justify-content:center;">
          <button class="tool-btn primary" id="pm-go">Start</button>
          <button class="tool-btn" id="pm-rst">Reset</button>
        </div>
      `;
      const disp = b.querySelector('#pm-disp'), goBtn = b.querySelector('#pm-go');
      const paint = () => { disp.textContent = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`; };
      b.querySelectorAll('[data-m]').forEach(btn => btn.onclick = () => { clearActiveTimer(); running = false; goBtn.textContent = 'Start'; secs = +btn.dataset.m * 60; paint(); });
      goBtn.onclick = () => {
        if (running) { clearActiveTimer(); running = false; goBtn.textContent = 'Start'; return; }
        running = true; goBtn.textContent = 'Pause';
        activeTimer = setInterval(() => {
          if (secs > 0) { secs--; paint(); }
          else { clearActiveTimer(); running = false; goBtn.textContent = 'Start'; playBeep(); if (typeof showToast === 'function') showToast('Focus session complete!'); }
        }, 1000);
      };
      b.querySelector('#pm-rst').onclick = () => { clearActiveTimer(); running = false; goBtn.textContent = 'Start'; secs = 25 * 60; paint(); };
    },

    stopwatch(b) {
      let start = 0, elapsed = 0, running = false, laps = [];
      b.innerHTML = `
        <div class="tool-big-display" id="sw-d">00:00.00</div>
        <div class="tool-btn-row" style="justify-content:center;">
          <button class="tool-btn primary" id="sw-go">Start</button>
          <button class="tool-btn" id="sw-lap">Lap</button>
          <button class="tool-btn" id="sw-rst">Reset</button>
        </div>
        <div id="sw-laps" style="margin-top:12px;max-height:110px;overflow-y:auto;font-family:var(--font-mono);font-size:0.84rem;color:var(--text-secondary);"></div>
      `;
      const fmt = ms => `${String(Math.floor(ms / 60000)).padStart(2, '0')}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}.${String(Math.floor(ms / 10) % 100).padStart(2, '0')}`;
      const d = b.querySelector('#sw-d'), goBtn = b.querySelector('#sw-go');
      goBtn.onclick = () => {
        if (running) { elapsed += Date.now() - start; clearActiveTimer(); running = false; goBtn.textContent = 'Resume'; }
        else { start = Date.now(); running = true; goBtn.textContent = 'Pause'; activeTimer = setInterval(() => { d.textContent = fmt(elapsed + Date.now() - start); }, 30); }
      };
      b.querySelector('#sw-lap').onclick = () => {
        if (!running && !elapsed) return;
        laps.unshift(`Lap ${laps.length + 1}: ${fmt(running ? elapsed + Date.now() - start : elapsed)}`);
        b.querySelector('#sw-laps').innerHTML = laps.join('<br>');
      };
      b.querySelector('#sw-rst').onclick = () => { clearActiveTimer(); elapsed = 0; running = false; laps = []; d.textContent = '00:00.00'; goBtn.textContent = 'Start'; b.querySelector('#sw-laps').innerHTML = ''; };
    },

    countdown(b) {
      let left = 0, running = false;
      b.innerHTML = `
        <div class="tool-grid-3">
          <div class="tool-field"><label>Hours</label><input class="tool-input" id="cd-h" type="number" min="0" value="0"></div>
          <div class="tool-field"><label>Minutes</label><input class="tool-input" id="cd-m" type="number" min="0" value="2"></div>
          <div class="tool-field"><label>Seconds</label><input class="tool-input" id="cd-s" type="number" min="0" value="0"></div>
        </div>
        <div class="tool-big-display" id="cd-d">00:02:00</div>
        <div class="tool-btn-row" style="justify-content:center;">
          <button class="tool-btn primary" id="cd-go">Start</button>
          <button class="tool-btn" id="cd-rst">Reset</button>
        </div>
      `;
      const fmt = s => `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
      const load = () => { left = (+b.querySelector('#cd-h').value || 0) * 3600 + (+b.querySelector('#cd-m').value || 0) * 60 + (+b.querySelector('#cd-s').value || 0); b.querySelector('#cd-d').textContent = fmt(left); };
      b.querySelectorAll('input').forEach(i => i.oninput = () => { if (!running) load(); });
      b.querySelector('#cd-go').onclick = () => {
        if (running) { clearActiveTimer(); running = false; b.querySelector('#cd-go').textContent = 'Start'; return; }
        if (left <= 0) load();
        if (left <= 0) return;
        running = true; b.querySelector('#cd-go').textContent = 'Pause';
        activeTimer = setInterval(() => {
          if (left > 0) { left--; b.querySelector('#cd-d').textContent = fmt(left); }
          else { clearActiveTimer(); running = false; b.querySelector('#cd-go').textContent = 'Start'; playBeep(); if (typeof showToast === 'function') showToast('Countdown finished!'); }
        }, 1000);
      };
      b.querySelector('#cd-rst').onclick = () => { clearActiveTimer(); running = false; b.querySelector('#cd-go').textContent = 'Start'; load(); };
      load();
    },

    worldclock(b) {
      const zones = [
        ['Karachi (PKT)', 'Asia/Karachi'],
        ['Dubai', 'Asia/Dubai'],
        ['UTC', 'UTC'],
        ['London', 'Europe/London'],
        ['New York', 'America/New_York'],
        ['Tokyo', 'Asia/Tokyo']
      ];
      b.innerHTML = `<div class="tool-grid-2" id="wc-grid"></div>`;
      const paint = () => {
        const now = new Date();
        b.querySelector('#wc-grid').innerHTML = zones.map(([label, tz]) => {
          const t = now.toLocaleTimeString('en-US', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit' });
          const d = now.toLocaleDateString('en-US', { timeZone: tz, weekday: 'short', month: 'short', day: 'numeric' });
          return `<div class="tool-stat-card"><span>${label} · ${d}</span><strong style="font-family:var(--font-mono);">${t}</strong></div>`;
        }).join('');
      };
      paint(); activeTimer = setInterval(paint, 1000);
    },

    age(b) {
      b.innerHTML = `
        <div class="tool-field"><label>Date of Birth</label><input class="tool-input" id="ag-dob" type="date" value="2000-01-01"></div>
        <div class="tool-grid-3" id="ag-out"></div>
      `;
      const go = () => {
        const dob = new Date(b.querySelector('#ag-dob').value + 'T00:00:00');
        if (isNaN(dob)) return;
        const now = new Date();
        let y = now.getFullYear() - dob.getFullYear(), m = now.getMonth() - dob.getMonth(), d = now.getDate() - dob.getDate();
        if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
        if (m < 0) { y--; m += 12; }
        const totalDays = Math.floor((now - dob) / 86400000);
        const nextBd = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
        if (nextBd < now) nextBd.setFullYear(now.getFullYear() + 1);
        const toBd = Math.ceil((nextBd - now) / 86400000);
        b.querySelector('#ag-out').innerHTML = `
          <div class="tool-stat-card"><span>Exact Age</span><strong>${y}y ${m}m ${d}d</strong></div>
          <div class="tool-stat-card"><span>Total Days</span><strong>${totalDays.toLocaleString()}</strong></div>
          <div class="tool-stat-card"><span>Next Birthday</span><strong>${toBd} days</strong></div>
        `;
      };
      b.querySelector('#ag-dob').oninput = go; go();
    },

    datediff(b) {
      b.innerHTML = `
        <div class="tool-grid-2">
          <div class="tool-field"><label>Start Date</label><input class="tool-input" id="dd-a" type="date" value="2026-01-01"></div>
          <div class="tool-field"><label>End Date</label><input class="tool-input" id="dd-b" type="date" value="2026-12-25"></div>
        </div>
        <div class="tool-grid-3" id="dd-out"></div>
      `;
      const go = () => {
        const a = new Date(b.querySelector('#dd-a').value), c = new Date(b.querySelector('#dd-b').value);
        if (isNaN(a) || isNaN(c)) return;
        const days = Math.abs(Math.round((c - a) / 86400000));
        b.querySelector('#dd-out').innerHTML = `
          <div class="tool-stat-card"><span>Days</span><strong>${days.toLocaleString()}</strong></div>
          <div class="tool-stat-card"><span>Weeks</span><strong>${(days / 7).toFixed(1)}</strong></div>
          <div class="tool-stat-card"><span>Hours</span><strong>${(days * 24).toLocaleString()}</strong></div>
        `;
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go); go();
    },

    dateadd(b) {
      b.innerHTML = `
        <div class="tool-grid-2">
          <div class="tool-field"><label>Starting Date</label><input class="tool-input" id="da-d" type="date" value="2026-12-25"></div>
          <div class="tool-field"><label>Days (+/-)</label><input class="tool-input" id="da-n" type="number" value="30"></div>
        </div>
        <div class="tool-stat-card"><span>Result Date</span><strong id="da-res">—</strong></div>
      `;
      const go = () => {
        const d = new Date(b.querySelector('#da-d').value + 'T00:00:00');
        if (isNaN(d)) return;
        d.setDate(d.getDate() + (+b.querySelector('#da-n').value || 0));
        b.querySelector('#da-res').textContent = d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go); go();
    },

    wpm(b) {
      const sample = 'Windows 11 pairs rounded liquid glass geometry with crisp snap layouts and keyboard-first speed.';
      let t0 = 0;
      b.innerHTML = `
        <div class="tool-result-box" style="margin-bottom:10px;font-size:0.92rem;line-height:1.5;">${sample}</div>
        <div class="tool-field"><input class="tool-input" id="wpm-in" placeholder="Start typing the sentence above..."></div>
        <div class="tool-grid-3">
          <div class="tool-stat-card"><span>WPM</span><strong id="wpm-w">0</strong></div>
          <div class="tool-stat-card"><span>Accuracy</span><strong id="wpm-a">100%</strong></div>
          <div class="tool-stat-card"><span>Status</span><strong id="wpm-s">Ready</strong></div>
        </div>
        <div class="tool-btn-row"><button class="tool-btn" id="wpm-rst">Reset</button></div>
      `;
      const inp = b.querySelector('#wpm-in');
      inp.oninput = () => {
        if (!t0) t0 = Date.now();
        const v = inp.value;
        let ok = 0;
        for (let i = 0; i < v.length; i++) if (v[i] === sample[i]) ok++;
        const mins = Math.max((Date.now() - t0) / 60000, 1 / 60);
        const wpm = Math.round((v.length / 5) / mins);
        const acc = v.length ? Math.round((ok / v.length) * 100) : 100;
        b.querySelector('#wpm-w').textContent = wpm;
        b.querySelector('#wpm-a').textContent = acc + '%';
        b.querySelector('#wpm-s').textContent = v === sample ? 'Done!' : 'Typing...';
      };
      b.querySelector('#wpm-rst').onclick = () => { t0 = 0; inp.value = ''; b.querySelector('#wpm-w').textContent = '0'; b.querySelector('#wpm-a').textContent = '100%'; b.querySelector('#wpm-s').textContent = 'Ready'; inp.focus(); };
    },

    // Text & Writing
    wordcount(b) {
      b.innerHTML = `
        <div class="tool-field"><textarea class="tool-area" id="wc-t" rows="4" placeholder="Paste or type text here..."></textarea></div>
        <div class="tool-grid-3" id="wc-out"></div>
      `;
      const go = () => {
        const s = b.querySelector('#wc-t').value;
        const words = s.trim() ? s.trim().split(/\s+/).length : 0;
        const chars = s.length, noSp = s.replace(/\s/g, '').length;
        const sent = s.trim() ? s.split(/[.!?]+/).filter(x => x.trim()).length : 0;
        const para = s.trim() ? s.split(/\n+/).filter(x => x.trim()).length : 0;
        const read = words ? Math.max(1, Math.ceil(words / 220)) + ' min' : '0 min';
        b.querySelector('#wc-out').innerHTML = [['Words', words], ['Characters', chars], ['No Spaces', noSp], ['Sentences', sent], ['Paragraphs', para], ['Read Time', read]]
          .map(([k, v]) => `<div class="tool-stat-card"><span>${k}</span><strong>${v}</strong></div>`).join('');
      };
      b.querySelector('#wc-t').oninput = go; go();
    },

    caseconv(b) {
      b.innerHTML = `
        <div class="tool-field"><textarea class="tool-area" id="cc-t" rows="3">windows 11 liquid glass tools</textarea></div>
        <div class="tool-btn-row">
          <button class="tool-btn" data-c="up">UPPER</button>
          <button class="tool-btn" data-c="lo">lower</button>
          <button class="tool-btn" data-c="ti">Title Case</button>
          <button class="tool-btn" data-c="ca">camelCase</button>
          <button class="tool-btn" data-c="sn">snake_case</button>
          <button class="tool-btn" data-c="ke">kebab-case</button>
          <button class="tool-btn primary" id="cc-cp">Copy</button>
        </div>
      `;
      const t = b.querySelector('#cc-t');
      b.querySelectorAll('[data-c]').forEach(btn => btn.onclick = () => {
        const s = t.value, words = s.trim().toLowerCase().split(/[\s_-]+/).filter(Boolean);
        const m = btn.dataset.c;
        if (m === 'up') t.value = s.toUpperCase();
        if (m === 'lo') t.value = s.toLowerCase();
        if (m === 'ti') t.value = s.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
        if (m === 'ca') t.value = words.map((w, i) => i ? w[0].toUpperCase() + w.slice(1) : w).join('');
        if (m === 'sn') t.value = words.join('_');
        if (m === 'ke') t.value = words.join('-');
      });
      b.querySelector('#cc-cp').onclick = () => copyText(t.value);
    },

    reverse(b) {
      b.innerHTML = `
        <div class="tool-field"><textarea class="tool-area" id="rv-t" rows="3">Windows 11 Glass</textarea></div>
        <div class="tool-btn-row">
          <button class="tool-btn" id="rv-c">Reverse Chars</button>
          <button class="tool-btn" id="rv-w">Reverse Words</button>
          <button class="tool-btn" id="rv-l">Reverse Lines</button>
          <button class="tool-btn primary" id="rv-cp">Copy</button>
        </div>
      `;
      const t = b.querySelector('#rv-t');
      b.querySelector('#rv-c').onclick = () => { t.value = [...t.value].reverse().join(''); };
      b.querySelector('#rv-w').onclick = () => { t.value = t.value.split(/\s+/).reverse().join(' '); };
      b.querySelector('#rv-l').onclick = () => { t.value = t.value.split('\n').reverse().join('\n'); };
      b.querySelector('#rv-cp').onclick = () => copyText(t.value);
    },

    dedupe(b) {
      b.innerHTML = `
        <div class="tool-field"><textarea class="tool-area" id="ddp-t" rows="4" placeholder="Paste lines here...">apple\nbanana\napple\norange\nbanana</textarea></div>
        <div class="tool-btn-row">
          <button class="tool-btn primary" id="ddp-go">Remove Duplicates</button>
          <button class="tool-btn" id="ddp-cp">Copy</button>
          <span id="ddp-info" style="font-size:0.82rem;color:var(--text-muted);align-self:center;"></span>
        </div>
      `;
      b.querySelector('#ddp-go').onclick = () => {
        const lines = b.querySelector('#ddp-t').value.split('\n');
        const uniq = [...new Set(lines.map(l => l.trim()))];
        b.querySelector('#ddp-t').value = uniq.join('\n');
        b.querySelector('#ddp-info').textContent = `Removed ${lines.length - uniq.length} duplicate(s)`;
      };
      b.querySelector('#ddp-cp').onclick = () => copyText(b.querySelector('#ddp-t').value);
    },

    sortlines(b) {
      b.innerHTML = `
        <div class="tool-field"><textarea class="tool-area" id="sl-t" rows="4">Zebra\nApple\nMango\nBanana</textarea></div>
        <div class="tool-btn-row">
          <button class="tool-btn" data-s="az">A → Z</button>
          <button class="tool-btn" data-s="za">Z → A</button>
          <button class="tool-btn" data-s="len">By Length</button>
          <button class="tool-btn" data-s="shuf">Shuffle</button>
          <button class="tool-btn primary" id="sl-cp">Copy</button>
        </div>
      `;
      const t = b.querySelector('#sl-t');
      b.querySelectorAll('[data-s]').forEach(btn => btn.onclick = () => {
        let lines = t.value.split('\n').filter(l => l.length > 0);
        const m = btn.dataset.s;
        if (m === 'az') lines.sort((a, z) => a.localeCompare(z));
        if (m === 'za') lines.sort((a, z) => z.localeCompare(a));
        if (m === 'len') lines.sort((a, z) => a.length - z.length);
        if (m === 'shuf') lines.sort(() => Math.random() - 0.5);
        t.value = lines.join('\n');
      });
      b.querySelector('#sl-cp').onclick = () => copyText(t.value);
    },

    replace(b) {
      b.innerHTML = `
        <div class="tool-grid-2">
          <div class="tool-field"><label>Find</label><input class="tool-input" id="fr-f" placeholder="word or pattern"></div>
          <div class="tool-field"><label>Replace With</label><input class="tool-input" id="fr-r" placeholder="new text"></div>
        </div>
        <div class="tool-field"><textarea class="tool-area" id="fr-t" rows="3">Windows 10 is fast, Windows 10 is classic.</textarea></div>
        <div class="tool-btn-row"><button class="tool-btn primary" id="fr-go">Replace All</button><button class="tool-btn" id="fr-cp">Copy</button></div>
      `;
      b.querySelector('#fr-go').onclick = () => {
        const f = b.querySelector('#fr-f').value;
        if (!f) return;
        b.querySelector('#fr-t').value = b.querySelector('#fr-t').value.split(f).join(b.querySelector('#fr-r').value);
      };
      b.querySelector('#fr-cp').onclick = () => copyText(b.querySelector('#fr-t').value);
    },

    slug(b) {
      b.innerHTML = `
        <div class="tool-field"><label>Title / Text</label><input class="tool-input" id="sg-i" value="Top 16 Windows 11 Tricks & Hidden Gems!"></div>
        <div class="tool-result-box" id="sg-o" style="font-family:var(--font-mono);"></div>
        <div class="tool-btn-row"><button class="tool-btn primary" id="sg-cp">Copy Slug</button></div>
      `;
      const go = () => { b.querySelector('#sg-o').textContent = b.querySelector('#sg-i').value.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-'); };
      b.querySelector('#sg-i').oninput = go;
      b.querySelector('#sg-cp').onclick = () => copyText(b.querySelector('#sg-o').textContent);
      go();
    },

    lorem(b) {
      const bank = [
        'Liquid glass interfaces blend subtle translucency, balanced hierarchy, and soft specular highlights to keep focus effortlessly on content.',
        'Modern desktop productivity thrives on snap grids, keyboard accelerators, and instant offline tools that respond without friction.',
        'Carefully tuned spacing, gentle motion curves, and readable contrast turn everyday utilities into tactile software craft.'
      ];
      b.innerHTML = `
        <div class="tool-inline" style="margin-bottom:10px;">Paragraphs: <input class="tool-input sm" id="lr-n" type="number" min="1" max="6" value="2"><button class="tool-btn primary" id="lr-go">Generate</button><button class="tool-btn" id="lr-cp">Copy</button></div>
        <div class="tool-field"><textarea class="tool-area" id="lr-o" rows="4"></textarea></div>
      `;
      const go = () => {
        const n = Math.min(6, Math.max(1, +b.querySelector('#lr-n').value || 2));
        b.querySelector('#lr-o').value = Array.from({ length: n }, (_, i) => bank[i % bank.length]).join('\n\n');
      };
      b.querySelector('#lr-go').onclick = go;
      b.querySelector('#lr-cp').onclick = () => copyText(b.querySelector('#lr-o').value);
      go();
    },

    // Dev & Code
    jsonfmt(b) {
      b.innerHTML = `
        <div class="tool-field"><textarea class="tool-area" id="jf-t" rows="5" style="font-family:var(--font-mono);">{"name":"Win11 Glass","tools":64,"theme":"liquid"}</textarea></div>
        <div class="tool-btn-row">
          <button class="tool-btn primary" id="jf-p">Pretty Print</button>
          <button class="tool-btn" id="jf-m">Minify</button>
          <button class="tool-btn" id="jf-cp">Copy</button>
          <span id="jf-s" style="font-size:0.82rem;align-self:center;"></span>
        </div>
      `;
      const t = b.querySelector('#jf-t'), s = b.querySelector('#jf-s');
      const fmt = space => {
        try { t.value = JSON.stringify(JSON.parse(t.value), null, space); s.textContent = 'Valid JSON ✓'; s.style.color = 'var(--success)'; }
        catch (e) { s.textContent = e.message; s.style.color = '#ff7b7b'; }
      };
      b.querySelector('#jf-p').onclick = () => fmt(2);
      b.querySelector('#jf-m').onclick = () => fmt(0);
      b.querySelector('#jf-cp').onclick = () => copyText(t.value);
    },

    base64(b) {
      b.innerHTML = `
        <div class="tool-field"><textarea class="tool-area" id="b64-t" rows="3" placeholder="Enter plain text or Base64...">Hello Windows 11!</textarea></div>
        <div class="tool-btn-row">
          <button class="tool-btn primary" id="b64-e">Encode</button>
          <button class="tool-btn" id="b64-d">Decode</button>
          <button class="tool-btn" id="b64-cp">Copy</button>
        </div>
      `;
      const t = b.querySelector('#b64-t');
      b.querySelector('#b64-e').onclick = () => { try { t.value = btoa(unescape(encodeURIComponent(t.value))); } catch (_) {} };
      b.querySelector('#b64-d').onclick = () => { try { t.value = decodeURIComponent(escape(atob(t.value.trim()))); } catch (_) { if (typeof showToast === 'function') showToast('Invalid Base64'); } };
      b.querySelector('#b64-cp').onclick = () => copyText(t.value);
    },

    urlenc(b) {
      b.innerHTML = `
        <div class="tool-field"><textarea class="tool-area" id="ue-t" rows="3">https://example.com/search?q=windows 11 glass&mode=dark</textarea></div>
        <div class="tool-btn-row">
          <button class="tool-btn primary" id="ue-e">Encode</button>
          <button class="tool-btn" id="ue-d">Decode</button>
          <button class="tool-btn" id="ue-cp">Copy</button>
        </div>
      `;
      const t = b.querySelector('#ue-t');
      b.querySelector('#ue-e').onclick = () => { t.value = encodeURIComponent(t.value); };
      b.querySelector('#ue-d').onclick = () => { try { t.value = decodeURIComponent(t.value); } catch (_) {} };
      b.querySelector('#ue-cp').onclick = () => copyText(t.value);
    },

    htmlent(b) {
      b.innerHTML = `
        <div class="tool-field"><textarea class="tool-area" id="he-t" rows="3"><div class="glass">Win11 & You</div></textarea></div>
        <div class="tool-btn-row">
          <button class="tool-btn primary" id="he-e">Escape</button>
          <button class="tool-btn" id="he-d">Unescape</button>
          <button class="tool-btn" id="he-cp">Copy</button>
        </div>
      `;
      const t = b.querySelector('#he-t');
      b.querySelector('#he-e').onclick = () => { t.value = esc(t.value); };
      b.querySelector('#he-d').onclick = () => { const d = document.createElement('textarea'); d.innerHTML = t.value; t.value = d.value; };
      b.querySelector('#he-cp').onclick = () => copyText(t.value);
    },

    numbase(b) {
      b.innerHTML = `
        <div class="tool-grid-2">
          <div class="tool-field"><label>Decimal (10)</label><input class="tool-input" id="nb-10" value="255" style="font-family:var(--font-mono);"></div>
          <div class="tool-field"><label>Hexadecimal (16)</label><input class="tool-input" id="nb-16" value="ff" style="font-family:var(--font-mono);"></div>
          <div class="tool-field"><label>Binary (2)</label><input class="tool-input" id="nb-2" value="11111111" style="font-family:var(--font-mono);"></div>
          <div class="tool-field"><label>Octal (8)</label><input class="tool-input" id="nb-8" value="377" style="font-family:var(--font-mono);"></div>
        </div>
      `;
      const sync = (base, val) => {
        const n = parseInt(val.trim(), base);
        if (Number.isNaN(n)) return;
        if (base !== 10) b.querySelector('#nb-10').value = n.toString(10);
        if (base !== 16) b.querySelector('#nb-16').value = n.toString(16);
        if (base !== 2) b.querySelector('#nb-2').value = n.toString(2);
        if (base !== 8) b.querySelector('#nb-8').value = n.toString(8);
      };
      [10, 16, 2, 8].forEach(base => { b.querySelector('#nb-' + base).oninput = e => sync(base, e.target.value); });
    },

    jwt(b) {
      b.innerHTML = `
        <div class="tool-field"><textarea class="tool-area" id="jw-t" rows="2" placeholder="Paste JWT token (header.payload.signature)..." style="font-family:var(--font-mono);"></textarea></div>
        <div class="tool-result-box" id="jw-o" style="font-family:var(--font-mono);white-space:pre-wrap;max-height:170px;overflow-y:auto;">Paste a token to inspect its header & payload locally.</div>
      `;
      const dec = s => JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/')))));
      b.querySelector('#jw-t').oninput = e => {
        const parts = e.target.value.trim().split('.');
        if (parts.length < 2) { b.querySelector('#jw-o').textContent = 'Need at least header.payload'; return; }
        try {
          b.querySelector('#jw-o').textContent = 'HEADER:\n' + JSON.stringify(dec(parts[0]), null, 2) + '\n\nPAYLOAD:\n' + JSON.stringify(dec(parts[1]), null, 2);
        } catch (_) { b.querySelector('#jw-o').textContent = 'Invalid JWT encoding'; }
      };
    },

    regex(b) {
      b.innerHTML = `
        <div class="tool-grid-2">
          <div class="tool-field"><label>Pattern</label><input class="tool-input" id="rx-p" value="\\b\\w+11\\b" style="font-family:var(--font-mono);"></div>
          <div class="tool-field"><label>Flags</label><input class="tool-input" id="rx-f" value="gi" style="font-family:var(--font-mono);"></div>
        </div>
        <div class="tool-field"><textarea class="tool-area" id="rx-t" rows="2">Windows 11 and Win11 Glass make 11 cool tricks.</textarea></div>
        <div class="tool-result-box" id="rx-o" style="font-family:var(--font-mono);"></div>
      `;
      const go = () => {
        try {
          const re = new RegExp(b.querySelector('#rx-p').value, b.querySelector('#rx-f').value);
          const m = b.querySelector('#rx-t').value.match(re) || [];
          b.querySelector('#rx-o').textContent = `${m.length} match(es): ${m.join(', ') || 'none'}`;
        } catch (e) { b.querySelector('#rx-o').textContent = 'Error: ' + e.message; }
      };
      b.querySelectorAll('input,textarea').forEach(i => i.oninput = go); go();
    },

    uuid(b) {
      b.innerHTML = `
        <div class="tool-inline" style="margin-bottom:10px;">Count: <input class="tool-input sm" id="uu-n" type="number" min="1" max="20" value="5"><button class="tool-btn primary" id="uu-go">Generate</button><button class="tool-btn" id="uu-cp">Copy All</button></div>
        <textarea class="tool-area" id="uu-o" rows="5" style="font-family:var(--font-mono);" readonly></textarea>
      `;
      const gen = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16); }));
      const go = () => { const n = Math.min(20, Math.max(1, +b.querySelector('#uu-n').value || 5)); b.querySelector('#uu-o').value = Array.from({ length: n }, gen).join('\n'); };
      b.querySelector('#uu-go').onclick = go;
      b.querySelector('#uu-cp').onclick = () => copyText(b.querySelector('#uu-o').value);
      go();
    },

    // Color & Design
    colorconv(b) {
      b.innerHTML = `
        <div class="tool-grid-2" style="align-items:center;">
          <input type="color" id="cl-pick" value="#4cc2ff" style="width:100%;height:70px;border:none;background:none;cursor:pointer;border-radius:14px;">
          <div id="cl-vals" class="tool-result-box" style="font-family:var(--font-mono);font-size:0.84rem;white-space:pre-line;"></div>
        </div>
        <div class="tool-btn-row"><button class="tool-btn primary" id="cl-cp">Copy HEX</button></div>
      `;
      const go = () => {
        const hex = b.querySelector('#cl-pick').value;
        const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), bl = parseInt(hex.slice(5, 7), 16);
        const rn = r / 255, gn = g / 255, bn = bl / 255, max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn), d = max - min;
        let h = 0, s = 0, l = (max + min) / 2;
        if (d) { s = l > 0.5 ? d / (2 - max - min) : d / (max + min); h = max === rn ? ((gn - bn) / d + (gn < bn ? 6 : 0)) : max === gn ? ((bn - rn) / d + 2) : ((rn - gn) / d + 4); h = Math.round(h * 60); }
        b.querySelector('#cl-vals').textContent = `HEX: ${hex.toUpperCase()}\nRGB: rgb(${r}, ${g}, ${bl})\nHSL: hsl(${h}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
      };
      b.querySelector('#cl-pick').oninput = go;
      b.querySelector('#cl-cp').onclick = () => copyText(b.querySelector('#cl-pick').value.toUpperCase());
      go();
    },

    gradient(b) {
      b.innerHTML = `
        <div id="gr-prev" style="height:86px;border-radius:16px;margin-bottom:12px;border:1px solid var(--glass-border);"></div>
        <div class="tool-grid-3">
          <div class="tool-field"><label>Color 1</label><input type="color" id="gr-1" value="#0ea5e9" style="width:100%;height:38px;"></div>
          <div class="tool-field"><label>Color 2</label><input type="color" id="gr-2" value="#4cc2ff" style="width:100%;height:38px;"></div>
          <div class="tool-field"><label>Angle (<span id="gr-av">135</span>°)</label><input type="range" class="glass-slider" id="gr-a" min="0" max="360" value="135"></div>
        </div>
        <div class="tool-result-box" id="gr-css" style="font-family:var(--font-mono);font-size:0.8rem;"></div>
        <div class="tool-btn-row"><button class="tool-btn primary" id="gr-cp">Copy CSS</button></div>
      `;
      const go = () => {
        const css = `background: linear-gradient(${b.querySelector('#gr-a').value}deg, ${b.querySelector('#gr-1').value}, ${b.querySelector('#gr-2').value});`;
        b.querySelector('#gr-av').textContent = b.querySelector('#gr-a').value;
        b.querySelector('#gr-prev').style.cssText = `height:86px;border-radius:16px;margin-bottom:12px;border:1px solid var(--glass-border);${css}`;
        b.querySelector('#gr-css').textContent = css;
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go);
      b.querySelector('#gr-cp').onclick = () => copyText(b.querySelector('#gr-css').textContent);
      go();
    },

    shadow(b) {
      b.innerHTML = `
        <div style="padding:20px;display:flex;justify-content:center;background:rgba(255,255,255,0.06);border-radius:16px;margin-bottom:12px;">
          <div id="sh-box" style="width:120px;height:60px;border-radius:14px;background:var(--accent);"></div>
        </div>
        <div class="tool-grid-3">
          <div class="tool-field"><label>Y Offset</label><input type="range" class="glass-slider" id="sh-y" min="0" max="40" value="16"></div>
          <div class="tool-field"><label>Blur</label><input type="range" class="glass-slider" id="sh-b" min="0" max="70" value="36"></div>
          <div class="tool-field"><label>Opacity</label><input type="range" class="glass-slider" id="sh-o" min="5" max="75" value="35"></div>
        </div>
        <div class="tool-result-box" id="sh-css" style="font-family:var(--font-mono);font-size:0.8rem;"></div>
        <div class="tool-btn-row"><button class="tool-btn primary" id="sh-cp">Copy CSS</button></div>
      `;
      const go = () => {
        const css = `box-shadow: 0 ${b.querySelector('#sh-y').value}px ${b.querySelector('#sh-b').value}px rgba(0, 12, 32, ${(b.querySelector('#sh-o').value / 100).toFixed(2)});`;
        b.querySelector('#sh-box').style.cssText = `width:120px;height:60px;border-radius:14px;background:var(--accent);${css}`;
        b.querySelector('#sh-css').textContent = css;
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go);
      b.querySelector('#sh-cp').onclick = () => copyText(b.querySelector('#sh-css').textContent);
      go();
    },

    glassgen(b) {
      b.innerHTML = `
        <div style="padding:20px;border-radius:16px;background:linear-gradient(135deg,#0284c7,#38bdf8);margin-bottom:12px;display:flex;justify-content:center;">
          <div id="gg-box" style="padding:16px 28px;border-radius:18px;color:#fff;font-weight:600;">Liquid Glass</div>
        </div>
        <div class="tool-grid-2">
          <div class="tool-field"><label>Blur (px)</label><input type="range" class="glass-slider" id="gg-b" min="4" max="40" value="22"></div>
          <div class="tool-field"><label>Opacity (%)</label><input type="range" class="glass-slider" id="gg-o" min="5" max="45" value="18"></div>
        </div>
        <div class="tool-result-box" id="gg-css" style="font-family:var(--font-mono);font-size:0.78rem;white-space:pre-line;"></div>
        <div class="tool-btn-row"><button class="tool-btn primary" id="gg-cp">Copy CSS</button></div>
      `;
      const go = () => {
        const bl = b.querySelector('#gg-b').value, op = (b.querySelector('#gg-o').value / 100).toFixed(2);
        const css = `background: rgba(255, 255, 255, ${op});\nbackdrop-filter: blur(${bl}px) saturate(180%);\nborder: 1px solid rgba(255, 255, 255, 0.30);`;
        b.querySelector('#gg-box').style.cssText = `padding:16px 28px;border-radius:18px;color:#fff;font-weight:600;${css.replace(/\n/g, ' ')}`;
        b.querySelector('#gg-css').textContent = css;
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go);
      b.querySelector('#gg-cp').onclick = () => copyText(b.querySelector('#gg-css').textContent);
      go();
    },

    radius(b) {
      b.innerHTML = `
        <div style="padding:18px;display:flex;justify-content:center;"><div id="br-box" style="width:140px;height:78px;background:var(--accent-soft);border:2px solid var(--accent);"></div></div>
        <div class="tool-grid-2">
          <div class="tool-field"><label>Top Left</label><input type="range" class="glass-slider" id="br-1" min="0" max="60" value="22"></div>
          <div class="tool-field"><label>Top Right</label><input type="range" class="glass-slider" id="br-2" min="0" max="60" value="22"></div>
          <div class="tool-field"><label>Bottom Right</label><input type="range" class="glass-slider" id="br-3" min="0" max="60" value="22"></div>
          <div class="tool-field"><label>Bottom Left</label><input type="range" class="glass-slider" id="br-4" min="0" max="60" value="22"></div>
        </div>
        <div class="tool-result-box" id="br-css" style="font-family:var(--font-mono);font-size:0.82rem;"></div>
      `;
      const go = () => {
        const css = `border-radius: ${b.querySelector('#br-1').value}px ${b.querySelector('#br-2').value}px ${b.querySelector('#br-3').value}px ${b.querySelector('#br-4').value}px;`;
        b.querySelector('#br-box').style.cssText = `width:140px;height:78px;background:var(--accent-soft);border:2px solid var(--accent);${css}`;
        b.querySelector('#br-css').textContent = css;
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go); go();
    },

    contrast(b) {
      b.innerHTML = `
        <div class="tool-grid-2">
          <div class="tool-field"><label>Text Color</label><input type="color" id="ct-f" value="#f4f9ff" style="width:100%;height:38px;"></div>
          <div class="tool-field"><label>Background</label><input type="color" id="ct-b" value="#06101e" style="width:100%;height:38px;"></div>
        </div>
        <div id="ct-prev" style="padding:14px;border-radius:12px;font-weight:650;text-align:center;margin:10px 0;">Sample Liquid Glass Text</div>
        <div class="tool-grid-3" id="ct-out"></div>
      `;
      const lum = h => {
        const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
        return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
      };
      const go = () => {
        const f = b.querySelector('#ct-f').value, bg = b.querySelector('#ct-b').value;
        const l1 = lum(f), l2 = lum(bg), ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        b.querySelector('#ct-prev').style.color = f;
        b.querySelector('#ct-prev').style.background = bg;
        b.querySelector('#ct-out').innerHTML = `
          <div class="tool-stat-card"><span>Ratio</span><strong>${ratio.toFixed(2)}:1</strong></div>
          <div class="tool-stat-card"><span>WCAG AA</span><strong>${ratio >= 4.5 ? 'PASS ✓' : 'FAIL'}</strong></div>
          <div class="tool-stat-card"><span>WCAG AAA</span><strong>${ratio >= 7 ? 'PASS ✓' : 'FAIL'}</strong></div>
        `;
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go); go();
    },

    palette(b) {
      b.innerHTML = `
        <div class="tool-field"><label>Base Color</label><input type="color" id="pl-c" value="#0ea5e9" style="width:100%;height:38px;"></div>
        <div id="pl-out" style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:10px;"></div>
      `;
      const go = () => {
        const hex = b.querySelector('#pl-c').value;
        const r = parseInt(hex.slice(1, 3), 16) / 255, g = parseInt(hex.slice(3, 5), 16) / 255, bl = parseInt(hex.slice(5, 7), 16) / 255;
        const max = Math.max(r, g, bl), min = Math.min(r, g, bl), d = max - min;
        let h = 0;
        if (d) { h = max === r ? ((g - bl) / d + (g < bl ? 6 : 0)) : max === g ? ((bl - r) / d + 2) : ((r - g) / d + 4); h = Math.round(h * 60); }
        const cols = [-30, -15, 0, 15, 180].map(off => `hsl(${(h + off + 360) % 360}, 82%, 56%)`);
        b.querySelector('#pl-out').innerHTML = cols.map(c => `<div style="height:68px;border-radius:12px;background:${c};border:1px solid rgba(255,255,255,0.28);cursor:pointer;" title="Click to copy ${c}" data-c="${c}"></div>`).join('');
        b.querySelectorAll('[data-c]').forEach(el => el.onclick = () => copyText(el.dataset.c));
      };
      b.querySelector('#pl-c').oninput = go; go();
    },

    aspect(b) {
      b.innerHTML = `
        <div class="tool-grid-2">
          <div class="tool-field"><label>Width</label><input class="tool-input" id="ar-w" type="number" value="1920"></div>
          <div class="tool-field"><label>Height</label><input class="tool-input" id="ar-h" type="number" value="1080"></div>
        </div>
        <div class="tool-stat-card"><span>Simplified Ratio</span><strong id="ar-o">16 : 9</strong></div>
      `;
      const gcd = (a, z) => z ? gcd(z, a % z) : a;
      const go = () => {
        const w = Math.round(+b.querySelector('#ar-w').value || 0), h = Math.round(+b.querySelector('#ar-h').value || 0);
        if (!w || !h) return;
        const g = gcd(w, h);
        b.querySelector('#ar-o').textContent = `${w / g} : ${h / g}`;
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go); go();
    },

    // Windows & System
    dltime(b) {
      b.innerHTML = `
        <div class="tool-grid-2">
          <div class="tool-field"><label>File Size (GB)</label><input class="tool-input" id="dl-s" type="number" step="0.1" value="5.5"></div>
          <div class="tool-field"><label>Speed (Mbps)</label><input class="tool-input" id="dl-m" type="number" value="100"></div>
        </div>
        <div class="tool-grid-2">
          <div class="tool-stat-card"><span>Speed (MB/s)</span><strong id="dl-mb">—</strong></div>
          <div class="tool-stat-card"><span>Est. Time</span><strong id="dl-t">—</strong></div>
        </div>
      `;
      const go = () => {
        const gb = +b.querySelector('#dl-s').value || 0, mbps = +b.querySelector('#dl-m').value || 1;
        const mbs = mbps / 8, secs = (gb * 1000) / mbs;
        const h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), s = Math.round(secs % 60);
        b.querySelector('#dl-mb').textContent = mbs.toFixed(1) + ' MB/s';
        b.querySelector('#dl-t').textContent = `${h ? h + 'h ' : ''}${m}m ${s}s`;
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go); go();
    },

    transfer(b) {
      b.innerHTML = `
        <div class="tool-grid-2">
          <div class="tool-field"><label>Data Size (GB)</label><input class="tool-input" id="tr-s" type="number" value="50"></div>
          <div class="tool-field"><label>Interface</label><select class="tool-select" id="tr-i"><option value="35">USB 2.0 (~35 MB/s)</option><option value="400" selected>USB 3.0 (~400 MB/s)</option><option value="520">SATA SSD (~520 MB/s)</option><option value="3200">NVMe Gen3 (~3.2 GB/s)</option><option value="6500">NVMe Gen4 (~6.5 GB/s)</option></select></div>
        </div>
        <div class="tool-stat-card"><span>Estimated Transfer Time</span><strong id="tr-o">—</strong></div>
      `;
      const go = () => {
        const secs = (+b.querySelector('#tr-s').value || 0) * 1000 / (+b.querySelector('#tr-i').value);
        b.querySelector('#tr-o').textContent = secs < 60 ? `${secs.toFixed(1)} sec` : `${Math.floor(secs / 60)}m ${Math.round(secs % 60)}s`;
      };
      b.querySelectorAll('input,select').forEach(i => i.oninput = go); go();
    },

    battery(b) {
      b.innerHTML = `
        <div class="tool-grid-2">
          <div class="tool-field"><label>Battery Capacity (Wh)</label><input class="tool-input" id="bt-c" type="number" value="60"></div>
          <div class="tool-field"><label>Average Draw (Watts)</label><input class="tool-input" id="bt-w" type="number" value="10"></div>
        </div>
        <div class="tool-stat-card"><span>Estimated Runtime</span><strong id="bt-o">—</strong></div>
      `;
      const go = () => {
        const h = (+b.querySelector('#bt-c').value || 0) / Math.max(0.5, +b.querySelector('#bt-w').value || 1);
        b.querySelector('#bt-o').textContent = `${Math.floor(h)}h ${Math.round((h % 1) * 60)}m`;
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go); go();
    },

    psu(b) {
      b.innerHTML = `
        <div class="tool-grid-3">
          <div class="tool-field"><label>CPU TDP (W)</label><input class="tool-input" id="ps-c" type="number" value="125"></div>
          <div class="tool-field"><label>GPU TDP (W)</label><input class="tool-input" id="ps-g" type="number" value="250"></div>
          <div class="tool-field"><label>Other Parts (W)</label><input class="tool-input" id="ps-o" type="number" value="100"></div>
        </div>
        <div class="tool-stat-card"><span>Recommended PSU (with headroom)</span><strong id="ps-r">—</strong></div>
      `;
      const go = () => {
        const tot = (+b.querySelector('#ps-c').value || 0) + (+b.querySelector('#ps-g').value || 0) + (+b.querySelector('#ps-o').value || 0);
        const rec = Math.ceil((tot * 1.35) / 50) * 50;
        b.querySelector('#ps-r').textContent = `${rec} W (est. load ~${tot} W)`;
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go); go();
    },

    ppi(b) {
      b.innerHTML = `
        <div class="tool-grid-3">
          <div class="tool-field"><label>Width (px)</label><input class="tool-input" id="pi-w" type="number" value="2560"></div>
          <div class="tool-field"><label>Height (px)</label><input class="tool-input" id="pi-h" type="number" value="1440"></div>
          <div class="tool-field"><label>Diagonal (in)</label><input class="tool-input" id="pi-d" type="number" step="0.1" value="27"></div>
        </div>
        <div class="tool-stat-card"><span>Pixel Density</span><strong id="pi-o">—</strong></div>
      `;
      const go = () => {
        const ppi = Math.hypot(+b.querySelector('#pi-w').value || 0, +b.querySelector('#pi-h').value || 0) / Math.max(1, +b.querySelector('#pi-d').value || 1);
        b.querySelector('#pi-o').textContent = `${ppi.toFixed(1)} PPI`;
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go); go();
    },

    subnet(b) {
      b.innerHTML = `
        <div class="tool-grid-2">
          <div class="tool-field"><label>IPv4 Address</label><input class="tool-input" id="sn-ip" value="192.168.1.42" style="font-family:var(--font-mono);"></div>
          <div class="tool-field"><label>CIDR (/prefix)</label><input class="tool-input" id="sn-c" type="number" min="1" max="32" value="24"></div>
        </div>
        <div class="tool-grid-2" id="sn-out"></div>
      `;
      const toInt = ip => ip.split('.').reduce((a, o) => ((a << 8) + (+o & 255)) >>> 0, 0);
      const toIP = n => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
      const go = () => {
        const ip = b.querySelector('#sn-ip').value.trim(), cidr = Math.min(32, Math.max(1, +b.querySelector('#sn-c').value || 24));
        if (!/^(\d{1,3}\.){3}\d{1,3}$/.test(ip)) return;
        const mask = cidr === 32 ? 0xffffffff : (~0 << (32 - cidr)) >>> 0;
        const net = (toInt(ip) & mask) >>> 0, broad = (net | (~mask >>> 0)) >>> 0;
        const hosts = cidr >= 31 ? 0 : Math.pow(2, 32 - cidr) - 2;
        b.querySelector('#sn-out').innerHTML = `
          <div class="tool-stat-card"><span>Network</span><strong style="font-family:var(--font-mono);">${toIP(net)}</strong></div>
          <div class="tool-stat-card"><span>Broadcast</span><strong style="font-family:var(--font-mono);">${toIP(broad)}</strong></div>
          <div class="tool-stat-card"><span>Subnet Mask</span><strong style="font-family:var(--font-mono);">${toIP(mask)}</strong></div>
          <div class="tool-stat-card"><span>Usable Hosts</span><strong>${hosts.toLocaleString()}</strong></div>
        `;
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go); go();
    },

    chmod(b) {
      b.innerHTML = `
        <div class="tool-grid-3" id="ch-g">
          ${[['Owner', 0, [1, 1, 1]], ['Group', 1, [1, 0, 1]], ['Public', 2, [1, 0, 1]]].map(([lbl, i, def]) => `
            <div class="tool-stat-card"><span>${lbl}</span>
              <div style="display:flex;gap:8px;margin-top:6px;font-size:0.84rem;">
                <label><input type="checkbox" data-i="${i}" data-v="4" ${def[0] ? 'checked' : ''}> r</label>
                <label><input type="checkbox" data-i="${i}" data-v="2" ${def[1] ? 'checked' : ''}> w</label>
                <label><input type="checkbox" data-i="${i}" data-v="1" ${def[2] ? 'checked' : ''}> x</label>
              </div>
            </div>`).join('')}
        </div>
        <div class="tool-result-box" id="ch-o" style="font-family:var(--font-mono);margin-top:10px;"></div>
      `;
      const go = () => {
        const vals = [0, 0, 0];
        b.querySelectorAll('input[type="checkbox"]').forEach(cb => { if (cb.checked) vals[+cb.dataset.i] += +cb.dataset.v; });
        const sym = vals.map(v => `${v & 4 ? 'r' : '-'}${v & 2 ? 'w' : '-'}${v & 1 ? 'x' : '-'}`).join('');
        b.querySelector('#ch-o').textContent = `chmod ${vals.join('')} file   (${sym})`;
      };
      b.querySelectorAll('input').forEach(cb => cb.onchange = go); go();
    },

    winget(b) {
      const apps = [
        ['VS Code', 'Microsoft.VisualStudioCode'],
        ['7-Zip', '7zip.7zip'],
        ['VLC', 'VideoLAN.VLC'],
        ['PowerToys', 'Microsoft.PowerToys'],
        ['Git', 'Git.Git'],
        ['Discord', 'Discord.Discord'],
        ['Chrome', 'Google.Chrome'],
        ['Spotify', 'Spotify.Spotify']
      ];
      b.innerHTML = `
        <div class="tool-chip-row" style="margin-bottom:10px;">
          ${apps.map(([n, id], i) => `<label class="tool-stat" style="cursor:pointer;"><input type="checkbox" value="${id}" ${i < 3 ? 'checked' : ''}> ${n}</label>`).join('')}
        </div>
        <div class="tool-result-box" id="wg-o" style="font-family:var(--font-mono);font-size:0.78rem;word-break:break-all;"></div>
        <div class="tool-btn-row"><button class="tool-btn primary" id="wg-cp">Copy Command</button></div>
      `;
      const go = () => {
        const sel = [...b.querySelectorAll('input:checked')].map(i => `winget install -e --id ${i.value}`);
        b.querySelector('#wg-o').textContent = sel.length ? sel.join(' ; ') : 'Select at least one app.';
      };
      b.querySelectorAll('input').forEach(i => i.onchange = go);
      b.querySelector('#wg-cp').onclick = () => copyText(b.querySelector('#wg-o').textContent);
      go();
    },

    // Fun & Random
    pwgen(b) {
      b.innerHTML = `
        <div class="tool-field"><label>Length: <span id="pw-l">16</span></label><input type="range" class="glass-slider" id="pw-r" min="8" max="48" value="16"></div>
        <div class="tool-chip-row" style="margin-bottom:10px;">
          <label class="tool-stat"><input type="checkbox" id="pw-u" checked> Upper</label>
          <label class="tool-stat"><input type="checkbox" id="pw-d" checked> Numbers</label>
          <label class="tool-stat"><input type="checkbox" id="pw-s" checked> Symbols</label>
        </div>
        <div class="tool-result-box" id="pw-o" style="font-family:var(--font-mono);word-break:break-all;"></div>
        <div class="tool-btn-row"><button class="tool-btn primary" id="pw-go">Regenerate</button><button class="tool-btn" id="pw-cp">Copy</button></div>
      `;
      const go = () => {
        let pool = 'abcdefghijklmnopqrstuvwxyz';
        if (b.querySelector('#pw-u').checked) pool += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        if (b.querySelector('#pw-d').checked) pool += '0123456789';
        if (b.querySelector('#pw-s').checked) pool += '!@#$%^&*()-_=+[]{}';
        const len = +b.querySelector('#pw-r').value;
        b.querySelector('#pw-l').textContent = len;
        const arr = new Uint32Array(len); crypto.getRandomValues(arr);
        b.querySelector('#pw-o').textContent = [...arr].map(n => pool[n % pool.length]).join('');
      };
      b.querySelectorAll('input').forEach(i => i.oninput = go);
      b.querySelector('#pw-go').onclick = go;
      b.querySelector('#pw-cp').onclick = () => copyText(b.querySelector('#pw-o').textContent);
      go();
    },

    passphrase(b) {
      const words = ['glass','cobalt','frost','azure','prism','cloud','spark','drift','delta','pulse','cedar','amber','orbit','vapor','river','slate','lunar','crisp','metro','flint','bloom','quest','ridge','stone'];
      b.innerHTML = `
        <div class="tool-result-box" id="pp-o" style="font-family:var(--font-mono);font-size:1.05rem;"></div>
        <div class="tool-btn-row"><button class="tool-btn primary" id="pp-go">New Passphrase</button><button class="tool-btn" id="pp-cp">Copy</button></div>
      `;
      const go = () => {
        const arr = new Uint32Array(4); crypto.getRandomValues(arr);
        b.querySelector('#pp-o').textContent = [...arr].map(n => words[n % words.length]).join('-') + '-' + (arr[0] % 90 + 10);
      };
      b.querySelector('#pp-go').onclick = go;
      b.querySelector('#pp-cp').onclick = () => copyText(b.querySelector('#pp-o').textContent);
      go();
    },

    randnum(b) {
      b.innerHTML = `
        <div class="tool-grid-3">
          <div class="tool-field"><label>Min</label><input class="tool-input" id="rn-a" type="number" value="1"></div>
          <div class="tool-field"><label>Max</label><input class="tool-input" id="rn-b" type="number" value="100"></div>
          <div class="tool-field"><label>Count</label><input class="tool-input" id="rn-c" type="number" min="1" max="20" value="3"></div>
        </div>
        <div class="tool-big-display" id="rn-o" style="font-size:1.6rem;">—</div>
        <div class="tool-btn-row" style="justify-content:center;"><button class="tool-btn primary" id="rn-go">Roll Numbers</button></div>
      `;
      const go = () => {
        const a = +b.querySelector('#rn-a').value || 0, z = +b.querySelector('#rn-b').value || 100, c = Math.min(20, Math.max(1, +b.querySelector('#rn-c').value || 1));
        const out = Array.from({ length: c }, () => Math.floor(Math.random() * (z - a + 1)) + a);
        b.querySelector('#rn-o').textContent = out.join('  ·  ');
      };
      b.querySelector('#rn-go').onclick = go; go();
    },

    dice(b) {
      b.innerHTML = `
        <div class="tool-grid-2">
          <div class="tool-field"><label>Die Type</label><select class="tool-select" id="di-t"><option value="4">d4</option><option value="6" selected>d6</option><option value="8">d8</option><option value="10">d10</option><option value="12">d12</option><option value="20">d20</option></select></div>
          <div class="tool-field"><label>Count</label><input class="tool-input" id="di-n" type="number" min="1" max="10" value="2"></div>
        </div>
        <div class="tool-big-display" id="di-o" style="font-size:1.8rem;">—</div>
        <div class="tool-btn-row" style="justify-content:center;"><button class="tool-btn primary" id="di-go">Roll Dice</button></div>
      `;
      const go = () => {
        const sides = +b.querySelector('#di-t').value, n = Math.min(10, Math.max(1, +b.querySelector('#di-n').value || 1));
        const rolls = Array.from({ length: n }, () => Math.floor(Math.random() * sides) + 1);
        b.querySelector('#di-o').textContent = `${rolls.join(' + ')}  =  ${rolls.reduce((a, z) => a + z, 0)}`;
      };
      b.querySelector('#di-go').onclick = go; go();
    },

    coin(b) {
      let h = 0, t = 0;
      b.innerHTML = `
        <div class="tool-big-display" id="cn-o">HEADS</div>
        <div class="tool-btn-row" style="justify-content:center;"><button class="tool-btn primary" id="cn-go">Flip Coin</button></div>
        <div style="text-align:center;margin-top:10px;font-size:0.86rem;color:var(--text-muted);" id="cn-s">Heads: 0 · Tails: 0</div>
      `;
      b.querySelector('#cn-go').onclick = () => {
        const isH = Math.random() < 0.5;
        if (isH) h++; else t++;
        b.querySelector('#cn-o').textContent = isH ? 'HEADS' : 'TAILS';
        b.querySelector('#cn-s').textContent = `Heads: ${h} · Tails: ${t}`;
      };
    },

    picker(b) {
      b.innerHTML = `
        <div class="tool-field"><label>Options (one per line)</label><textarea class="tool-area" id="pk-t" rows="4">Pizza\nBiryani\nBurgers\nPasta\nTacos</textarea></div>
        <div class="tool-btn-row"><button class="tool-btn primary" id="pk-go">Pick Winner</button></div>
        <div class="tool-big-display" id="pk-o" style="font-size:1.5rem;">—</div>
      `;
      b.querySelector('#pk-go').onclick = () => {
        const items = b.querySelector('#pk-t').value.split('\n').map(s => s.trim()).filter(Boolean);
        b.querySelector('#pk-o').textContent = items.length ? items[Math.floor(Math.random() * items.length)] : 'Add options first';
      };
    },

    morse(b) {
      const map = { A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..','0':'-----','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.',' ':'/' };
      const rev = Object.fromEntries(Object.entries(map).map(([k, v]) => [v, k]));
      b.innerHTML = `
        <div class="tool-field"><textarea class="tool-area" id="mr-t" rows="3">WIN 11 GLASS</textarea></div>
        <div class="tool-btn-row">
          <button class="tool-btn primary" id="mr-e">Text → Morse</button>
          <button class="tool-btn" id="mr-d">Morse → Text</button>
          <button class="tool-btn" id="mr-cp">Copy</button>
        </div>
      `;
      const t = b.querySelector('#mr-t');
      b.querySelector('#mr-e').onclick = () => { t.value = t.value.toUpperCase().split('').map(c => map[c] || '').filter(Boolean).join(' '); };
      b.querySelector('#mr-d').onclick = () => { t.value = t.value.trim().split(/\s+/).map(c => rev[c] || '').join(''); };
      b.querySelector('#mr-cp').onclick = () => copyText(t.value);
    },

    caesar(b) {
      b.innerHTML = `
        <div class="tool-field"><label>Shift: <span id="cz-sv">3</span></label><input type="range" class="glass-slider" id="cz-s" min="1" max="25" value="3"></div>
        <div class="tool-field"><textarea class="tool-area" id="cz-t" rows="2">Windows Eleven Glass</textarea></div>
        <div class="tool-result-box" id="cz-o" style="font-family:var(--font-mono);"></div>
      `;
      const go = () => {
        const sh = +b.querySelector('#cz-s').value;
        b.querySelector('#cz-sv').textContent = sh;
        b.querySelector('#cz-o').textContent = b.querySelector('#cz-t').value.replace(/[a-z]/gi, c => {
          const base = c <= 'Z' ? 65 : 97;
          return String.fromCharCode((c.charCodeAt(0) - base + sh) % 26 + base);
        });
      };
      b.querySelectorAll('input,textarea').forEach(i => i.oninput = go); go();
    },

    ai_api(b) {
      const store = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (_) { return d; } };
      const save = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };
      const initBase = store("win11glass_ai_base", "http://127.0.0.1:31415/v1");
      const initKey = store("win11glass_ai_key", "");
      const initModel = store("win11glass_ai_model", "auto");

      b.innerHTML = `
        <div class="tool-grid-2">
          <div class="tool-field"><label>Base URL</label><input class="tool-input" id="ai-base" value="${esc(initBase)}" style="font-family:var(--font-mono);font-size:0.8rem;"></div>
          <div class="tool-field"><label>Model</label><input class="tool-input" id="ai-model" value="${esc(initModel)}" placeholder="auto" style="font-family:var(--font-mono);font-size:0.8rem;"></div>
        </div>
        <div class="tool-field">
          <label>API Key <span style="font-weight:400;color:var(--text-muted);">(stored only in your browser localStorage — never uploaded)</span></label>
          <div style="display:flex;gap:8px;">
            <input class="tool-input" id="ai-key" type="password" value="${esc(initKey)}" placeholder="Paste your freellmapi-... key here" style="font-family:var(--font-mono);font-size:0.82rem;">
            <button class="tool-btn" id="ai-eye" type="button" style="white-space:nowrap;">Show</button>
          </div>
        </div>
        <div class="tool-field">
          <label>Endpoint</label>
          <select class="tool-select" id="ai-ep" style="font-family:var(--font-mono);font-size:0.82rem;">
            <option value="/chat/completions">POST /v1/chat/completions  (Chat)</option>
            <option value="/responses">POST /v1/responses  (Responses)</option>
            <option value="/messages">POST /v1/messages  (Anthropic / Claude)</option>
            <option value="/embeddings">POST /v1/embeddings  (Embeddings)</option>
          </select>
        </div>
        <div class="tool-field">
          <label>Prompt / Input</label>
          <textarea class="tool-area" id="ai-prompt" rows="3" placeholder="Ask something or enter text to embed...">Give me 3 cool hidden tricks in Windows 11.</textarea>
        </div>
        <div class="tool-btn-row" style="margin-bottom:10px;">
          <button class="tool-btn primary" id="ai-send" type="button">Send Request</button>
          <button class="tool-btn" id="ai-curl" type="button">Copy cURL</button>
          <button class="tool-btn" id="ai-clear" type="button">Clear Key</button>
        </div>
        <div class="tool-result-box" id="ai-out" style="font-family:var(--font-mono);font-size:0.78rem;white-space:pre-wrap;max-height:200px;overflow-y:auto;display:block;">Ready. Note: because this connects to 127.0.0.1:31415 on your own PC, open the site locally (or via Win11Glass.exe) if your browser blocks localhost from HTTPS.</div>
      `;

      const elBase = b.querySelector("#ai-base");
      const elModel = b.querySelector("#ai-model");
      const elKey = b.querySelector("#ai-key");
      const elEp = b.querySelector("#ai-ep");
      const elPrompt = b.querySelector("#ai-prompt");
      const elOut = b.querySelector("#ai-out");

      const syncCfg = () => {
        save("win11glass_ai_base", elBase.value.trim());
        save("win11glass_ai_model", elModel.value.trim() || "auto");
        save("win11glass_ai_key", elKey.value.trim());
      };
      elBase.oninput = elModel.oninput = elKey.oninput = syncCfg;

      b.querySelector("#ai-eye").onclick = () => {
        const show = elKey.type === "password";
        elKey.type = show ? "text" : "password";
        b.querySelector("#ai-eye").textContent = show ? "Hide" : "Show";
      };
      b.querySelector("#ai-clear").onclick = () => {
        elKey.value = "";
        syncCfg();
        elOut.textContent = "Saved API key cleared from localStorage.";
      };

      const buildReq = () => {
        const base = elBase.value.trim().replace(/\/+$/, "");
        const ep = elEp.value;
        const url = base + ep;
        const model = elModel.value.trim() || "auto";
        const prompt = elPrompt.value.trim();
        const key = elKey.value.trim();
        const headers = { "Content-Type": "application/json" };
        let payload;

        if (ep === "/chat/completions") {
          if (key) headers["Authorization"] = "Bearer " + key;
          payload = { model, messages: [{ role: "user", content: prompt }] };
        } else if (ep === "/responses") {
          if (key) headers["Authorization"] = "Bearer " + key;
          payload = { model, input: prompt };
        } else if (ep === "/messages") {
          if (key) headers["x-api-key"] = key;
          headers["anthropic-version"] = "2023-06-01";
          payload = { model, max_tokens: 512, messages: [{ role: "user", content: prompt }] };
        } else {
          if (key) headers["Authorization"] = "Bearer " + key;
          payload = { model, input: prompt };
        }
        return { url, headers, payload, ep };
      };

      b.querySelector("#ai-curl").onclick = () => {
        const { url, payload, ep } = buildReq();
        const authFlag = ep === "/messages"
          ? `-H "x-api-key: YOUR_API_KEY" -H "anthropic-version: 2023-06-01"`
          : `-H "Authorization: Bearer YOUR_API_KEY"`;
        const cmd = `curl -X POST "${url}" -H "Content-Type: application/json" ${authFlag} -d \x27${JSON.stringify(payload)}\x27`;
        copyText(cmd);
      };

      b.querySelector("#ai-send").onclick = async () => {
        syncCfg();
        const { url, headers, payload } = buildReq();
        elOut.textContent = "Sending to " + url + " ...";
        try {
          const resp = await fetch(url, { method: "POST", headers, body: JSON.stringify(payload) });
          const text = await resp.text();
          let parsed;
          try { parsed = JSON.parse(text); } catch (_) { parsed = null; }
          if (!resp.ok) {
            elOut.textContent = `HTTP ${resp.status}\n` + (parsed ? JSON.stringify(parsed, null, 2) : text);
            return;
          }
          if (parsed) {
            const reply =
              parsed.choices?.[0]?.message?.content ||
              parsed.output_text ||
              parsed.content?.[0]?.text ||
              null;
            if (reply) {
              elOut.textContent = reply + "\n\n--- Raw JSON ---\n" + JSON.stringify(parsed, null, 2).slice(0, 1200);
            } else {
              elOut.textContent = JSON.stringify(parsed, null, 2).slice(0, 2400);
            }
          } else {
            elOut.textContent = text;
          }
        } catch (err) {
          elOut.textContent = `Could not reach ${url}\n${err.message}\n\nTips:\n• Make sure your local server is running on 127.0.0.1:31415\n• Enable CORS if calling from a browser\n• Use Win11Glass.exe or localhost if HTTPS blocks HTTP loopback`;
        }
      };
    }
  };

  // Mount Tools UI
  let activeToolCat = 'All';
  let toolSearch = '';
  let activeToolId = null;

  function renderToolTabs() {
    const el = document.getElementById('tool-category-tabs');
    if (!el) return;
    el.innerHTML = TOOL_CATS.map(c =>
      `<button class="pill-tab ${c === activeToolCat ? 'active' : ''}" data-tcat="${esc(c)}" type="button">${esc(c)}</button>`
    ).join('');
    el.querySelectorAll('.pill-tab').forEach(btn => {
      btn.onclick = () => { activeToolCat = btn.dataset.tcat; renderToolTabs(); renderToolGrid(); };
    });
  }

  function renderToolGrid() {
    const grid = document.getElementById('tools-grid');
    if (!grid) return;
    const q = toolSearch.trim().toLowerCase();
    const list = TOOLS.filter(t =>
      (activeToolCat === 'All' || t.cat === activeToolCat) &&
      (!q || t.name.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q) || t.cat.toLowerCase().includes(q) || t.tag.toLowerCase().includes(q))
    );
    const badge = document.getElementById('tools-count-label');
    if (badge) badge.textContent = `${list.length} of ${TOOLS.length} tools`;

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state glass">No tools match "${esc(toolSearch)}". Try another keyword or switch category.</div>`;
      return;
    }

    grid.innerHTML = list.map(t => `
      <article class="trick-card glass glass-interactive tool-card" data-tool-id="${t.id}" tabindex="0" role="button" style="min-height:152px;">
        <div>
          <div class="trick-meta">
            <span class="category-tag">${esc(t.cat)}</span>
            <span class="shortcut-chip" style="font-size:0.7rem;">${esc(t.tag)}</span>
          </div>
          <h3 class="trick-title" style="margin-top:10px;font-size:1rem;">${esc(t.name)}</h3>
          <p class="trick-summary" style="font-size:0.83rem;">${esc(t.desc)}</p>
        </div>
        <div class="trick-footer" style="padding-top:10px;">
          <span class="open-hint" style="color:var(--accent);">Open tool →</span>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('.tool-card').forEach(card => {
      const open = () => window.openToolModal(card.dataset.toolId);
      card.onclick = open;
      card.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
    });
    if (typeof bindGlassEffects === 'function') bindGlassEffects(grid);
  }

  window.openToolModal = function (id) {
    const tool = TOOLS.find(t => t.id === id);
    if (!tool) return;
    clearActiveTimer();
    activeToolId = id;
    const modal = document.getElementById('tool-modal');
    document.getElementById('tool-modal-cat').textContent = tool.cat;
    document.getElementById('tool-modal-title').textContent = tool.name;
    document.getElementById('tool-modal-desc').textContent = tool.desc;
    const body = document.getElementById('tool-modal-body');
    body.innerHTML = '';
    if (RENDERERS[id]) RENDERERS[id](body);
    modal.classList.add('open');
  };

  function closeToolModal() {
    clearActiveTimer();
    document.getElementById('tool-modal')?.classList.remove('open');
  }

  function initTools() {
    renderToolTabs();
    renderToolGrid();
    document.getElementById('tool-search')?.addEventListener('input', e => {
      toolSearch = e.target.value;
      renderToolGrid();
    });
    document.getElementById('tool-modal-close')?.addEventListener('click', closeToolModal);
    document.getElementById('tool-modal')?.addEventListener('click', e => {
      if (e.target.id === 'tool-modal') closeToolModal();
    });
    document.getElementById('tool-prev-btn')?.addEventListener('click', () => {
      const idx = TOOLS.findIndex(t => t.id === activeToolId);
      window.openToolModal(TOOLS[(idx - 1 + TOOLS.length) % TOOLS.length].id);
    });
    document.getElementById('tool-next-btn')?.addEventListener('click', () => {
      const idx = TOOLS.findIndex(t => t.id === activeToolId);
      window.openToolModal(TOOLS[(idx + 1) % TOOLS.length].id);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeToolModal();
    });
    // Expose tools list to Ctrl+K Command Palette if present
    window.WIN11_TOOLS = TOOLS;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initTools);
  else initTools();
})();
