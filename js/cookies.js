/* Dead Writers Book Club — cookie notice.
   The site sets no cookies. The visitor's choice is kept in localStorage
   ("dw-cookie-choice") so the notice is shown only once. */
(function () {
  var KEY = 'dw-cookie-choice';
  var store;
  try { store = window.localStorage; store.getItem(KEY); } catch (e) { store = null; }
  if (store && store.getItem(KEY)) return;

  function build() {
    var box = document.createElement('div');
    box.className = 'cookie-notice';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Cookie notice');
    box.innerHTML =
      '<p>This site uses no advertising or tracking cookies. It only remembers this choice on your device and loads its fonts from Google. ' +
      '<a href="cookies.html">Cookie policy</a></p>' +
      '<div class="cookie-actions">' +
        '<button type="button" class="btn btn-ghost" data-choice="declined">Decline</button>' +
        '<button type="button" class="btn" data-choice="accepted">Accept</button>' +
      '</div>';
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-choice]');
      if (!b) return;
      if (store) { try { store.setItem(KEY, b.getAttribute('data-choice') + ' ' + new Date().toISOString().slice(0, 10)); } catch (err) {} }
      box.remove();
    });
    document.body.appendChild(box);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();

  // "Change your choice" link on the cookie policy page
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-cookie-reset]');
    if (!a) return;
    e.preventDefault();
    if (store) { try { store.removeItem(KEY); } catch (err) {} }
    if (!document.querySelector('.cookie-notice')) build();
  });
})();
