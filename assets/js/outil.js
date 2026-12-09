/* Ajouté à chaque outil : bouton « accueil » discret + service worker (hors connexion). */
(function () {
  var s = document.currentScript;
  var root = s.getAttribute('data-root') || '../../';
  var pos = (s.getAttribute('data-pos') || 'bl').split('');
  var css = document.createElement('style');
  css.textContent =
    '.uh-accueil{position:fixed;z-index:2147483000;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;' +
    'background:rgba(255,255,255,.94);color:#000091;box-shadow:0 2px 10px rgba(10,12,40,.28);border:1px solid rgba(0,0,145,.18);' +
    'text-decoration:none;opacity:.88;transition:opacity .2s,transform .2s;-webkit-tap-highlight-color:transparent}' +
    '.uh-accueil.uh-discret{opacity:.5}' +
    '.uh-accueil:hover,.uh-accueil:focus-visible{opacity:1;transform:scale(1.08)}' +
    '.uh-accueil:focus-visible{outline:3px solid #ffcd00;outline-offset:2px}' +
    '.uh-accueil svg{width:18px;height:18px}' +
    '@media print{.uh-accueil{display:none}}';
  document.head.appendChild(css);
  var a = document.createElement('a');
  a.className = 'uh-accueil';
  a.href = root;
  a.title = 'Retour à l’accueil';
  a.setAttribute('aria-label', 'Retour à l’accueil');
  a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.8V20h13V9.8"/></svg>';
  var off = s.getAttribute('data-off') || '10';
  a.style[pos[0] === 't' ? 'top' : 'bottom'] = 'calc(' + off + 'px + env(safe-area-inset-' + (pos[0] === 't' ? 'top' : 'bottom') + ', 0px))';
  a.style[pos[1] === 'l' ? 'left' : 'right'] = 'calc(10px + env(safe-area-inset-' + (pos[1] === 'l' ? 'left' : 'right') + ', 0px))';
  (document.body || document.documentElement).appendChild(a);
  setTimeout(function () { a.classList.add('uh-discret'); }, 4000);
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(root + 'sw.js', { scope: root }).catch(function () {});
    });
  }
})();
