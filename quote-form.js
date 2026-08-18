(function () {
  'use strict';

  function captureUtm() {
    var params = new URLSearchParams(window.location.search);
    var source = params.get('utm_source');
    if (source) {
      try { sessionStorage.setItem('utm_source', source); } catch (e) {}
    }
    return source || (function () {
      try { return sessionStorage.getItem('utm_source') || ''; } catch (e) { return ''; }
    })();
  }

  function setStatus(statusEl, message, type) {
    statusEl.textContent = message;
    statusEl.className = 'form-status is-visible ' + (type === 'success' ? 'is-success' : 'is-error');
  }

  function initForm(form) {
    var utmInput = form.querySelector('input[name="utm_source"]');
    if (utmInput) utmInput.value = captureUtm();

    var statusEl = form.querySelector('.form-status');
    var submitBtn = form.querySelector('.btn-submit');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var formData = new FormData(form);
      var payload = {};
      formData.forEach(function (value, key) { payload[key] = value; });

      submitBtn.disabled = true;
      var originalLabel = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      if (statusEl) statusEl.className = 'form-status';

      fetch('/api/submit-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
        .then(function (response) {
          return response.json().then(function (data) { return { ok: response.ok, data: data }; });
        })
        .then(function (result) {
          if (result.ok && result.data.ok) {
            if (statusEl) setStatus(statusEl, 'Thank you! We received your request and will respond the next business day.', 'success');
            form.reset();
          } else {
            if (statusEl) setStatus(statusEl, (result.data && result.data.error) || 'Something went wrong. Please call us at (866) 958-8773.', 'error');
          }
        })
        .catch(function () {
          if (statusEl) setStatus(statusEl, 'Something went wrong. Please call us at (866) 958-8773.', 'error');
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    captureUtm();
    document.querySelectorAll('form.quote-form').forEach(initForm);
  });
})();
