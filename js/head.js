/* Carregado de forma síncrona no <head>: língua antes do primeiro render + Analytics com consentimento */
/* Língua antes do primeiro render, para não piscar */
(function () {
  var l = null;
  try { l = localStorage.getItem('ds-lang'); } catch (e) {}
  if (l !== 'pt' && l !== 'en') l = /^pt/i.test(navigator.language || 'pt') ? 'pt' : 'en';
  document.documentElement.lang = l === 'en' ? 'en' : 'pt-PT';
  document.documentElement.className = 'js';
  /* Animações só se o utilizador não pediu movimento reduzido */
  try { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.className += ' motion'; } catch (e) {}
  /* Rede de segurança: se o script principal falhar, o hero aparece na mesma */
  setTimeout(function () { document.documentElement.classList.add('go'); }, 3000);
})();

/* ============================================================
   GOOGLE ANALYTICS 4 + Consent Mode v2
   PREENCHER: substituir [GA4-ID] pelo ID de medição (G-XXXXXXXXXX).
   Enquanto tiver "[", nada é carregado nem enviado e o banner não aparece.
   ============================================================ */
var GA_ID = '[GA4-ID]';
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
(function () {
  var on = GA_ID.indexOf('[') < 0, root = document.documentElement, choice = null;
  try { choice = localStorage.getItem('ds-consent'); } catch (e) {}
  /* Tudo negado por omissão; os ad_* ficam sempre negados (o site não faz publicidade) */
  gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', wait_for_update: 500 });
  gtag('set', 'ads_data_redaction', true);
  /* RGPD: o gtag.js só é pedido à Google DEPOIS de o visitante aceitar.
     Sem consentimento não há nenhum pedido à Google (nem pings sem cookies). */
  var loaded = false;
  function loadGA() {
    if (!on || loaded) return;
    loaded = true;
    window['ga-disable-' + GA_ID] = false;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    if (document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) return; /* já carregado antes nesta visita */
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_ID, { site_language: root.lang === 'en' ? 'en' : 'pt' });
  }
  /* Recusar depois de ter aceitado: pára o envio já nesta visita e apaga os cookies do GA */
  function revoke() {
    gtag('consent', 'update', { analytics_storage: 'denied' });
    if (!on) return;
    loaded = false;
    window['ga-disable-' + GA_ID] = true;
    var host = location.hostname, parts = host.split('.'), domains = [host, ''];
    for (var i = 1; i < parts.length - 1; i++) domains.push('.' + parts.slice(i).join('.'));
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name !== '_ga' && name.indexOf('_ga_') !== 0) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }
  if (choice === 'granted') loadGA();
  /* Eventos: window.dsTrack('nome', {…}) em qualquer script da página; ignorados sem consentimento */
  window.dsTrack = function (name, params) { if (loaded) gtag('event', name, params || {}); };

  /* Cliques: um só listener (fase de captura, antes dos handlers da página) */
  function where(el) {
    if (el.closest('.hero')) return 'hero';
    if (el.closest('.bar')) return 'barra';
    if (el.closest('.foot')) return 'rodape';
    var sec = el.closest('section[id]');
    return sec ? sec.id : 'outro';
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('a, button');
    if (!t) return;
    var href = t.getAttribute('href') || '', loc = where(t);
    if (t.classList.contains('js-book') && typeof HTMLDialogElement === 'function') dsTrack('booking_open', { local: loc });
    else if (t.classList.contains('js-contact') && typeof HTMLDialogElement === 'function') dsTrack('contact_open', { local: loc });
    else if (href.indexOf('wa.me/') >= 0) dsTrack('whatsapp_click', { local: loc });
    else if (href.indexOf('tel:') === 0) dsTrack('phone_click', { local: loc });
    else if (href.indexOf('/maps/dir/') >= 0) dsTrack('directions_click', { local: loc });
    else if (href.indexOf('/maps/search/') >= 0) dsTrack('reviews_click', { local: loc });
    else if (t.classList.contains('chip')) dsTrack('menu_category', { category: href.slice(1) });
    else if (t.classList.contains('thumb-b')) {
      var n = t.closest('.dish') && t.closest('.dish').querySelector('.dish-n .pt');
      dsTrack('dish_photo', { dish: n ? n.textContent.trim() : '' });
    }
    else if (t.matches('.lang button') && t.getAttribute('aria-pressed') !== 'true') dsTrack('language_change', { language: t.getAttribute('data-lang') });
    else if (t.classList.contains('to-top')) dsTrack('back_to_top', {});
  }, true);

  /* Banner de cookies */
  if (!on) return;
  document.addEventListener('DOMContentLoaded', function () {
    var box = document.querySelector('.consent'), prefs = document.querySelector('.js-consent-prefs'), back = null;
    if (!box) return;
    function show(from) {
      back = from || null;
      box.hidden = false; root.classList.add('consent-open');
      if (back) box.querySelector('button').focus();
    }
    function decide(v) {
      try { localStorage.setItem('ds-consent', v); } catch (e) {}
      if (v === 'granted') loadGA();
      else revoke();
      box.hidden = true; root.classList.remove('consent-open');
      if (back) back.focus();
    }
    box.querySelector('.js-consent-yes').addEventListener('click', function () { decide('granted'); });
    box.querySelector('.js-consent-no').addEventListener('click', function () { decide('denied'); });
    if (prefs) { prefs.hidden = false; prefs.addEventListener('click', function () { show(prefs); }); }
    if (choice !== 'granted' && choice !== 'denied') show();
  });
})();
