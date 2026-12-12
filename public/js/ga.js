// Google Analytics 4, loaded from a first-party file so the CSP needs no 'unsafe-inline'.
// Skipped when the visitor opted out on /privacy/ or sends Global Privacy Control.
(function () {
  var me = document.currentScript;
  var id = me && me.getAttribute('data-ga-id');
  if (!id) return;
  var optedOut = false;
  try { optedOut = localStorage.getItem('ga-optout') === '1'; } catch (e) {}
  if (optedOut || navigator.globalPrivacyControl === true) { window['ga-disable-' + id] = true; return; }
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.appendChild(s);
})();
