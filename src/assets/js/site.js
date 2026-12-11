// Site-wide behaviour: dropdown nav, mobile menu, theme toggle, image fallbacks.
(function () {
  var root = document.documentElement;

  // ---- Theme ----
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
  } catch (e) { /* storage unavailable */ }

  function currentTheme() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  var themeBtn = document.querySelector('.theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* ignore */ }
    });
  }

  // ---- Dropdown menus ----
  var groups = Array.prototype.slice.call(document.querySelectorAll('.nav-group'));
  function closeAll(except) {
    groups.forEach(function (g) {
      if (g !== except) {
        g.classList.remove('open');
        var b = g.querySelector('.nav-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      }
    });
  }
  groups.forEach(function (g) {
    var btn = g.querySelector('.nav-btn');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !g.classList.contains('open');
      closeAll(g);
      g.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      if (open) {
        // Keep the menu on screen: flip it to open leftwards if it would run off the right edge.
        var m = g.querySelector('.menu');
        if (m) {
          m.classList.remove('align-right');
          if (m.getBoundingClientRect().right > window.innerWidth - 8) m.classList.add('align-right');
        }
      }
    });
  });
  document.addEventListener('click', function () { closeAll(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeAll();
      var nav = document.getElementById('site-nav');
      if (nav) nav.classList.remove('open');
    }
  });

  // ---- Mobile menu ----
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('click', function () {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  }

  // ---- Broken images: swap in a tidy placeholder instead of a broken icon ----
  document.addEventListener('error', function (e) {
    var img = e.target;
    if (!img || img.tagName !== 'IMG' || img.dataset.fallbackDone) return;
    img.dataset.fallbackDone = '1';
    var label = img.getAttribute('alt') || '';
    var holder = img.closest('.book-cover');
    if (holder) {
      holder.classList.add('fallback');
      holder.textContent = label;
    } else {
      img.style.visibility = 'hidden';
    }
  }, true);

  // ---- Copy buttons: [data-copy] copies the sibling <pre>; [data-copy-target] copies an element by id ----
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-copy],[data-copy-target]');
    if (!btn) return;
    var el = btn.hasAttribute('data-copy-target')
      ? document.getElementById(btn.getAttribute('data-copy-target'))
      : btn.parentNode.querySelector('pre');
    if (!el) return;
    var text = el.textContent;
    var label = btn.getAttribute('data-label') || btn.textContent;
    btn.setAttribute('data-label', label);
    var done = function (ok) {
      btn.textContent = ok ? 'Copied!' : 'Press Ctrl+C to copy';
      setTimeout(function () { btn.textContent = label; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) {}
      document.body.removeChild(ta); done(ok);
    }
  });
})();
