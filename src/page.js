/* Page-only behaviour. The engine is untouched; this reads its --sc-p. */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(pointer: fine)').matches;
  var loft = document.getElementById('loft');
  var mirror = document.getElementById('mirror');
  var mstage = mirror.querySelector('[data-sc-stage]');
  var mx = 0, my = 0, tx = 0, ty = 0;

  if (fine && !reduce) {
    addEventListener('pointermove', function (e) {
      tx = e.clientX / innerWidth * 2 - 1;
      ty = e.clientY / innerHeight * 2 - 1;
    }, { passive: true });
  }

  function smooth(a, b, x) { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }

  /* The mirror: a reflection the size of a hand mirror grows into the whole
     room. Radius, collage zoom and label visibility all come from act progress. */
  var glass = mstage.querySelector('.glass'), collage = mstage.querySelector('.collage'), rim = mstage.querySelector('.rim');
  var D = 0;
  function drawMirror() {
    var p = parseFloat(mirror.style.getPropertyValue('--sc-p')) || 0;
    var vw = innerWidth, vh = innerHeight;
    var e = reduce ? 1 : smooth(0.08, 0.62, p);
    var r0 = Math.min(vw, vh) * 0.19;
    var r1 = Math.hypot(vw, vh) / 2 + 60;
    if (D !== Math.ceil(r1 * 2)) { D = Math.ceil(r1 * 2); mstage.style.setProperty('--D', D + 'px'); }
    var r = r0 + (r1 - r0) * e;
    var s = r / (D / 2);
    var z0 = vw < 860 ? 1.1 : 1.22, z = z0 - (z0 - 1) * e;
    glass.style.transform = 'scale(' + s.toFixed(5) + ')';
    collage.style.transform = 'scale(' + (z / s).toFixed(5) + ') translate3d(' + (-mx * 22 / z).toFixed(2) + 'px,' + (-my * 14 / z).toFixed(2) + 'px,0)';
    rim.style.transform = 'translate3d(' + (mx * 6).toFixed(2) + 'px,' + (my * 4).toFixed(2) + 'px,0) scale(' + (r * 2.3 / 1024).toFixed(5) + ')';
    mstage.style.setProperty('--rimo', (1 - smooth(0.7, 1, e)).toFixed(3));
    mstage.style.setProperty('--lab', smooth(0.62, 0.72, reduce ? 1 : p).toFixed(3));
  }

  var last = '';
  function frame() {
    mx += (tx - mx) * 0.08; my += (ty - my) * 0.08;
    var mr = mirror.getBoundingClientRect();
    var near = mr.top < innerHeight * 2 && mr.bottom > -innerHeight;
    var key = (near ? 'n' : 'f') + mx.toFixed(3) + my.toFixed(3) + mirror.style.getPropertyValue('--sc-p') + innerWidth + 'x' + innerHeight;
    if (key !== last) {
      last = key;
      loft.style.setProperty('--mx', mx.toFixed(4));
      if (near) drawMirror();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* Appointment card: mark the step the visitor is on. */
  var links = Array.prototype.slice.call(document.querySelectorAll('.card a'));
  var ids = links.map(function (a) { return a.getAttribute('href').slice(1); });
  function mark() {
    var y = innerHeight * 0.5, cur = ids[0];
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= y) cur = id;
    });
    links.forEach(function (a, i) { a.setAttribute('aria-current', ids[i] === cur ? 'true' : 'false'); });
    var mid = document.elementFromPoint(40, innerHeight / 2);
    document.body.classList.toggle('on-paper', !!(mid && mid.closest('.paper')));
  }
  var queued = false;
  addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(function () { queued = false; mark(); }); } }, { passive: true });
  mark();
})();
