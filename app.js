/* DIJ-apprentissage — comportements mobile-first
   - header + barre de progression
   - accordéon exclusif (une seule étape ouverte)
   - sommaire des étapes (pastilles en haut de page)
   - bottom bar : « Postes » + « Étape suivante — Étape X / N »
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
  var tocLabel = document.querySelector('.toc-label');
  var bbHome = document.querySelector('.bottombar .bb-home');
  var bbNext = document.querySelector('.bottombar .bb-next');
  var bbLabel = bbNext ? bbNext.querySelector('.bb-next-label') : null;
  var bbCount = bbNext ? bbNext.querySelector('.bb-step') : null;
  var current = 0;
  var hashLock = false;

  function openStep(i, scroll) {
    if (i < 0 || i >= steps.length) return;
    hashLock = false;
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
    else window.location.href = homeUrl();
  }

  function homeUrl() {
    var a = document.querySelector('.bottombar .bb-home');
    return a ? a.getAttribute('href') : '../index.html';
  }

  function stepTitle(i) {
    var title = steps[i].querySelector('.step-title');
    return title ? title.textContent : '';
  }

  function updateUI() {
    var en = window.DIJ && window.DIJ.lang === 'en';
    var count = (en ? 'Step ' : 'Étape ') + (current + 1) + ' / ' + steps.length;
    chips.forEach(function (c, k) {
      c.classList.toggle('active', k === current);
      c.classList.toggle('done', k < current);
      c.setAttribute('aria-label', (k + 1) + ' ' + stepTitle(k));
      if (k === current) c.setAttribute('aria-current', 'step');
      else c.removeAttribute('aria-current');
    });
    if (tocLabel) tocLabel.textContent = count + ' — ' + stepTitle(current);
    if (bbHome) bbHome.setAttribute('aria-label', en ? 'Stations — choose another station' : 'Postes — choisir un autre poste');
    if (bbNext) {
      var last = current >= steps.length - 1;
      var label = last ? (en ? 'Home' : 'Accueil') : (en ? 'Next step' : 'Étape suivante');
      if (bbLabel) bbLabel.textContent = label;
      if (bbCount) bbCount.textContent = count;
      bbNext.setAttribute('aria-label', label + ' — ' + count);
    }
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
      hashLock = false;
      openStep(k);
    });
  });

  steps.forEach(function (d) {
    var summary = d.querySelector('summary');
    if (summary) summary.addEventListener('click', function () { hashLock = false; });
  });

  // Bouton "suivant" de la bottom bar
  if (bbNext) bbNext.addEventListener('click', nextStep);

  /* ---------- Scrollspy ---------- */
  function spy() {
    if (!steps.length || hashLock) return;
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
    hashLock = true;
  }

  updateUI();
  window.DIJ_UPDATE_UI = updateUI;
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
