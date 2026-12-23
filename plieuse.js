(function () {
  'use strict';

  var inputs = Array.prototype.slice.call(document.querySelectorAll('[data-mesure-pliage]'));
  if (!inputs.length) return;

  var exportButton = document.getElementById('exporter-mesures');
  var status = document.getElementById('statut-mesures');
  var storageKey = 'dij-plieuse-mesures-v1';
  var values = {};
  var storageAvailable = true;

  try {
    var saved = JSON.parse(window.localStorage.getItem(storageKey) || '{}');
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) values = saved;
  } catch (e) {
    storageAvailable = false;
  }

  function currentLang() {
    var lang = window.DIJ && window.DIJ.lang;
    return /^(fr|en|es)$/.test(lang) ? lang : 'fr';
  }

  function updateStatus() {
    if (!status) return;
    var lang = currentLang();
    if (!storageAvailable) {
      var unavailable = {
        fr: 'Stockage local indisponible : pensez à exporter vos mesures pour les conserver.',
        en: 'Local storage is unavailable: export your measurements to keep them.',
        es: 'Almacenamiento local no disponible: exporta tus medidas para conservarlas.'
      };
      status.textContent = unavailable[lang];
      return;
    }
    var count = inputs.filter(function (input) { return input.value !== ''; }).length;
    var messages = {
      fr: { zero: 'Aucune mesure renseignée.', one: ' mesure renseignée.', many: ' mesures renseignées.' },
      en: { zero: 'No measurements entered.', one: ' measurement entered.', many: ' measurements entered.' },
      es: { zero: 'No se ha introducido ninguna medida.', one: ' medida introducida.', many: ' medidas introducidas.' }
    };
    var copy = messages[lang];
    status.textContent = count === 0 ? copy.zero : count + (count === 1 ? copy.one : copy.many);
  }

  inputs.forEach(function (input) {
    var key = input.getAttribute('data-mesure-pliage');
    if (Object.prototype.hasOwnProperty.call(values, key) && values[key] != null) {
      input.value = values[key];
    }
    input.addEventListener('input', function () {
      values[key] = input.value;
      if (storageAvailable) {
        try {
          window.localStorage.setItem(storageKey, JSON.stringify(values));
        } catch (e) {
          storageAvailable = false;
        }
      }
      updateStatus();
    });
  });

  function csvCell(value) {
    return '"' + String(value == null ? '' : value).replace(/"/g, '""') + '"';
  }

  function exportMeasurements() {
    var headers = {
      fr: ['Épaisseur (mm)', 'Angle intérieur visé (°)', 'Réglage', 'Angle mesuré (°)'],
      en: ['Thickness (mm)', 'Target inside angle (°)', 'Setting', 'Measured angle (°)'],
      es: ['Espesor (mm)', 'Ángulo interior objetivo (°)', 'Ajuste', 'Ángulo medido (°)']
    };
    var rows = [headers[currentLang()]];
    inputs.forEach(function (input) {
      var row = input.closest('tr');
      rows.push([
        input.getAttribute('data-epaisseur'),
        input.getAttribute('data-angle'),
        row ? row.getAttribute('data-reglage') : '',
        input.value
      ]);
    });
    var csv = '\ufeff' + rows.map(function (row) {
      return row.map(csvCell).join(';');
    }).join('\r\n');
    var blob = new window.Blob([csv], { type: 'text/csv;charset=utf-8' });
    var url = window.URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = 'mesures-pliage-plieuse.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () { window.URL.revokeObjectURL(url); }, 0);
  }

  if (exportButton) exportButton.addEventListener('click', exportMeasurements);

  var previousUpdate = window.DIJ_UPDATE_UI;
  window.DIJ_UPDATE_UI = function () {
    if (previousUpdate) previousUpdate();
    updateStatus();
  };
  updateStatus();
})();
