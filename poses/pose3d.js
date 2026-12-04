/* pose3d.js: two-body grappling posing engine.
   Solver is pure JS (runs in Node for validation). Renderer needs three.js r128.
   Units: cm. Y is up, the mat is y = 0. Figures: Y = you (blue gi), P = partner (white gi). */
(function (root) {
'use strict';
var add = function (a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; };
var sub = function (a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; };
var mul = function (a, s) { return [a[0] * s, a[1] * s, a[2] * s]; };
var dot = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
var cross = function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; };
var len = function (a) { return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]); };
var norm = function (a) { var l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
var lerp = function (a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };

var W = { '+x': [1, 0, 0], '-x': [-1, 0, 0], '+y': [0, 1, 0], '-y': [0, -1, 0], '+z': [0, 0, 1], '-z': [0, 0, -1] };
// Body proportions of an adult around 178 cm.
var S = { spine: 52, neck: 9, headR: 10.5, shHalf: 19, hipHalf: 10, ua: 30, fa: 32, th: 45, sh: 45, ft: 18 };
var R = { ua: 6.4, fa: 5.4, hand: 5.8, th: 9.6, sh: 6.8, ft: 4.6, ab: 13, ch: 14, side: 10, neck: 5.6, shBar: 8, hipBar: 11.5 };

function frame(up, fwd) {
  up = norm(up);
  var f = sub(fwd, mul(up, dot(fwd, up)));
  if (len(f) < 1e-4) f = Math.abs(up[1]) < 0.9 ? [0, 1, 0] : [0, 0, 1];
  f = norm(f);
  return { up: up, fwd: f, right: cross(f, up) };
}
// Direction tokens: world (+x ...) or local to a frame (up down fwd back right left out in).
function D(t, F, side) {
  if (t == null) return null;
  if (typeof t[0] === 'number') return norm(t);
  if (Array.isArray(t)) return norm(t.map(function (x) { return D(x, F, side); }).reduce(add, [0, 0, 0]));
  if (W[t]) return W[t];
  switch (t) {
    case 'up': return F.up; case 'down': return mul(F.up, -1);
    case 'fwd': return F.fwd; case 'back': return mul(F.fwd, -1);
    case 'right': return F.right; case 'left': return mul(F.right, -1);
    case 'out': return mul(F.right, side || 1); case 'in': return mul(F.right, -(side || 1));
  }
  throw new Error('Unknown direction ' + t);
}
function local(F, o, origin) { // o = [right, up, fwd]
  return add(origin, add(add(mul(F.right, o[0]), mul(F.up, o[1])), mul(F.fwd, o[2])));
}

// Target: [x,y,z] | 'P.collarL' | ['P.collarL', [dx,dy,dz]] | ['P.nb', [r,u,f], 'L'] (offset in that figure's chest frame)
function target(spec, ctx) {
  if (spec == null) return null;
  if (typeof spec === 'string') spec = [spec];
  if (typeof spec[0] === 'number') return spec;
  var parts = spec[0].split('.'), who = parts[0], name = parts[1];
  var L = ctx.lm[who];
  if (!L || !L[name]) { if (ctx.final) ctx.warn.push('missing landmark ' + spec[0]); return null; }
  var p = L[name], off = spec[1];
  if (off) {
    if (spec[2] === 'L') { var F = ctx.frames[who] && ctx.frames[who].chest; p = F ? local(F, off, p) : add(p, off); }
    else if (spec[2] === 'P') { var F2 = ctx.frames[who] && ctx.frames[who].pelvis; p = F2 ? local(F2, off, p) : add(p, off); }
    else p = add(p, off);
  }
  return p;
}

function ik(A, T, a, b, pole) {
  var d = sub(T, A), dl = len(d), n = norm(d), err = 0;
  var max = a + b - 0.4, min = Math.abs(a - b) + 0.4;
  if (dl > max) { err = dl - max; dl = max; }
  if (dl < min) dl = min;
  var E = add(A, mul(n, dl));
  var x = (a * a - b * b + dl * dl) / (2 * dl), h = Math.sqrt(Math.max(0, a * a - x * x));
  var p = sub(pole, mul(n, dot(pole, n)));
  if (len(p) < 1e-3) p = Math.abs(n[1]) < 0.9 ? cross(n, [0, 1, 0]) : cross(n, [1, 0, 0]);
  p = norm(p);
  return { M: add(add(A, mul(n, x)), mul(p, h)), E: E, err: err };
}

var LIMBS = ['rf', 'lf', 'rh', 'lh'];

function rotVec(r, v) { // Rodrigues rotation of v by axis-angle vector r
  var th = len(r); if (th < 1e-9) return v;
  var k = mul(r, 1 / th), c = Math.cos(th), sn = Math.sin(th);
  return add(add(mul(v, c), mul(cross(k, v), sn)), mul(k, dot(k, v) * (1 - c)));
}
function solveFigure(who, spec, ctx) {
  var aj = ctx.adj && ctx.adj[who];
  var pf = frame(D(spec.up), D(spec.fwd));
  var cf = pf;
  if (spec.chest) cf = frame(D(spec.chest.up || 'up', pf), D(spec.chest.fwd || 'fwd', pf));
  if (aj && aj.r) { // the whole torso turns together
    pf = frame(rotVec(aj.r, pf.up), rotVec(aj.r, pf.fwd));
    cf = frame(rotVec(aj.r, cf.up), rotVec(aj.r, cf.fwd));
  }
  var pelvis = target(spec.at, ctx) || [0, 50, 0];
  if (aj && aj.d) pelvis = add(pelvis, aj.d);
  var mid = add(pelvis, mul(pf.up, S.spine * 0.45));
  var nb = add(mid, mul(cf.up, S.spine * 0.55));
  var hd = spec.head ? D(spec.head, cf) : cf.up;
  var head = add(nb, mul(hd, S.neck + S.headR));
  var hf = frame(hd, spec.face ? D(spec.face, cf) : cf.fwd);
  var shR = add(add(nb, mul(cf.up, -4)), mul(cf.right, S.shHalf)), shL = add(add(nb, mul(cf.up, -4)), mul(cf.right, -S.shHalf));
  var hipR = add(pelvis, mul(pf.right, S.hipHalf)), hipL = add(pelvis, mul(pf.right, -S.hipHalf));
  ctx.frames[who] = { pelvis: pf, chest: cf };
  var K = { pelvis: pelvis, mid: mid, nb: nb, head: head, fc: add(head, mul(hf.fwd, 10)), shR: shR, shL: shL, hipR: hipR, hipL: hipL };
  var lm = ctx.lm[who] = Object.assign({}, ctx.lm[who] || {}, {
    pelvis: pelvis, mid: mid, nb: nb, head: head,
    face: add(head, mul(hf.fwd, 10)), backHead: add(head, mul(hf.fwd, -10)), crown: add(head, mul(hd, 10)),
    nape: local(cf, [0, 5, -8], nb), throat: local(cf, [0, 4, 8], nb),
    collarR: local(cf, [7, -5, 13], nb), collarL: local(cf, [-7, -5, 13], nb),
    neckR: local(cf, [11, 4, -1], nb), neckL: local(cf, [-11, 4, -1], nb),
    lapelR: local(cf, [9, -20, 16], nb), lapelL: local(cf, [-9, -20, 16], nb),
    chest: local(cf, [0, -16, 17], nb), backHi: local(cf, [0, -16, -16], nb),
    shoulderR: add(shR, mul(cf.up, 8)), shoulderL: add(shL, mul(cf.up, 8)),
    shBackR: local(cf, [S.shHalf - 4, -6, -12], nb), shBackL: local(cf, [-S.shHalf + 4, -6, -12], nb),
    armpitR: local(cf, [S.shHalf - 6, -16, 0], nb), armpitL: local(cf, [-S.shHalf + 6, -16, 0], nb),
    ribsR: local(pf, [17, 26, 0], pelvis), ribsL: local(pf, [-17, 26, 0], pelvis),
    lapelLowR: local(pf, [10, 18, 16], pelvis), lapelLowL: local(pf, [-10, 18, 16], pelvis),
    belly: local(pf, [0, 12, 17], pelvis), belt: local(pf, [0, 6, 16], pelvis),
    backLo: local(pf, [0, 10, -17], pelvis), butt: local(pf, [0, -4, -15], pelvis),
    hipR: local(pf, [19, 2, 0], pelvis), hipL: local(pf, [-19, 2, 0], pelvis),
    hipFrontR: local(pf, [12, 0, 14], pelvis), hipFrontL: local(pf, [-12, 0, 14], pelvis),
    groin: local(pf, [0, -10, 12], pelvis)
  });
  var order = spec.order || LIMBS, out = {}, F = { rh: cf, lh: cf, rf: pf, lf: pf };
  order.forEach(function (limb) {
    var side = limb[0] === 'r' ? 1 : -1, arm = limb[1] === 'h', ls = spec[limb] || {};
    var Fr = F[limb], A = arm ? (side > 0 ? shR : shL) : (side > 0 ? hipR : hipL);
    var a = arm ? S.ua : S.th, b = arm ? S.fa : S.sh;
    var T = target(ls.to, ctx);
    var lo = aj && aj.l && aj.l[limb];
    // solver offsets move only contacts on the other body; anything anchored to your own body or the mat stays
    var onOther = function (t) { var s0 = Array.isArray(t) ? t[0] : t; return typeof s0 === 'string' && s0.indexOf(who === 'Y' ? 'P.' : 'Y.') === 0; };
    if (T && lo && onOther(ls.to)) T = add(T, lo);
    if (!T) {
      T = arm ? local(cf, [side * 16, -24, 22], nb) : local(pf, [side * S.hipHalf * 1.2, -(S.th + S.sh - 3), 2], pelvis);
    }
    var res, pin = target(ls.knee || ls.elbow, ctx), pole;
    if (pin && lo && onOther(ls.knee || ls.elbow)) pin = add(pin, lo);
    if (pin && !arm && pin[1] <= 12) {
      // Knee on the mat: the knee lands exactly on the floor at thigh length from the hip, toward the pin.
      var dy = A[1] - pin[1], rr = Math.sqrt(Math.max(0, a * a - dy * dy));
      var hz = [pin[0] - A[0], 0, pin[2] - A[2]], hl = len(hz);
      var Kn = hl > 1e-3 ? [A[0] + hz[0] / hl * rr, pin[1], A[2] + hz[2] / hl * rr] : [A[0], A[1] - a, A[2]];
      if (dy > a) Kn = [A[0], A[1] - a, A[2]];
      var sd = sub(T, Kn); sd = len(sd) > 1e-3 ? norm(sd) : [0, 0, 1];
      res = { M: Kn, E: add(Kn, mul(sd, b)), err: 0 };
    } else if (pin) {
      var ax = norm(sub(T, A)), foot = add(A, mul(ax, dot(sub(pin, A), ax)));
      pole = sub(pin, foot);
      if (len(pole) < 1e-3) pole = D(arm ? ['down', 'out', 'back'] : 'fwd', Fr, side);
      res = ik(A, T, a, b, pole);
    } else { pole = D(ls.pole || (arm ? ['down', 'out', 'back'] : 'fwd'), Fr, side); res = ik(A, T, a, b, pole); }
    if (res.err > 2.5 && ctx.final) ctx.warn.push(who + '.' + limb + ' short by ' + res.err.toFixed(1) + 'cm');
    var s = side > 0 ? 'R' : 'L';
    if (arm) {
      K['el' + s] = res.M; K['hd' + s] = res.E;
      lm['elbow' + s] = res.M; lm['hand' + s] = res.E; lm['wrist' + s] = lerp(res.M, res.E, 0.86);
      lm['sleeve' + s] = lerp(res.M, res.E, 0.74); lm['forearm' + s] = lerp(res.M, res.E, 0.5);
      lm['bicep' + s] = lerp(A, res.M, 0.55); lm['tricep' + s] = lerp(A, res.M, 0.65);
    } else {
      var shin = norm(sub(res.E, res.M));
      var td = ls.toe ? D(ls.toe, pf, side) : sub(pf.fwd, mul(shin, dot(pf.fwd, shin)));
      if (len(td) < 1e-3) td = pf.fwd;
      td = norm(td);
      var toe = add(res.E, mul(td, S.ft));
      K['kn' + s] = res.M; K['an' + s] = res.E; K['to' + s] = toe;
      lm['knee' + s] = res.M; lm['ankle' + s] = res.E; lm['toe' + s] = toe;
      lm['heel' + s] = add(res.E, mul(td, -5)); lm['instep' + s] = lerp(res.E, toe, 0.5);
      lm['thigh' + s] = lerp(A, res.M, 0.5); lm['thighIn' + s] = add(lerp(A, res.M, 0.55), mul(pf.right, -side * 8));
      lm['shin' + s] = lerp(res.M, res.E, 0.45); lm['pants' + s] = lerp(res.M, res.E, 0.25);
      lm['calf' + s] = lerp(res.M, res.E, 0.4);
    }
    out[limb] = { to: ls.to, err: res.err };
  });
  return { K: K, limbs: out, frames: { pelvis: pf, chest: cf } };
}

function mergeStep(prev, delta) {
  var next = {};
  ['Y', 'P'].forEach(function (w) {
    var a = prev && prev[w] ? prev[w] : null, d = delta && delta[w];
    if (!a && !d) return;
    if (d && d.reset) { next[w] = Object.assign({}, d); delete next[w].reset; return; }
    next[w] = Object.assign({}, a || {}, d || {});
  });
  next.cam = (delta && delta.cam) || (prev && prev.cam) || null;
  next.hl = delta && delta.hl;
  next.say = delta && delta.say;
  return next;
}

function solveStep(spec) {
  var ctx = { lm: {}, frames: {}, warn: [], final: false, adj: spec.adj || null }, res = {};
  var order = spec.first === 'Y' ? ['Y', 'P'] : ['P', 'Y'];
  for (var pass = 0; pass < 3; pass++) {
    ctx.final = pass === 2;
    order.forEach(function (w) { if (spec[w]) res[w] = solveFigure(w, spec[w], ctx); });
  }
  res.lm = ctx.lm; res.warn = ctx.warn;
  return res;
}

// Resolve every step of a technique: merge deltas, solve, find which of your limbs changed.
function build(tech) {
  var prev = null, out = [];
  // Two-person cards marked relax: true get solver adjustments unless they are already baked in.
  if (tech.relax && !tech.steps.some(function (d) { return d.adj; })) {
    var rx = relax(tech);
    tech = Object.assign({}, tech, { steps: tech.steps.map(function (d, i) { return rx[i] ? Object.assign({}, d, { adj: rx[i].adj }) : d; }) });
  }
  tech.steps.forEach(function (delta, i) {
    var spec = mergeStep(prev, delta);
    spec.adj = delta.adj || null;
    var sol = solveStep(spec);
    var hl = spec.hl;
    if (!hl) {
      hl = [];
      LIMBS.forEach(function (l) {
        var a = prev && prev.Y && prev.Y[l], b = spec.Y && spec.Y[l];
        if (i === 0 ? (l[1] === 'h' && b && b.to && /^P\./.test(String(Array.isArray(b.to) ? b.to[0] : b.to))) : JSON.stringify(a) !== JSON.stringify(b)) hl.push(l);
      });
    }
    // Optional `via`: a pose the motion passes through on its way into this step (for big rotations
    // such as a roll). It is merged onto the previous step, used only by the tween, and checked like a frame.
    var via = null;
    if (delta.via && prev) via = { sol: solveStep(mergeStep(prev, delta.via)) };
    out.push({ spec: spec, sol: sol, hl: hl, cam: spec.cam || tech.cam, say: spec.say || {}, via: via, inset: !!(delta.cam && delta.cam.inset) });
    prev = spec;
  });
  return out;
}

// Gross overlap check between the two bodies, for authoring.
function parts(K) {
  var c = function (a, b, r, n) { return { a: K[a], b: K[b], r: r, n: n }; };
  return [c('hipL', 'hipR', R.hipBar, 'hips'), c('pelvis', 'mid', R.ab, 'belly'), c('mid', 'nb', R.ch, 'chest'),
    c('nb', 'head', R.neck, 'neck'), c('head', 'head', S.headR, 'head'),
    c('shR', 'elR', R.ua, 'R upper arm'), c('elR', 'hdR', R.fa, 'R forearm'), c('shL', 'elL', R.ua, 'L upper arm'), c('elL', 'hdL', R.fa, 'L forearm'),
    c('hipR', 'knR', R.th, 'R thigh'), c('knR', 'anR', R.sh, 'R shin'), c('hipL', 'knL', R.th, 'L thigh'), c('knL', 'anL', R.sh, 'L shin')];
}
function segDist(p1, q1, p2, q2) {
  var d1 = sub(q1, p1), d2 = sub(q2, p2), r = sub(p1, p2), a = dot(d1, d1), e = dot(d2, d2), f = dot(d2, r), s, t;
  if (a < 1e-6 && e < 1e-6) return len(sub(p1, p2));
  if (a < 1e-6) { s = 0; t = Math.min(1, Math.max(0, f / e)); }
  else {
    var c = dot(d1, r);
    if (e < 1e-6) { t = 0; s = Math.min(1, Math.max(0, -c / a)); }
    else {
      var b = dot(d1, d2), den = a * e - b * b;
      s = den !== 0 ? Math.min(1, Math.max(0, (b * f - c * e) / den)) : 0;
      t = (b * s + f) / e;
      if (t < 0) { t = 0; s = Math.min(1, Math.max(0, -c / a)); } else if (t > 1) { t = 1; s = Math.min(1, Math.max(0, (b - c) / a)); }
    }
  }
  return len(sub(add(p1, mul(d1, s)), add(p2, mul(d2, t))));
}
function check(sol) {
  var w = sol.warn.slice();
  ['Y', 'P'].forEach(function (k) {
    if (!sol[k]) return;
    var K = sol[k].K;
    [['pelvis', 8], ['head', 9], ['knR', 5], ['knL', 5], ['anR', 3.5], ['anL', 3.5], ['hdR', 4], ['hdL', 4], ['elR', 4], ['elL', 4], ['toR', 2], ['toL', 2]].forEach(function (q) {
      if (K[q[0]] && K[q[0]][1] < q[1] - 2.5) w.push(k + '.' + q[0] + ' below mat (' + K[q[0]][1].toFixed(0) + ')');
    });
  });
  if (sol.Y && sol.P) {
    var A = parts(sol.Y.K), B = parts(sol.P.K);
    A.forEach(function (x) { B.forEach(function (y) {
      var d = segDist(x.a, x.b, y.a, y.b), lim = (x.r + y.r) * 0.5;
      if (d < lim) w.push('overlap: your ' + x.n + ' / their ' + y.n + ' (' + d.toFixed(0) + ' < ' + lim.toFixed(0) + ')');
    }); });
  }
  return w;
}

// Pick a camera position around point E with a clear line of sight (no body part in between).
function partsAll(fd, skip) {
  var out = [];
  ['Y', 'P'].forEach(function (k) {
    if (!fd[k]) return;
    var K = fd[k].K, c = function (a, b, r, n) { if (K[a] && K[b] && !(k === 'Y' && skip && skip.indexOf(n) >= 0)) out.push({ a: K[a], b: K[b], r: r }); };
    c('hipL', 'hipR', R.hipBar, 'hips'); c('pelvis', 'mid', R.ab, 'belly'); c('mid', 'nb', R.ch + 2, 'chest'); c('shL', 'shR', R.shBar, 'sh');
    c('nb', 'head', R.neck, 'neck'); c('head', 'head', S.headR, 'head');
    c('shR', 'elR', R.ua, 'rh'); c('elR', 'hdR', R.fa, 'rh'); c('shL', 'elL', R.ua, 'lh'); c('elL', 'hdL', R.fa, 'lh');
    c('hipR', 'knR', R.th, 'rf'); c('knR', 'anR', R.sh, 'rf'); c('hipL', 'knL', R.th, 'lf'); c('knL', 'anL', R.sh, 'lf');
  });
  return out;
}
function clearView(E, fd, skip, pref, dist) {
  var ps = partsAll(fd, skip), best = null;
  var az0 = Math.atan2(pref[0], pref[2]), el0 = Math.asin(Math.max(-1, Math.min(1, pref[1])));
  for (var i = 0; i < 26; i++) {
    var da = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.42, el = Math.max(0.12, Math.min(1.35, el0 + (i % 4 < 2 ? 0 : 0.45)));
    var az = az0 + da, d = [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)];
    var C = add(E, mul(d, dist)), A = add(E, mul(d, 7)), blocked = 0;
    ps.forEach(function (q) { if (segDist(A, C, q.a, q.b) < q.r + 1) blocked++; });
    if (C[1] < 8) blocked += 5;
    if (!best || blocked < best.b) best = { b: blocked, c: C };
    if (blocked === 0) break;
  }
  return best.c;
}
function camPos(cam) {
  var at = cam.at || [0, 30, 0], az = cam.az * Math.PI / 180, el = cam.el * Math.PI / 180, d = cam.dist;
  return [at[0] + d * Math.sin(az) * Math.cos(el), at[1] + d * Math.sin(el), at[2] + d * Math.cos(az) * Math.cos(el)];
}
function fitCam(fd, cam) {
  var lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  ['Y', 'P'].forEach(function (k) { if (!fd[k]) return; Object.keys(fd[k].K).forEach(function (n) { var p = fd[k].K[n]; for (var i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], p[i]); hi[i] = Math.max(hi[i], p[i]); } }); });
  var c = [(lo[0] + hi[0]) / 2, Math.max(22, (lo[1] + hi[1]) / 2), (lo[2] + hi[2]) / 2];
  var ext = Math.max(hi[0] - lo[0], hi[1] - lo[1] + 25, hi[2] - lo[2]);
  return Object.assign({}, cam, { at: cam.at && cam.keepAt ? cam.at : c, dist: Math.max(230, ext * 1.75 + 70) * (cam.zoom || 1) });
}
// How much of "you" a camera position sees: each of your key points (moving limbs count triple)
// scores when the line to it passes no partner body part (and, for moving limbs, none of your own).
function visScore(fd, C) {
  if (!fd.Y) return 0;
  var KEY = { rh: 'hdR', lh: 'hdL', rf: 'anR', lf: 'anL' }, hl = fd.hl || [], score = 0, total = 0;
  var partner = fd.P ? partsAll({ P: fd.P }) : [];
  var pts = ['head', 'nb', 'pelvis', 'hdR', 'hdL', 'elR', 'elL', 'knR', 'knL', 'anR', 'anL'];
  pts.forEach(function (n) {
    var E = fd.Y.K[n]; if (!E) return;
    var lim = Object.keys(KEY).filter(function (l) { return KEY[l] === n; })[0], w = lim && hl.indexOf(lim) >= 0 ? 3 : 1;
    var d = norm(sub(C, E)), A = add(E, mul(d, 6)), blocked = false;
    var ps = w > 1 ? partner.concat(partsAll({ Y: fd.Y }, [lim])) : partner;
    for (var i = 0; i < ps.length && !blocked; i++) if (segDist(A, C, ps[i].a, ps[i].b) < ps[i].r) blocked = true;
    total += w; if (!blocked) score += w;
  });
  return total ? score / total : 0;
}
// cam.auto: search azimuth within ±(cam.span || 75)° of the authored az and elevations 18-51°,
// keep the best-visibility view, with a small preference for staying near the authored angle.
function bestView(fd, cam, prev) {
  var best = null, span = cam.span || 75;
  for (var da = -span; da <= span; da += 15) for (var el = 18; el <= 51; el += 11) {
    var c = Object.assign({}, cam, { az: cam.az + da, el: el }), v = visScore(fd, camPos(c));
    var sc = v - Math.abs(da) / 900 - Math.abs(el - cam.el) / 1200;
    if (prev && prev.az != null) sc -= (Math.abs(c.az - prev.az) / 450 + Math.abs(el - prev.el) / 900);
    if (!best || sc > best.s) best = { s: sc, c: c, v: v };
  }
  return Object.assign(best.c, { vis: best.v });
}
function autoCam(fd, cam, prev) {
  if (!cam) return cam;
  if (!cam.fixed) cam = fitCam(fd, cam);
  if (cam.auto) return bestView(fd, cam, prev);
  if (cam.fixed || cam.norot || !fd.Y || !fd.hl || !fd.hl.length) return cam;
  var KEY = { rh: 'hdR', lh: 'hdL', rf: 'anR', lf: 'anL' }, best = null;
  [0, 25, -25, 50, -50, 75, -75, 105, -105].forEach(function (da) {
    var c = Object.assign({}, cam, { az: cam.az + da }), C = camPos(c), blocked = 0;
    fd.hl.forEach(function (l) {
      var E = fd.Y.K[KEY[l]]; if (!E) return;
      var ps = partsAll(fd, [l]), d = norm(sub(C, E)), A = add(E, mul(d, 7));
      ps.forEach(function (q) { if (segDist(A, C, q.a, q.b) < q.r + 1) blocked++; });
    });
    var score = blocked * 10 + Math.abs(da) / 25;
    if (!best || score < best.s) best = { s: score, c: c };
  });
  return best.c;
}
// ---------------- Two-body relaxation ----------------
// Numeric version of check(): what the optimizer minimizes. Grips between arms are allowed contact.
function penalty(sol) {
  var p = 0;
  ['Y', 'P'].forEach(function (k) {
    if (!sol[k]) return;
    var K = sol[k].K;
    [['pelvis', 8], ['head', 9], ['knR', 5], ['knL', 5], ['anR', 3.5], ['anL', 3.5], ['hdR', 4], ['hdL', 4], ['elR', 4], ['elL', 4], ['toR', 2], ['toL', 2]].forEach(function (q) {
      var v = K[q[0]] && q[1] - 1 - K[q[0]][1]; if (v > 0) p += v * v;
    });
    Object.keys(sol[k].limbs).forEach(function (l) { var e = sol[k].limbs[l].err; if (e > 0.5) p += 2 * e * e; });
  });
  if (sol.Y && sol.P) {
    var A = parts(sol.Y.K), B = parts(sol.P.K), arm = /arm$/;
    A.forEach(function (x) { B.forEach(function (y) {
      if (arm.test(x.n) && arm.test(y.n)) return;
      var d = segDist(x.a, x.b, y.a, y.b), lim = (x.r + y.r) * 0.5 + 3;
      if (d < lim) p += (lim - d) * (lim - d);
    }); });
  }
  return p;
}
// Find per-step body adjustments {Y: {d, r}, P: {d, r}} (cm, radians) that remove overlaps, floor
// penetration and unmet grips while staying close to the authored pose. Pattern search, deterministic.
function relaxStep(spec, opt) {
  opt = opt || {};
  var who = ['Y', 'P'].filter(function (w) { return spec[w] && !(opt.lock || []).includes(w); });
  var touches = function (w, l) { var o = w === 'Y' ? 'P' : 'Y', ls = spec[w][l] || {};
    return [ls.to, ls.knee, ls.elbow].some(function (t) { var s0 = Array.isArray(t) ? t[0] : t; return typeof s0 === 'string' && s0.indexOf(o + '.') === 0; }); };
  var limbVars = [];
  who.forEach(function (w) { LIMBS.forEach(function (l) { if (touches(w, l)) limbVars.push([w, l]); }); });
  var nb = who.length * 6, n = nb + limbVars.length * 3, x = new Array(n).fill(0);
  var wD = opt.wD || 0.03, wR = opt.wR || 300, wL = opt.wL || 0.06;
  var kind = function (i) { return i < nb ? (i % 6 < 3 ? 'd' : 'r') : 'l'; };
  function adjOf(v) {
    var a = {}; who.forEach(function (w, i) { a[w] = { d: v.slice(i * 6, i * 6 + 3), r: v.slice(i * 6 + 3, i * 6 + 6) }; });
    limbVars.forEach(function (lv, j) { var o = v.slice(nb + j * 3, nb + j * 3 + 3); if (o.some(function (q) { return q; })) { a[lv[0]].l = a[lv[0]].l || {}; a[lv[0]].l[lv[1]] = o; } });
    return a;
  }
  function f(v) {
    var sp = Object.assign({}, spec, { adj: adjOf(v) }), drift = 0;
    for (var i = 0; i < n; i++) { var k = kind(i); drift += (k === 'd' ? wD : k === 'r' ? wR : wL) * v[i] * v[i]; }
    return penalty(solveStep(sp)) + drift;
  }
  var best = f(x), base = best, step = [];
  for (var i = 0; i < n; i++) step.push(kind(i) === 'r' ? 0.08 : 4);
  var evals = 0, maxE = opt.maxEvals || 6000;
  while (evals < maxE) {
    var improved = false;
    for (var j = 0; j < n && evals < maxE; j++) {
      for (var sg = -1; sg <= 1; sg += 2) {
        var y = x.slice(); y[j] += sg * step[j]; var fy = f(y); evals++;
        if (fy < best - 1e-6) { x = y; best = fy; improved = true; break; }
      }
    }
    if (!improved) { var small = true; for (var k = 0; k < n; k++) { step[k] *= 0.5; if (step[k] > (kind(k) === 'r' ? 0.004 : 0.25)) small = false; } if (small) break; }
  }
  var adj = adjOf(x.map(function (v) { return Math.round(v * 1000) / 1000; }));
  return { adj: adj, before: base, after: best, evals: evals };
}
function relax(tech, opt) {
  var prev = null;
  return tech.steps.map(function (delta) {
    var spec = mergeStep(prev, delta); prev = spec;
    if (!spec.Y || !spec.P) return null;
    return relaxStep(spec, Object.assign({}, opt, delta.relax || {}));
  });
}

// Frame data and camera for every step, choosing auto cameras in order so each stays near the last.
function stepViews(built) {
  var fds = built.map(function (x) { return API.frameOf(x); });
  // auto: 'card' — one camera angle for every such step, the one that sees most of "you" on average.
  var group = built.map(function (x, i) { return x.cam && x.cam.auto === 'card' ? i : -1; }).filter(function (i) { return i >= 0; });
  var shared = null;
  if (group.length) {
    var c0 = built[group[0]].cam, span = c0.span || 90, best = null;
    for (var da = -span; da <= span; da += 15) for (var el = 18; el <= 51; el += 11) {
      var tot = 0;
      group.forEach(function (i) { var c = fitCam(fds[i], Object.assign({}, built[i].cam, { az: c0.az + da, el: el })); tot += visScore(fds[i], camPos(c)); });
      var sc = tot / group.length - Math.abs(da) / 900;
      if (!best || sc > best.s) best = { s: sc, az: c0.az + da, el: el, v: tot / group.length };
    }
    shared = best;
  }
  var prev = null;
  return built.map(function (x, i) {
    var cam = x.cam;
    if (shared && cam && cam.auto === 'card') cam = Object.assign({}, cam, { az: shared.az, el: shared.el, auto: false, norot: true, vis: shared.v });
    var c = autoCam(fds[i], cam, prev); prev = c;
    return { fd: fds[i], cam: Object.assign({}, c, { inset: x.inset }) }; // the inset belongs to its own step only
  });
}
var API = { S: S, R: R, build: build, stepViews: stepViews, relax: relax, visScore: visScore, bestView: bestView, relaxStep: relaxStep, penalty: penalty, clearView: clearView, autoCam: autoCam, camPos: camPos, solveStep: solveStep, check: check, LIMBS: LIMBS, add: add, sub: sub, lerp: lerp, len: len, norm: norm };

// ---------------- Renderer (browser, three.js r128) ----------------
API.Renderer = function (THREE) {
  var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.setClearColor(0x000000, 0);
  var scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x77808f, 0.78));
  var sun = new THREE.DirectionalLight(0xffffff, 0.72);
  sun.position.set(140, 320, 190); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  var sc = sun.shadow.camera; sc.left = -230; sc.right = 230; sc.top = 230; sc.bottom = -230; sc.near = 10; sc.far = 900;
  sun.shadow.radius = 4;
  scene.add(sun);
  var fill = new THREE.DirectionalLight(0xffffff, 0.25); fill.position.set(-200, 120, -150); scene.add(fill);
  // Mat with soft edge
  var cv = document.createElement('canvas'); cv.width = cv.height = 256;
  var g = cv.getContext('2d'), grd = g.createRadialGradient(128, 128, 40, 128, 128, 128);
  grd.addColorStop(0, 'rgba(132,146,170,1)'); grd.addColorStop(0.7, 'rgba(132,146,170,0.96)'); grd.addColorStop(1, 'rgba(132,146,170,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = 'rgba(120,130,150,0.35)'; g.lineWidth = 1.2;
  g.strokeStyle = 'rgba(120,130,150,0.16)'; for (var i = 1; i < 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 256); g.stroke(); }
  var tex = new THREE.CanvasTexture(cv); tex.encoding = THREE.sRGBEncoding;
  var mat = new THREE.Mesh(new THREE.PlaneGeometry(560, 560), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.95 }));
  mat.rotation.x = -Math.PI / 2; mat.receiveShadow = true; scene.add(mat);
  var camera = new THREE.PerspectiveCamera(36, 1.6, 5, 3000);

  var cyl = new THREE.CylinderGeometry(1, 1, 1, 22, 1, true), sph = new THREE.SphereGeometry(1, 22, 14);
  var torus = new THREE.TorusGeometry(1, 0.11, 8, 30);
  function M(c, e) { return new THREE.MeshStandardMaterial({ color: c, roughness: 0.78, metalness: 0, emissive: e || 0x000000 }); }
  var PAL = {
    Y: { gi: M(0x2a52c9), skin: M(0xc98e6a), hand: M(0xff7a00), foot: M(0x0fb589), belt: M(0x6b3aa8), hair: M(0x2a1d16), lapel: M(0x1b3482) },
    P: { gi: M(0xf4f2ec), skin: M(0xe2b48f), hand: M(0xe2b48f), foot: M(0xe2b48f), belt: M(0x1f1f1f), hair: M(0x4a3526), lapel: M(0xc9c4b8) }
  };
  var EYE = new THREE.MeshBasicMaterial({ color: 0x1b1524 });
  var HALO = new THREE.MeshBasicMaterial({ color: 0xffb000, transparent: true, opacity: 0.3, depthWrite: false });
  var OUT = new THREE.MeshBasicMaterial({ color: 0x1a1726, side: THREE.BackSide });
  function Cap(m, noOutline) {
    var g = new THREE.Group(), c = new THREE.Mesh(cyl, m), a = new THREE.Mesh(sph, m), b = new THREE.Mesh(sph, m);
    [c, a, b].forEach(function (x) { x.castShadow = true; x.receiveShadow = true; g.add(x); });
    var u = { c: c, a: a, b: b };
    if (!noOutline) { u.oc = new THREE.Mesh(cyl, OUT); u.oa = new THREE.Mesh(sph, OUT); u.ob = new THREE.Mesh(sph, OUT); g.add(u.oc); g.add(u.oa); g.add(u.ob); }
    g.userData = u; scene.add(g); return g;
  }
  var up = new THREE.Vector3(0, 1, 0), tmp = new THREE.Vector3();
  function setCap(g, A, B, r, m) {
    var u = g.userData; [u.c, u.a, u.b].forEach(function (x) { x.material = m; });
    u.a.position.set(A[0], A[1], A[2]); u.a.scale.setScalar(r);
    u.b.position.set(B[0], B[1], B[2]); u.b.scale.setScalar(r);
    var d = sub(B, A), l = len(d);
    u.c.visible = l > 0.01;
    u.c.position.set((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2);
    u.c.scale.set(r, Math.max(l, 0.01), r);
    tmp.set(d[0], d[1], d[2]).normalize();
    u.c.quaternion.setFromUnitVectors(up, tmp);
    if (u.oc) {
      var o = r + 0.75;
      u.oa.position.copy(u.a.position); u.oa.scale.setScalar(o);
      u.ob.position.copy(u.b.position); u.ob.scale.setScalar(o);
      u.oc.position.copy(u.c.position); u.oc.quaternion.copy(u.c.quaternion); u.oc.scale.set(o, Math.max(l, 0.01), o); u.oc.visible = u.c.visible;
    }
    g.visible = true;
  }
  var figs = {};
  function fig(w) {
    if (figs[w]) return figs[w];
    var f = { caps: [], halos: [], belt: new THREE.Mesh(torus, PAL[w].belt), hair: new THREE.Mesh(sph, PAL[w].hair), nose: new THREE.Mesh(sph, PAL[w].skin), eyes: [new THREE.Mesh(sph, EYE), new THREE.Mesh(sph, EYE)] };
    for (var i = 0; i < 26; i++) f.caps.push(Cap(PAL[w].gi));
    for (var j = 0; j < 4; j++) { var hg = Cap(HALO, true); hg.userData.c.castShadow = hg.userData.a.castShadow = hg.userData.b.castShadow = false; f.halos.push(hg); }
    [f.hair, f.nose].forEach(function (m) { m.castShadow = true; scene.add(m); });
    f.eyes.forEach(function (m) { scene.add(m); });
    f.belt.castShadow = true; scene.add(f.belt);
    return (figs[w] = f);
  }
  function draw(w, K, frames, active) {
    var f = fig(w), p = PAL[w], i = 0, hi = 0;
    var act = function () { return p.gi; };
    var C = function (a, b, r, m) { setCap(f.caps[i++], K[a], K[b], r, m); };
    var mid2 = function (a, b, t) { return lerp(K[a], K[b], t); };
    C('hipL', 'hipR', R.hipBar, p.gi); C('pelvis', 'mid', R.ab, p.gi); C('mid', 'nb', R.ch, p.gi);
    K._cl = mid2('mid', 'shL', 0.55); K._cr = mid2('mid', 'shR', 0.55);
    C('mid', '_cl', R.side, p.gi); C('mid', '_cr', R.side, p.gi); C('_cl', 'shL', R.side * 0.92, p.gi); C('_cr', 'shR', R.side * 0.92, p.gi);
    C('shL', 'shR', R.shBar, p.gi); C('nb', 'head', R.neck, p.skin); C('head', 'head', S.headR, p.skin);
    var cf = frames.chest || frames.pelvis, pfr = frames.pelvis;
    if (cf && cf.fwd) {
      var Lp = function (o, base) { return add(base, add(add(mul(cf.right, o[0]), mul(cf.up, o[1])), mul(cf.fwd, o[2]))); };
      K._lr1 = Lp([8, -2, 11], K.nb); K._lr2 = Lp([-6, -26, 14.5], K.nb); K._ll1 = Lp([-8, -2, 11], K.nb); K._ll2 = Lp([6, -26, 14.5], K.nb);
      C('_lr1', '_lr2', 2.4, p.lapel); C('_ll1', '_ll2', 2.4, p.lapel);
      var hd = norm(sub(K.head, K.nb)), fdir = K.fc ? norm(sub(K.fc, K.head)) : cf.fwd, hfw = norm(sub(fdir, mul(hd, dot(fdir, hd))));
      var hc = add(add(K.head, mul(hfw, -2.2)), mul(hd, 1.6));
      f.hair.position.set(hc[0], hc[1], hc[2]); f.hair.scale.setScalar(S.headR * 0.98); f.hair.visible = true;
      var no = add(K.head, mul(hfw, S.headR * 0.98));
      f.nose.position.set(no[0], no[1], no[2]); f.nose.scale.setScalar(2.6); f.nose.visible = true;
      // keep the face visible: move the hair cap back so the front of the head shows skin
      hc = add(add(K.head, mul(hfw, -3.4)), mul(hd, 1.2)); f.hair.position.set(hc[0], hc[1], hc[2]);
      // two dark eyes so the facing direction reads at a glance
      var er = norm(cross(hfw, hd));
      f.eyes.forEach(function (m, k) { var e = add(add(add(K.head, mul(hfw, S.headR * 0.86)), mul(hd, 2.6)), mul(er, k ? 3.6 : -3.6)); m.position.set(e[0], e[1], e[2]); m.scale.setScalar(1.6); m.visible = true; });
    } else { f.hair.visible = false; f.nose.visible = false; f.eyes.forEach(function (m) { m.visible = false; }); }
    ['R', 'L'].forEach(function (s) {
      var la = (s === 'R' ? 'r' : 'l') + 'h', ll = (s === 'R' ? 'r' : 'l') + 'f';
      K['_w' + s] = mid2('el' + s, 'hd' + s, 0.8);
      C('sh' + s, 'el' + s, R.ua, act(la)); C('el' + s, '_w' + s, R.fa, act(la)); C('hd' + s, 'hd' + s, R.hand, p.hand);
      C('hip' + s, 'kn' + s, R.th, act(ll)); C('kn' + s, 'an' + s, R.sh, act(ll)); C('an' + s, 'to' + s, R.ft, p.foot);
    });
    while (i < f.caps.length) f.caps[i++].visible = false;
    (active || []).forEach(function (l) {
      var s2 = l[0] === 'r' ? 'R' : 'L', arm = l[1] === 'h';
      if (hi >= f.halos.length) return;
      if (arm) setCap(f.halos[hi++], K['sh' + s2], K['hd' + s2], R.fa + 3.2, HALO);
      else setCap(f.halos[hi++], K['hip' + s2], K['an' + s2], R.th + 2.2, HALO);
    });
    while (hi < f.halos.length) f.halos[hi++].visible = false;
    var pf = frames.pelvis, bc = add(K.pelvis, mul(pf.up, 5));
    f.belt.position.set(bc[0], bc[1], bc[2]); f.belt.scale.set(15.5, 15.5, 15.5);
    tmp.set(pf.up[0], pf.up[1], pf.up[2]);
    f.belt.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tmp); f.belt.visible = true;
  }
  function hide(w) { if (figs[w]) { figs[w].caps.concat(figs[w].halos).forEach(function (c) { c.visible = false; }); figs[w].belt.visible = false; figs[w].hair.visible = false; figs[w].nose.visible = false; figs[w].eyes.forEach(function (m) { m.visible = false; }); } }

  // Render one frame (solved keypoints) into a 2D canvas, with placement badges.
  function render(ctx2d, w, h, frameData, cam, opt) {
    opt = opt || {};
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    var at = cam.at || [0, 30, 0], az = cam.az * Math.PI / 180, el = cam.el * Math.PI / 180, d = cam.dist;
    camera.position.set(at[0] + d * Math.sin(az) * Math.cos(el), at[1] + d * Math.sin(el), at[2] + d * Math.cos(az) * Math.cos(el));
    camera.lookAt(at[0], at[1], at[2]);
    ['Y', 'P'].forEach(function (k) { if (frameData[k]) draw(k, frameData[k].K, frameData[k].frames, k === 'Y' ? frameData.hl : null); else hide(k); });
    renderer.render(scene, camera);
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.drawImage(renderer.domElement, 0, 0, w, h);
    var sc = opt.scale || 1;
    if (opt.badges !== false && frameData.Y) badges(ctx2d, w, h, frameData, sc);
    // Close-up inset on the first highlighted limb of yours
    var KEY = { rh: 'hdR', lh: 'hdL', rf: 'anR', lf: 'anL' }, NAME = { rh: 'Right hand', lh: 'Left hand', rf: 'Right leg', lf: 'Left leg' };
    var focus = opt.focus;
    if (!focus && frameData.P && frameData.hl) frameData.hl.some(function (l) { var K2 = frameData.Y.K[KEY[l]], m = 1e9;
      ['head', 'nb', 'mid', 'pelvis', 'hdR', 'hdL', 'knR', 'knL', 'anR', 'anL', 'elR', 'elL'].forEach(function (n) { var q = frameData.P.K[n]; if (q && K2) m = Math.min(m, len(sub(q, K2))); });
      if (m < 40) { focus = l; return true; } return false; });
    if (opt.inset !== false && focus && frameData.Y && frameData.Y.K[KEY[focus]]) {
      var E = frameData.Y.K[KEY[focus]], cp = [camera.position.x, camera.position.y, camera.position.z];
      var near = opt.insetDist || 95, c2 = clearView(E, frameData, [focus], norm(sub(cp, E)), near);
      var iw = Math.round(w * 0.34), ih = Math.round(h * 0.4), ix = w - iw - Math.round(6 * sc), iy = Math.round(6 * sc);
      renderer.setSize(iw, ih, false);
      camera.aspect = iw / ih; camera.updateProjectionMatrix();
      camera.position.set(c2[0], c2[1], c2[2]); camera.lookAt(E[0], E[1], E[2]);
      renderer.render(scene, camera);
      ctx2d.save();
      ctx2d.fillStyle = '#ffffff'; ctx2d.fillRect(ix - 2 * sc, iy - 2 * sc, iw + 4 * sc, ih + 4 * sc);
      ctx2d.drawImage(renderer.domElement, ix, iy, iw, ih);
      ctx2d.strokeStyle = focus[1] === 'h' ? '#ff7a00' : '#0fb589'; ctx2d.lineWidth = 3 * sc;
      ctx2d.strokeRect(ix - 1.5 * sc, iy - 1.5 * sc, iw + 3 * sc, ih + 3 * sc);
      ctx2d.fillStyle = ctx2d.strokeStyle; ctx2d.fillRect(ix - 1.5 * sc, iy + ih - 15 * sc, iw + 3 * sc, 16.5 * sc);
      ctx2d.fillStyle = '#ffffff'; ctx2d.font = '700 ' + Math.round(10.5 * sc) + 'px system-ui, sans-serif';
      ctx2d.textAlign = 'left'; ctx2d.textBaseline = 'middle';
      ctx2d.fillText('Close-up: your ' + NAME[focus].toLowerCase(), ix + 6 * sc, iy + ih - 7 * sc);
      ctx2d.restore();
    }
  }
  var proj = new THREE.Vector3();
  function P2(p, w, h) { proj.set(p[0], p[1], p[2]).project(camera); return [(proj.x + 1) / 2 * w, (1 - proj.y) / 2 * h, proj.z]; }
  function badges(c, w, h, fd, s) {
    var K = fd.Y.K, items = [['rh', 'hdR', 'RH'], ['lh', 'hdL', 'LH'], ['rf', 'anR', 'RL'], ['lf', 'anL', 'LL']];
    var placed = [];
    items.forEach(function (it) {
      var on = fd.hl && fd.hl.indexOf(it[0]) >= 0;
      if (!on) return;
      var q = P2(K[it[1]], w, h), r = 11 * s;
      var x = q[0], y = q[1] - 24 * s;
      placed.forEach(function (o) { if (Math.abs(o[0] - x) < 2 * r + 2 && Math.abs(o[1] - y) < 2 * r + 2) x = o[0] + 2 * r + 4; });
      placed.push([x, y]);
      c.save();
      c.strokeStyle = 'rgba(20,20,30,0.75)'; c.lineWidth = 1.5 * s;
      c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(x, y + r); c.stroke();
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
      c.fillStyle = it[0][1] === 'h' ? '#ff7a00' : '#0fae84'; c.fill();
      c.lineWidth = 2.5 * s; c.strokeStyle = '#ffffff'; c.stroke();
      c.fillStyle = '#ffffff'; c.font = '700 ' + Math.round(10 * s) + 'px system-ui, sans-serif';
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(it[2], x, y + 0.5);
      c.restore();
    });
  }
  return { render: render, renderer: renderer };
};

// Frame data for drawing: keypoints + frames, optionally interpolated between two solved steps.
API.frameOf = function (st) {
  var o = { hl: st.hl };
  if (st.via) o.via = API.frameOf({ sol: st.via.sol, hl: st.hl });
  ['Y', 'P'].forEach(function (k) {
    if (!st.sol[k]) return;
    o[k] = { K: st.sol[k].K, frames: framesOf(st.sol, k) };
  });
  return o;
};
function framesOf(sol, k) { return sol[k].frames; }
// In-between frame at t (0..1) from step a to step b. The body is rebuilt from rotations,
// never by sliding joints in straight lines, so bones keep their length through the tween:
//  - pelvis position lerps; pelvis and chest frames slerp (quaternions);
//  - head, upper and lower limb directions slerp in their parent frame (chest for arms, pelvis for legs);
//  - a hand or foot that stays put, or slides along the mat, is solved by IK to its lerped position;
//  - any extra floor penetration the tween adds (beyond the two key poses) lifts the body clear.
// The highlighted limbs switch to step b as soon as the motion starts, matching the step text.
function quatOf(F) { // frames are (right, up, fwd) with right = fwd x up, so (right, up, -fwd) is a proper rotation
  var m00 = F.right[0], m01 = F.up[0], m02 = -F.fwd[0], m10 = F.right[1], m11 = F.up[1], m12 = -F.fwd[1], m20 = F.right[2], m21 = F.up[2], m22 = -F.fwd[2];
  var tr = m00 + m11 + m22, s;
  if (tr > 0) { s = Math.sqrt(tr + 1) * 2; return [(m21 - m12) / s, (m02 - m20) / s, (m10 - m01) / s, s / 4]; }
  if (m00 > m11 && m00 > m22) { s = Math.sqrt(1 + m00 - m11 - m22) * 2; return [s / 4, (m01 + m10) / s, (m02 + m20) / s, (m21 - m12) / s]; }
  if (m11 > m22) { s = Math.sqrt(1 + m11 - m00 - m22) * 2; return [(m01 + m10) / s, s / 4, (m12 + m21) / s, (m02 - m20) / s]; }
  s = Math.sqrt(1 + m22 - m00 - m11) * 2; return [(m02 + m20) / s, (m12 + m21) / s, s / 4, (m10 - m01) / s];
}
function qrot(q, v) {
  var x = q[0], y = q[1], z = q[2], w = q[3];
  var ix = w * v[0] + y * v[2] - z * v[1], iy = w * v[1] + z * v[0] - x * v[2], iz = w * v[2] + x * v[1] - y * v[0], iw = -x * v[0] - y * v[1] - z * v[2];
  return [ix * w + iw * -x + iy * -z - iz * -y, iy * w + iw * -y + iz * -x - ix * -z, iz * w + iw * -z + ix * -y - iy * -x];
}
function qslerp(a, b, t) {
  var d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
  if (d < 0) { b = [-b[0], -b[1], -b[2], -b[3]]; d = -d; }
  var ka, kb;
  if (d > 0.9995) { ka = 1 - t; kb = t; }
  else { var th = Math.acos(d), s = Math.sin(th); ka = Math.sin((1 - t) * th) / s; kb = Math.sin(t * th) / s; }
  var q = [a[0] * ka + b[0] * kb, a[1] * ka + b[1] * kb, a[2] * ka + b[2] * kb, a[3] * ka + b[3] * kb], l = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
  return [q[0] / l, q[1] / l, q[2] / l, q[3] / l];
}
function frameSlerp(A, B, t) {
  var q = qslerp(quatOf(A), quatOf(B), t);
  var up = norm(qrot(q, [0, 1, 0])), fwd = norm(mul(qrot(q, [0, 0, 1]), -1));
  return { right: cross(fwd, up), up: up, fwd: fwd };
}
function toLocal(F, v) { return [dot(v, F.right), dot(v, F.up), dot(v, F.fwd)]; }
function vslerp(a, b, t) { // unit vectors
  var d = Math.max(-1, Math.min(1, dot(a, b)));
  if (d > 0.9995) return norm(lerp(a, b, t));
  if (d < -0.9995) { var ax = Math.abs(a[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], p = norm(cross(a, ax)); b = norm(add(mul(p, 1e-3), b)); d = dot(a, b); }
  var th = Math.acos(d), s = Math.sin(th);
  return norm(add(mul(a, Math.sin((1 - t) * th) / s), mul(b, Math.sin(t * th) / s)));
}
// Turn a world direction measured in frame Fa (step a) and Fb (step b) into the tween frame Ft.
function dirTween(Fa, va, Fb, vb, Ft, t) { var l = vslerp(norm(toLocal(Fa, va)), norm(toLocal(Fb, vb)), t); return norm(local(Ft, l, [0, 0, 0])); }
var FLOOR = { pelvis: 8, head: 9, knR: 5, knL: 5, anR: 3.5, anL: 3.5, hdR: 4, hdL: 4, elR: 4, elL: 4, toR: 2, toL: 2 };
function floorPen(K) { var p = 0; Object.keys(FLOOR).forEach(function (n) { if (K[n]) p = Math.max(p, FLOOR[n] - 2.5 - K[n][1]); }); return p; }
function tweenFigure(A, B, t) {
  var Ka = A.K, Kb = B.K;
  var pa = A.frames.pelvis, pb = B.frames.pelvis, ca = A.frames.chest, cb = B.frames.chest;
  var pf = frameSlerp(pa, pb, t), cf = frameSlerp(ca, cb, t);
  var pelvis = lerp(Ka.pelvis, Kb.pelvis, t);
  var mid = add(pelvis, mul(pf.up, S.spine * 0.45)), nb = add(mid, mul(cf.up, S.spine * 0.55));
  var hd = dirTween(ca, sub(Ka.head, Ka.nb), cb, sub(Kb.head, Kb.nb), cf, t);
  var headP = add(nb, mul(hd, S.neck + S.headR));
  var K = { pelvis: pelvis, mid: mid, nb: nb, head: headP,
    shR: add(add(nb, mul(cf.up, -4)), mul(cf.right, S.shHalf)), shL: add(add(nb, mul(cf.up, -4)), mul(cf.right, -S.shHalf)),
    hipR: add(pelvis, mul(pf.right, S.hipHalf)), hipL: add(pelvis, mul(pf.right, -S.hipHalf)) };
  if (Ka.fc && Kb.fc) K.fc = add(headP, mul(dirTween(ca, sub(Ka.fc, Ka.head), cb, sub(Kb.fc, Kb.head), cf, t), 10));
  [['R', 'h'], ['L', 'h'], ['R', 'f'], ['L', 'f']].forEach(function (q) {
    var s = q[0], arm = q[1] === 'h';
    var root = arm ? 'sh' + s : 'hip' + s, mj = arm ? 'el' + s : 'kn' + s, ej = arm ? 'hd' + s : 'an' + s;
    if (!Ka[mj] || !Kb[mj] || !Ka[ej] || !Kb[ej]) return;
    var Fa = arm ? ca : pa, Fb = arm ? cb : pb, Ft = arm ? cf : pf, a = arm ? S.ua : S.th, b = arm ? S.fa : S.sh;
    var u = dirTween(Fa, sub(Ka[mj], Ka[root]), Fb, sub(Kb[mj], Kb[root]), Ft, t);
    var l = dirTween(Fa, sub(Ka[ej], Ka[mj]), Fb, sub(Kb[ej], Kb[mj]), Ft, t);
    var M = add(K[root], mul(u, a)), E = add(M, mul(l, b));
    var Ea = Ka[ej], Eb = Kb[ej], moved = len(sub(Eb, Ea));
    var planted = moved < 6 || (Ea[1] < 12 && Eb[1] < 12);
    if (planted) { var r = ik(K[root], lerp(Ea, Eb, t), a, b, sub(M, K[root])); M = r.M; E = r.E; }
    K[mj] = M; K[ej] = E;
    if (!arm && Ka['to' + s] && Kb['to' + s]) {
      var td = dirTween(pa, sub(Ka['to' + s], Ka[ej]), pb, sub(Kb['to' + s], Kb[ej]), pf, t);
      K['to' + s] = add(E, mul(td, S.ft));
    }
  });
  Object.keys(Ka).forEach(function (n) { if (!K[n] && Kb[n]) K[n] = lerp(Ka[n], Kb[n], t); });
  var lift = floorPen(K) - ((1 - t) * floorPen(Ka) + t * floorPen(Kb));
  if (lift > 0) Object.keys(K).forEach(function (n) { K[n] = [K[n][0], K[n][1] + lift, K[n][2]]; });
  return { K: K, frames: { pelvis: { up: pf.up, fwd: pf.fwd, right: pf.right }, chest: { up: cf.up, fwd: cf.fwd, right: cf.right } } };
}
API.mix = function (a, b, t) {
  if (b.via && t > 0 && t < 1) { // two legs: a -> via -> b, meeting exactly at the via pose
    var v = b.via, bb = Object.assign({}, b, { via: null }), m = t < 0.5 ? API.mix(a, v, t * 2) : API.mix(v, bb, t * 2 - 1);
    m.hl = b.hl; return m;
  }
  var o = { hl: t > 0 ? b.hl : a.hl };
  ['Y', 'P'].forEach(function (k) {
    if (!a[k] || !b[k]) { o[k] = (t < 0.5 ? a : b)[k]; return; }
    o[k] = t <= 0 ? a[k] : t >= 1 ? b[k] : tweenFigure(a[k], b[k], t);
  });
  return o;
};

root.Pose3D = API;
if (typeof module !== 'undefined') module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
