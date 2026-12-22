(function () {
  'use strict';

  var table = document.getElementById('inventaire-gabarits');
  if (!table) return;

  var controls = document.getElementById('controles-gabarits');
  var search = document.getElementById('recherche-gabarit');
  var brand = document.getElementById('filtre-marque');
  var countElement = document.getElementById('compteur-gabarits');
  var empty = document.getElementById('aucun-gabarit');
  var rows = Array.prototype.slice.call(table.querySelectorAll('tbody tr'));

  function normalize(value) {
    var normalized = value.toLowerCase();
    if (normalized.normalize) normalized = normalized.normalize('NFD');
    return normalized.replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();
  }

  var entries = rows.map(function (row) {
    var reference = row.querySelector('.ref').textContent.trim();
    return {
      row: row,
      brand: reference.split(' ')[0],
      text: normalize(row.textContent)
    };
  });

  function currentLang() {
    return window.DIJ && window.DIJ.lang === 'en' ? 'en' : 'fr';
  }

  function updateCount(visible) {
    if (!countElement) return;
    if (currentLang() === 'en') {
      countElement.textContent = visible + (visible === 1 ? ' template shown' : ' templates shown');
    } else {
      countElement.textContent = visible + (visible === 1 ? ' gabarit affiché' : ' gabarits affichés');
    }
  }

  function applyFilters() {
    var selectedBrand = brand ? brand.value : 'TOUS';
    var terms = normalize(search ? search.value : '').split(' ').filter(Boolean);
    var visible = 0;

    entries.forEach(function (entry) {
      var brandMatches = selectedBrand === 'TOUS' || entry.brand === selectedBrand;
      var searchMatches = terms.every(function (term) { return entry.text.indexOf(term) !== -1; });
      var matches = brandMatches && searchMatches;
      entry.row.hidden = !matches;
      if (matches) visible += 1;
    });

    updateCount(visible);
    if (empty) empty.hidden = visible !== 0;
  }

  if (controls) controls.hidden = false;
  if (search) search.addEventListener('input', applyFilters);
  if (brand) brand.addEventListener('change', applyFilters);

  var previousUpdate = window.DIJ_UPDATE_UI;
  window.DIJ_UPDATE_UI = function () {
    if (previousUpdate) previousUpdate();
    applyFilters();
  };
  applyFilters();
})();
