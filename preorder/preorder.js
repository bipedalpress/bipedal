(function () {
  'use strict';
  var app = document.getElementById('preorder-app');
  if (!app) return;
  var panels = app.querySelectorAll('.po-panel');
  var tabs = app.querySelectorAll('.po-step-tab');
  var radios = app.querySelectorAll('input[name="edition"]');
  var status = app.querySelector('[data-status]');

  function money(n) { var c = Math.round(n * 100); return '$' + (c % 100 ? (c / 100).toFixed(2) : String(c / 100)); }
  function selected() { var r = app.querySelector('input[name="edition"]:checked'); return r; }
  function byValue(v) { for (var i = 0; i < radios.length; i++) if (radios[i].value === v) return radios[i]; return null; }
  function ready(r) { return r && r.getAttribute('data-link') && r.getAttribute('data-link') !== '#'; }

  function show(step) {
    for (var i = 0; i < panels.length; i++) panels[i].hidden = panels[i].getAttribute('data-step') !== String(step);
    for (var j = 0; j < tabs.length; j++) {
      var n = Number(tabs[j].getAttribute('data-tab'));
      tabs[j].classList.toggle('is-current', n === step);
      tabs[j].classList.toggle('is-done', n < step);
    }
    var h = app.querySelector('.po-panel[data-step="' + step + '"] h2');
    if (h) h.focus();
    status.textContent = 'Step ' + step + ' of 3';
  }

  function fill() {
    var r = selected();
    var price = Number(r.getAttribute('data-price'));
    app.querySelector('[data-sel-name]').textContent = r.getAttribute('data-name');
    var selPrice = app.querySelector('[data-sel-price]');
    selPrice.textContent = '';
    var was = Number(r.getAttribute('data-was'));
    if (was) { var st = document.createElement('s'); st.className = 'po-was'; st.textContent = money(was); selPrice.appendChild(st); selPrice.appendChild(document.createTextNode(' ')); }
    selPrice.appendChild(document.createTextNode(isNaN(price) || !r.getAttribute('data-price') ? 'Price in checkout' : money(price)));
    var kind = r.getAttribute('data-ebook');
    app.querySelector('[data-row-ebook]').hidden = (kind === 'no');
    app.querySelector('[data-delivery]').textContent = kind === 'only'
      ? 'Digital only. No shipping.'
      : 'Hardback ships from Hickory, NC on January 26, 2027. U.S. addresses only.';
    var bundle = byValue('bundle');
    var up = app.querySelector('[data-upsell]');
    if (kind === 'no' && ready(bundle)) {
      app.querySelector('[data-upsell-diff]').textContent = money(Number(bundle.getAttribute('data-price')) - price);
      up.hidden = false;
    } else { up.hidden = true; }
  }

  app.addEventListener('click', function (e) {
    var t = e.target.closest('button');
    if (!t) return;
    if (t.hasAttribute('data-next')) { fill(); show(2); }
    else if (t.hasAttribute('data-back')) { show(1); }
    else if (t.hasAttribute('data-add-ebook')) { byValue('bundle').checked = true; fill(); status.textContent = 'Ebook added.'; }
    else if (t.hasAttribute('data-checkout')) {
      var r = selected();
      if (ready(r)) { show(3); window.location.href = r.getAttribute('data-link'); }
    }
  });

  for (var i = 0; i < radios.length; i++) if (!ready(radios[i])) { radios[i].disabled = true; var d = radios[i].parentNode.querySelector('.po-desc'); if (d) d.textContent += ' Available soon.'; }
  if (!ready(selected())) { var first = app.querySelector('input[name="edition"]:not(:disabled)'); if (first) first.checked = true; }
})();
