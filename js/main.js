/* Dead Writers Book Club — small enhancements. The site works without JS. */
(function () {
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
            : 'Please fill in: ' + form.querySelector('label[for="' + f.id + '"]').textContent.trim() + '.';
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
