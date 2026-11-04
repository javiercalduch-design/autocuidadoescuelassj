/* Espacio de Autocuidado · motor de la web (sin dependencias, sin conexiones externas)
   Rutas:   #inicio  #emocional  #mente  #cuerpo  #social  #amor  #sentido  #ayuda  #sos
            Se puede apuntar a un bloque: #emocional/respira
   Idioma:  ?lang=es|va|en|fr|de|ru|uk|ar  (se recuerda en el dispositivo) */
(function () {
  'use strict';

  var CFG = window.SCHOOL_CONFIG || {};
  var LANGS = [
    { code: 'es', name: 'Castellano' },
    { code: 'va', name: 'Valencià' },
    { code: 'en', name: 'English' },
    { code: 'fr', name: 'Français' },
    { code: 'de', name: 'Deutsch' },
    { code: 'ru', name: 'Русский' },
    { code: 'uk', name: 'Українська' },
    { code: 'ar', name: 'العربية' }
  ];
  var DIMS = [
    { id: 'emocional', icon: '💗' },
    { id: 'mente', icon: '🧠' },
    { id: 'cuerpo', icon: '🏃' },
    { id: 'social', icon: '🤝' },
    { id: 'amor', icon: '🌻' },
    { id: 'sentido', icon: '🧭' }
  ];
  /* Datos de contacto (independientes del idioma). Verificados nov. 2026. */
  var LINES = {
    l112: { urgent: true, nums: [['112', '112']] },
    l024: { urgent: true, nums: [['024', '024']], chat: 'https://www2.cruzroja.es/web/cruzroja/chat-linea024', sign: 'https://linea024.svisual.org/', web: 'https://www.sanidad.gob.es/linea024/home.htm' },
    anar: { nums: [['900 20 20 10', '900202010'], ['116 111', '116111']], chat: 'https://www.anar.org/que-hacemos/telefono-chat-anar/' },
    esperanza: { nums: [['717 003 717', '717003717']], chat: 'https://telefonodelaesperanza.org' },
    acoso: { nums: [['900 018 018', '900018018']], web: 'https://www.anar.org/en/telefono-chat-del-acoso-escolar/' },
    incibe: { nums: [['017', '017']], wa: 'https://wa.me/34900116117', web: 'https://www.incibe.es/menores/ayuda' },
    l016: { nums: [['016', '016']], wa: 'https://wa.me/34600000016', web: 'https://violenciagenero.igualdad.gob.es/', mail: '016-online@igualdad.gob.es' },
    orienta: { nums: [['900 10 10 15', '900101015']], mail: 'orienta-vlc@gva.es' },
    avalcab: { nums: [['963 462 120', '963462120']], web: 'https://www.avalcab.org' },
    pmd: { nums: [['962 082 029', '962082029']], web: 'https://www.valencia.es/cas/pmd/contacta-con-nosotros', mail: 'pmdadicciones@valencia.es' }
  };
  var SLEEP_RANGES = [[9, 12], [8, 10], [7, 9]];
  var LS = 'ac_';

  /* ---------- utilidades ---------- */
  var T = null;            // textos activos
  var app = document.getElementById('app');

  function isObj(o) { return o && typeof o === 'object' && !Array.isArray(o); }
  function merge(base, over) {
    if (!isObj(over)) return over === undefined ? base : over;
    var out = {};
    Object.keys(base || {}).forEach(function (k) { out[k] = base[k]; });
    Object.keys(over).forEach(function (k) { out[k] = isObj(base && base[k]) ? merge(base[k], over[k]) : over[k]; });
    return out;
  }
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'style') el.setAttribute('style', v);
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(el, x); }); return; }
    el.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
  }
  function ext(href, attrs, children) {
    var a = h('a', Object.assign({ href: href, target: '_blank', rel: 'noopener noreferrer' }, attrs || {}));
    add(a, children);
    return a;
  }
  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(LS + key));
      if (val === null) localStorage.removeItem(LS + key);
      else localStorage.setItem(LS + key, JSON.stringify(val));
    } catch (e) { return null; }
  }
  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }
  function fmtDate(ts) {
    try { return new Date(ts).toLocaleDateString(T.meta.htmlLang, { day: 'numeric', month: 'short', year: 'numeric' }); }
    catch (e) { return new Date(ts).toISOString().slice(0, 10); }
  }
  function dimVars(id) { return '--c:var(--d-' + id + ');--c50:var(--d-' + id + '-50)'; }
  function pending() { return h('span', { class: 'pending', title: T.ui.pendingTitle }, '[' + T.ui.pending + ']'); }
  function cfgVal(v) { return v && String(v).trim() ? v : null; }

  /* ---------- idioma ---------- */
  function pickLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && LANGS.some(function (l) { return l.code === q; })) { store('lang', q); return q; }
    var s = store('lang');
    if (s && LANGS.some(function (l) { return l.code === s; })) return s;
    var nav = (navigator.language || 'es').toLowerCase();
    if (nav.indexOf('ca') === 0) return 'va';
    var two = nav.slice(0, 2);
    return LANGS.some(function (l) { return l.code === two; }) ? two : 'es';
  }
  function loadLang(code, cb) {
    if (code === 'es' || (window.I18N && window.I18N[code])) return cb();
    var s = document.createElement('script');
    s.src = 'i18n/' + code + '.js';
    s.onload = function () { cb(); };
    s.onerror = function () { current.lang = 'es'; cb('es'); };
    document.head.appendChild(s);
  }
  function setLang(code) {
    loadLang(code, function (fb) {
      if (typeof fb === 'string') code = fb;
      var src = window.I18N[code] || window.I18N.es;
      T = code === 'es' ? window.I18N.es : merge(window.I18N.es, src);
      document.documentElement.lang = T.meta.htmlLang;
      document.documentElement.dir = T.meta.dir || 'ltr';
      document.title = T.ui.siteTitle + ' · ' + (CFG.schoolName || '');
      store('lang', code);
      current.lang = code;
      renderShell();
      route();
    });
  }

  /* ---------- estructura ---------- */
  var current = { lang: 'es', page: null };
  var shell = {};

  function renderShell() {
    app.textContent = '';
    var skip = document.getElementById('skip');
    if (skip) skip.textContent = T.ui.skip;

    var sel = h('select', { class: 'lang-select', 'aria-label': T.ui.language, onchange: function (e) { setLang(e.target.value); } });
    LANGS.forEach(function (l) { sel.appendChild(h('option', { value: l.code, selected: l.code === current.lang, lang: l.code === 'va' ? 'ca' : l.code }, l.name)); });

    var header = h('header', { class: 'header' },
      h('div', { class: 'header-row' },
        h('a', { class: 'brand', href: '#inicio', 'aria-label': T.ui.home },
          h('img', { src: 'assets/logo.svg', alt: CFG.schoolName || 'Escuelas SJ', width: 110, height: 34 }),
          h('span', { class: 'brand-text' }, h('strong', null, T.ui.siteTitle), h('span', null, T.ui.siteSub))
        ),
        h('div', { class: 'header-actions' },
          sel,
          h('button', { class: 'btn-exit', type: 'button', title: T.ui.quickExitHint, 'aria-label': T.ui.quickExit + '. ' + T.ui.quickExitHint, onclick: quickExit }, '✕ ', h('span', { class: 'lbl' }, T.ui.quickExit)),
          h('button', { class: 'btn-sos', type: 'button', onclick: openSOS, 'aria-haspopup': 'dialog' }, '🆘 ', h('span', { class: 'lbl' }, T.ui.sos))
        )
      ),
      h('div', { class: 'strip', role: 'note' }, T.ui.emergencyStrip),
      shell.nav = h('nav', { class: 'nav', 'aria-label': T.ui.menu })
    );
    shell.nav.appendChild(h('a', { href: '#inicio', 'data-p': 'inicio' }, '🏠 ', T.ui.home));
    DIMS.forEach(function (d) {
      shell.nav.appendChild(h('a', { href: '#' + d.id, 'data-p': d.id }, h('span', { class: 'dot', style: 'background:var(--d-' + d.id + ')', 'aria-hidden': 'true' }), T.sections[d.id].nav));
    });
    shell.nav.appendChild(h('a', { href: '#ayuda', 'data-p': 'ayuda', class: 'nav-help' }, '🆘 ', T.ui.help));

    shell.main = h('main', { id: 'main', tabindex: '-1' });
    var footer = h('footer', { class: 'footer' },
      h('div', { class: 'footer-in' },
        h('div', null, h('h3', null, 'ℹ️ ' + T.ui.optional), h('p', null, T.ui.footerDisclaimer)),
        h('div', null, h('h3', null, '🔒 ' + T.ui.privacyTitle), h('p', null, T.ui.privacyText),
          h('button', { class: 'btn btn-ghost btn-sm', type: 'button', onclick: deleteAll }, '🗑 ' + T.ui.deleteAll)),
        h('div', null, h('p', null, T.ui.footerVerified + ' ', h('strong', null, CFG.lastReview || '')), h('p', null, T.ui.footerBroken),
          h('p', { class: 'small' }, '© ' + (CFG.schoolName || '')))
      )
    );
    var fab = h('button', { class: 'fab-sos', type: 'button', onclick: openSOS, 'aria-haspopup': 'dialog' }, '🆘 ' + T.ui.sos);
    shell.modal = buildSOS();
    add(app, [header, shell.main, footer, fab, shell.modal, h('div', { id: 'toast', class: 'toast', role: 'status', 'aria-live': 'polite' })]);
  }

  function quickExit() {
    try { document.body.style.display = 'none'; } catch (e) { /* */ }
    location.replace('https://www.google.com/');
  }
  var lastEsc = 0;
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var now = Date.now();
    if (now - lastEsc < 700) { quickExit(); return; }
    lastEsc = now;
    if (shell.modal && shell.modal.classList.contains('open')) closeSOS();
  });

  function deleteAll() {
    if (!window.confirm(T.ui.deleteConfirm)) return;
    try {
      Object.keys(localStorage).forEach(function (k) { if (k.indexOf(LS) === 0 && k !== LS + 'lang') localStorage.removeItem(k); });
    } catch (e) { /* */ }
    toast(T.ui.deleted);
    route();
  }

  /* ---------- SOS ---------- */
  var lastFocus = null;
  function buildSOS() {
    var S = T.sos;
    var body = h('div', { class: 'modal-body' }, h('p', { class: 'calm' }, '💙 ' + S.calm));
    S.groups.forEach(function (g) {
      body.appendChild(h('h3', { class: 'grp' }, g.title));
      if (g.school) {
        body.appendChild(h('p', null, S.schoolText));
        body.appendChild(schoolMini());
      } else g.lines.forEach(function (k) { body.appendChild(lineCard(k, true)); });
    });
    body.appendChild(h('div', { class: 'btn-row' }, h('a', { class: 'btn btn-soft', href: '#ayuda', onclick: closeSOS }, S.allHelp + ' →')));
    var dlg = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'sos-title' },
      h('div', { class: 'modal-head' }, h('h2', { id: 'sos-title' }, '🆘 ' + S.title),
        h('button', { type: 'button', 'aria-label': T.ui.close, onclick: closeSOS }, '×')),
      body);
    var back = h('div', { class: 'modal-back', onclick: function (e) { if (e.target === back) closeSOS(); } }, dlg);
    back.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = dlg.querySelectorAll('a[href],button:not([disabled])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    return back;
  }
  function openSOS() {
    lastFocus = document.activeElement;
    shell.modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    var b = shell.modal.querySelector('.modal-head button');
    if (b) b.focus();
  }
  function closeSOS() {
    shell.modal.classList.remove('open');
    document.body.style.overflow = '';
    if (location.hash === '#sos') history.replaceState(null, '', '#inicio');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function lineCard(key, compact) {
    var L = LINES[key], t = T.lines[key];
    if (!L || !t) return null;
    var btns = h('div', { class: 'btn-row' });
    L.nums.forEach(function (n) {
      btns.appendChild(h('a', { class: 'btn btn-sm btn-call' + (L.urgent ? ' urgent' : ''), href: 'tel:' + n[1] }, '📞 ' + T.ui.call + ' ', h('span', { class: 'ltr' }, n[0])));
    });
    if (L.chat) btns.appendChild(ext(L.chat, { class: 'btn btn-sm btn-soft' }, '💬 ' + T.ui.chat));
    if (L.wa) btns.appendChild(ext(L.wa, { class: 'btn btn-sm btn-soft' }, '🟢 ' + T.ui.whatsapp));
    if (!compact && L.sign) btns.appendChild(ext(L.sign, { class: 'btn btn-sm btn-ghost' }, '🤟 ' + T.ui.sign));
    if (!compact && L.mail) btns.appendChild(h('a', { class: 'btn btn-sm btn-ghost', href: 'mailto:' + L.mail }, '✉️ ' + T.ui.email));
    if (!compact && L.web) btns.appendChild(ext(L.web, { class: 'btn btn-sm btn-ghost ext' }, T.ui.web));
    return h('div', { class: 'line' + (L.urgent ? ' urgent' : '') },
      h('h3', null, t.name),
      h('div', { class: 'num' }, L.nums.map(function (n) { return n[0]; }).join(' · ')),
      h('p', { class: 'small', style: 'margin:4px 0' }, t.who),
      h('div', { class: 'meta' }, '🕒 ' + t.when + (t.extra && !compact ? ' · ' + t.extra : '')),
      btns);
  }

  function contactDl(c) {
    var P = T.helpPage.labels, dl = h('dl', { class: 'kv' });
    [['contactName', P.contact], ['location', P.location], ['hours', P.hours], ['email', P.email], ['phone', P.phone]].forEach(function (f) {
      var v = cfgVal(c && c[f[0]]);
      if (!v && f[0] === 'phone') return;
      var val;
      if (!v) val = pending();
      else if (f[0] === 'email') val = h('a', { href: 'mailto:' + v }, v);
      else if (f[0] === 'phone') val = h('a', { href: 'tel:' + v.replace(/\s/g, '') }, h('span', { class: 'ltr' }, v));
      else val = v;
      dl.appendChild(h('dt', null, f[1]));
      dl.appendChild(h('dd', null, val));
    });
    return dl;
  }
  function schoolMini() {
    var H = T.helpPage;
    return h('div', { class: 'grid grid-2' },
      h('div', { class: 'line school-card' }, h('h3', null, '🏫 ' + H.orientacion), contactDl(CFG.orientacion)),
      h('div', { class: 'line school-card' }, h('h3', null, '🛡️ ' + H.bienestar), contactDl(CFG.bienestar)));
  }

  /* ---------- router ---------- */
  function route() {
    var hash = decodeURIComponent((location.hash || '#inicio').slice(1));
    var parts = hash.split('/');
    var page = parts[0] || 'inicio', anchor = parts[1];
    stopAll();
    if (page === 'sos') { if (current.page === null) renderPage('inicio'); openSOS(); return; }
    if (shell.modal && shell.modal.classList.contains('open')) { shell.modal.classList.remove('open'); document.body.style.overflow = ''; }
    if (!(page === 'inicio' || page === 'ayuda' || T.sections[page])) page = 'inicio';
    renderPage(page);
    var target = anchor ? document.getElementById('b-' + anchor) : null;
    if (target) setTimeout(function () { target.scrollIntoView({ block: 'start' }); window.scrollBy(0, -130); }, 30);
    else window.scrollTo(0, 0);
  }
  function renderPage(page) {
    current.page = page;
    shell.main.textContent = '';
    Array.prototype.forEach.call(shell.nav.querySelectorAll('a'), function (a) {
      if (a.getAttribute('data-p') === page) { a.setAttribute('aria-current', 'page'); a.scrollIntoView({ inline: 'nearest', block: 'nearest' }); }
      else a.removeAttribute('aria-current');
    });
    if (page === 'inicio') renderHome();
    else if (page === 'ayuda') renderHelp();
    else renderDim(page);
  }
  window.addEventListener('hashchange', route);

  var stoppers = [];
  function onStop(fn) { stoppers.push(fn); }
  function stopAll() { stoppers.forEach(function (f) { try { f(); } catch (e) { /* */ } }); stoppers = []; }

  /* ---------- inicio ---------- */
  function renderHome() {
    var H = T.home, m = shell.main;
    var fromQR = /[?&](qr|src)=/.test(location.search);
    m.appendChild(h('section', { class: 'hero' }, h('h1', null, H.hello), h('p', null, H.intro), fromQR ? h('div', { class: 'qr-note' }, '📷 ' + H.qrNote) : null));

    m.appendChild(h('section', { class: 'grid grid-2', style: 'margin-bottom:18px' }, H.promises.map(function (p) {
      return h('div', { class: 'card promise', style: 'margin:0' }, h('span', { class: 'ic', 'aria-hidden': 'true' }, p.icon), h('div', null, h('h3', null, p.title), h('p', null, p.text)));
    })));

    // check-in
    var reply = h('div', { 'aria-live': 'polite' });
    var opts = h('div', { class: 'checkin-opts', role: 'group', 'aria-label': H.checkinTitle });
    H.checkin.forEach(function (c) {
      opts.appendChild(h('button', { type: 'button', 'aria-pressed': 'false', onclick: function (e) {
        Array.prototype.forEach.call(opts.children, function (b) { b.setAttribute('aria-pressed', 'false'); });
        e.currentTarget.setAttribute('aria-pressed', 'true');
        reply.textContent = '';
        var link = c.go === 'sos'
          ? h('button', { type: 'button', class: 'btn btn-call urgent', onclick: openSOS }, '🆘 ' + c.goLabel)
          : h('a', { class: 'btn btn-primary', href: '#' + c.go }, c.goLabel + ' →');
        reply.appendChild(h('div', { class: 'checkin-reply' + (c.go === 'sos' ? ' sos' : '') }, h('p', null, c.reply), link));
      } }, h('span', { class: 'e', 'aria-hidden': 'true' }, c.emoji), c.label));
    });
    m.appendChild(h('section', { class: 'card' }, h('h2', null, H.checkinTitle), h('p', { class: 'muted small' }, H.checkinSub), opts, reply));

    m.appendChild(h('h2', { style: 'margin:26px 0 12px' }, H.dimensionsTitle));
    var grid = h('section', { class: 'grid grid-3' });
    DIMS.forEach(function (d) {
      var s = T.sections[d.id];
      grid.appendChild(h('a', { class: 'dim-card', href: '#' + d.id, style: dimVars(d.id) },
        h('div', { class: 'ic', 'aria-hidden': 'true' }, d.icon), h('h3', null, s.nav), h('p', null, s.tagline)));
    });
    grid.appendChild(h('a', { class: 'dim-card help', href: '#ayuda' }, h('div', { class: 'ic', 'aria-hidden': 'true' }, '🆘'), h('h3', null, H.helpCardTitle), h('p', null, H.helpCardText)));
    m.appendChild(grid);
  }

  /* ---------- página de dimensión ---------- */
  function renderDim(id) {
    var S = T.sections[id], d = DIMS.filter(function (x) { return x.id === id; })[0], m = shell.main;
    var wrap = h('div', { style: dimVars(id) });
    wrap.appendChild(h('section', { class: 'dim-head' },
      h('div', { class: 'ic', 'aria-hidden': 'true' }, d.icon),
      h('h1', null, S.title), h('p', { class: 'tag' }, S.tagline), h('p', null, S.intro),
      h('div', { class: 'optional-note' }, h('span', { 'aria-hidden': 'true' }, '🧩'), h('span', null, T.ui.optionalNote))));

    S.blocks.forEach(function (b) {
      var R = RENDER[b.type];
      if (!R) return;
      var card = h('section', { class: 'card', id: 'b-' + b.id, 'aria-labelledby': 'h-' + b.id },
        h('div', { class: 'block-title' }, h('h2', { id: 'h-' + b.id }, b.title), h('span', { class: 'pill' }, T.ui.optional)),
        b.sub ? h('p', { class: 'block-sub' }, b.sub) : null);
      R(b, card, id);
      wrap.appendChild(card);
    });

    wrap.appendChild(h('section', { class: 'card' }, h('h2', null, '🌱 ' + T.ui.habits), h('ul', { class: 'list-check' }, S.habits.map(function (x) { return h('li', null, x); }))));

    var ev = h('section', { class: 'card evidence' }, h('h2', null, '🔬 ' + T.ui.evidence));
    S.evidence.forEach(function (e) {
      ev.appendChild(h('div', { class: 'evidence-item' }, h('p', { style: 'margin-bottom:4px' }, e.text),
        h('div', { class: 'src' }, e.url ? ext(e.url, { class: 'ext' }, e.src) : e.src)));
    });
    wrap.appendChild(ev);

    wrap.appendChild(h('section', { class: 'card whenhelp' }, h('h2', null, '🤲 ' + T.ui.whenHelp),
      h('ul', { class: 'list-check' }, S.whenHelp.map(function (x) { return h('li', null, x); })),
      h('div', { class: 'btn-row' }, h('a', { class: 'btn btn-call urgent', href: '#ayuda' }, T.ui.whenHelpCta + ' →'))));

    wrap.appendChild(h('section', { class: 'card' }, h('h2', null, '🔗 ' + T.ui.resources),
      h('div', { class: 'res-list' }, S.resources.map(function (r) {
        return ext(r.url, { class: 'res' }, [h('strong', { class: 'ext' }, r.title, r.tag ? h('span', { class: 'tag' }, r.tag === 'EN' ? T.ui.langEN : r.tag) : null), h('span', null, r.desc)]);
      }))));
    m.appendChild(wrap);
  }

  /* ---------- bloques interactivos ---------- */
  var RENDER = {};

  RENDER.emotions = function (b, card) {
    var detail = h('div', { 'aria-live': 'polite' });
    var all = [];
    function col(comf, title) {
      var chips = h('div', { class: 'chips' });
      b.items.filter(function (x) { return !!x.c === comf; }).forEach(function (it) {
        var btn = h('button', { type: 'button', class: 'chip' + (comf ? ' comf' : ''), 'aria-pressed': 'false', onclick: function () {
          all.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
          btn.setAttribute('aria-pressed', 'true');
          detail.textContent = '';
          detail.appendChild(h('div', { class: 'emo-detail' },
            h('div', { class: 'big' }, it.emoji + ' ' + it.name),
            h('div', null, h('h4', null, b.labels.purpose), h('p', null, it.purpose)),
            h('div', null, h('h4', null, b.labels.body), h('p', null, it.body)),
            h('div', null, h('h4', null, b.labels.helps), h('p', null, it.helps))));
        } }, h('span', { 'aria-hidden': 'true' }, it.emoji), it.name);
        all.push(btn); chips.appendChild(btn);
      });
      return h('div', { class: 'emo-col' }, h('h3', null, title), chips);
    }
    add(card, [h('div', { class: 'emo-cols' }, col(true, b.comfortable), col(false, b.uncomfortable)), detail]);
  };

  RENDER.breathing = function (b, card) {
    var PATTERNS = { suspiro: [[2.5, 0.85], [1.2, 1], [6, 0.55]], cuadrada: [[4, 1], [4, 1], [4, 0.55], [4, 0.55]] };
    var mode = b.modes[0], mins = 1, timer = null, tickIv = null, running = false, endAt = 0;
    var desc = h('p', { class: 'muted' }, mode.desc);
    var modeSeg = h('div', { class: 'seg', role: 'group' });
    b.modes.forEach(function (md, i) {
      modeSeg.appendChild(h('button', { type: 'button', 'aria-pressed': i === 0 ? 'true' : 'false', onclick: function (e) {
        mode = md; desc.textContent = md.desc;
        Array.prototype.forEach.call(modeSeg.children, function (x) { x.setAttribute('aria-pressed', 'false'); });
        e.currentTarget.setAttribute('aria-pressed', 'true'); stop();
      } }, md.name));
    });
    var durSeg = h('div', { class: 'seg', role: 'group', 'aria-label': b.duration });
    [1, 2, 3, 5].forEach(function (n) {
      durSeg.appendChild(h('button', { type: 'button', 'aria-pressed': n === 1 ? 'true' : 'false', onclick: function (e) {
        mins = n; Array.prototype.forEach.call(durSeg.children, function (x) { x.setAttribute('aria-pressed', 'false'); });
        e.currentTarget.setAttribute('aria-pressed', 'true');
      } }, n + ' ' + T.ui.minutes));
    });
    var ball = h('div', { class: 'breath-ball' });
    var label = h('div', { class: 'breath-label', 'aria-live': 'polite' }, '');
    var count = h('div', { class: 'breath-count', 'aria-hidden': 'true' }, '');
    var stage = h('div', { class: 'breath-stage' }, h('div', { class: 'breath-ring' }, ball, count, label));
    var btn = h('button', { type: 'button', class: 'btn btn-primary', onclick: function () { running ? stop() : start(); } }, '▶ ' + T.ui.start);
    var doneMsg = h('p', { class: 'result', style: 'display:none' }, b.done);

    function phase(i) {
      var pat = PATTERNS[mode.id];
      if (Date.now() >= endAt && i % pat.length === 0) { stop(true); return; }
      var p = pat[i % pat.length];
      label.textContent = mode.phases[i % pat.length];
      ball.style.transitionDuration = p[0] + 's';
      ball.style.transform = 'scale(' + p[1] + ')';
      var left = Math.ceil(p[0]);
      count.textContent = mode.id === 'cuadrada' ? left : '';
      clearInterval(tickIv);
      tickIv = setInterval(function () { left--; if (left > 0 && mode.id === 'cuadrada') count.textContent = left; }, 1000);
      timer = setTimeout(function () { clearInterval(tickIv); phase(i + 1); }, p[0] * 1000);
    }
    function start() {
      running = true; doneMsg.style.display = 'none';
      endAt = Date.now() + mins * 60000;
      btn.textContent = '■ ' + T.ui.stop;
      if (window.innerWidth < 700) stage.scrollIntoView({ block: 'center', behavior: 'smooth' });
      phase(0);
    }
    function stop(finished) {
      running = false;
      if (timer) { clearTimeout(timer); timer = null; }
      clearInterval(tickIv);
      ball.style.transitionDuration = '1s'; ball.style.transform = 'scale(.6)';
      label.textContent = ''; count.textContent = '';
      btn.textContent = '▶ ' + T.ui.start;
      if (finished === true) doneMsg.style.display = 'block';
    }
    onStop(stop);
    add(card, h('div', { class: 'breath-wrap' },
      h('div', null, modeSeg, desc, h('p', { class: 'small', style: 'margin:12px 0 6px;font-weight:600' }, b.duration), durSeg,
        h('div', { class: 'btn-row', style: 'margin-top:16px' }, btn), doneMsg,
        h('p', { class: 'notice', style: 'margin-top:14px' }, '⚠️ ' + b.safety)),
      stage));
  };

  RENDER.steps = function (b, card) {
    add(card, h('ol', { class: 'steps' }, b.items.map(function (s) { return h('li', null, h('div', null, h('h4', null, s.t), h('p', null, s.d))); })));
  };

  RENDER.thought = function (b, card) {
    var step = 0, data = ['', '', '', ''], traps = [];
    var body = h('div');
    var savedWrap = h('div');
    function draw() {
      body.textContent = '';
      var prog = h('div', { class: 'wizard-progress', 'aria-hidden': 'true' });
      b.steps.forEach(function (_, i) { prog.appendChild(h('span', { class: i <= step ? 'on' : '' })); });
      var s = b.steps[step];
      var ta = h('textarea', { id: 'th-' + step, placeholder: s.ph, oninput: function (e) { data[step] = e.target.value; } });
      ta.value = data[step];
      var f = h('div', { class: 'field' }, h('label', { for: 'th-' + step }, (step + 1) + '/4 · ' + s.t), ta);
      var extra = null;
      if (step === 1) {
        var tg = h('div', { class: 'trap-grid' });
        b.traps.forEach(function (tr) {
          tg.appendChild(h('button', { type: 'button', class: 'trap', 'aria-pressed': traps.indexOf(tr.n) >= 0 ? 'true' : 'false', onclick: function (e) {
            var i = traps.indexOf(tr.n);
            if (i >= 0) traps.splice(i, 1); else traps.push(tr.n);
            e.currentTarget.setAttribute('aria-pressed', i >= 0 ? 'false' : 'true');
          } }, h('strong', null, tr.n), h('span', null, tr.d)));
        });
        extra = h('div', { style: 'margin-top:14px' }, h('p', { style: 'font-weight:600;margin-bottom:4px' }, b.trapLabel), tg);
      }
      var row = h('div', { class: 'btn-row' });
      if (step > 0) row.appendChild(h('button', { type: 'button', class: 'btn btn-ghost', onclick: function () { step--; draw(); } }, '← ' + T.ui.prev));
      if (step < 3) row.appendChild(h('button', { type: 'button', class: 'btn btn-primary', onclick: function () { step++; draw(); var n = document.getElementById('th-' + step); if (n) n.focus(); } }, T.ui.next + ' →'));
      else {
        row.appendChild(h('button', { type: 'button', class: 'btn btn-primary', onclick: function () {
          if (!data.join('').trim()) return;
          var list = store('thoughts') || [];
          list.unshift({ ts: Date.now(), d: data.slice(), traps: traps.slice() });
          store('thoughts', list.slice(0, 50));
          toast('🔒 ' + T.ui.saved); reset();
        } }, '💾 ' + T.ui.save));
      }
      row.appendChild(h('button', { type: 'button', class: 'btn btn-ghost', onclick: reset }, T.ui.clear));
      add(body, [prog, f, extra, row]);
    }
    function reset() { step = 0; data = ['', '', '', '']; traps = []; draw(); drawSaved(); }
    function drawSaved() {
      savedWrap.textContent = '';
      var list = store('thoughts') || [];
      savedWrap.appendChild(h('h3', { style: 'margin-top:22px' }, b.savedTitle));
      if (!list.length) { savedWrap.appendChild(h('p', { class: 'muted small' }, b.empty)); return; }
      var ul = h('ul', { class: 'saved-list' });
      list.forEach(function (it, idx) {
        var dl = h('dl');
        b.steps.forEach(function (s, i) { if (it.d[i]) { dl.appendChild(h('dt', null, s.t)); dl.appendChild(h('dd', null, it.d[i])); } });
        if (it.traps && it.traps.length) { dl.appendChild(h('dt', null, '🪤')); dl.appendChild(h('dd', null, it.traps.join(', '))); }
        ul.appendChild(h('li', null, h('div', { class: 'date' }, fmtDate(it.ts)), dl,
          h('button', { type: 'button', class: 'del', 'aria-label': T.ui.delete, title: T.ui.delete, onclick: function () { list.splice(idx, 1); store('thoughts', list); drawSaved(); } }, '🗑')));
      });
      savedWrap.appendChild(ul);
    }
    draw(); drawSaved();
    add(card, [body, savedWrap]);
  };

  RENDER.cards = function (b, card) {
    add(card, h('div', { class: 'ccards' }, b.items.map(function (it) {
      var inner = [h('div', { class: 'ic', 'aria-hidden': 'true' }, it.icon), h('h4', null, it.t), h('p', null, it.d)];
      if (it.school === 'pastoral') {
        var P = CFG.pastoral || {};
        inner.push(h('p', { class: 'small', style: 'margin-top:8px' }, cfgVal(P.contactName) || pending(), cfgVal(P.email) ? [' · ', h('a', { href: 'mailto:' + P.email }, P.email)] : null, cfgVal(P.location) ? ' · ' + P.location : null));
      }
      if (it.url) return ext(it.url, { class: 'ccard' }, inner.concat(h('span', { class: 'small ext', style: 'color:var(--accent-600);font-weight:600;display:inline-block;margin-top:8px' }, T.ui.web)));
      return h('div', { class: 'ccard' }, inner);
    })));
  };

  RENDER.checklist = function (b, card) {
    var key = 'chk_' + b.id;
    var state = (b.persist && store(key)) || [];
    var result = h('div', { 'aria-live': 'polite' });
    var touched = state.length > 0;
    function upd() {
      result.textContent = '';
      if (!touched) return;
      var n = state.filter(Boolean).length, r = n / b.items.length;
      result.appendChild(h('p', { class: 'result' }, r < 1 / 3 ? b.resultFew : r < 2 / 3 ? b.resultSome : b.resultMany));
    }
    var ul = h('ul', { class: 'checks' });
    b.items.forEach(function (txt, i) {
      var cb = h('input', { type: 'checkbox', onchange: function (e) { state[i] = e.target.checked; touched = true; if (b.persist) store(key, state); upd(); } });
      cb.checked = !!state[i];
      ul.appendChild(h('li', null, h('label', null, cb, h('span', null, txt))));
    });
    add(card, [ul, result, b.alert ? h('p', { class: 'alert', role: 'note' }, '⚠️ ' + b.alert) : null]);
    upd();
  };

  RENDER.timer = function (b, card) {
    var TOTAL = 180, left = TOTAL, iv = null;
    var R = 62, C = 2 * Math.PI * R;
    var prog = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    [['cx', 70], ['cy', 70], ['r', R], ['fill', 'none'], ['stroke', 'var(--c)'], ['stroke-width', 8], ['stroke-linecap', 'round'], ['stroke-dasharray', C], ['stroke-dashoffset', 0]].forEach(function (a) { prog.setAttribute(a[0], a[1]); });
    var bg = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    [['cx', 70], ['cy', 70], ['r', R], ['fill', 'none'], ['stroke', 'var(--line)'], ['stroke-width', 8]].forEach(function (a) { bg.setAttribute(a[0], a[1]); });
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 140 140'); svg.appendChild(bg); svg.appendChild(prog);
    var txt = h('div', { class: 't', role: 'timer', 'aria-live': 'off' }, '3:00');
    var done = h('p', { class: 'result', style: 'display:none', role: 'status' }, b.done);
    var btn = h('button', { type: 'button', class: 'btn btn-primary', onclick: function () { iv ? pause() : start(); } }, '▶ ' + T.ui.start);
    function draw() {
      txt.textContent = Math.floor(left / 60) + ':' + ('0' + (left % 60)).slice(-2);
      prog.setAttribute('stroke-dashoffset', C * (1 - left / TOTAL));
    }
    function start() {
      if (left <= 0) left = TOTAL;
      done.style.display = 'none';
      btn.textContent = '❚❚ ' + T.ui.stop;
      iv = setInterval(function () { left--; draw(); if (left <= 0) { pause(); done.style.display = 'block'; } }, 1000);
    }
    function pause() { clearInterval(iv); iv = null; btn.textContent = '▶ ' + T.ui.start; }
    function reset() { pause(); left = TOTAL; draw(); done.style.display = 'none'; }
    onStop(pause);
    add(card, h('div', { class: 'timer' },
      h('div', { class: 'timer-face' }, svg, txt),
      h('div', null, h('div', { class: 'btn-row', style: 'margin-top:0' }, btn, h('button', { type: 'button', class: 'btn btn-ghost', onclick: reset }, T.ui.reset)),
        h('div', { class: 'timer-ideas' }, b.ideas.map(function (x) { return h('span', null, x); })), done)));
    draw();
  };

  function segGroup(opts, onPick, label) {
    var seg = h('div', { class: 'seg', role: 'group', 'aria-label': label });
    opts.forEach(function (o, i) {
      seg.appendChild(h('button', { type: 'button', 'aria-pressed': 'false', onclick: function (e) {
        Array.prototype.forEach.call(seg.children, function (x) { x.setAttribute('aria-pressed', 'false'); });
        e.currentTarget.setAttribute('aria-pressed', 'true'); onPick(i);
      } }, o));
    });
    return seg;
  }

  RENDER.sleep = function (b, card) {
    var Q = b.q, ans = { age: null, hours: 8, screens: null, caffeine: null, regular: null };
    var out = h('div', { 'aria-live': 'polite' });
    var hv = h('span', { class: 'range-val ltr' }, '8 h');
    var range = h('input', { type: 'range', min: 4, max: 12, step: 0.5, value: 8, 'aria-label': Q.hours, oninput: function (e) { ans.hours = +e.target.value; hv.textContent = ans.hours + ' h'; } });
    add(card, [
      h('div', { class: 'q' }, h('p', null, Q.age), segGroup(Q.ageOpts, function (i) { ans.age = i; }, Q.age)),
      h('div', { class: 'q' }, h('p', null, Q.hours + ' ', hv), range),
      h('div', { class: 'q' }, h('p', null, Q.screens), segGroup(Q.screensOpts, function (i) { ans.screens = i; }, Q.screens)),
      h('div', { class: 'q' }, h('p', null, Q.caffeine), segGroup(Q.caffeineOpts, function (i) { ans.caffeine = i; }, Q.caffeine)),
      h('div', { class: 'q' }, h('p', null, Q.regular), segGroup(Q.regularOpts, function (i) { ans.regular = i; }, Q.regular)),
      h('div', { class: 'btn-row' }, h('button', { type: 'button', class: 'btn btn-primary', onclick: function () {
        out.textContent = '';
        var age = ans.age === null ? 1 : ans.age, rg = SLEEP_RANGES[age];
        var box = h('div', { class: 'result' });
        box.appendChild(h('p', { style: 'font-weight:700' }, b.rangeText.replace('{min}', rg[0]).replace('{max}', rg[1])));
        box.appendChild(h('p', null, ans.hours >= rg[0] ? '✅ ' + b.okHours : '💤 ' + b.lowHours));
        var tips = [];
        if (ans.screens >= 1) tips.push('📱 ' + b.tips.screens);
        if (ans.caffeine >= 1) tips.push('☕ ' + b.tips.caffeine);
        if (ans.regular >= 1) tips.push('⏰ ' + b.tips.regular);
        if (age < 2) tips.push('🧬 ' + b.tips.phase);
        if (tips.length) box.appendChild(h('ul', { style: 'margin:0;padding-inline-start:20px' }, tips.map(function (t) { return h('li', { style: 'margin-bottom:6px' }, t); })));
        box.appendChild(h('p', { class: 'small muted', style: 'margin:8px 0 0' }, b.disclaimer));
        out.appendChild(box);
      } }, b.check)),
      out]);
  };

  RENDER.boundaries = function (b, card) {
    var detail = h('div', { 'aria-live': 'polite' }), btns = [];
    var grid = h('div', { class: 'bnd-grid' });
    b.items.forEach(function (it) {
      var bt = h('button', { type: 'button', class: 'bnd', 'aria-pressed': 'false', onclick: function () {
        btns.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        bt.setAttribute('aria-pressed', 'true');
        detail.textContent = '';
        detail.appendChild(h('div', { class: 'bnd-detail' }, h('h3', { style: 'color:var(--c)' }, it.icon + ' ' + it.n), h('p', null, it.d),
          h('strong', null, b.phrasesLabel), h('ul', null, it.p.map(function (x) { return h('li', null, x); }))));
      } }, h('span', { class: 'ic', 'aria-hidden': 'true' }, it.icon), it.n);
      btns.push(bt); grid.appendChild(bt);
    });
    add(card, [grid, detail]);
  };

  RENDER.compare = function (b, card) {
    add(card, [h('div', { class: 'compare' },
      h('div', { class: 'l' }, h('h4', null, b.left.t), h('ul', null, b.left.items.map(function (x) { return h('li', null, x); }))),
      h('div', { class: 'r' }, h('h4', { style: 'color:var(--c)' }, b.right.t), h('ul', null, b.right.items.map(function (x) { return h('li', null, x); })))),
      b.note ? h('p', { class: 'alert' }, b.note) : null]);
  };

  RENDER.compassion = function (b, card) {
    var step = 0, body = h('div');
    function draw() {
      body.textContent = '';
      var prog = h('div', { class: 'wizard-progress', 'aria-hidden': 'true' });
      for (var i = 0; i <= b.steps.length; i++) prog.appendChild(h('span', { class: i <= step ? 'on' : '' }));
      body.appendChild(prog);
      if (step < b.steps.length) {
        var s = b.steps[step];
        body.appendChild(h('div', { class: 'ccard', style: 'background:var(--c50)' }, h('h4', { style: 'color:var(--c);font-size:1.1rem' }, (step + 1) + '. ' + s.t), h('p', { style: 'color:var(--ink);font-size:1.02rem' }, s.d)));
      } else {
        var inp = h('input', { type: 'text', id: 'own-phrase', placeholder: b.ownPh });
        inp.value = store('phrase') || '';
        body.appendChild(h('div', { class: 'field' }, h('label', { for: 'own-phrase' }, b.ownLabel), inp));
        body.appendChild(h('div', { class: 'btn-row' }, h('button', { type: 'button', class: 'btn btn-soft', onclick: function () { store('phrase', inp.value.trim() || null); toast('🔒 ' + T.ui.saved); } }, '💾 ' + T.ui.save)));
        body.appendChild(h('p', { class: 'result' }, '💛 ' + b.done));
      }
      var row = h('div', { class: 'btn-row' });
      if (step > 0) row.appendChild(h('button', { type: 'button', class: 'btn btn-ghost', onclick: function () { step--; draw(); } }, '← ' + T.ui.prev));
      if (step < b.steps.length) row.appendChild(h('button', { type: 'button', class: 'btn btn-primary', onclick: function () { step++; draw(); } }, (step === 0 ? T.ui.start : T.ui.next) + ' →'));
      else row.appendChild(h('button', { type: 'button', class: 'btn btn-ghost', onclick: function () { step = 0; draw(); } }, T.ui.reset));
      body.appendChild(row);
    }
    draw(); card.appendChild(body);
  };

  RENDER.friend = function (b, card) {
    var c = h('textarea', { id: 'fr-c', placeholder: b.criticPh }), f = h('textarea', { id: 'fr-f', placeholder: b.friendPh });
    var list = h('div');
    function drawList() {
      list.textContent = '';
      var arr = store('friend') || [];
      if (!arr.length) return;
      list.appendChild(h('ul', { class: 'saved-list' }, arr.map(function (it, idx) {
        return h('li', null, h('div', { class: 'date' }, fmtDate(it.ts)),
          h('dl', null, h('dt', null, b.criticLabel), h('dd', { style: 'text-decoration:line-through;color:var(--muted)' }, it.c), h('dt', null, b.friendLabel), h('dd', null, it.f)),
          h('button', { type: 'button', class: 'del', 'aria-label': T.ui.delete, onclick: function () { arr.splice(idx, 1); store('friend', arr); drawList(); } }, '🗑'));
      })));
    }
    add(card, [h('div', { class: 'grid grid-2' },
      h('div', { class: 'field' }, h('label', { for: 'fr-c' }, '🗯️ ' + b.criticLabel), c),
      h('div', { class: 'field', style: 'margin-top:0' }, h('label', { for: 'fr-f' }, '💬 ' + b.friendLabel), f)),
      h('div', { class: 'btn-row' },
        h('button', { type: 'button', class: 'btn btn-primary', onclick: function () {
          if (!f.value.trim()) { f.focus(); return; }
          var arr = store('friend') || []; arr.unshift({ ts: Date.now(), c: c.value.trim(), f: f.value.trim() });
          store('friend', arr.slice(0, 50)); c.value = ''; f.value = ''; toast('🔒 ' + T.ui.saved); drawList();
        } }, '💾 ' + T.ui.save),
        h('button', { type: 'button', class: 'btn btn-ghost', onclick: function () { c.value = ''; f.value = ''; } }, T.ui.clear)),
      list]);
    drawList();
  };

  RENDER.gratitude = function (b, card) {
    var inputs = b.ph.map(function (p, i) { return h('input', { type: 'text', id: 'gr-' + i, placeholder: p, 'aria-label': (i + 1) + '. ' + p }); });
    var list = h('div');
    function drawList() {
      list.textContent = '';
      var arr = store('gratitude') || [];
      list.appendChild(h('h3', { style: 'margin-top:20px' }, b.listTitle));
      if (!arr.length) { list.appendChild(h('p', { class: 'muted small' }, b.empty)); return; }
      list.appendChild(h('ul', { class: 'saved-list' }, arr.map(function (it, idx) {
        return h('li', null, h('div', { class: 'date' }, fmtDate(it.ts)), h('ul', { style: 'margin:6px 0 0;padding-inline-start:20px' }, it.items.map(function (x) { return h('li', null, x); })),
          h('button', { type: 'button', class: 'del', 'aria-label': T.ui.delete, onclick: function () { arr.splice(idx, 1); store('gratitude', arr); drawList(); } }, '🗑'));
      })));
    }
    add(card, [h('div', { class: 'grid', style: 'gap:8px' }, inputs.map(function (inp, i) { return h('div', { class: 'field', style: 'margin:0' }, h('label', { for: 'gr-' + i, class: 'sr-only' }, (i + 1) + '.'), inp); })),
      h('div', { class: 'btn-row' }, h('button', { type: 'button', class: 'btn btn-primary', onclick: function () {
        var items = inputs.map(function (x) { return x.value.trim(); }).filter(Boolean);
        if (!items.length) { inputs[0].focus(); return; }
        var arr = store('gratitude') || []; arr.unshift({ ts: Date.now(), items: items });
        store('gratitude', arr.slice(0, 200)); inputs.forEach(function (x) { x.value = ''; }); toast('🔒 ' + T.ui.saved); drawList();
      } }, '💾 ' + T.ui.save)),
      h('p', { class: 'notice', style: 'margin-top:12px' }, 'ℹ️ ' + b.note), list]);
    drawList();
  };

  RENDER.values = function (b, card) {
    var saved = store('values') || { v: [], c: '' };
    var chosen = saved.v.filter(function (x) { return b.values.indexOf(x) >= 0; });
    var info = h('p', { class: 'small muted', 'aria-live': 'polite' }, b.max);
    var chosenBox = h('p', { style: 'font-weight:600' });
    var grid = h('div', { class: 'val-grid' });
    function drawChosen() { chosenBox.textContent = b.chosen + ': ' + (chosen.length ? chosen.join(' · ') : '—'); }
    b.values.forEach(function (v) {
      var bt = h('button', { type: 'button', class: 'chip', 'aria-pressed': chosen.indexOf(v) >= 0 ? 'true' : 'false', onclick: function () {
        var i = chosen.indexOf(v);
        if (i >= 0) chosen.splice(i, 1);
        else if (chosen.length < 3) chosen.push(v);
        else { info.textContent = '⚠️ ' + b.max; return; }
        info.textContent = b.max;
        bt.setAttribute('aria-pressed', chosen.indexOf(v) >= 0 ? 'true' : 'false'); drawChosen();
      } }, v);
      grid.appendChild(bt);
    });
    var commit = h('input', { type: 'text', id: 'val-c', placeholder: b.commitPh });
    commit.value = saved.c || '';
    add(card, [grid, info, chosenBox,
      h('div', { class: 'field' }, h('label', { for: 'val-c' }, b.commitLabel), commit),
      h('div', { class: 'btn-row' }, h('button', { type: 'button', class: 'btn btn-primary', onclick: function () { store('values', { v: chosen, c: commit.value.trim() }); toast('🔒 ' + T.ui.saved); } }, '💾 ' + T.ui.save))]);
    drawChosen();
  };

  /* ---------- ayuda ---------- */
  function renderHelp() {
    var H = T.helpPage, m = shell.main;
    m.appendChild(h('section', { class: 'dim-head', style: '--c:var(--sos-700);--c50:var(--sos-50)' },
      h('div', { class: 'ic', 'aria-hidden': 'true' }, '🆘'), h('h1', null, H.title), h('p', null, H.intro),
      h('div', { class: 'optional-note' }, h('span', { 'aria-hidden': 'true' }, '🌐'), h('span', null, H.langNote))));

    var lines = h('section', { class: 'card' });
    H.groups.forEach(function (g) {
      lines.appendChild(h('h2', { class: 'group-title' }, h('span', { 'aria-hidden': 'true' }, g.icon), g.title));
      lines.appendChild(h('div', { class: 'grid grid-2' }, g.lines.map(function (k) { return lineCard(k, false); })));
    });
    m.appendChild(lines);

    var sc = h('section', { class: 'card', id: 'b-colegio' }, h('h2', null, '🏫 ' + H.schoolTitle), h('p', { class: 'muted' }, H.schoolIntro));
    var g = h('div', { class: 'grid grid-2' },
      h('div', { class: 'line school-card' }, h('h3', null, '🧭 ' + H.orientacion), contactDl(CFG.orientacion)),
      h('div', { class: 'line school-card' }, h('h3', null, '🛡️ ' + H.bienestar), h('p', { class: 'small muted', style: 'margin:2px 0 4px' }, H.bienestarNote), contactDl(CFG.bienestar)),
      h('div', { class: 'line school-card' }, h('h3', null, '👩‍🏫 ' + H.tutor), h('p', { class: 'small muted' }, H.tutorNote)),
      h('div', { class: 'line school-card' }, h('h3', null, '📮 ' + H.buzon), h('p', { class: 'small muted' }, H.buzonText),
        cfgVal(CFG.buzonUrl) ? ext(CFG.buzonUrl, { class: 'btn btn-sm btn-primary ext' }, H.buzon) : pending()));
    sc.appendChild(g);
    m.appendChild(sc);

    m.appendChild(h('section', { class: 'card evidence' }, h('h2', null, '🤝 ' + H.whatHappensTitle), h('ul', { class: 'list-check' }, H.whatHappens.map(function (x) { return h('li', null, x); }))));
    m.appendChild(h('section', { class: 'grid grid-2' },
      h('div', { class: 'card' }, h('h2', null, '🫂 ' + H.friendTitle), h('ul', { class: 'list-check' }, H.friend.map(function (x) { return h('li', null, x); }))),
      h('div', null,
        h('div', { class: 'card' }, h('h2', null, '🎓 ' + H.adultsTitle), h('p', null, H.adultsText)),
        h('div', { class: 'card' }, h('h2', null, '🏥 ' + H.healthTitle), h('p', null, H.healthText)))));
  }

  /* ---------- arranque ---------- */
  setLang(pickLang());
})();
