/* Dead Writers Book Club — small enhancements. The site works without JS. */
(function () {
  // Always open at the top: ignore a leftover #section in the address
  // and don't restore the old scroll position on reload.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  window.scrollTo(0, 0);
  var touched = false;
  ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, function () { touched = true; }, { once: true, passive: true });
  });
  window.addEventListener('load', function () { if (!touched) window.scrollTo(0, 0); });

  // In-page links (menu, "Join the club") scroll without adding #section to the
  // address, so a copied or shared link always opens at the top.
  var smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var target = a.getAttribute('href') === '#top' ? document.body : document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    var y = target === document.body ? 0
      : target.getBoundingClientRect().top + window.scrollY - (top ? top.offsetHeight : 0);
    window.scrollTo({ top: Math.max(0, y), behavior: smooth ? 'smooth' : 'auto' });
    // keep keyboard and screen-reader users in step with the scroll
    var focusEl = target === document.body ? document.getElementById('main') : target;
    if (!focusEl.hasAttribute('tabindex')) focusEl.setAttribute('tabindex', '-1');
    focusEl.focus({ preventScroll: true });
  });

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Header gets a solid background once you scroll
  var top = document.querySelector('.top');
  var onScroll = function () { top.classList.toggle('scrolled', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Slow fade-in on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); revealer.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { revealer.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Suggest the visitor's time zone in the form placeholder
  var tz = document.getElementById('f-tz');
  try {
    var zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && zone) tz.placeholder = 'e.g. ' + zone.replace(/_/g, ' ');
  } catch (e) {}

  // Join form: validate, send to Formspree, show the success message
  var form = document.querySelector('form.join');
  if (!form) return;
  var error = document.getElementById('form-error');
  var success = document.getElementById('form-success');

  function showError(msg, field) {
    error.textContent = msg;
    error.hidden = false;
    if (field) { field.setAttribute('aria-invalid', 'true'); field.focus(); }
  }

  form.addEventListener('input', function (e) {
    e.target.removeAttribute('aria-invalid');
    error.hidden = true;
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fields = form.querySelectorAll('[required]');
    for (var i = 0; i < fields.length; i++) {
      var f = fields[i];
      if (!f.checkValidity()) {
        var msg = f.type === 'checkbox'
          ? 'Please tick the privacy box so I can write back to you.'
          : f.type === 'email' && f.value
            ? 'That email address does not look quite right.'
            : (f.value ? 'Please check: ' : 'Please fill in: ') + form.querySelector('label[for="' + f.id + '"]').textContent.trim() + '.';
        showError(msg, f);
        return;
      }
    }

    var btn = form.querySelector('button[type=submit]');
    btn.disabled = true;
    btn.textContent = 'Sending…';

    fetch(form.action, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    }).then(function (res) {
      if (!res.ok) throw new Error(res.status);
      form.reset();
      form.hidden = true;
      success.hidden = false;
      success.focus();
    }).catch(function () {
      showError('Something went wrong and your message was not sent. Please try again in a moment, or write to me on Instagram.');
      btn.disabled = false;
      btn.textContent = 'Send';
    });
  });
})();
