// Registrazione service worker + pulsante "Installa l'app" (home).
(function () {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* sito resta normale */ });
    });
  }

  var btn = document.getElementById('installa-app');
  var hint = document.getElementById('installa-app-hint');
  if (!btn) return;

  var standalone = window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  if (standalone) return; // già installata: niente pulsante

  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    btn.hidden = false;
  });

  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isIOS) {
    btn.hidden = false; // Safari non ha beforeinstallprompt: istruzioni manuali
  }

  btn.addEventListener('click', function () {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.then(function () { deferred = null; btn.hidden = true; });
    } else if (hint) {
      hint.hidden = false;
      hint.textContent = isIOS
        ? 'Su iPhone/iPad: tocca Condividi in Safari, poi «Aggiungi a schermata Home».'
        : 'Dal menu del browser scegli «Installa app» oppure «Aggiungi a schermata Home».';
    }
  });

  window.addEventListener('appinstalled', function () {
    btn.hidden = true;
    if (hint) hint.hidden = true;
  });
})();
