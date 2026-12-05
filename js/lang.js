/* Páginas secundárias (ex.: privacidade.html): só o botão PT / EN.
   A língua inicial já vem do js/head.js (mesma chave 'ds-lang' da página principal). */
(function () {
  var root = document.documentElement;
  function setLang(l) {
    root.lang = l === 'en' ? 'en' : 'pt-PT';
    try { localStorage.setItem('ds-lang', l); } catch (e) {}
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === l));
    });
    var t = document.querySelector('meta[name="ds-title-' + l + '"]');
    if (t) document.title = t.getAttribute('content');
  }
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });
  setLang(root.lang === 'en' ? 'en' : 'pt');
})();
