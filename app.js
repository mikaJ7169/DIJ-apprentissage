/* DIJ-apprentissage — comportements mobile-first
   - header + barre de progression
   - accordéon exclusif (une seule étape ouverte)
   - bottom bar : « Autre poste » + « Étape suivante — Étape X / N »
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
  setupInstallPrompt();

  /* ---------- Étapes ---------- */
  var steps = Array.prototype.slice.call(document.querySelectorAll('details.step'));
  if (!steps.length) { onScroll(); registerSW(); return; }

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

  function updateUI() {
    if (bbNext) {
      var last = current >= steps.length - 1;
      var lang = window.DIJ && /^(fr|en|es)$/.test(window.DIJ.lang) ? window.DIJ.lang : 'fr';
      var messages = {
        fr: { home: 'Revenir à l’accueil', next: 'Étape suivante', step: 'Étape ' },
        en: { home: 'Back to home', next: 'Next step', step: 'Step ' },
        es: { home: 'Volver al inicio', next: 'Paso siguiente', step: 'Paso ' }
      };
      var copy = messages[lang];
      var label = last ? copy.home : copy.next;
      var count = copy.step + (current + 1) + ' / ' + steps.length;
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

  function setupInstallPrompt() {
    var button = document.getElementById('install-app');
    var status = document.getElementById('install-status');
    if (!button) return;
    var deferredPrompt = null;
    var installed = false;
    var standalone = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;
    if (standalone || window.navigator.standalone === true) {
      button.hidden = true;
      return;
    }
    window.addEventListener('beforeinstallprompt', function (event) {
      if (installed) return;
      event.preventDefault();
      deferredPrompt = event;
      button.hidden = false;
      if (status) status.hidden = true;
    });
    button.addEventListener('click', function () {
      if (!deferredPrompt) return;
      var promptEvent = deferredPrompt;
      deferredPrompt = null;
      button.disabled = true;
      function restoreButton() {
        deferredPrompt = promptEvent;
        button.disabled = false;
        button.hidden = false;
      }
      try {
        promptEvent.prompt();
        promptEvent.userChoice.then(function () {
          button.disabled = false;
          button.hidden = true;
        }).catch(restoreButton);
      } catch (error) {
        restoreButton();
      }
    });
    window.addEventListener('appinstalled', function () {
      installed = true;
      deferredPrompt = null;
      button.disabled = false;
      button.hidden = true;
      if (status) status.hidden = false;
    });
  }

  /* ---------- Service worker (hors-ligne) ---------- */
  function registerSW() {
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      var manifestHref = (document.querySelector('link[rel="manifest"]') || {}).getAttribute
        ? document.querySelector('link[rel="manifest"]').getAttribute('href') : 'manifest.webmanifest';
      var swUrl = manifestHref.replace(/manifest(?:-[a-z]{2})?\.webmanifest$/, 'sw.js');
      navigator.serviceWorker.register(swUrl).catch(function () { /* mode hors-ligne indisponible */ });
    }
  }
  registerSW();
})();
