(function () {
  var table = document.getElementById('roi-table');
  if (!table) return;
  var body = table.querySelector('tbody'), res = document.getElementById('roi-results');
  var rate = document.getElementById('roi-rate'), cost = document.getElementById('roi-cost'), weeks = document.getElementById('roi-weeks');
  var KEY = 'mtwai-roi';
  var DEFAULT = [{ n: 'Writing and replying to email', f: 15, m: 6, p: 30 }, { n: 'Meeting notes and follow-ups', f: 4, m: 20, p: 50 }, { n: 'Research and summarizing', f: 3, m: 40, p: 40 }];
  var rows = DEFAULT.slice();
  try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) { rows = s.rows || rows; rate.value = s.rate; cost.value = s.cost; weeks.value = s.weeks; } } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ rows: rows, rate: rate.value, cost: cost.value, weeks: weeks.value })); } catch (e) {} }
  function render() {
    body.innerHTML = '';
    rows.forEach(function (r, i) {
      var tr = document.createElement('tr');
      tr.innerHTML = '<td><input type="text" aria-label="Task" value=""></td><td><input type="number" min="0" aria-label="Times per week"></td><td><input type="number" min="0" aria-label="Minutes each"></td><td><input type="number" min="0" max="100" aria-label="Percent saved"></td><td><button type="button" class="btn btn-ghost btn-sm" aria-label="Remove task">✕</button></td>';
      var ins = tr.querySelectorAll('input');
      ins[0].value = r.n; ins[1].value = r.f; ins[2].value = r.m; ins[3].value = r.p;
      ins[0].addEventListener('input', function () { r.n = ins[0].value; calc(); });
      ins[1].addEventListener('input', function () { r.f = +ins[1].value; calc(); });
      ins[2].addEventListener('input', function () { r.m = +ins[2].value; calc(); });
      ins[3].addEventListener('input', function () { r.p = Math.min(100, +ins[3].value); calc(); });
      tr.querySelector('button').addEventListener('click', function () { rows.splice(i, 1); render(); });
      body.appendChild(tr);
    });
    calc();
  }
  function calc() {
    var w = Math.max(1, +weeks.value || 48), hrsWeek = rows.reduce(function (a, r) { return a + (r.f || 0) * (r.m || 0) * (r.p || 0) / 100 / 60; }, 0);
    var val = (+rate.value || 0), hrsYear = hrsWeek * w, gross = hrsYear * val, tool = (+cost.value || 0) * 12, net = gross - tool;
    var f1 = function (n) { return n.toLocaleString(undefined, { maximumFractionDigits: 1 }); };
    var $ = function (n) { return '$' + Math.round(n).toLocaleString(); };
    res.innerHTML = [['Hours saved per week', f1(hrsWeek)], ['Hours saved per year', f1(hrsYear)], ['Value of time saved per year', $(gross)], ['Tool cost per year', $(tool)], ['Net value per year', $(net)], ['Return on tool cost', tool > 0 ? f1(gross / tool) + '×' : 'n/a']].map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('');
    save();
  }
  [rate, cost, weeks].forEach(function (e) { e.addEventListener('input', calc); });
  document.getElementById('roi-add').addEventListener('click', function () { rows.push({ n: '', f: 1, m: 15, p: 30 }); render(); });
  document.getElementById('roi-reset').addEventListener('click', function () { rows = DEFAULT.map(function (r) { return Object.assign({}, r); }); rate.value = 50; cost.value = 20; weeks.value = 48; render(); });
  render();
})();
