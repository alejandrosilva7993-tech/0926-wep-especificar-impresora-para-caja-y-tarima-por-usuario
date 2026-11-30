/* Etiqueta de impresión — Impresoras por usuario
   Prototipo de la HU: especificar impresora para caja y tarima por usuario. */

(function () {
  'use strict';

  /* Impresoras configuradas en el microservicio de impresión (mock). */
  var PRINTERS = [
    { id: 'ZEBRA-CEDIS-01', nombre: 'ZEBRA-CEDIS-01' },
    { id: 'ZEBRA-CEDIS-02', nombre: 'ZEBRA-CEDIS-02' },
    { id: 'ZEBRA-CEDIS-03', nombre: 'ZEBRA-CEDIS-03' },
    { id: 'ZEBRA-CEDIS-04', nombre: 'ZEBRA-CEDIS-04' },
    { id: 'HONEYWELL-PM45-01', nombre: 'HONEYWELL-PM45-01' },
    { id: 'HONEYWELL-PM45-02', nombre: 'HONEYWELL-PM45-02' }
  ];

  /* Usuario y almacén llegan precargados de la sesión WEP. */
  var SESSION = {
    usuario: 'jperez — Juan Pérez',
    almacen: 'CEDIS Puebla'
  };

  function $(id) { return document.getElementById(id); }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---------------------------------------------------------------------------
     Listado de impresoras
  --------------------------------------------------------------------------- */

  function buildOptions(selectedId) {
    var html = '<option value="">Selecciona una impresora</option>';

    PRINTERS.forEach(function (printer) {
      html +=
        '<option value="' + escapeHtml(printer.id) + '"' +
        (printer.id === selectedId ? ' selected' : '') +
        '>' + escapeHtml(printer.nombre) + '</option>';
    });

    return html;
  }

  function refreshPrinterSelect() {
    var select = $('impresoraEtiquetas');
    select.innerHTML = buildOptions(select.value);
    setFieldError('impresoraEtiquetas', '');
    updateSaveButton();
  }

  function updateSaveButton() {
    $('btnSave').disabled = !$('impresoraEtiquetas').value;
  }

  /* ---------------------------------------------------------------------------
     Validación
  --------------------------------------------------------------------------- */

  function setFieldError(id, message) {
    var field = $('field-' + id);
    var error = $(id + '-error');

    if (field) field.classList.toggle('is-invalid', Boolean(message));
    if (error) {
      error.hidden = !message;
      error.textContent = message || '';
    }
  }

  function init() {
    $('usuario').value = SESSION.usuario;
    $('almacen').value = SESSION.almacen;

    refreshPrinterSelect();

    $('impresoraEtiquetas').addEventListener('change', function () {
      setFieldError('impresoraEtiquetas', '');
      updateSaveButton();
    });

    $('labelConfigForm').addEventListener('submit', function (event) {
      event.preventDefault();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
