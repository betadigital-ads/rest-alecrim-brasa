/* ============================================================
   PRATO DO DIA — editar aqui. Com preco a null, o preço não aparece.
   foto: caminho da imagem (ex.: "img/navalha.webp"); alt: descrição da foto.
   ============================================================ */
var PRATO_DO_DIA = {
  pt: 'Navalhas à Bulhão Pato',
  en: 'Razor clams Bulhão Pato style',
  descPt: 'Navalhas salteadas em azeite, alho e coentros, servidas com limão.',
  descEn: 'Razor clams sautéed in olive oil, garlic and coriander, served with lemon.',
  preco: null,            // ex.: 14.5  →  "14,50 €"
  foto: 'img/navalha.webp',
  alt: 'Navalhas à Bulhão Pato com limão'
};

(function () {
  var root = document.documentElement;
  var WA = {
    pt: 'Olá! Gostaria de reservar uma mesa no Alecrim & Brasa.\nData:\nHora:\nNúmero de pessoas:',
    en: 'Hello! I would like to book a table at Alecrim & Brasa.\nDate:\nTime:\nNumber of guests:'
  };
  function euro(n) { return n.toFixed(2).replace('.', ',') + '\u00A0€'; }

  function renderToday(l) {
    var d = PRATO_DO_DIA, en = l === 'en';
    document.getElementById('pd-name').textContent = en ? d.en : d.pt;
    document.getElementById('pd-desc').textContent = en ? d.descEn : d.descPt;
    var p = document.getElementById('pd-price');
    if (typeof d.preco === 'number') { p.textContent = euro(d.preco); p.hidden = false; } else p.hidden = true;
    var img = document.getElementById('pd-img');
    if (img.getAttribute('src') !== d.foto) img.src = d.foto;
    img.alt = d.alt;
  }

  var MOTION = root.classList.contains('motion');
  var onLangChange = function () {};

  function setLang(l, user) {
    var changed = (root.lang === 'en' ? 'en' : 'pt') !== l;
    root.lang = l === 'en' ? 'en' : 'pt-PT';
    try { localStorage.setItem('ds-lang', l); } catch (e) {}
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === l));
    });
    document.querySelectorAll('.lang').forEach(function (g) { g.setAttribute('data-cur', l); });
    var href = 'https://wa.me/351210000000?text=' + encodeURIComponent(WA[l]);
    document.querySelectorAll('.js-wa').forEach(function (a) { a.href = href; });
    renderToday(l);
    if (user && changed && MOTION) {
      /* Troca suave do texto: reinicia a animação */
      root.classList.remove('swap'); void root.offsetWidth; root.classList.add('swap');
      clearTimeout(setLang.t); setLang.t = setTimeout(function () { root.classList.remove('swap'); }, 600);
    }
    onLangChange();
  }
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); });
  });
  setLang(root.lang === 'en' ? 'en' : 'pt');

  /* Parte palavras em <span class="w"><span>…</span></span> para subirem por máscara */
  function split(el) {
    el.querySelectorAll('.pt, .en').forEach(function (s) {
      var words = s.textContent.trim().split(/\s+/);
      s.textContent = '';
      words.forEach(function (w, i) {
        var o = document.createElement('span'), n = document.createElement('span');
        o.className = 'w'; n.textContent = w; n.style.setProperty('--i', i);
        o.appendChild(n); s.appendChild(o);
        if (i < words.length - 1) s.appendChild(document.createTextNode(' '));
      });
    });
  }

  /* Estrelas individuais */
  document.querySelectorAll('.quotes .stars').forEach(function (st, qi) {
    st.innerHTML = '';
    for (var i = 0; i < 5; i++) {
      var s = document.createElement('i'); s.textContent = '★';
      s.style.setProperty('--i', i); s.style.setProperty('--q', qi); st.appendChild(s);
    }
  });

  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
    return;
  }

  var hero = document.querySelector('.hero');
  var heroImg = hero.querySelector('.hero-img');
  var heroC = hero.querySelector('.hero-c');
  var chipsNav = document.querySelector('.chips');
  var toTop = document.querySelector('.to-top');

  /* ---------- Abertura do hero ---------- */
  function countUp(el) {
    var to = parseFloat(el.getAttribute('data-count')), dec = +el.getAttribute('data-dec') || 0;
    var loc = el.getAttribute('data-loc'), t0 = null, dur = 1700;
    function fmt(v) {
      if (dec) { var s = v.toFixed(dec); return loc === 'pt' ? s.replace('.', ',') : s; }
      v = Math.round(v);
      return loc === 'en' ? v.toLocaleString('en-GB') : String(v);
    }
    el.textContent = fmt(0);
    return function start() {
      requestAnimationFrame(function f(t) {
        if (t0 === null) t0 = t;
        var p = Math.min(1, (t - t0) / dur); p = 1 - Math.pow(1 - p, 4);
        el.textContent = fmt(to * p);
        if (p < 1) requestAnimationFrame(f);
      });
    };
  }

  if (MOTION) {
    split(hero.querySelector('.hero-tag'));
    var counters = [].map.call(hero.querySelectorAll('[data-count]'), countUp);
    var started = false;
    var go = function () {
      if (started) return; started = true;
      root.classList.add('go');
      setTimeout(function () { counters.forEach(function (c) { c(); }); }, 1550);
      embers();
    };
    var ready = heroImg.decode ? heroImg.decode().catch(function () {}) : Promise.resolve();
    Promise.race([ready, new Promise(function (r) { setTimeout(r, 1200); })]).then(go);
  } else {
    root.classList.add('go');
  }

  /* ---------- Brasas a subir da grelha ---------- */
  function embers() {
    var c = hero.querySelector('.embers');
    if (!c || !c.getContext) return;
    var ctx = c.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, ps = [], visible = true, raf = 0, last = 0;
    var sprite = document.createElement('canvas'); sprite.width = sprite.height = 32;
    var sg = sprite.getContext('2d'), g = sg.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, 'rgba(255,240,205,1)');
    g.addColorStop(.22, 'rgba(236,180,100,.9)');
    g.addColorStop(.55, 'rgba(201,130,60,.25)');
    g.addColorStop(1, 'rgba(201,120,50,0)');
    sg.fillStyle = g; sg.fillRect(0, 0, 32, 32);

    function spawn(anywhere) {
      return {
        x: W * (.18 + Math.random() * .78),
        y: anywhere ? H * (.3 + Math.random() * .7) : H * (.7 + Math.random() * .35),
        r: .7 + Math.random() * 1.9, vy: .25 + Math.random() * .75,
        ph: Math.random() * 6.283, amp: .25 + Math.random() * .7,
        life: anywhere ? Math.random() * 200 : 0, max: 240 + Math.random() * 340
      };
    }
    function size() {
      /* No telemóvel a barra do browser dispara "resize" ao fazer scroll; sem mudança real
         de tamanho não se mexe no canvas (redimensioná-lo apaga-o e as brasas piscam) */
      if (c.clientWidth === W && c.clientHeight === H) return;
      W = c.clientWidth; H = c.clientHeight;
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.max(18, Math.min(80, Math.round(W * H / 13000)));
      while (ps.length < n) ps.push(spawn(true));
      ps.length = n;
    }
    function frame(t) {
      raf = 0;
      var dt = last ? Math.min(3, (t - last) / 16.67) : 1; last = t;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i];
        p.life += dt; p.y -= p.vy * dt;
        p.x += Math.sin(p.ph + p.life * .028) * p.amp * .45 * dt;
        if (p.life > p.max || p.y < -12) { ps[i] = spawn(false); continue; }
        var a = Math.sin(Math.PI * p.life / p.max) * (.65 + .35 * Math.sin(p.life * .21 + p.ph));
        if (a <= 0) continue;
        ctx.globalAlpha = a;
        var s = p.r * 8.5;
        ctx.drawImage(sprite, p.x - s / 2, p.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
      loop();
    }
    function loop() { if (visible && !document.hidden && !raf) raf = requestAnimationFrame(frame); }
    size();
    window.addEventListener('resize', function () { clearTimeout(size.t); size.t = setTimeout(size, 150); });
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; last = 0; loop(); }).observe(hero);
    document.addEventListener('visibilitychange', function () { last = 0; loop(); });
    loop();
  }

  /* ---------- Parallax do hero + fio de progresso ---------- */
  /* No telemóvel/tátil o scroll corre no compositor e o translate aplicado por JS chega
     sempre um frame atrasado: a foto e o texto tremem. Aí fica só o esvanecer do texto. */
  var PARALLAX = MOTION && matchMedia('(hover: hover) and (pointer: fine)').matches;
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY, h = hero.offsetHeight;
    if (MOTION && y < h * 1.2) {
      var k = Math.min(1, y / (h * .7));
      heroC.style.opacity = (1 - k).toFixed(3);
      if (PARALLAX) {
        heroImg.style.translate = '0 ' + (y * .35).toFixed(1) + 'px';
        heroC.style.translate = '0 ' + (y * .16).toFixed(1) + 'px';
      }
    }
    var max = document.documentElement.scrollHeight - window.innerHeight;
    root.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
    toTop.classList.toggle('show', y > h * .8);
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- Títulos e ornamentos ---------- */
  if (MOTION) document.querySelectorAll('.sec-t').forEach(split);
  var once = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); once.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.sec-t, .orn').forEach(function (el) { once.observe(el); });

  /* ---------- Pratos em cascata ---------- */
  var dishIO = new IntersectionObserver(function (entries) {
    var k = 0;
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.style.setProperty('--d', Math.min(k++, 8) * 80 + 'ms');
      e.target.classList.add('in');
      dishIO.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.dish').forEach(function (d) { dishIO.observe(d); });

  /* Categoria ativa nos chips */
  var chips = {};
  document.querySelectorAll('.chip').forEach(function (c) { chips[c.getAttribute('href').slice(1)] = c; });
  var current = null;
  /* Pílula dourada que desliza para a categoria ativa */
  var chipsUl = chipsNav.querySelector('ul');
  var ind = document.createElement('li');
  ind.className = 'chip-ind'; ind.setAttribute('aria-hidden', 'true'); ind.setAttribute('role', 'presentation');
  chipsUl.appendChild(ind);
  chipsNav.classList.add('has-ind');
  function placeInd() {
    var c = current && chips[current];
    if (!c) { ind.style.opacity = '0'; return; }
    var li = c.parentNode;
    ind.style.width = li.offsetWidth + 'px';
    ind.style.transform = 'translateX(' + li.offsetLeft + 'px)';
    ind.style.opacity = '1';
  }
  onLangChange = function () { requestAnimationFrame(placeInd); };
  window.addEventListener('resize', placeInd);
  function activate(id) {
    if (id === current) return;
    current = id;
    Object.keys(chips).forEach(function (k) {
      if (k === id) chips[k].setAttribute('aria-current', 'true');
      else chips[k].removeAttribute('aria-current');
    });
    placeInd();
    if (id && chips[id]) {
      var c = chips[id], ul = c.closest('ul');
      var left = c.offsetLeft - (ul.clientWidth - c.offsetWidth) / 2;
      ul.scrollTo({ left: left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) activate(e.target.id || null); });
  }, { rootMargin: '-35% 0px -60% 0px' });
  Object.keys(chips).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  /* Nas recomendações (antes da 1.ª categoria) nenhuma fica ativa */
  var recsSec = document.querySelector('[aria-labelledby="h-recs"]');
  if (recsSec) spy.observe(recsSec);
  /* Fora do menu nenhuma categoria fica ativa (a barra fixa tapa o topo) */
  var menu = document.getElementById('menu');
  new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (!e.isIntersecting) activate(null); });
  }, { rootMargin: '-72px 0px 0px 0px' }).observe(menu);

  /* Blocos ao entrar no ecrã */
  var rv = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { rv.observe(el); });
})();

/* ============================================================
   Voltar ao topo, passador de avaliações, lightbox e dia de hoje
   ============================================================ */
(function () {
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var en = function () { return root.lang === 'en'; };

  /* Voltar ao topo */
  var toTop = document.querySelector('.to-top');
  if (!('IntersectionObserver' in window)) {
    window.addEventListener('scroll', function () { toTop.classList.toggle('show', scrollY > innerHeight * .8); }, { passive: true });
  }
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    var h1 = document.querySelector('.hero h1');
    if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
  });
  function ttLabel() { toTop.setAttribute('aria-label', en() ? 'Back to top' : 'Voltar ao topo'); }

  /* Passador de avaliações */
  var track = document.querySelector('.qtrack');
  if (track) {
    var slides = track.querySelectorAll('.quote');
    var btns = document.querySelectorAll('.qbtn');
    var count = document.querySelector('.qcount b');
    var idx = 0;
    var upd = function () {
      idx = Math.round(track.scrollLeft / track.clientWidth);
      count.textContent = idx + 1;
      btns[0].disabled = idx === 0;
      btns[1].disabled = idx >= slides.length - 1;
    };
    track.addEventListener('scroll', function () { clearTimeout(upd.t); upd.t = setTimeout(upd, 60); }, { passive: true });
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var to = Math.max(0, Math.min(slides.length - 1, idx + Number(b.getAttribute('data-dir'))));
        track.scrollTo({ left: to * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
      });
    });
    window.addEventListener('resize', function () { track.scrollLeft = idx * track.clientWidth; });
    upd();
  }

  /* Lightbox das fotos dos pratos */
  var lb = document.querySelector('.lb');
  var lbImg = lb.querySelector('img'), lbT = lb.querySelector('h2'), lbP = lb.querySelector('.price');
  function nameOf(dish) {
    var n = dish.querySelector('.dish-n ' + (en() ? '.en' : '.pt'));
    return n ? n.textContent : '';
  }
  function thumbLabels() {
    document.querySelectorAll('.thumb-b').forEach(function (b) {
      var n = nameOf(b.closest('.dish'));
      b.setAttribute('aria-label', (en() ? 'View photo: ' : 'Ver foto: ') + n);
    });
    lb.querySelector('.lb-close').setAttribute('aria-label', en() ? 'Close' : 'Fechar');
  }
  document.querySelectorAll('.thumb-b').forEach(function (b) {
    b.addEventListener('click', function () {
      var dish = b.closest('.dish'), img = b.querySelector('img');
      lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt;
      lbT.textContent = nameOf(dish);
      var pr = dish.querySelector('.price'); lbP.textContent = pr ? pr.textContent : '';
      if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
    });
  });
  function closeLb() { if (lb.close) lb.close(); else lb.removeAttribute('open'); }
  lb.querySelector('.lb-close').addEventListener('click', closeLb);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });

  /* Dia de hoje no horário */
  var dts = document.querySelectorAll('.hours dt');
  if (dts.length === 7) {
    var i = (new Date().getDay() + 6) % 7;
    dts[i].classList.add('is-today');
    if (dts[i].nextElementSibling) dts[i].nextElementSibling.classList.add('is-today');
  }

  /* Aberto agora / fecha às… (hora de Lisboa, a partir do horário da página) */
  var status = document.querySelector('.status');
  if (status) {
    var T = function (h, m) { return h * 60 + m; };
    var lunch = [T(12, 30), T(15, 0)], dinner = [T(19, 30), T(22, 30)];
    var week = [[], [dinner], [lunch, dinner], [lunch, dinner], [lunch, dinner], [lunch, dinner], [lunch, dinner]]; /* 0 = domingo */
    var dPt = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
    var dEn = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var hhmm = function (t) { return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); };
    var lisbon = function () {
      try {
        var p = {};
        new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
          .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
        return { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), t: T(+p.hour, +p.minute) };
      } catch (e) { var n = new Date(); return { d: n.getDay(), t: T(n.getHours(), n.getMinutes()) }; }
    };
    var setStatus = function () {
      var now = lisbon(), cls = '', pt, en;
      if (now.d < 0) return;
      var open = week[now.d].filter(function (s) { return now.t >= s[0] && now.t < s[1]; })[0];
      if (open) {
        var left = open[1] - now.t;
        cls = left <= 30 ? 'is-open is-soon' : 'is-open';
        pt = '<b>' + (left <= 30 ? 'Fecha em breve' : 'Aberto agora') + '</b> · fecha às ' + hhmm(open[1]);
        en = '<b>' + (left <= 30 ? 'Closing soon' : 'Open now') + '</b> · closes at ' + hhmm(open[1]);
      } else {
        var next = week[now.d].filter(function (s) { return s[0] > now.t; })[0], k = 0, d = now.d;
        while (!next && k < 7) { k++; d = (now.d + k) % 7; next = week[d][0]; }
        if (!next) return;
        var wPt = k === 0 ? 'hoje' : k === 1 ? 'amanhã' : dPt[d];
        var wEn = k === 0 ? 'today' : k === 1 ? 'tomorrow' : dEn[d];
        pt = '<b>Fechado</b> · abre ' + wPt + '<span class="st-at"> às</span> ' + hhmm(next[0]);
        en = '<b>Closed</b> · opens ' + wEn + '<span class="st-at"> at</span> ' + hhmm(next[0]);
      }
      status.className = 'status ' + cls;
      status.children[1].innerHTML = pt;
      status.children[2].innerHTML = en;
      status.hidden = false;
    };
    setStatus();
    setInterval(setStatus, 60000);
  }

  /* Rótulos acompanham a língua */
  function labels() { ttLabel(); thumbLabels(); }
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setTimeout(labels, 0); });
  });
  labels();
})();

  /* Reserva: janela com nome, telefone, pessoas, data e hora -> mensagem no WhatsApp */
  (function () {
    var root = document.documentElement;
    var dlg = document.getElementById('book');
    if (!dlg || typeof dlg.showModal !== 'function') return; /* sem suporte: o link do WhatsApp funciona como antes */
    var f = dlg.querySelector('form');
    var nome = f.elements.nome, tel = f.elements.tel, pax = f.elements.pax, data = f.elements.data, hora = f.elements.hora;
    var note = document.getElementById('bk-note');
    var en = function () { return root.lang === 'en'; };
    var T = function (h, m) { return h * 60 + m; };
    var lunch = [T(12, 30), T(15, 0)], dinner = [T(19, 30), T(22, 30)];
    var week = [[], [dinner], [lunch, dinner], [lunch, dinner], [lunch, dinner], [lunch, dinner], [lunch, dinner]]; /* 0 = domingo */
    var LAST = 60, STEP = 15; /* ultima reserva 1 h antes de fechar, de 15 em 15 min */
    var two = function (n) { return ('0' + n).slice(-2); };
    var hhmm = function (t) { return two(Math.floor(t / 60)) + ':' + two(t % 60); };
    var iso = function (d) { return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); };
    var parse = function (v) { var p = v.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); };
    var none = function (msg) { hora.innerHTML = '<option value="">—</option>'; hora.disabled = true; note.textContent = msg || ''; };

    function fillPax() {
      var cur = pax.value, o = '<option value="" disabled' + (cur ? '' : ' selected') + '>' + (en() ? 'Choose' : 'Escolher') + '</option>';
      for (var n = 1; n <= 12; n++) o += '<option value="' + n + '"' + (String(n) === cur ? ' selected' : '') + '>' + n + ' ' + (n === 1 ? (en() ? 'guest' : 'pessoa') : (en() ? 'guests' : 'pessoas')) + '</option>';
      pax.innerHTML = o;
    }
    function fillHora() {
      var cur = hora.value, o, ok = 0;
      note.textContent = '';
      if (!data.value) return none();
      var d = parse(data.value), slots = week[d.getDay()], now = new Date(), today = iso(now) === data.value;
      var nowT = T(now.getHours(), now.getMinutes()) + 30; /* hoje: pelo menos 30 min de antecedencia */
      if (!slots.length) return none(en() ? 'We are closed on Sundays. Please choose another day.' : 'Ao domingo estamos encerrados. Escolha outro dia.');
      o = '<option value="" disabled selected>' + (en() ? 'Choose' : 'Escolher') + '</option>';
      slots.forEach(function (s) {
        var g = '';
        for (var t = s[0]; t <= s[1] - LAST; t += STEP) {
          if (today && t < nowT) continue;
          g += '<option value="' + hhmm(t) + '">' + hhmm(t) + '</option>'; ok++;
        }
        if (g) o += '<optgroup label="' + (s === lunch ? (en() ? 'Lunch' : 'Almoço') : (en() ? 'Dinner' : 'Jantar')) + '">' + g + '</optgroup>';
      });
      if (!ok) return none(en() ? 'No more times available today. Please choose another day.' : 'Já não há horários disponíveis hoje. Escolha outro dia.');
      hora.innerHTML = o; hora.disabled = false;
      if (cur) { hora.value = cur; if (hora.value !== cur) hora.value = ''; }
    }
    function openBook(e) {
      e.preventDefault();
      var t = new Date(), max = new Date(); max.setMonth(max.getMonth() + 3);
      data.min = iso(t); data.max = iso(max);
      if (data.value && data.value < data.min) data.value = '';
      fillPax(); fillHora();
      dlg.showModal(); root.classList.add('book-open');
      setTimeout(function () { nome.focus(); }, 50);
    }
    document.querySelectorAll('.js-book').forEach(function (a) { a.addEventListener('click', openBook); });
    dlg.querySelector('.js-book-x').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); }); /* clique fora fecha */
    dlg.addEventListener('close', function () { root.classList.remove('book-open'); });
    data.addEventListener('change', fillHora);
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { setTimeout(function () { fillPax(); fillHora(); }, 0); });
    });

    f.addEventListener('submit', function (e) {
      e.preventDefault();
      nome.value = nome.value.trim(); tel.value = tel.value.trim();
      /* Telefone: além do pattern, exigir pelo menos 9 dígitos (o pattern sozinho aceita "+++ ---") */
      var telOk = (tel.value.match(/\d/g) || []).length >= 9;
      var bad = [nome, tel, pax, data, hora].filter(function (x) { return !x.value || !x.checkValidity() || (x === tel && !telOk); })[0];
      if (bad) {
        if (!(bad === hora && hora.disabled && note.textContent)) note.textContent = bad === tel
          ? (en() ? 'Please enter a valid phone number.' : 'Indique um número de telefone válido.')
          : (en() ? 'Please fill in all fields.' : 'Preencha todos os campos.');
        (bad.disabled ? data : bad).focus(); return;
      }
      var d = parse(data.value);
      var msg = en()
        ? 'Hello! I would like to book a table at Alecrim & Brasa.\nName: ' + nome.value + '\nPhone: ' + tel.value + '\nNumber of guests: ' + pax.value + '\nDate: ' + d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) + '\nTime: ' + hora.value
        : 'Olá! Gostaria de reservar uma mesa no Alecrim & Brasa.\nNome: ' + nome.value + '\nTelefone: ' + tel.value + '\nNúmero de pessoas: ' + pax.value + '\nData: ' + d.toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' }) + '\nHora: ' + hora.value;
      /* GA4: pedido de reserva (sem nome nem telefone) */
      if (window.dsTrack) dsTrack('generate_lead', {
        method: 'whatsapp',
        party_size: +pax.value,
        booking_weekday: ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'][d.getDay()],
        booking_days_ahead: Math.round((d - parse(iso(new Date()))) / 864e5),
        meal: +hora.value.slice(0, 2) < 17 ? 'almoco' : 'jantar'
      });
      window.open('https://wa.me/351210000000?text=' + encodeURIComponent(msg), '_blank', 'noopener');
      dlg.close();
    });
  })();

  /* ============================================================
     CONTACTO — janela com nome, email, assunto e mensagem.
     MODO DEMONSTRAÇÃO (restaurante fictício, projeto de portefólio):
     não é feito nenhum pedido de rede nem enviado qualquer dado. Depois de validar,
     simula um pequeno atraso e mostra o mesmo ecrã de sucesso de um envio real.
     ============================================================ */
  var DEMO_DELAY = 600;
  (function () {
    var root = document.documentElement;
    var dlg = document.getElementById('contact');
    if (!dlg || typeof dlg.showModal !== 'function') return; /* sem suporte: o link mailto funciona como recurso */
    var f = dlg.querySelector('form'), done = dlg.querySelector('.book-done');
    var nome = f.elements.nome, email = f.elements.email, assunto = f.elements.assunto, msg = f.elements.mensagem, ok = f.elements.consent, hp = f.elements._honey;
    var btn = f.querySelector('[type="submit"]'), note = document.getElementById('ct-note');
    var en = function () { return root.lang === 'en'; };
    var opener = null, busy = false;
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function optLabels() {
      [].forEach.call(assunto.options, function (o) {
        if (!o.hasAttribute('data-pt')) o.setAttribute('data-pt', o.textContent);
        o.textContent = o.getAttribute(en() ? 'data-en' : 'data-pt');
      });
    }
    function reset() {
      f.hidden = false; done.hidden = true; note.textContent = '';
      [nome, email, msg, ok].forEach(function (x) { x.removeAttribute('aria-invalid'); });
    }
    function openContact(e) {
      e.preventDefault();
      if (dlg.open) return;
      opener = document.activeElement;
      if (!done.hidden) { f.reset(); reset(); }
      optLabels();
      dlg.showModal(); root.classList.add('book-open');
      setTimeout(function () { nome.focus(); }, 50);
    }
    function close() { dlg.close(); }
    document.querySelectorAll('.js-contact').forEach(function (a) { a.addEventListener('click', openContact); });
    dlg.querySelectorAll('.js-ct-x').forEach(function (b) { b.addEventListener('click', close); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); }); /* clique fora fecha */
    dlg.addEventListener('close', function () {
      root.classList.remove('book-open');
      if (opener && opener.focus) opener.focus(); /* devolve o foco a quem abriu */
    });
    /* Foco preso na janela: Tab no último volta ao primeiro (e vice-versa) */
    dlg.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var els = [].filter.call(dlg.querySelectorAll('a[href], button, input, select, textarea, [tabindex]'), function (x) {
        return x.tabIndex >= 0 && !x.disabled && x.offsetParent !== null;
      });
      if (!els.length) return;
      var first = els[0], last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    [nome, email, msg, ok].forEach(function (x) {
      x.addEventListener(x === ok ? 'change' : 'input', function () { x.removeAttribute('aria-invalid'); if (note.textContent && !busy) note.textContent = ''; });
    });
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { setTimeout(optLabels, 0); });
    });

    function setBusy(on) {
      busy = on; btn.disabled = on;
      if (on) btn.setAttribute('aria-busy', 'true'); else btn.removeAttribute('aria-busy');
      btn.querySelector('.ct-lbl').innerHTML = on
        ? '<span class="pt">A enviar…</span><span class="en" lang="en">Sending…</span>'
        : '<span class="pt">Enviar mensagem</span><span class="en" lang="en">Send message</span>';
    }
    function fail(t) { note.textContent = t; }

    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
      nome.value = nome.value.trim(); email.value = email.value.trim(); msg.value = msg.value.trim();
      var bad = null, why = '';
      [nome, email, msg, ok].forEach(function (x) { x.removeAttribute('aria-invalid'); });
      if (!nome.value) { bad = nome; why = en() ? 'Please enter your name.' : 'Indique o seu nome.'; }
      else if (!EMAIL_RE.test(email.value) || !email.checkValidity()) { bad = email; why = en() ? 'Please enter a valid email address.' : 'Indique um email válido.'; }
      else if (msg.value.length < 5) { bad = msg; why = en() ? 'Please write your message.' : 'Escreva a sua mensagem.'; }
      else if (!ok.checked) { bad = ok; why = en() ? 'Please accept the data use so we can reply.' : 'Aceite o uso dos dados para podermos responder.'; }
      if (bad) { bad.setAttribute('aria-invalid', 'true'); fail(why); bad.focus(); return; }
      note.textContent = '';
      /* Robô: finge sucesso sem enviar nada */
      if (hp.value) { f.hidden = true; done.hidden = false; done.focus(); return; }
      setBusy(true);
      var subj = assunto.value || 'Contacto';
      /* Demonstração: nada é enviado; após um curto atraso segue o caminho de sucesso */
      setTimeout(function () {
        if (window.dsTrack) dsTrack('generate_lead', { method: 'contact_form', subject: subj });
        f.reset(); setBusy(false);
        f.hidden = true; done.hidden = false; done.focus();
      }, DEMO_DELAY);
    });
  })();

  /* Mapa: o iframe da Google só é criado quando o visitante clica (RGPD) */
  (function () {
    var b = document.querySelector('.js-map');
    if (!b) return;
    b.addEventListener('click', function () {
      var src = b.getAttribute('data-src') || '';
      if (src.indexOf('https://www.google.com/maps?') !== 0) return;
      var f = document.createElement('iframe');
      f.src = src;
      f.title = document.documentElement.lang === 'en' ? 'Map: Alecrim & Brasa, Lisbon' : 'Mapa: Alecrim & Brasa, Lisboa';
      f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox');
      f.setAttribute('allowfullscreen', '');
      var box = b.closest('.map');
      box.replaceChildren(f);
      f.focus(); /* o botão desapareceu: o foco passa para o mapa */
      if (window.dsTrack) dsTrack('map_open', {});
    });
  })();
