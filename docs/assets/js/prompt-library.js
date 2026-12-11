(function () {
  var list = document.getElementById('pl-list');
  if (!list) return;
  var items = Array.prototype.slice.call(list.querySelectorAll('.prompt-item'));
  var q = document.getElementById('plq'), count = document.getElementById('pl-count');
  var state = { aud: 'all', cat: 'all', q: '' };
  try { var saved = JSON.parse(localStorage.getItem('mtwai-prompt-filter') || '{}'); if (saved.aud) state.aud = saved.aud; if (saved.cat) state.cat = saved.cat; } catch (e) {}
  function setPressed(groupId, attr, val) {
    document.querySelectorAll('#' + groupId + ' .chip').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute(attr) === val)); });
  }
  function apply() {
    var n = 0;
    items.forEach(function (it) {
      var aud = it.getAttribute('data-aud');
      var ok = (state.cat === 'all' || it.getAttribute('data-cat') === state.cat) &&
        (state.aud === 'all' || aud === state.aud || aud === 'both') &&
        (!state.q || it.getAttribute('data-text').indexOf(state.q) !== -1);
      it.hidden = !ok; if (ok) n++;
    });
    count.textContent = n + ' of ' + items.length + ' prompts';
    setPressed('pl-aud', 'data-aud', state.aud); setPressed('pl-cat', 'data-cat', state.cat);
    try { localStorage.setItem('mtwai-prompt-filter', JSON.stringify({ aud: state.aud, cat: state.cat })); } catch (e) {}
  }
  document.getElementById('pl-aud').addEventListener('click', function (e) { var b = e.target.closest('[data-aud]'); if (b) { state.aud = b.getAttribute('data-aud'); apply(); } });
  document.getElementById('pl-cat').addEventListener('click', function (e) { var b = e.target.closest('[data-cat]'); if (b) { state.cat = b.getAttribute('data-cat'); apply(); } });
  q.addEventListener('input', function () { state.q = q.value.trim().toLowerCase(); apply(); });
  if (location.hash.length > 1) { state.aud = 'all'; state.cat = 'all'; }
  apply();
  if (location.hash.length > 1) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
})();
