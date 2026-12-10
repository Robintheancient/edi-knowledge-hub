// Companion pages: "Expand all / Collapse all" and open every answer for printing.
(function () {
  var btn = document.getElementById('toggle-all');
  if (!btn) return;
  var all = function () { return document.querySelectorAll('details.answer'); };
  btn.hidden = false;
  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-pressed') !== 'true';
    all().forEach(function (d) { d.open = open; });
    btn.setAttribute('aria-pressed', String(open));
    btn.textContent = open ? 'Collapse all' : 'Expand all';
  });
  window.addEventListener('beforeprint', function () { all().forEach(function (d) { d.open = true; }); });
})();
