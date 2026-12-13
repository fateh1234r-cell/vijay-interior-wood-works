// Reveals, form to WhatsApp, footer year. No dependencies.
(function () {
  var cfg = window.SITE_CONFIG || {};
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  var form = document.querySelector('.lead-form');
  if (form) form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var f = form.elements, err = form.querySelector('.form-error');
    var name = f.name.value.trim(), phone = f.phone.value.trim();
    if (!name || !phone) { err.hidden = false; (name ? f.phone : f.name).focus(); return; }
    err.hidden = true;
    var lines = ['Hi ' + cfg.short + ', I would like a quote.', '', 'Name: ' + name, 'Phone: ' + phone];
    if (f.area.value.trim()) lines.push('Area: ' + f.area.value.trim());
    lines.push('Need: ' + f.job.value);
    if (f.details.value.trim()) lines.push('Details: ' + f.details.value.trim());
    window.open('https://wa.me/' + cfg.whatsapp + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });
})();
