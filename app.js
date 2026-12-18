/* DIJ-apprentissage — comportements mobile-first
   - header + barre de progression
   - accordéon exclusif (une seule étape ouverte)
   - sommaire des étapes (pastilles + bottom sheet)
   - navigation étape suivante / précédente
   - service worker (hors-ligne)
*/
(function () {
  'use strict';

  /* ---------- Header + progression ---------- */
  var header = document.querySelector('.topbar');
  var bar = document.querySelector('.reading-progress');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
    if (bar) {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      bar.style.width = max > 0 ? (window.scrollY / max * 100) + '%' : '0%';
    }
    spy();
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Étapes ---------- */
  var steps = Array.prototype.slice.call(document.querySelectorAll('details.step'));
  if (!steps.length) { onScroll(); registerSW(); return; }

  var chips = Array.prototype.slice.call(document.querySelectorAll('.toc-chip'));
  var sheet = document.getElementById('toc-sheet');
  var sheetLinks = sheet ? Array.prototype.slice.call(sheet.querySelectorAll('a[data-step]')) : [];
  var bbNext = document.querySelector('.bottombar .bb-next');
  var bbLabel = bbNext ? bbNext.querySelector('.bb-next-label') : null;
  var bbCount = bbNext ? bbNext.querySelector('.bb-step') : null;
  var current = 0;

  function openStep(i, scroll) {
    if (i < 0 || i >= steps.length) return;
    steps.forEach(function (d, k) { if (k !== i) d.open = false; });
    steps[i].open = true;
    current = i;
    updateUI();
    if (scroll !== false) {
      steps[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function nextStep() {
    if (current < steps.length - 1) openStep(current + 1);
    else window.location.href = sheetHome();
  }

  function sheetHome() {
    var a = document.querySelector('.back-top');
    return a ? a.getAttribute('href') : 'index.html';
  }

  function updateUI() {
    chips.forEach(function (c, k) {
      c.classList.toggle('active', k === current);
      c.classList.toggle('done', k < current);
      c.setAttribute('aria-current', k === current ? 'step' : 'false');
    });
    sheetLinks.forEach(function (a, k) {
      a.classList.toggle('active', k === current);
      var st = a.querySelector('.state');
      if (st) st.textContent = k === current ? 'en cours' : (k < current ? 'vu' : '');
    });
    if (bbNext) {
      var last = current >= steps.length - 1;
      if (bbLabel) bbLabel.textContent = last ? 'Revenir à l’accueil' : 'Étape suivante';
      if (bbCount) bbCount.textContent = 'Étape ' + (current + 1) + ' / ' + steps.length;
    }
    // nav prev/next dans chaque étape
    steps.forEach(function (d, k) {
      var nav = d.querySelector('.step-nav');
      if (!nav) return;
      var prev = nav.querySelector('.prev');
      var next = nav.querySelector('.next');
      if (prev) {
        prev.style.visibility = k === 0 ? 'hidden' : 'visible';
        prev.onclick = function (e) { e.preventDefault(); openStep(k - 1); };
      }
      if (next) {
        var isLast = k === steps.length - 1;
        next.textContent = isLast ? 'Revenir à l’accueil' : 'Étape suivante';
        next.onclick = function (e) {
          e.preventDefault();
          if (isLast) window.location.href = sheetHome();
          else openStep(k + 1);
        };
      }
    });
  }

  // Accordéon exclusif : ouvrir une étape ferme les autres
  steps.forEach(function (d, k) {
    d.addEventListener('toggle', function () {
      if (d.open) {
        steps.forEach(function (o, j) { if (j !== k) o.open = false; });
        current = k;
        updateUI();
      }
    });
  });

  // Pastilles du sommaire
  chips.forEach(function (c, k) {
    c.addEventListener('click', function (e) {
      e.preventDefault();
      openStep(k);
    });
  });

  // Bottom sheet
  if (sheet) {
    var openBtn = document.querySelector('.bottombar .bb-toc');
    var closeBtn = sheet.querySelector('.sheet-close');
    if (openBtn) openBtn.addEventListener('click', function () {
      if (sheet.showModal) sheet.showModal(); else sheet.setAttribute('open', '');
    });
    if (closeBtn) closeBtn.addEventListener('click', function () { sheet.close ? sheet.close() : sheet.removeAttribute('open'); });
    sheet.addEventListener('click', function (e) {
      if (e.target === sheet) { sheet.close ? sheet.close() : sheet.removeAttribute('open'); }
    });
    sheetLinks.forEach(function (a, k) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        sheet.close ? sheet.close() : sheet.removeAttribute('open');
        openStep(k);
      });
    });
  }

  // Bouton "suivant" de la bottom bar
  if (bbNext) bbNext.addEventListener('click', nextStep);

  /* ---------- Scrollspy ---------- */
  function spy() {
    if (!steps.length) return;
    var pos = window.scrollY + (header ? header.offsetHeight : 0) + 120;
    var idx = 0;
    steps.forEach(function (d, k) { if (d.offsetTop <= pos) idx = k; });
    if (idx !== current) { current = idx; updateUI(); }
  }

  /* ---------- Hash initial (#etape-3) ---------- */
  var m = (location.hash || '').match(/etape-(\d+)/);
  if (m) {
    var i = Math.min(steps.length - 1, Math.max(0, parseInt(m[1], 10) - 1));
    steps.forEach(function (d, k) { d.open = k === i; });
    current = i;
  }

  updateUI();
  onScroll();

  /* ---------- Service worker (hors-ligne) ---------- */
  function registerSW() {
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      var manifestHref = (document.querySelector('link[rel="manifest"]') || {}).getAttribute
        ? document.querySelector('link[rel="manifest"]').getAttribute('href') : 'manifest.webmanifest';
      var swUrl = manifestHref.replace('manifest.webmanifest', 'sw.js');
      navigator.serviceWorker.register(swUrl).catch(function () { /* mode hors-ligne indisponible */ });
    }
  }
  registerSW();
})();
