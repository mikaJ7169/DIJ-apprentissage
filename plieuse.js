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
    return window.DIJ && window.DIJ.lang === 'en' ? 'en' : 'fr';
  }

  function updateStatus() {
    if (!status) return;
    if (!storageAvailable) {
      status.textContent = currentLang() === 'en'
        ? 'Local storage is unavailable: export your measurements to keep them.'
        : 'Stockage local indisponible : pensez à exporter vos mesures pour les conserver.';
      return;
    }
    var count = inputs.filter(function (input) { return input.value !== ''; }).length;
    if (currentLang() === 'en') {
      status.textContent = count === 0
        ? 'No measurements entered.'
        : count + (count === 1 ? ' measurement entered.' : ' measurements entered.');
    } else {
      status.textContent = count === 0
        ? 'Aucune mesure renseignée.'
        : count + (count === 1 ? ' mesure renseignée.' : ' mesures renseignées.');
    }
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
    var rows = [['Épaisseur (mm)', 'Angle intérieur visé (°)', 'Réglage', 'Angle mesuré (°)']];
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
