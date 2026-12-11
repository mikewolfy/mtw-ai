(function () {
  var ids = ['role', 'task', 'context', 'format', 'quality'];
  var el = {}; ids.forEach(function (i) { el[i] = document.getElementById('pb-' + i); });
  var ask = document.getElementById('pb-ask'), out = document.getElementById('pb-out');
  if (!out) return;
  var KEY = 'mtwai-prompt-builder';
  try { var s = JSON.parse(localStorage.getItem(KEY) || '{}'); ids.forEach(function (i) { if (s[i]) el[i].value = s[i]; }); ask.checked = !!s.ask; } catch (e) {}
  function build() {
    var v = {}; ids.forEach(function (i) { v[i] = el[i].value.trim(); });
    var parts = [];
    if (v.role) parts.push('You are ' + v.role.replace(/^(you are|act as)\s+/i, '') + '.');
    if (v.task) parts.push('Task: ' + v.task);
    if (v.context) parts.push('Context:\n' + v.context);
    if (v.format) parts.push('Format: ' + v.format);
    if (v.quality) parts.push('Quality bar: ' + v.quality);
    if (ask.checked) parts.push('Before you answer, ask me up to five clarifying questions and wait for my replies.');
    out.textContent = parts.length ? parts.join('\n\n') : 'Fill in the fields to build your prompt.';
    try { var s = { ask: ask.checked }; ids.forEach(function (i) { s[i] = v[i]; }); localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
  }
  ids.forEach(function (i) { el[i].addEventListener('input', build); });
  ask.addEventListener('change', build);
  document.getElementById('pb-reset').addEventListener('click', function () { ids.forEach(function (i) { el[i].value = ''; }); ask.checked = false; build(); });
  build();
})();
