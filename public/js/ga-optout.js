// Privacy page: turn Google Analytics off (or back on) for this browser.
(function () {
  var btn = document.getElementById('ga-toggle');
  var status = document.getElementById('ga-status');
  if (!btn) return;
  function read() { try { return localStorage.getItem('ga-optout') === '1'; } catch (e) { return false; } }
  function show() {
    var off = read() || navigator.globalPrivacyControl === true;
    status.textContent = off ? 'Analytics is OFF for this browser.' : 'Analytics is ON for this browser.';
    btn.textContent = read() ? 'Turn analytics back on' : 'Turn analytics off';
    btn.hidden = navigator.globalPrivacyControl === true;
  }
  btn.addEventListener('click', function () {
    try { if (read()) localStorage.removeItem('ga-optout'); else localStorage.setItem('ga-optout', '1'); } catch (e) {}
    show();
  });
  show();
})();
