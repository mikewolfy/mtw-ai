(function () {
  var text = document.getElementById('tc-text');
  if (!text) return;
  var PRESETS = [
    { name: 'Small / fast model (illustrative)', i: 0.25, o: 1.25 },
    { name: 'Mid-size model (illustrative)', i: 3, o: 15 },
    { name: 'Large / reasoning model (illustrative)', i: 15, o: 75 },
    { name: 'Custom', i: 0, o: 0 },
  ];
  var out = document.getElementById('tc-out'), runs = document.getElementById('tc-runs'), preset = document.getElementById('tc-preset');
  var pin = document.getElementById('tc-pin'), pout = document.getElementById('tc-pout'), res = document.getElementById('tc-results');
  var KEY = 'mtwai-cost';
  PRESETS.forEach(function (p, i) { var o = document.createElement('option'); o.value = i; o.textContent = p.name; preset.appendChild(o); });
  try { var s = JSON.parse(localStorage.getItem(KEY) || '{}'); if (s.out) out.value = s.out; if (s.runs) runs.value = s.runs; if (s.preset != null) preset.value = s.preset; if (s.pin != null) pin.value = s.pin; if (s.pout != null) pout.value = s.pout; if (s.text) text.value = s.text; } catch (e) {}
  if (pin.value === '') { pin.value = PRESETS[preset.value].i; pout.value = PRESETS[preset.value].o; }
  var money = function (n) { return '$' + (n < 1 ? n.toFixed(4) : n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })); };
  var num = function (n) { return Math.round(n).toLocaleString(); };
  function calc() {
    var t = text.value, chars = t.length, words = (t.trim().match(/\S+/g) || []).length;
    var tIn = Math.max(Math.ceil(chars / 4), Math.ceil(words * 1.33));
    if (!t.trim()) tIn = 0;
    var tOut = Math.max(0, +out.value || 0), n = Math.max(0, +runs.value || 0);
    var cIn = tIn / 1e6 * (+pin.value || 0), cOut = tOut / 1e6 * (+pout.value || 0);
    var per = cIn + cOut;
    res.innerHTML = [
      ['Characters / words', num(chars) + ' / ' + num(words)],
      ['Estimated input tokens', num(tIn)],
      ['Estimated output tokens', num(tOut)],
      ['Cost per run', money(per)],
      ['Cost per month (' + num(n) + ' runs)', money(per * n)],
      ['Cost per year', money(per * n * 12)],
    ].map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '<p class="small muted">Token counts are rough estimates (about 4 characters or 0.75 words per token). Real tokenizers differ.</p>';
    try { localStorage.setItem(KEY, JSON.stringify({ out: out.value, runs: runs.value, preset: preset.value, pin: pin.value, pout: pout.value, text: t.slice(0, 20000) })); } catch (e) {}
  }
  preset.addEventListener('change', function () { var p = PRESETS[preset.value]; if (p.name !== 'Custom') { pin.value = p.i; pout.value = p.o; } calc(); });
  [text, out, runs, pin, pout].forEach(function (e) { e.addEventListener('input', calc); });
  calc();
})();
