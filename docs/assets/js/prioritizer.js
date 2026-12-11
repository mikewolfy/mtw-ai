(function () {
  var table = document.getElementById('uc-table');
  if (!table) return;
  var body = table.querySelector('tbody'), KEY = 'mtwai-usecases';
  var DEFAULT = [{ n: 'Summarize weekly meeting notes', v: 4, e: 5, r: 1 }, { n: 'Draft customer support replies', v: 5, e: 3, r: 3 }, { n: 'Auto-approve expense reports', v: 3, e: 2, r: 5 }];
  var rows = DEFAULT.map(function (r) { return Object.assign({}, r); });
  try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.length) rows = s; } catch (e) {}
  var score = function (r) { return Math.round((r.v * r.e * (6 - r.r)) / 25 * 10) / 10; };
  function save() { try { localStorage.setItem(KEY, JSON.stringify(rows)); } catch (e) {} }
  function sel(val) { var h = ''; for (var i = 1; i <= 5; i++) h += '<option' + (i === val ? ' selected' : '') + '>' + i + '</option>'; return '<select>' + h + '</select>'; }
  function render() {
    body.innerHTML = '';
    var order = rows.map(function (r, i) { return { r: r, i: i }; }).sort(function (a, b) { return score(b.r) - score(a.r); });
    order.forEach(function (o, rank) {
      var r = o.r, tr = document.createElement('tr');
      tr.innerHTML = '<td><input type="text" aria-label="Idea"></td><td>' + sel(r.v) + '</td><td>' + sel(r.e) + '</td><td>' + sel(r.r) + '</td><td class="score"></td><td><button type="button" class="btn btn-ghost btn-sm" aria-label="Remove idea">✕</button></td>';
      var inp = tr.querySelector('input'); inp.value = r.n;
      var sels = tr.querySelectorAll('select');
      var sc = tr.querySelector('.score');
      function paint() { var x = score(r); sc.innerHTML = '<strong>' + x.toFixed(1) + '</strong>' + (r.r >= 4 ? '<br><small>extra review</small>' : ''); }
      paint();
      inp.addEventListener('input', function () { r.n = inp.value; save(); });
      ['v', 'e', 'r'].forEach(function (k, j) { sels[j].addEventListener('change', function () { r[k] = +sels[j].value; save(); render(); }); });
      tr.querySelector('button').addEventListener('click', function () { rows.splice(o.i, 1); save(); render(); });
      if (rank === 0 && rows.length > 1) tr.classList.add('top');
      body.appendChild(tr);
    });
  }
  document.getElementById('uc-add').addEventListener('click', function () { rows.push({ n: '', v: 3, e: 3, r: 2 }); save(); render(); });
  document.getElementById('uc-reset').addEventListener('click', function () { rows = DEFAULT.map(function (r) { return Object.assign({}, r); }); save(); render(); });
  render();
})();
