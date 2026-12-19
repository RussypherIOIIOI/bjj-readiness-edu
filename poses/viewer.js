// 3D step viewer for posed cards. One shared WebGL renderer draws into each card's own canvas.
var V3R = null, V3B = {};
function v3renderer() {
  if (V3R !== null) return V3R;
  try { V3R = window.THREE ? Pose3D.Renderer(THREE) : false; } catch (e) { V3R = false; }
  return V3R;
}
function v3steps(id) {
  if (V3B[id]) return V3B[id];
  return (V3B[id] = Pose3D.stepViews(Pose3D.build(POSES[id])));
}
function v3HTML(id, t) {
  return '<figure class="v3d" data-v3="' + id + '"><div class="v3wrap"><canvas aria-label="3D view of ' + esc(t.n) + ', one frame per step" role="img"></canvas><div class="v3step" aria-hidden="true"></div>' +
    '<div class="v3msg" hidden>The 3D view needs WebGL, which this browser has turned off. The steps below still apply.</div></div>' +
    '<figcaption><button class="play" type="button">Play</button><button class="stepb" type="button" data-d="-1" aria-label="Previous step">Back</button><button class="stepb" type="button" data-d="1" aria-label="Next step">Next</button><span class="v3k"><i class="sw y"></i>You ' + (POSES[id].steps[0].P ? '<i class="sw o"></i>Partner ' : '') + '<i class="sw h"></i>Your hands <i class="sw f"></i>Your feet <i class="sw g"></i>Moves&nbsp;now</span><button class="v3reset" type="button">Reset view</button></figcaption>' +
    '<p class="v3tip">Drag the picture to turn it. Tap a step to jump to it. A dashed label means that hand or foot is behind something.</p></figure>';
}
// Highlight step k in the list and show its number and keyword on the picture.
function v3mark(card, k) {
  mark(card, k);
  var f = card.querySelector('.v3d'), lab = f && f.querySelector('.v3step'), t = POSES[card.dataset.id];
  if (!lab || !t) return;
  var n = t.s ? t.s.length : v3steps(card.dataset.id).length, word = t.s && t.s[k] ? String(t.s[k]).split(':')[0] : '';
  lab.textContent = 'Step ' + (k + 1) + ' of ' + n + (word ? ' · ' + word : '');
}
function v3draw(card) {
  var f = card.querySelector('.v3d'); if (!f) return;
  var R = v3renderer(), c = f.querySelector('canvas');
  if (!R) { // say why: the three.js library did not download (offline, blocked), or the browser has no WebGL
    var m = f.querySelector('.v3msg'); c.hidden = true; m.hidden = false;
    if (typeof THREE === 'undefined') m.textContent = 'The 3D view could not load its drawing library (three.js comes from the internet the first time). Connect and reload the page. The steps below still apply.';
    return; }
  var S = v3steps(card.dataset.id), s = f._s || (f._s = { k: 0, t: 0, az: 0, el: 0 });
  var a = S[s.k], b = S[Math.min(s.k + 1, S.length - 1)], t = s.t;
  if (a.textOnly || (t > 0 && b.textOnly)) return v3words(f, c, (a.textOnly ? s.k : s.k + 1) + 1);
  var fd = t > 0 ? Pose3D.mix(a.fd, b.fd, t) : a.fd;
  var L = function (x, y) { return x + (y - x) * t; };
  var cam = { az: L(a.cam.az, a.cam.az + ((b.cam.az - a.cam.az) % 360 + 540) % 360 - 180) + s.az, el: Math.max(4, Math.min(86, L(a.cam.el, b.cam.el) + s.el)), dist: L(a.cam.dist, b.cam.dist),
    at: [L(a.cam.at[0], b.cam.at[0]), L(a.cam.at[1], b.cam.at[1]), L(a.cam.at[2], b.cam.at[2])] };
  var dpr = Math.min(2, window.devicePixelRatio || 1), w = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr);
  if (!w || !h) return;
  if (c.width !== w) c.width = w; if (c.height !== h) c.height = h;
  // the close-up inset only where a step asks for it (cam.inset)
  R.render(c.getContext('2d'), w, h, fd, cam, { scale: dpr, inset: !!((t > 0.5 ? b : a).cam && (t > 0.5 ? b : a).cam.inset), insetLeft: !!((t > 0.5 ? b : a).cam && (t > 0.5 ? b : a).cam.insetLeft) });
}
// A step the figures cannot show clearly (textOnly) gets a plain panel instead of an approximate picture.
function v3words(f, c, n) {
  var dpr = Math.min(2, window.devicePixelRatio || 1), w = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr);
  if (!w || !h) return;
  if (c.width !== w) c.width = w; if (c.height !== h) c.height = h;
  var x = c.getContext('2d'), col = getComputedStyle(f).color || '#222';
  x.clearRect(0, 0, w, h); x.fillStyle = col; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = '700 ' + Math.round(20 * dpr) + 'px system-ui, sans-serif'; x.fillText('Step ' + n + ': follow the words', w / 2, h / 2 - 16 * dpr);
  x.font = Math.round(15 * dpr) + 'px system-ui, sans-serif'; x.fillText('The 3D figures cannot show this step clearly.', w / 2, h / 2 + 14 * dpr);
}
function v3go(card, k) {
  var f = card.querySelector('.v3d'), s = f._s || (f._s = { k: 0, t: 0, az: 0, el: 0 });
  f._tok = (f._tok || 0) + 1; f._playing = false; f.querySelector('.play').textContent = 'Play';
  s.k = k; s.t = 0; v3mark(card, k); v3draw(card);
}
function v3play(card) {
  var f = card.querySelector('.v3d'), btn = f.querySelector('.play'), n = v3steps(card.dataset.id).length;
  var s = f._s || (f._s = { k: 0, t: 0, az: 0, el: 0 });
  if (f._playing) { // pausing mid-motion settles on the step already highlighted
    f._tok++; f._playing = false; btn.textContent = 'Play';
    if (s.t > 0) { s.k = Math.min(s.k + 1, n - 1); s.t = 0; v3mark(card, s.k); v3draw(card); }
    return;
  }
  var tok = f._tok = (f._tok || 0) + 1;
  if (s.k >= n - 1) s.k = 0;
  s.t = 0; f._playing = true; btn.textContent = 'Pause'; v3mark(card, s.k); v3draw(card);
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function next() {
    if (f._tok !== tok) return;
    if (s.k >= n - 1) { f._playing = false; btn.textContent = 'Replay'; return; }
    var start = null, S = v3steps(card.dataset.id);
    // no motion into or out of a words-only step, nor into a step marked cut (no blend avoids the bodies passing through each other)
    if (reduce || S[s.k].textOnly || S[s.k + 1].textOnly || S[s.k + 1].cut) {
      s.k++; s.t = 0; v3mark(card, s.k); v3draw(card); setTimeout(next, S[s.k].textOnly ? 2600 : 1700); return; }
    // The text, badges and body all switch to the next step as the motion starts.
    v3mark(card, s.k + 1);
    var dur = 950 + 400 * (S[s.k + 1].fd.via || []).length; // a staged move covers more ground
    (function frame(ts) {
      if (f._tok !== tok) return;
      if (start === null) start = ts;
      var u = Math.min(1, (ts - start) / dur);
      s.t = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      if (u < 1) { v3draw(card); requestAnimationFrame(frame); }
      else { s.k++; s.t = 0; v3draw(card); setTimeout(next, 1500); }
    })(performance.now());
    requestAnimationFrame(function () {});
  }
  setTimeout(next, 1300);
}
function v3wire() {
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card')).filter(function (c) { return POSES[c.dataset.id]; });
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var c = e.target, f = c.querySelector('.v3d');
      if (e.isIntersecting) { if (!c._drawn) { c._drawn = 1; if (!f._s) v3mark(c, 0); v3draw(c); } }
      else if (c._drawn && !f._playing) { c._drawn = 0; var cv = f.querySelector('canvas'); cv.width = cv.height = 1; } // give the picture's memory back; it is redrawn on return
    });
  }, { rootMargin: '600px' }) : null;
  cards.forEach(function (card) {
    card.classList.add('animated');
    var f = card.querySelector('.v3d'), c = f.querySelector('canvas');
    if (io) io.observe(card); else { v3mark(card, 0); v3draw(card); }
    f.querySelector('.play').addEventListener('click', function () { v3play(card); });
    f.querySelectorAll('.stepb').forEach(function (b) { b.addEventListener('click', function () {
      var n = v3steps(card.dataset.id).length, k = (f._s ? f._s.k + (f._s.t > 0 ? 1 : 0) : 0) + (+b.dataset.d);
      v3go(card, Math.max(0, Math.min(n - 1, k)));
    }); });
    f.querySelector('.v3reset').addEventListener('click', function () { var s = f._s || {}; s.az = 0; s.el = 0; f._s = s; v3draw(card); });
    card.querySelectorAll('ol.steps li').forEach(function (li, k) { li.addEventListener('click', function () { v3go(card, k); }); });
    var drag = null;
    c.addEventListener('pointerdown', function (e) { drag = [e.clientX, e.clientY]; try { c.setPointerCapture(e.pointerId); } catch (x) {} });
    c.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var s = f._s || (f._s = { k: 0, t: 0, az: 0, el: 0 });
      s.az -= (e.clientX - drag[0]) * 0.45; s.el += (e.clientY - drag[1]) * 0.3; drag = [e.clientX, e.clientY];
      v3draw(card);
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { c.addEventListener(ev, function () { drag = null; }); });
  });
  var rt = null;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { cards.forEach(function (c) { if (c._drawn) v3draw(c); }); }, 200); });
}
