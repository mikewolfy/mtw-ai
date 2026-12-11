(function () {
  var q = document.getElementById('sq');
  if (!q) return;
  var status = document.getElementById('s-status'), list = document.getElementById('s-results'), index = null;
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function load() {
    if (index) return Promise.resolve(index);
    return fetch('../search-index.json').then(function (r) { return r.json(); }).then(function (d) { index = d; return d; });
  }
  function run() {
    var terms = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) { list.innerHTML = ''; status.textContent = 'Type to search.'; return; }
    load().then(function (d) {
      var hits = d.map(function (e) {
        var title = e.t.toLowerCase(), body = (e.x || '').toLowerCase(), sc = 0;
        for (var i = 0; i < terms.length; i++) {
          var inT = title.indexOf(terms[i]) !== -1, inB = body.indexOf(terms[i]) !== -1;
          if (!inT && !inB) return null;
          sc += (inT ? 5 : 0) + (inB ? 1 : 0);
        }
        return { e: e, s: sc };
      }).filter(Boolean).sort(function (a, b) { return b.s - a.s; }).slice(0, 40);
      status.textContent = hits.length + (hits.length === 1 ? ' result' : ' results');
      list.innerHTML = hits.map(function (h) {
        return '<li><a href="../' + esc(h.e.u) + '">' + esc(h.e.t) + '</a> <span class="chip">' + esc(h.e.k) + '</span><p>' + esc((h.e.x || '').slice(0, 160)) + '…</p></li>';
      }).join('');
    }).catch(function () { status.textContent = 'Search is unavailable right now.'; });
  }
  q.addEventListener('input', run);
  var m = location.search.match(/[?&]q=([^&]*)/);
  if (m) { q.value = decodeURIComponent(m[1].replace(/\+/g, ' ')); }
  run();
})();
