/* ============================================================
   Hey Coach — Kursfinder (25.11.2026)
   Kleines Fenster mit 3 Fragen (Ziel · Erfahrung · Stil), danach 1–2 Kurse.
   Öffnet sich über jeden Link mit «kursfinder=1» im href: Header-Button, Handy-Menü,
   Katalog (kurse.html), FAQ. Ohne JS führen diese Links zu kurse.html?kursfinder=1.
   Kurslinks tragen ?src=kursfinder → die Kursseite gibt utm_medium=kursfinder an den Checkout.
   Läuft nur im Browser: keine Cookies, kein Storage, kein Versand, keine Gesundheitsfragen.
   ============================================================ */
(function () {
  'use strict';
  if (window.__hcKursfinder) return;
  window.__hcKursfinder = true;

  var NB = ' ';
  var Z = 100050;   // über Handy-Menü (100001) und Cookie-Banner (99999)

  /* Kurse wie im Katalog (kurse.html): gleiche Cover, Namen, Brutto-Preise */
  var C = {
    kick:     { href: 'kurs-kickboxen-v2.html', img: 'assets/img/covers/kickboxen-komplettkurs-720.webp', name: 'Kickboxen Komplettkurs', label: 'Komplettkurs · mit Nils, Heiko & Jana', price: '99' },
    basics:   { href: 'kurs-basics.html', img: 'assets/img/covers/basics-720.webp', name: 'Kickboxen Basics', label: 'Einstieg · mit Nils, Heiko & Jana', price: '29' },
    muay:     { href: 'kurs-muay-thai.html', img: 'assets/img/covers/muay-thai-komplettkurs-720.webp', name: 'Muay Thai Komplettkurs', label: 'Komplettkurs · mit Marlon Tröscher', price: '129' },
    fitstart: { href: 'kurs-fitstart.html', img: 'assets/img/covers/fitstart-720.webp', name: '7-Tage-FitStart', label: 'Mini-Kurs · mit Marlon Tröscher', price: '9' },
    ruecken:  { href: 'kurs-ruecken-reset.html', img: 'assets/img/new/elsa-ruecken-card-dunkel-2026-12-07-720.webp', name: '11' + NB + 'Tage Rücken Fit', label: '11-Tage-Programm · mit Elsa', price: '49' },
    huefte:   { href: 'kurs-huefte-beweglichkeit.html', img: 'assets/img/new/elsa-huefte-card-dunkel-2026-12-07-720.webp', name: 'Hüfte & Beweglichkeit', label: 'Physio · Hüfte · mit Elsa', price: '49' },
    paket:    { href: 'kurs-physio-paket.html', img: 'assets/img/new/elsa-paket-card-dunkel-2026-12-07-720.webp', name: 'Physio-Paket mit Elsa', label: 'Paket · alle 5 Kurse · mit Elsa', price: '149', go: 'Zum Paket' },
    chris:    { href: 'kurs-kaempfen-wie-chris-wunn.html', img: 'assets/img/new/chris-portrait-card-720.webp', name: 'Kämpfen wie Chris Wunn', label: 'Masterclass · Kickboxen · mit Chris Wunn', price: '99' },
    weiss:    { href: 'kurs-guertel-v2.html#belts', img: 'assets/img/covers/weissgurt-720.webp', name: 'Weißgurt', label: 'Gürtelstufe 1/7 · mit Nils, Heiko & Jana', price: '' }
  };

  var Q = {
    ziel:      { title: 'Was möchtest du?', opts: [['kampf', 'Kampfsport lernen'], ['fit', 'Fit werden'], ['physio', 'Rücken & Beweglichkeit']] },
    erfahrung: { title: 'Wie viel Erfahrung hast du?', opts: [['neu', 'Einsteiger'], ['erf', 'Etwas Erfahrung']] },
    stil:      { title: 'Welcher Stil reizt dich?', opts: [['kick', 'Kickboxen'], ['muay', 'Muay Thai'], ['egal', 'Weiß ich noch nicht']] }
  };

  var LESETIPP = { pre: 'Lesetipp: ', text: 'Muay Thai vs. Kickboxen', href: 'blog-muay-thai-vs-kickboxen.html', post: ' – die Unterschiede im Überblick.' };
  var R = {
    'kampf.kick.neu': { why: 'Der Kickboxen Komplettkurs beginnt beim Weißgurt und geht Stufe für Stufe bis zum Schwarzgurt. Pratzen halten, Boxsack und Bandagen erklärt dir Kickboxen Basics.',
      cards: ['kick', 'basics'], more: { pre: 'Erst mal reinschauen? Den ', text: 'Weißgurt', href: C.weiss.href, post: ' gibt es kostenlos.', src: true } },
    'kampf.kick.erf': { why: 'Der Komplettkurs enthält alle 7 Gürtelstufen vom Weißgurt bis zum Schwarzgurt, also auch die Techniken der höheren Stufen. Sitzen deine Grundlagen, zeigt dir GLORY-Kämpfer Chris Wunn in seiner Masterclass Distanz, Deckung und Konter.',
      cards: ['kick', 'chris'], more: { pre: 'Du bereitest dich auf eine bestimmte Prüfung vor? Jede ', text: 'Gürtelstufe', href: 'kurs-guertel-v2.html', post: ' gibt es auch einzeln ab 24,99' + NB + '€.', src: true } },
    'kampf.muay.neu': { why: 'Marlons Komplettkurs beginnt in Modul 1 bei null: Haltung, Footwork, Grundlagen. Wenn du erst reinschnuppern willst, nimm den 7-Tage-FitStart mit rund 20 Minuten am Tag.',
      cards: ['muay', 'fitstart'] },
    'kampf.muay.erf': { why: 'Im Muay Thai Komplettkurs wählst du die Module, die zu deinem Stand passen. Workouts zum Mitmachen sind dabei.',
      cards: ['muay'] },
    'kampf.egal.neu': { why: 'Du kannst beide Stile günstig ausprobieren: den 7-Tage-FitStart mit Muay-Thai-Trainer Marlon und den kostenlosen Weißgurt aus dem Kickboxen.',
      cards: ['fitstart', 'weiss'], more: LESETIPP },
    'kampf.egal.erf': { why: 'Beide Komplettkurse enthalten Technik und Workouts zum Mitmachen. Was die zwei Stile unterscheidet, liest du im Lesetipp unten.',
      cards: ['kick', 'muay'], more: LESETIPP },
    'fit.neu': { why: 'Der 7-Tage-FitStart ist der kürzeste Einstieg: 7 Videos, rund 20 Minuten am Tag, ohne Geräte. Danach kannst du im Muay Thai Komplettkurs weitermachen, er baut auf dem FitStart auf.',
      cards: ['fitstart', 'muay'] },
    'fit.erf': { why: 'Beide Komplettkurse enthalten Workouts zum Mitmachen. Du trainierst Technik und Ausdauer zusammen, in deinem Tempo.',
      cards: ['muay', 'kick'] },
    'physio.neu': { why: '11 Tage Rücken Fit ist ein festes Programm mit 17–30 Minuten pro Tag. Geht es dir eher um Beweglichkeit, schau dir Hüfte & Beweglichkeit an.',
      cards: ['ruecken', 'huefte'], note: true },
    'physio.erf': { why: 'Im Physio-Paket bekommst du alle 5 Kurse mit Elsa – Rücken, Haltung, Nacken & Schultern, Hüfte und Knie – für 149' + NB + '€ statt 245' + NB + '€ einzeln. Elsa zeigt dir leichtere und schwierigere Varianten.',
      cards: ['paket', 'ruecken'], note: true }
  };
  var NOTE = 'Die Kurse sind Bewegungsprogramme für zu Hause und ersetzen keine Physiotherapie oder ärztliche Behandlung.';

  var CSS = [
    'html.kf-lock,html.kf-lock body{overflow:hidden!important}',
    '.kf-ov{position:fixed;inset:0;z-index:' + Z + ';display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(3,5,14,.74);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .22s ease;overscroll-behavior:contain}',
    '.kf-ov[hidden]{display:none}',
    '.kf-ov.kf-open{opacity:1}',
    '.kf-dlg{position:relative;box-sizing:border-box;width:min(620px,100%);max-height:calc(100vh - 48px);max-height:calc(100dvh - 48px);overflow-y:auto;overscroll-behavior:contain;padding:26px 32px 24px;border-radius:20px;background:#0E1326;border:1px solid rgba(255,255,255,.08);box-shadow:0 40px 90px -20px rgba(0,0,0,.7),0 0 0 1px rgba(0,0,0,.2);color:#fff;font-family:"Outfit",sans-serif;text-align:left;transform:translateY(10px) scale(.98);transition:transform .28s cubic-bezier(.2,.8,.2,1)}',
    '.kf-ov.kf-open .kf-dlg{transform:none}',
    '.kf-dlg *{box-sizing:border-box}',
    '.kf-dlg :focus{outline:none}',
    '.kf-dlg :focus-visible{outline:2px solid #D9A94E;outline-offset:3px}',
    '.kf-top{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:0 -10px 14px 0}',
    '.kf-eyebrow{margin:0;display:inline-flex;align-items:center;gap:8px;font:700 12px/1 "Outfit",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#D9A94E}',
    '.kf-eyebrow svg{width:15px;height:15px;flex:none}',
    '.kf-x{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;padding:0;border:0;border-radius:12px;background:transparent;color:#B4BCD3;cursor:pointer;transition:background .2s,color .2s}',
    '.kf-x svg{width:20px;height:20px}',
    '.kf-prog{display:flex;align-items:center;gap:14px;margin:0 0 26px}',
    '.kf-track{flex:1;height:4px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden}',
    '.kf-fill{height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,#B87C1A,#D9A94E);transition:width .4s cubic-bezier(.2,.8,.2,1)}',
    '.kf-count{min-width:72px;text-align:right;font:700 12px/1 "Syne",sans-serif;letter-spacing:.04em;color:#7581A6;white-space:nowrap}',
    '.kf-step.kf-in{animation:kfIn .28s cubic-bezier(.2,.8,.2,1) both}',
    '@keyframes kfIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
    '.kf-h{margin:0 0 20px;font:700 clamp(22px,2.3vw,27px)/1.18 "Syne",sans-serif;letter-spacing:-.01em;color:#fff}',
    '.kf-opts{display:flex;flex-direction:column;gap:10px}',
    '.kf-opt{display:flex;align-items:center;gap:14px;width:100%;min-height:60px;padding:14px 16px 14px 18px;border-radius:14px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.035);color:#fff;font:500 16px/1.35 "Outfit",sans-serif;text-align:left;cursor:pointer;transition:border-color .2s,background .2s,transform .12s}',
    '.kf-opt:active{transform:scale(.99)}',
    '.kf-dot{flex:none;width:18px;height:18px;border-radius:50%;border:2px solid rgba(255,255,255,.26);transition:border-color .2s,box-shadow .2s}',
    '.kf-opt[aria-pressed="true"]{border-color:#D9A94E;background:rgba(184,124,26,.14)}',
    '.kf-opt[aria-pressed="true"] .kf-dot{border-color:#D9A94E;box-shadow:inset 0 0 0 3px #0E1326,inset 0 0 0 9px #D9A94E}',
    '.kf-opt-t{flex:1}',
    '.kf-chev{flex:none;width:18px;height:18px;color:#7581A6;transition:color .2s,transform .2s}',
    '.kf-foot{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:18px;min-height:44px}',
    '.kf-back,.kf-again{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px 0 8px;margin-left:-8px;border:0;border-radius:10px;background:transparent;color:#B4BCD3;font:500 14px/1 "Outfit",sans-serif;cursor:pointer;transition:color .2s,background .2s}',
    '.kf-back svg,.kf-again svg{width:17px;height:17px;flex:none}',
    '.kf-back[hidden]{display:inline-flex;visibility:hidden}',
    '.kf-foot[hidden]{display:none}',
    '.kf-h:focus,.kf-h:focus-visible{outline:none}',
    '.kf-hint{margin:0;font-size:12.5px;line-height:1.4;color:#7581A6;text-align:right}',
    '.kf-why{margin:-8px 0 20px;font-size:15px;line-height:1.6;color:#B4BCD3}',
    '.kf-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}',
    '.kf-card{display:flex;flex-direction:column;min-width:0;border-radius:14px;overflow:hidden;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08)}',
    '.kf-card--main{border-color:rgba(217,169,78,.45)}',
    '.kf-media{display:block;aspect-ratio:16/9;background:#0A0E1E;overflow:hidden}',
    '.kf-media img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .5s cubic-bezier(.2,.8,.2,1)}',
    '.kf-media{grid-area:m}.kf-cbody{grid-area:b}.kf-go{grid-area:g}',
    '.kf-cbody{display:flex;flex-direction:column;flex:1;padding:14px 16px 0}',
    '.kf-tag{margin:0 0 6px;font:700 12px/1.2 "Outfit",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#7581A6}',
    '.kf-card--main .kf-tag{color:#D9A94E}',
    '.kf-name{margin:0;font:700 17px/1.25 "Syne",sans-serif;color:#fff}',
    '.kf-label{margin:4px 0 0;font-size:13px;line-height:1.4;color:#7581A6}',
    '.kf-price{display:flex;align-items:baseline;gap:8px;margin:10px 0 14px}',
    '.kf-price b{font:700 19px/1 "Syne",sans-serif;color:#fff}',
    '.kf-price span{font-size:12px;color:#7581A6}',
    '.kf-go{margin:0 16px 16px;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:46px;padding:0 18px;border-radius:12px;font:700 14px/1 "Syne",sans-serif;letter-spacing:.03em;text-decoration:none;color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2);transition:background .2s,box-shadow .2s,color .2s}',
    '.kf-card--main .kf-go{background:#B87C1A;box-shadow:none}',
    '.kf-cards--one{grid-template-columns:1fr}',
    '.kf-cards--one .kf-card{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);grid-template-rows:1fr auto;grid-template-areas:"m b" "m g";gap:0 20px;padding:14px}',
    '.kf-cards--one .kf-media{align-self:center;border-radius:10px}',
    '.kf-cards--one .kf-cbody{padding:4px 0 0}',
    '.kf-cards--one .kf-go{margin:0}',
    '.kf-more{margin:18px 0 0;font-size:14px;line-height:1.6;color:#B4BCD3}',
    '.kf-more a{color:#D9A94E;font-weight:600;text-decoration:underline;text-decoration-color:rgba(217,169,78,.4);text-underline-offset:3px}',
    '.kf-note{margin:12px 0 0;font-size:13px;line-height:1.55;color:#7581A6}',
    '.kf-sr{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}',
    '@media(hover:hover){',
      '.kf-x:hover{background:rgba(255,255,255,.07);color:#fff}',
      '.kf-opt:hover{border-color:rgba(217,169,78,.55);background:rgba(255,255,255,.06)}',
      '.kf-opt:hover .kf-dot{border-color:#D9A94E}',
      '.kf-opt:hover .kf-chev{color:#D9A94E;transform:translateX(2px)}',
      '.kf-back:hover,.kf-again:hover{color:#fff;background:rgba(255,255,255,.06)}',
      '.kf-card:hover .kf-media img{transform:scale(1.03)}',
      '.kf-go:hover{box-shadow:inset 0 0 0 1px #D9A94E;color:#fff}',
      '.kf-card--main .kf-go:hover{background:#D4A040;box-shadow:none}',
      '.kf-more a:hover{color:#fff}',
    '}',
    '@media(min-width:601px) and (max-height:780px){.kf-dlg{padding-top:18px;padding-bottom:18px}.kf-top{margin-bottom:6px}.kf-prog{margin-bottom:18px}.kf-why{margin-bottom:16px}.kf-more{margin-top:14px}}',
    '@media(max-width:600px){',
      '.kf-ov{align-items:flex-end;padding:0}',
      '.kf-dlg{width:100%;max-height:calc(100vh - 12px);max-height:calc(100dvh - 12px);padding:14px 20px calc(18px + env(safe-area-inset-bottom,0px));border-radius:20px 20px 0 0;border-bottom:0;transform:translateY(100%);transition:transform .34s cubic-bezier(.2,.8,.2,1)}',
      '.kf-top{margin-bottom:8px}',
      '.kf-prog{margin-bottom:20px}',
      '.kf-h{font-size:22px;margin-bottom:16px}',
      '.kf-opt{min-height:58px;font-size:16px}',
      '.kf-hint{font-size:12px}',
      '.kf-why{font-size:14.5px}',
      '.kf-cards{grid-template-columns:1fr;gap:12px}',
      '.kf-card,.kf-cards--one .kf-card{display:grid;grid-template-columns:118px minmax(0,1fr);grid-template-rows:auto auto;grid-template-areas:"m b" "g g";padding:12px;gap:0 14px}',
      '.kf-media,.kf-cards--one .kf-media{aspect-ratio:16/9;min-height:0;height:auto;align-self:start;border-radius:9px}',
      '.kf-cbody,.kf-cards--one .kf-cbody{padding:0}',
      '.kf-tag{margin-bottom:4px}',
      '.kf-name{font-size:16px}',
      '.kf-label{display:none}',
      '.kf-price{margin:6px 0 0}',
      '.kf-price b{font-size:17px}',
      '.kf-go,.kf-cards--one .kf-go{margin:12px 0 0;min-height:46px}',
    '}',
    '@media(prefers-reduced-motion:reduce){.kf-ov,.kf-dlg,.kf-fill,.kf-opt,.kf-media img{transition:none!important}.kf-step.kf-in{animation:none}}'
  ].join('');

  var ICON = {
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    chev: '<svg class="kf-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    again: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>'
  };

  var ov, dlg, stepEl, fill, count, back, foot, live, lastTrigger = null, built = false, isOpen = false, closeTimer = 0;
  var answers = {}, idx = 0;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function withSrc(href) {
    var h = href.split('#');
    return h[0] + (h[0].indexOf('?') > -1 ? '&' : '?') + 'src=kursfinder' + (h[1] ? '#' + h[1] : '');
  }
  function reduced() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  function steps() {
    return (!answers.ziel || answers.ziel === 'kampf') ? ['ziel', 'erfahrung', 'stil'] : ['ziel', 'erfahrung'];
  }
  function resultKey() {
    if (answers.ziel === 'kampf') return 'kampf.' + answers.stil + '.' + answers.erfahrung;
    return answers.ziel + '.' + answers.erfahrung;
  }

  function build() {
    if (built) return;
    built = true;
    var st = document.createElement('style');
    st.setAttribute('data-kursfinder', '');
    st.textContent = CSS;
    document.head.appendChild(st);

    ov = el('div', 'kf-ov');
    ov.hidden = true;
    dlg = el('div', 'kf-dlg');
    dlg.setAttribute('role', 'dialog');
    dlg.setAttribute('aria-modal', 'true');
    dlg.setAttribute('aria-labelledby', 'kf-title');
    dlg.innerHTML =
      '<div class="kf-top"><p class="kf-eyebrow" id="kf-title">' + ICON.compass + 'Kursfinder</p>' +
      '<button type="button" class="kf-x" aria-label="Kursfinder schließen">' + ICON.x + '</button></div>' +
      '<div class="kf-prog" aria-hidden="true"><div class="kf-track"><div class="kf-fill"></div></div><span class="kf-count"></span></div>' +
      '<div class="kf-step"></div>' +
      '<div class="kf-foot"><button type="button" class="kf-back">' + ICON.back + 'Zurück</button>' +
      '<p class="kf-hint">Ohne Anmeldung, es wird nichts gespeichert.</p></div>' +
      '<p class="kf-sr" aria-live="polite"></p>';
    ov.appendChild(dlg);
    document.body.appendChild(ov);

    stepEl = dlg.querySelector('.kf-step');
    fill = dlg.querySelector('.kf-fill');
    count = dlg.querySelector('.kf-count');
    back = dlg.querySelector('.kf-back');
    foot = dlg.querySelector('.kf-foot');
    live = dlg.querySelector('.kf-sr[aria-live]');

    dlg.querySelector('.kf-x').addEventListener('click', function () { close(); });
    back.addEventListener('click', function () { if (idx > 0) { idx--; render(); } });
    // Klick auf den abgedunkelten Hintergrund schließt (nur wenn Druck und Loslassen beide außerhalb des Fensters)
    var downOnOv = false;
    ov.addEventListener('mousedown', function (e) { downOnOv = e.target === ov; });
    ov.addEventListener('click', function (e) { if (e.target === ov && downOnOv) close(); downOnOv = false; });
    stepEl.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      var opts = [].slice.call(stepEl.querySelectorAll('.kf-opt'));
      var i = opts.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      opts[(i + (e.key === 'ArrowDown' ? 1 : opts.length - 1)) % opts.length].focus();
    });
  }

  function setProgress(n, total, done) {
    fill.style.width = (done ? 100 : Math.round((n - 1) / total * 100 + 100 / total / 2)) + '%';
    count.textContent = done ? 'Ergebnis' : 'Frage ' + n + ' / ' + total;
  }

  function swap(node) {
    stepEl.textContent = '';
    stepEl.appendChild(node);
    stepEl.classList.remove('kf-in');
    void stepEl.offsetWidth;
    if (!reduced()) stepEl.classList.add('kf-in');
    dlg.scrollTop = 0;
  }

  function render() {
    var list = steps();
    if (idx >= list.length) return renderResult();
    var key = list[idx], q = Q[key];
    setProgress(idx + 1, list.length, false);
    var wrap = el('div');
    var h = el('h2', 'kf-h');
    h.id = 'kf-q';
    h.tabIndex = -1;
    h.appendChild(el('span', 'kf-sr', 'Frage ' + (idx + 1) + ' von ' + list.length + ': '));
    h.appendChild(document.createTextNode(q.title));
    var opts = el('div', 'kf-opts');
    opts.setAttribute('role', 'group');
    opts.setAttribute('aria-labelledby', 'kf-q');
    q.opts.forEach(function (o) {
      var b = el('button', 'kf-opt');
      b.type = 'button';
      b.setAttribute('aria-pressed', answers[key] === o[0] ? 'true' : 'false');
      b.innerHTML = '<span class="kf-dot" aria-hidden="true"></span>';
      b.appendChild(el('span', 'kf-opt-t', o[1]));
      b.insertAdjacentHTML('beforeend', ICON.chev);
      b.addEventListener('click', function () { choose(key, o[0], b); });
      opts.appendChild(b);
    });
    wrap.appendChild(h);
    wrap.appendChild(opts);
    swap(wrap);
    foot.hidden = false;
    back.hidden = idx === 0;
    h.focus({ preventScroll: true });
  }

  var choosing = false;
  function choose(key, value, btn) {
    if (choosing) return;
    choosing = true;
    answers[key] = value;
    if (key === 'ziel' && value !== 'kampf') delete answers.stil;
    [].forEach.call(stepEl.querySelectorAll('.kf-opt'), function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
    setTimeout(function () { choosing = false; idx++; render(); }, reduced() ? 0 : 160);
  }

  function card(key, main) {
    var c = C[key], href = withSrc(c.href);
    var art = el('article', 'kf-card' + (main ? ' kf-card--main' : ''));
    var media = el('a', 'kf-media');
    media.href = href;
    media.tabIndex = -1;
    media.setAttribute('aria-hidden', 'true');
    var img = el('img');
    img.src = c.img;
    img.alt = '';
    img.width = 720; img.height = 405;
    img.decoding = 'async';
    media.appendChild(img);
    var body = el('div', 'kf-cbody');
    body.appendChild(el('p', 'kf-tag', main ? 'Unser Vorschlag' : 'Oder'));
    body.appendChild(el('h3', 'kf-name', c.name));
    body.appendChild(el('p', 'kf-label', c.label));
    var price = el('p', 'kf-price');
    if (c.price) {
      price.appendChild(el('b', '', c.price + NB + '€'));
      price.appendChild(el('span', '', 'inkl. MwSt.'));
    } else {
      price.appendChild(el('b', '', 'Kostenlos'));
    }
    body.appendChild(price);
    var go = el('a', 'kf-go');
    go.href = href;
    go.innerHTML = (c.go || 'Zum Kurs') + ' <span aria-hidden="true">›</span>';
    go.setAttribute('aria-label', (c.go || 'Zum Kurs') + ': ' + c.name);
    art.appendChild(media);
    art.appendChild(body);
    art.appendChild(go);
    return art;
  }

  function renderResult() {
    var r = R[resultKey()];
    if (!r) { idx = 0; return render(); }
    setProgress(0, 1, true);
    var wrap = el('div');
    var h = el('h2', 'kf-h', 'Unser Vorschlag für dich');
    h.tabIndex = -1;
    wrap.appendChild(h);
    wrap.appendChild(el('p', 'kf-why', r.why));
    var cards = el('div', 'kf-cards' + (r.cards.length === 1 ? ' kf-cards--one' : ''));
    r.cards.forEach(function (k, i) { cards.appendChild(card(k, i === 0)); });
    wrap.appendChild(cards);
    if (r.more) {
      var m = el('p', 'kf-more');
      var a = el('a', '', r.more.text);
      a.href = r.more.src ? withSrc(r.more.href) : r.more.href;
      m.appendChild(document.createTextNode(r.more.pre));
      m.appendChild(a);
      m.appendChild(document.createTextNode(r.more.post));
      wrap.appendChild(m);
    }
    if (r.note) wrap.appendChild(el('p', 'kf-note', NOTE));
    var again = el('button', 'kf-again');
    again.type = 'button';
    again.innerHTML = ICON.again + 'Nochmal';
    again.style.marginTop = '16px';
    again.addEventListener('click', function () { answers = {}; idx = 0; render(); });
    wrap.appendChild(again);
    swap(wrap);
    foot.hidden = true;
    live.textContent = 'Unser Vorschlag: ' + r.cards.map(function (k) { return C[k].name; }).join(', oder ') + '.';
    h.focus({ preventScroll: true });
  }

  function focusables() {
    return [].filter.call(dlg.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])'), function (n) {
      return !n.hidden && n.getClientRects().length > 0 && getComputedStyle(n).visibility !== 'hidden' && n.getAttribute('tabindex') !== '-1';
    });
  }

  function onKey(e) {
    if (!isOpen) return;
    if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    var f = focusables();
    if (!f.length) { e.preventDefault(); return; }
    var first = f[0], last = f[f.length - 1], a = document.activeElement;
    if (!dlg.contains(a)) { e.preventDefault(); first.focus(); return; }
    if (e.shiftKey && (a === first || f.indexOf(a) < 0)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
  }
  function onFocusIn(e) {
    if (isOpen && !dlg.contains(e.target)) { var f = focusables(); (f[0] || dlg).focus(); }
  }

  function open(trigger) {
    build();
    clearTimeout(closeTimer);
    lastTrigger = trigger || null;
    answers = {}; idx = 0;
    var de = document.documentElement;
    if (window.innerWidth > de.clientWidth) de.style.scrollbarGutter = 'stable';
    de.classList.add('kf-lock');
    ov.hidden = false;
    isOpen = true;
    render();
    void ov.offsetWidth;
    ov.classList.add('kf-open');
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('focusin', onFocusIn);
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    ov.classList.remove('kf-open');
    document.removeEventListener('keydown', onKey, true);
    document.removeEventListener('focusin', onFocusIn);
    closeTimer = setTimeout(function () {
      ov.hidden = true;
      live.textContent = '';
      var de = document.documentElement;
      de.classList.remove('kf-lock');
      de.style.scrollbarGutter = '';
    }, reduced() ? 0 : 230);
    // Fokus zurück: zum Auslöser, oder – wenn der im zugeklappten Handy-Menü steckt – zum Menü-Button
    var t = lastTrigger;
    if (t && t.closest && t.closest('.hcmm-drawer')) t = document.querySelector('.hcmm-burger');
    if (t && t.focus && t.getClientRects().length) t.focus({ preventScroll: true });
    lastTrigger = null;
  }

  // Alle Links mit «kursfinder=1» öffnen das Fenster (Header, Handy-Menü, Katalog, FAQ)
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest ? e.target.closest('a[href*="kursfinder=1"]') : null;
    if (!a) return;
    e.preventDefault();
    open(a);
  });

  window.hcKursfinder = { open: function () { open(null); }, close: close };

  // kurse.html?kursfinder=1 (Link ohne JS / von außen) oder #kursfinder → Fenster direkt öffnen, URL aufräumen
  function auto() {
    var params;
    try { params = new URLSearchParams(location.search); } catch (err) { return; }
    var byParam = params.get('kursfinder') === '1';
    if (!byParam && location.hash !== '#kursfinder') return;
    if (history.replaceState) {
      params.delete('kursfinder');
      var qs = params.toString();
      history.replaceState(history.state, '', location.pathname + (qs ? '?' + qs : '') + (location.hash === '#kursfinder' ? '' : location.hash));
    }
    open(null);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto);
  else auto();
})();
