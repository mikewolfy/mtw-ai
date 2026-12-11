(function () {
  var q = document.getElementById('gq'), items = Array.prototype.slice.call(document.querySelectorAll('.gl-item')), none = document.getElementById('gl-none');
  if (!q) return;
  q.addEventListener('input', function () {
    var v = q.value.trim().toLowerCase(), n = 0;
    items.forEach(function (i) { var ok = !v || i.getAttribute('data-text').indexOf(v) !== -1; i.hidden = !ok; if (ok) n++; });
    none.hidden = n > 0;
  });
})();
