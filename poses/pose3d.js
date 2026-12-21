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
    } else if (pin && ls.exact) {
      // exact: true puts the knee (or elbow) on its pin, as near as the upper bone allows; the lower bone
      // then points at the target. Used where the knee position is the point, e.g. the triangle lock.
      var Kx = add(A, mul(norm(sub(pin, A)), a)), miss = Math.abs(len(sub(pin, A)) - a);
      if (miss > 3 && ctx.final) ctx.warn.push(who + '.' + limb + ' ' + (arm ? 'elbow' : 'knee') + ' off its mark by ' + miss.toFixed(1) + 'cm');
      var Ex = add(Kx, mul(norm(sub(T, Kx)), b));
      res = { M: Kx, E: Ex, err: len(sub(Ex, T)) };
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
      // thumb: optional direction the thumb points (e.g. 'thumb up' in an armbar); drawn as a short stub off the hand
      if (ls.thumb) { K['tb' + s] = add(res.E, mul(D(ls.thumb, Fr, side), R.hand + 9)); lm['thumb' + s] = K['tb' + s]; }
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
  next.touch = delta && delta.touch; // contacts belong to their own step
  next.lift = (delta && delta.lift) || null; // so does permission to be off the mat
  return next;
}

function solveStep(spec) {
  var ctx = { lm: {}, frames: {}, warn: [], final: false, adj: spec.adj || null }, res = {};
  var order = spec.first === 'Y' ? ['Y', 'P'] : ['P', 'Y'];
  for (var pass = 0; pass < 3; pass++) {
    ctx.final = pass === 2;
    order.forEach(function (w) { if (spec[w]) res[w] = solveFigure(w, spec[w], ctx); });
  }
  res.lm = ctx.lm; res.warn = ctx.warn; res.lift = spec.lift || null;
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
    if (delta.textOnly) sol.textOnly = true; // a words-only step is never drawn: the drawing limits below let it off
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
    // A list of vias is passed through in order, each merged onto the one before.
    var via = null, vp = prev;
    if (delta.via && prev) via = [].concat(delta.via).map(function (v) { vp = mergeStep(vp, v); vp.lift = v.lift || { Y: 'all', P: 'all' }; return { sol: solveStep(vp) }; }); // mid-move: blendFloat judges these
    out.push({ spec: spec, sol: sol, hl: hl, cam: spec.cam || tech.cam, say: spec.say || {}, via: via, touch: spec.touch || null, textOnly: (delta && delta.textOnly) || null, regrip: (delta && delta.regrip) || null, cut: (delta && delta.cut) || null,
      inset: !!(delta.cam && delta.cam.inset) || !!(spec.touch && spec.touch.some(function (c) { return c.show; })) });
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
// Distance between two segments. Written out in plain numbers because the motion search calls it millions of times.
function segDist(p1, q1, p2, q2) {
  var ax = q1[0] - p1[0], ay = q1[1] - p1[1], az = q1[2] - p1[2], bx = q2[0] - p2[0], by = q2[1] - p2[1], bz = q2[2] - p2[2];
  var rx = p1[0] - p2[0], ry = p1[1] - p2[1], rz = p1[2] - p2[2];
  var a = ax * ax + ay * ay + az * az, e = bx * bx + by * by + bz * bz, f = bx * rx + by * ry + bz * rz, s, t;
  if (a < 1e-6 && e < 1e-6) return Math.sqrt(rx * rx + ry * ry + rz * rz);
  if (a < 1e-6) { s = 0; t = Math.min(1, Math.max(0, f / e)); }
  else {
    var c = ax * rx + ay * ry + az * rz;
    if (e < 1e-6) { t = 0; s = Math.min(1, Math.max(0, -c / a)); }
    else {
      var b = ax * bx + ay * by + az * bz, den = a * e - b * b;
      s = den !== 0 ? Math.min(1, Math.max(0, (b * f - c * e) / den)) : 0;
      t = (b * s + f) / e;
      if (t < 0) { t = 0; s = Math.min(1, Math.max(0, -c / a)); } else if (t > 1) { t = 1; s = Math.min(1, Math.max(0, (b - c) / a)); }
    }
  }
  var x = rx + ax * s - bx * t, y = ry + ay * s - by * t, z = rz + az * s - bz * t;
  return Math.sqrt(x * x + y * y + z * z);
}
// Closest points between two segments (a point is a zero-length segment).
function segClosest(p1, q1, p2, q2) {
  var d1 = sub(q1, p1), d2 = sub(q2, p2), r = sub(p1, p2), a = dot(d1, d1), e = dot(d2, d2), f = dot(d2, r), s = 0, t = 0;
  if (a < 1e-6 && e < 1e-6) { s = 0; t = 0; }
  else if (a < 1e-6) { t = Math.min(1, Math.max(0, f / e)); }
  else {
    var c = dot(d1, r);
    if (e < 1e-6) { s = Math.min(1, Math.max(0, -c / a)); }
    else {
      var b = dot(d1, d2), den = a * e - b * b;
      s = den !== 0 ? Math.min(1, Math.max(0, (b * f - c * e) / den)) : 0;
      t = (b * s + f) / e;
      if (t < 0) { t = 0; s = Math.min(1, Math.max(0, -c / a)); } else if (t > 1) { t = 1; s = Math.min(1, Math.max(0, (b - c) / a)); }
    }
  }
  var P = add(p1, mul(d1, s)), Q = add(p2, mul(d2, t));
  return { d: len(sub(P, Q)), p: P, q: Q };
}

// ---------------- Named contacts ----------------
// A step can state what must touch, and the engine measures it:
//   touch: [{ a: 'Y:shinR', b: 'P:torso', gap: 3, side: ['P', 'back'], say: 'shin across their belly', show: true }]
// a, b: a body segment 'Y:shinR' (measured to its surface) or a landmark 'P.kneeR' / ['P.pelvis', [r,u,f], 'P'].
// gap: largest allowed surface gap in cm (default 3). side: optional [frame, direction]: the direction from b to a
// must point that way (frame 'P'/'Y' = that body's pelvis frame, 'PL'/'YL' = chest frame, 'W' = world tokens).
// show: true puts the step's close-up on this contact, labelled with `say`.
var SEGS = {
  shinR: ['knR', 'anR', R.sh], shinL: ['knL', 'anL', R.sh], thighR: ['hipR', 'knR', R.th], thighL: ['hipL', 'knL', R.th],
  footR: ['anR', 'toR', R.ft], footL: ['anL', 'toL', R.ft], handR: ['hdR', 'hdR', R.hand], handL: ['hdL', 'hdL', R.hand],
  forearmR: ['elR', 'hdR', R.fa], forearmL: ['elL', 'hdL', R.fa], upperarmR: ['shR', 'elR', R.ua], upperarmL: ['shL', 'elL', R.ua],
  torso: ['pelvis', 'nb', R.ch], belly: ['pelvis', 'mid', R.ab], chest: ['mid', 'nb', R.ch], hips: ['hipL', 'hipR', R.hipBar],
  shoulders: ['shL', 'shR', R.shBar], neck: ['nb', 'head', R.neck], head: ['head', 'head', S.headR]
};
function feature(sol, f) {
  var s0 = Array.isArray(f) ? f[0] : f;
  if (typeof s0 === 'string' && s0.indexOf(':') > 0) {
    var who = s0.split(':')[0], g = SEGS[s0.split(':')[1]], K = sol[who] && sol[who].K;
    if (!g || !K || !K[g[0]] || !K[g[1]]) return null;
    return { a: K[g[0]], b: K[g[1]], r: g[2], who: who, joint: g[0] };
  }
  var ctx = { lm: sol.lm || {}, frames: { Y: sol.Y && sol.Y.frames, P: sol.P && sol.P.frames }, warn: [], final: false };
  var p = target(f, ctx); if (!p) return null;
  return { a: p, b: p, r: 0, who: s0.split('.')[0] };
}
// Frames for side and align: 'P'/'Y' pelvis, 'PL'/'YL' chest, 'PH'/'YH' head (up along the neck to the crown, fwd where the face looks).
function contactFrame(sol, fr) {
  var o = sol[fr[0]]; if (!o) return null;
  if (fr[1] === 'H') { var K = o.K, up = norm(sub(K.head, K.nb)), f = K.fc ? sub(K.fc, K.head) : o.frames.chest.fwd; return frame(up, f); }
  return o.frames[fr[1] === 'L' ? 'chest' : 'pelvis'];
}
function contactName(c) { return c.say || ((Array.isArray(c.a) ? c.a[0] : c.a) + ' to ' + (Array.isArray(c.b) ? c.b[0] : c.b)); }
// For each contact: surface gap, side score, and an error in cm (0 when met).
function contacts(sol, touch) {
  return (touch || []).map(function (c) {
    var A = feature(sol, c.a), B = c.b === 'mat' ? null : feature(sol, c.b);
    if (!A || (!B && c.b !== 'mat')) return { c: c, err: 99, msg: 'contact ' + contactName(c) + ': missing feature' };
    var cl, gap;
    if (c.b === 'mat') { // on the mat: the lower end (or with flat: true, the higher end) touches y = 0
      var lo = A.a[1] <= A.b[1] ? A.a : A.b, hi = lo === A.a ? A.b : A.a, e = c.flat ? hi : lo;
      cl = { p: e, q: [e[0], 0, e[2]] }; gap = e[1] - A.r; B = { a: cl.q, b: cl.q, r: 0, who: 'mat' };
    } else { cl = segClosest(A.a, A.b, B.a, B.b); gap = cl.d - A.r - B.r; }
    var tol = c.gap == null ? 3 : c.gap, err = Math.max(0, gap - tol), msg = null;
    if (err > 0) msg = 'contact ' + contactName(c) + ': gap ' + gap.toFixed(1) + ' > ' + tol;
    var pen = c.pen == null ? 5 : c.pen; // body on body: pressing in a little reads as contact, more reads as passing through
    if (A.r > 0 && B.r > 0 && gap < -pen) { err += -pen - gap; msg = 'contact ' + contactName(c) + ': sinks in ' + (-gap).toFixed(1) + ' > ' + pen; }
    if (c.align) { // the a segment lies along a direction: |cos| >= align[2] (default 0.7)
      var Fa = c.align[0] === 'W' ? null : contactFrame(sol, c.align[0]);
      var ad = D(c.align[1], Fa || frame([0, 1, 0], [0, 0, 1])), sv = sub(A.b, A.a), al = len(sv) > 1e-3 ? Math.abs(dot(norm(sv), ad)) : 1, an = c.align[2] == null ? 0.7 : c.align[2];
      if (al < an) { err += (an - al) * 20; msg = (msg ? msg + '; ' : 'contact ' + contactName(c) + ': ') + 'not lying ' + c.align[1] + ' (' + al.toFixed(2) + ' < ' + an + ')'; }
    }
    if (c.side) {
      var fr = c.side[0], F = fr === 'W' ? null : contactFrame(sol, fr);
      var dir = D(c.side[1], F || frame([0, 1, 0], [0, 0, 1]));
      var v = sub(cl.p, cl.q);
      if (len(v) < 1e-3) v = sub(lerp(A.a, A.b, 0.5), lerp(B.a, B.b, 0.5)); // touching or crossing: compare centres
      var sc = dot(norm(v), dir), need = c.cos == null ? 0.3 : c.cos;
      if (sc < need) { err += (need - sc) * 20; msg = (msg ? msg + '; ' : 'contact ' + contactName(c) + ': ') + 'wrong side (' + sc.toFixed(2) + ' < ' + need + ')'; }
    }
    // ring point: where they meet; when pressed together, the point of a nearest the middle of b
    var at = lerp(cl.p, cl.q, 0.5);
    if (gap < 0 && B.r > 0) { var bm = lerp(B.a, B.b, 0.5); at = segClosest(A.a, A.b, bm, bm).p; }
    if (c.ring != null) at = lerp(A.a, A.b, c.ring); // ring: fraction along a, for "the middle of the shin
    return { c: c, gap: gap, err: err, msg: msg, at: at, A: A, B: B };
  });
}
// Arms may grip arms, but a forearm or upper arm must not pass through the other person's arm.
// The last 30% of the forearm (wrist and hand) is left out so grips on sleeves and wrists stay legal.
function armThrough(KY, KP) {
  var out = [];
  var segs = function (K) { return [['R forearm', K.elR, lerp(K.elR, K.hdR, 0.7), R.fa], ['L forearm', K.elL, lerp(K.elL, K.hdL, 0.7), R.fa], ['R upper arm', K.shR, K.elR, R.ua], ['L upper arm', K.shL, K.elL, R.ua]].filter(function (s) { return s[1] && s[2]; }); };
  segs(KY).forEach(function (x) { segs(KP).forEach(function (y) {
    var d = segDist(x[1], x[2], y[1], y[2]), lim = (x[3] + y[3]) * 0.5 - 0.5;
    if (d < lim) out.push({ n: 'arm through arm: your ' + x[0] + ' passes through their ' + y[0] + ' (' + d.toFixed(0) + ' < ' + lim.toFixed(0) + ')', v: lim - d });
  }); });
  return out;
}

// A body lying on its back rests on the mat: shoulders within 4 cm of it, hips within 6 cm.
// A step where the body really is off the mat (a bridge, hips raised for an armbar, a fall) says so:
//   lift: { Y: 'hips' } allows raised hips, lift: { Y: 'all' } allows everything.
function floats(sol) {
  var out = [];
  ['Y', 'P'].forEach(function (w) {
    var o = sol[w]; if (!o) return;
    var K = o.K, c = o.frames.chest, ok = sol.lift && sol.lift[w];
    if (ok === 'all' || c.fwd[1] < 0.7 || Math.abs(c.up[1]) > 0.45) return;
    var sh = Math.min(K.nb[1] - R.ch, K.shR[1] - R.shBar, K.shL[1] - R.shBar);
    var hp = Math.min(K.pelvis[1] - R.ab, K.hipR[1] - R.hipBar, K.hipL[1] - R.hipBar);
    if (sh > 0) out.push({ w: w, n: 'shoulders', v: sh, over: sh, bad: sh > 4 }); // the solver aims lower than the check
    if (hp > 1.5 && ok !== 'hips') out.push({ w: w, n: 'hips', v: hp, over: hp - 1.5, bad: hp > 6 });
  });
  return out;
}

// The torso surfaces that rest on the mat, with the height of each surface above it (negative: sunk in).
// On your side the spine sits about 26 cm up, not 14 as on your back, because the bottom shoulder is under it.
var SINK_MAX = 4; // a soft body presses in a little
function torsoHeights(K) {
  return [['hips', 'pelvis', R.ab], ['waist', 'mid', R.ab], ['upper back', 'nb', R.ch], ['right shoulder', 'shR', R.shBar], ['left shoulder', 'shL', R.shBar], ['right hip', 'hipR', R.hipBar], ['left hip', 'hipL', R.hipBar], ['head', 'head', S.headR]]
    .map(function (q) { return { n: q[0], v: K[q[1]][1] - q[2] }; });
}

// What an arm can do: with the hand in front of you the elbow cannot sit behind your back, and an elbow folds to about 30 degrees
// (aim for 35 or more; a via pose, which is only passed through, is let off).
function armLimits(sol, w) {
  var o = sol[w], out = []; if (!o) return out;
  var K = o.K, c = o.frames.chest, at = function (p, v) { return dot(sub(p, K.nb), v); };
  [['R', 1, 'right'], ['L', -1, 'left']].forEach(function (s) {
    var E = K['el' + s[0]], H = K['hd' + s[0]], Sh = K['sh' + s[0]];
    if (at(E, c.fwd) < -10 && at(H, c.fwd) > 2 && at(E, c.right) * s[1] < 8) out.push(w + ' ' + s[2] + ' elbow is behind the back (' + (-at(E, c.fwd)).toFixed(0) + ' cm) with the hand in front');
    var u = norm(sub(Sh, E)), v = norm(sub(H, E)), a = Math.acos(Math.max(-1, Math.min(1, dot(u, v)))) * 180 / Math.PI;
    if (a < 21 && !(sol.lift && sol.lift.Y === 'all' && sol.lift.P === 'all')) out.push(w + ' ' + s[2] + ' elbow folded to ' + a.toFixed(0) + ' degrees');
    var Tb = K['tb' + s[0]]; // a drawn thumb or finger stub: a wrist bends about 90 degrees each way, so the stub may not point back along the forearm
    if (Tb && !sol.textOnly) { var fa = norm(sub(H, E)), tb = norm(sub(Tb, H)), wa = Math.acos(Math.max(-1, Math.min(1, dot(fa, tb)))) * 180 / Math.PI; if (wa > 115) out.push(w + ' ' + s[2] + ' wrist bent ' + wa.toFixed(0) + ' degrees from straight'); }
  });
  return out;
}
var HEADS = 17; // two heads may press cheek to cheek, not merge
// A foot is thin next to a torso, so half the summed radii would let it sink in whole: its middle may press at most 1 cm past the torso's surface.
var TORSO = { hips: 1, belly: 1, chest: 1, head: 1, shoulders: 1 }, FOOT = { 'R foot': 1, 'L foot': 1 };
function pairLimit(x, y) { return FOOT[x.n] && TORSO[y.n] ? y.r - 1 : FOOT[y.n] && TORSO[x.n] ? x.r - 1 : x.n === 'head' && y.n === 'head' ? HEADS : (x.r + y.r) * 0.5; }
// In a blend two legs may brush in passing: they may overlap 12 cm (10 plus the 2 cm slack), or 2 cm deeper than a key pose already has them.
var LEGI = [9, 10, 11, 12]; // thighs and shins in withFeet order
// A leg pressing into the other torso: at most 12 cm overlap mid-blend (10 plus the slack), or 2 cm deeper than a key pose has it.
var TORSOI = [0, 1, 2, 4, 13]; // hips, belly, chest, head, shoulders
function legTorso(ys, ps) { var o = []; [[ys, ps], [ps, ys]].forEach(function (q) { LEGI.forEach(function (i) { TORSOI.forEach(function (j) { var x = q[0][i], y = q[1][j]; o.push(x.r + y.r - segDist(x.a, x.b, y.a, y.b)); }); }); }); return o; }
function legOver(ys, ps) { var o = []; LEGI.forEach(function (i) { LEGI.forEach(function (j) { var x = ys[i], y = ps[j]; o.push(x.r + y.r - segDist(x.a, x.b, y.a, y.b)); }); }); return o; }
function check(sol, touch) {
  var w = sol.warn.slice();
  ['Y', 'P'].forEach(function (k) {
    if (!sol[k]) return;
    var K = sol[k].K;
    [['pelvis', 8], ['head', 9], ['knR', 5], ['knL', 5], ['anR', 3.5], ['anL', 3.5], ['hdR', 4], ['hdL', 4], ['elR', 4], ['elL', 4], ['toR', 2], ['toL', 2]].forEach(function (q) {
      if (K[q[0]] && K[q[0]][1] < q[1] - 2.5) w.push(k + '.' + q[0] + ' below mat (' + K[q[0]][1].toFixed(0) + ')');
    });
  });
  ['Y', 'P'].forEach(function (k) {
    if (sol[k]) torsoHeights(sol[k].K).forEach(function (h) { if (h.v < -SINK_MAX) w.push(k + ' ' + h.n + ' sinks ' + (-h.v).toFixed(0) + ' cm into the mat'); });
  });
  if (sol.Y && sol.P) {
    var A = parts(sol.Y.K), B = parts(sol.P.K);
    A.forEach(function (x) { B.forEach(function (y) {
      var d = segDist(x.a, x.b, y.a, y.b), lim = x.n === 'head' && y.n === 'head' ? HEADS : (x.r + y.r) * 0.5;
      if (d < lim) w.push('overlap: your ' + x.n + ' / their ' + y.n + ' (' + d.toFixed(0) + ' < ' + lim.toFixed(0) + ')');
    }); });
    armThrough(sol.Y.K, sol.P.K).forEach(function (o) { w.push(o.n); });
    var FY = withFeet(sol.Y.K), FP = withFeet(sol.P.K);
    FY.forEach(function (x) { FP.forEach(function (y) {
      if (!(FOOT[x.n] && TORSO[y.n]) && !(FOOT[y.n] && TORSO[x.n])) return;
      var d = segDist(x.a, x.b, y.a, y.b), lim = pairLimit(x, y);
      if (d < lim) w.push('overlap: your ' + x.n + ' / their ' + y.n + ' (' + d.toFixed(0) + ' < ' + lim.toFixed(0) + ')');
    }); });
  }
  ['Y', 'P'].forEach(function (k) { w = w.concat(armLimits(sol, k)); });
  contacts(sol, touch).forEach(function (r) { if (r.msg) w.push(r.msg); });
  floats(sol).forEach(function (o) { if (o.bad) w.push(o.w + ' ' + o.n + ' float ' + o.v.toFixed(0) + ' cm above the mat'); });
  return w;
}

// Pick a camera position around point E with a clear line of sight (no body part in between).
function partsAll(fd, skip) {
  var out = [];
  ['Y', 'P'].forEach(function (k) {
    if (!fd[k]) return;
    var K = fd[k].K, c = function (a, b, r, n) { if (K[a] && K[b] && !(k === 'Y' && skip && skip.indexOf(n) >= 0)) out.push({ a: K[a], b: K[b], r: r, key: k + ':' + a + '-' + b }); };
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
// Camera position for a close-up of contact point E: no body part between, except the parts touching E.
function contactView(E, fd, pref, dist, el0) {
  var ex = (fd.focus && fd.focus.ex) || [], ps = partsAll(fd).filter(function (q) { return ex.indexOf(q.key) < 0; }), best = null;
  var az0 = Math.atan2(pref[0], pref[2]);
  for (var ia = -6; ia <= 6; ia++) for (var el = 0.25; el <= 1.45; el += 0.3) {
    var az = az0 + ia * 0.35, d = [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)];
    var C = add(E, mul(d, dist)), blocked = 0;
    ps.forEach(function (q) { var m = segDist(E, C, q.a, q.b); if (m < q.r + 2) blocked += 1 + (q.r + 2 - m) / 4; });
    if (C[1] < 10) blocked += 5;
    var sc = blocked + Math.abs(ia) * 0.12 + (el0 != null ? Math.abs(el - el0) * 0.6 : 0);
    if (!best || sc < best.s) best = { s: sc, c: C };
  }
  return best.c;
}
// Is the end of this limb of yours out of sight from camera position C (something other than the limb itself in the way)?
function limbHidden(fd, C, limb, joint) {
  var E = fd.Y.K[joint]; if (!E) return false;
  var d = norm(sub(C, E)), r = norm(cross(d, [0, 1, 0])), u = cross(r, d), ps = partsAll(fd, [limb]); // hidden only when its middle and all four edges are covered
  return [[0, 0], [5, 0], [-5, 0], [0, 5], [0, -5]].every(function (o) {
    var P = add(E, add(mul(r, o[0]), mul(u, o[1]))), A = add(P, mul(d, 6));
    return ps.some(function (q) { return segDist(A, C, q.a, q.b) < q.r * 0.95; });
  });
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
  if (fd.focus && fd.Y.K[fd.focus.j]) { // the contact the step names counts most
    var Ef = add(fd.Y.K[fd.focus.j], fd.focus.off), ex2 = fd.focus.ex || [], ps2 = partsAll(fd).filter(function (q) { return ex2.indexOf(q.key) < 0; });
    var df = norm(sub(C, Ef)), Af = add(Ef, mul(df, 4)), bl = ps2.some(function (q) { return segDist(Af, C, q.a, q.b) < q.r; });
    total += 6; if (!bl) score += 6;
  }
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
function penalty(sol, touch) {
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
    armThrough(sol.Y.K, sol.P.K).forEach(function (o) { p += 2 * (o.v + 2) * (o.v + 2); });
  }
  contacts(sol, touch).forEach(function (r) { if (r.err > 0) p += 3 * (r.err + 1) * (r.err + 1); });
  floats(sol).forEach(function (o) { p += 3 * o.over * o.over; });
  return p;
}
// relax: { wS: 6 } also keeps the solver from pressing a torso into the mat (check() fails it at SINK_MAX).
function sinkPenalty(sol) {
  var p = 0;
  ['Y', 'P'].forEach(function (k) { if (sol[k]) torsoHeights(sol[k].K).forEach(function (h) { var v = 0.5 - SINK_MAX - h.v; if (v > 0) p += v * v; }); });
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
    var sol = solveStep(sp);
    return penalty(sol, spec.touch) + (opt.wS ? opt.wS * sinkPenalty(sol) : 0) + drift;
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
    return { fd: fds[i], textOnly: x.textOnly || null, cut: x.cut || null, cam: Object.assign({}, c, { inset: x.inset, insetLeft: !!(x.inset && x.cam && x.cam.insetLeft) }) }; // the inset belongs to its own step only
  });
}
var API = { limbHidden: limbHidden, floats: floats, S: S, R: R, contacts: contacts, SEGS: SEGS, build: build, stepViews: stepViews, relax: relax, visScore: visScore, bestView: bestView, relaxStep: relaxStep, penalty: penalty, clearView: clearView, autoCam: autoCam, camPos: camPos, solveStep: solveStep, check: check, LIMBS: LIMBS, add: add, sub: sub, lerp: lerp, len: len, norm: norm };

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
    for (var i = 0; i < 28; i++) f.caps.push(Cap(PAL[w].gi));
    for (var j = 0; j < 4; j++) { var hg = Cap(HALO, true); hg.userData.c.castShadow = hg.userData.a.castShadow = hg.userData.b.castShadow = false; f.halos.push(hg); }
    [f.hair, f.nose].forEach(function (m) { m.castShadow = true; scene.add(m); });
    f.eyes.forEach(function (m) { scene.add(m); });
    f.belt.castShadow = true; scene.add(f.belt);
    return (figs[w] = f);
  }
  function draw(w, K, frames, active) {
    var f = fig(w), p = PAL[w], i = 0, hi = 0;
    var act = function () { return p.gi; };
    var nk = function (n) { return n.replace(/^_w/, 'hd'); }; // the drawn forearm ends at the wrist; contacts name the hand
    var C = function (a, b, r, m) { f.caps[i].userData.key = w + ':' + nk(a) + '-' + nk(b); setCap(f.caps[i++], K[a], K[b], r, m); };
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
      if (K['tb' + s]) C('hd' + s, 'tb' + s, 3.2, p.hand);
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
  // Contact close-ups: the partner's parts that make the contact stay solid; the rest of them turns see-through.
  var GHOST = {};
  function ghost(m, op) { var id = m.uuid + ':' + (op || 0.28); if (!GHOST[id]) { GHOST[id] = m.clone(); GHOST[id].transparent = true; GHOST[id].opacity = op || 0.28; GHOST[id].depthWrite = false; } return GHOST[id]; }
  // cf: the close-up focus. Partner parts in cf.keep stay solid, cf.half are half see-through (the named part when
  // xray is 'all'), the rest see-through; your arms (cf.gY) also go see-through when xray is 'all'.
  // cf.fade is the simpler way: the named groups fade away, everything else on both bodies stays solid and the glow is off.
  // Groups: 'Y:armR' 'Y:armL' 'Y:arms' 'Y:legR' 'Y:legL' 'Y:legs' 'Y:head' 'Y:torso' 'Y:hips' 'Y:upper' (arms, head and torso), same for P.
  function groupOf(key) {
    var q = /^(\w):_?(\w+)-_?(\w+)$/.exec(key || ''); if (!q) return [];
    var w = q[1], a = q[2], b = q[3], s = (/^(sh|el|hd|w|hip|kn|an)([RL])$/.exec(a) || [])[2], pair = a === 'shL' && b === 'shR', hips = a === 'hipL' && b === 'hipR';
    if (hips) return [w + ':hips'];
    if (/head/.test(b)) return [w + ':head', w + ':upper'];
    if (s && !pair && /^(sh|el|hd|w)[RL]$/.test(a)) return [w + ':arm' + s, w + ':arms', w + ':upper'];
    if (s && !pair) return [w + ':leg' + s, w + ':legs'];
    return [w + ':torso', w + ':upper'];
  }
  function fadeOut(on, cf) {
    var inF = function (key) { return groupOf(key).some(function (g) { return cf.fade.indexOf(g) >= 0; }); };
    ['P', 'Y'].forEach(function (w) {
      var f = figs[w]; if (!f) return;
      f.caps.forEach(function (g) {
        if (!g.visible) return;
        var u = g.userData, op = on && inF(u.key) ? 0.05 : 0;
        if (!u.m0) u.m0 = u.c.material;
        var m = op ? ghost(u.m0, op) : u.m0;
        [u.c, u.a, u.b].forEach(function (x) { x.material = m; x.castShadow = !op; });
        if (u.oc) { u.oa.visible = u.ob.visible = !op; u.oc.visible = !op && u.c.visible; }
        if (!on) u.m0 = null;
      });
      f.halos.forEach(function (h) { if (on) { h.userData.was = h.visible; h.visible = false; } else h.visible = h.userData.was; });
      [[f.hair, 'head'], [f.nose, 'head'], [f.eyes[0], 'head'], [f.eyes[1], 'head'], [f.belt, 'hips']].forEach(function (q) { // the belt stays with the hips
        var x = q[0]; if (on) { x.userData.was = x.visible; if (cf.fade.indexOf(w + ':' + q[1]) >= 0 || (q[1] === 'head' && cf.fade.indexOf(w + ':upper') >= 0)) x.visible = false; } else x.visible = x.userData.was;
      });
    });
    return true;
  }
  function xray(on, cf) {
    if (cf && cf.fade) { return fadeOut(on, cf); }
    if (!figs.P) return false;
    var has = function (list, key) { return (list || []).indexOf(key) >= 0 || (list || []).indexOf((key || '').replace(/^(\w):(\w+)-(\w+)$/, '$1:$3-$2')) >= 0; };
    ['P', 'Y'].forEach(function (w) {
      var f = figs[w]; if (!f) return;
      f.caps.forEach(function (g) {
        if (!g.visible) return;
        var u = g.userData, op = 0, key = (u.key || '').replace(/^(\w:hd[RL])-tb([RL])$/, '$1-hd$2'); // a thumb goes with its hand
        if (on && w === 'P') op = has(cf.keep, key) ? 0 : has(cf.half, key) ? 0.35 : 0.1;
        if (on && w === 'Y') op = (cf.xall && /^Y:(sh|el|hd)[RL]-/.test(key) && !has(cf.keep, key)) || has(cf.thru, key) ? 0.25 : 0;
        if (on && w === 'P' && has(cf.thru, key)) op = 0.2;
        if (!u.m0) u.m0 = u.c.material;
        var m = op ? ghost(u.m0, op) : u.m0;
        [u.c, u.a, u.b].forEach(function (x) { x.material = m; x.castShadow = !op; });
        if (u.oc) { u.oa.visible = u.ob.visible = !op; u.oc.visible = !op && u.c.visible; }
        if (!on) u.m0 = null;
      });
    });
    var f = figs.P;
    [f.belt, f.hair, f.nose].forEach(function (x) { x.material = on ? ghost(x.userData.m0 || (x.userData.m0 = x.material)) : (x.userData.m0 || x.material); });
    return true;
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
    if (opt.badges !== false && frameData.Y) badges(ctx2d, w, h, frameData, sc, camPos(Object.assign({}, cam, { at: at })));
    // Close-up inset on the first highlighted limb of yours
    var KEY = { rh: 'hdR', lh: 'hdL', rf: 'anR', lf: 'anL' }, NAME = { rh: 'Right hand', lh: 'Left hand', rf: 'Right leg', lf: 'Left leg' };
    var focus = opt.focus;
    if (!focus && frameData.P && frameData.hl) frameData.hl.some(function (l) { var K2 = frameData.Y.K[KEY[l]], m = 1e9;
      ['head', 'nb', 'mid', 'pelvis', 'hdR', 'hdL', 'knR', 'knL', 'anR', 'anL', 'elR', 'elL'].forEach(function (n) { var q = frameData.P.K[n]; if (q && K2) m = Math.min(m, len(sub(q, K2))); });
      if (m < 40) { focus = l; return true; } return false; });
    var cf = frameData.focus && frameData.Y && frameData.Y.K[frameData.focus.j] ? frameData.focus : null;
    if (opt.inset !== false && (cf || (focus && frameData.Y && frameData.Y.K[KEY[focus]]))) {
      var E = cf ? add(frameData.Y.K[cf.j], cf.off) : frameData.Y.K[KEY[focus]], cp = [camera.position.x, camera.position.y, camera.position.z];
      var Ec = cf && cf.look ? cf.look : cf && cf.cj && frameData.Y.K[cf.cj] ? add(frameData.Y.K[cf.cj], cf.coff) : E; // look at the middle of the two parts
      var near = (cf && cf.dist) || opt.insetDist || (cf ? 125 : 95), vw = cf && cf.view, va = vw ? vw[0] * Math.PI / 180 : 0, ve = vw ? vw[1] * Math.PI / 180 : 0, c2 = cf ? (vw ? add(Ec, mul([Math.sin(va) * Math.cos(ve), Math.sin(ve), Math.cos(va) * Math.cos(ve)], near)) : add(Ec, sub(contactView(E, frameData, norm(sub(cp, E)), near), E))) : clearView(E, frameData, [focus], norm(sub(cp, E)), near);
      var iw = Math.round(w * (cf ? 0.4 : 0.34)), ih = Math.round(h * (cf ? 0.44 : 0.4)), ix = opt.insetLeft ? Math.round(6 * sc) : w - iw - Math.round(6 * sc), iy = Math.round(6 * sc);
      renderer.setSize(iw, ih, false);
      camera.aspect = iw / ih; camera.updateProjectionMatrix();
      camera.position.set(c2[0], c2[1], c2[2]); camera.lookAt(Ec[0], Ec[1], Ec[2]);
      // contact close-ups see through the partner (x-ray), so a shin across their belly or a calf
      // behind their knee shows even when their body is in front of it
      var xr = cf && (figs.P || cf.fade) ? xray(true, cf) : null;
      renderer.render(scene, camera);
      if (xr) xray(false, cf.fade ? cf : null);
      ctx2d.save();
      ctx2d.fillStyle = '#ffffff'; ctx2d.fillRect(ix - 2 * sc, iy - 2 * sc, iw + 4 * sc, ih + 4 * sc);
      ctx2d.drawImage(renderer.domElement, ix, iy, iw, ih);
      if (cf) { // ring the contact point in the close-up
        var q2 = P2(E, iw, ih);
        ctx2d.beginPath(); ctx2d.arc(ix + q2[0], iy + q2[1], 15 * sc, 0, Math.PI * 2);
        ctx2d.lineWidth = 2.5 * sc; ctx2d.strokeStyle = '#ffffff'; ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.arc(ix + q2[0], iy + q2[1], 15 * sc, 0, Math.PI * 2);
        ctx2d.setLineDash([5 * sc, 4 * sc]); ctx2d.lineWidth = 2 * sc; ctx2d.strokeStyle = '#d0021b'; ctx2d.stroke(); ctx2d.setLineDash([]);
      }
      ctx2d.strokeStyle = cf ? '#d0021b' : focus[1] === 'h' ? '#ff7a00' : '#0fb589'; ctx2d.lineWidth = 3 * sc;
      ctx2d.strokeRect(ix - 1.5 * sc, iy - 1.5 * sc, iw + 3 * sc, ih + 3 * sc);
      var label = cf ? 'Close-up: ' + cf.say : 'Close-up: your ' + NAME[focus].toLowerCase(), fs = 10.5, lines = [label];
      ctx2d.textAlign = 'left'; ctx2d.textBaseline = 'middle';
      var fit = function () { ctx2d.font = '700 ' + Math.round(fs * sc) + 'px system-ui, sans-serif'; return lines.every(function (l) { return ctx2d.measureText(l).width <= iw - 10 * sc; }); };
      while (!fit() && fs > 9) fs -= 0.5;
      if (!fit()) { var wds = label.split(' '), h2 = Math.ceil(wds.length / 2); lines = [wds.slice(0, h2).join(' '), wds.slice(h2).join(' ')]; fs = 10.5; while (!fit() && fs > 8) fs -= 0.5; }
      var lh2 = (fs + 3) * sc, bh = lines.length * lh2 + 3 * sc;
      var by = cf ? iy + ih + 1.5 * sc : iy + ih - bh; // a contact label sits under the picture so it hides nothing
      ctx2d.fillStyle = ctx2d.strokeStyle; ctx2d.fillRect(ix - 1.5 * sc, by, iw + 3 * sc, bh + 1.5 * sc);
      ctx2d.fillStyle = '#ffffff';
      lines.forEach(function (l, li) { ctx2d.fillText(l, ix + 6 * sc, by + 1.5 * sc + lh2 * (li + 0.5)); });
      ctx2d.restore();
    }
  }
  var proj = new THREE.Vector3();
  function P2(p, w, h) { proj.set(p[0], p[1], p[2]).project(camera); return [(proj.x + 1) / 2 * w, (1 - proj.y) / 2 * h, proj.z]; }
  // A badge for a hand or foot that is behind something is hollow with a dashed line, so it never seems to name the limb in front.
  function badges(c, w, h, fd, s, C) {
    var K = fd.Y.K, items = [['rh', 'hdR', 'RH'], ['lh', 'hdL', 'LH'], ['rf', 'anR', 'RL'], ['lf', 'anL', 'LL']];
    var placed = [];
    items.forEach(function (it) {
      var on = fd.hl && fd.hl.indexOf(it[0]) >= 0;
      if (!on) return;
      var q = P2(K[it[1]], w, h), r = 11 * s, behind = C && limbHidden(fd, C, it[0], it[1]), col = it[0][1] === 'h' ? '#ff7a00' : '#0fae84';
      var x = q[0], y = q[1] - 24 * s;
      placed.forEach(function (o) { if (Math.abs(o[0] - x) < 2 * r + 2 && Math.abs(o[1] - y) < 2 * r + 2) x = o[0] + 2 * r + 4; });
      placed.push([x, y]);
      c.save();
      c.strokeStyle = 'rgba(20,20,30,0.75)'; c.lineWidth = 1.5 * s;
      if (behind && c.setLineDash) c.setLineDash([3 * s, 3 * s]);
      c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(x, y + r); c.stroke();
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
      c.fillStyle = behind ? 'rgba(255,255,255,0.92)' : col; c.fill();
      c.lineWidth = 2.5 * s; c.strokeStyle = behind ? col : '#ffffff'; c.stroke(); if (c.setLineDash) c.setLineDash([]);
      c.fillStyle = behind ? '#1b1524' : '#ffffff'; c.font = '700 ' + Math.round(10 * s) + 'px system-ui, sans-serif';
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(it[2], x, y + 0.5);
      c.restore();
    });
  }
  return { render: render, renderer: renderer };
};

// Frame data for drawing: keypoints + frames, optionally interpolated between two solved steps.
API.frameOf = function (st) {
  var o = { hl: st.hl };
  var show = (st.touch || []).filter(function (c) { return c.show; })[0];
  if (show && st.sol.Y) {
    var r = contacts(st.sol, [show])[0];
    if (r && r.at) {
      var KY = st.sol.Y.K, bj = null, bd = 1e9;
      Object.keys(KY).forEach(function (n) { var dd = len(sub(KY[n], r.at)); if (dd < bd) { bd = dd; bj = n; } });
      var limbs = { R: [], L: [] }, skip = [];
      [r.A, r.B].forEach(function (f) { if (f && f.who === 'Y' && f.joint) { var j = f.joint; skip.push(/R$/.test(j) ? (/^(sh|el|hd)/.test(j) ? 'rh' : 'rf') : /L$/.test(j) ? (/^(sh|el|hd)/.test(j) ? 'lh' : 'lf') : ''); } });
      // the parts that make the contact (a segment's own part, or the parts a landmark sits on) never count as blocking it
      var exk = [], all = partsAll({ Y: st.sol.Y, P: st.sol.P });
      [r.A, r.B].forEach(function (f) { if (!f || f.who === 'mat') return;
        all.forEach(function (q) { if (q.key.indexOf(f.who + ':') !== 0) return;
          var own = f.r > 0 ? (q.a === f.a && q.b === f.b) : segDist(f.a, f.a, q.a, q.b) < q.r + 2;
          if (own && exk.indexOf(q.key) < 0) exk.push(q.key); }); });
      all.forEach(function (q) { if (segDist(r.at, r.at, q.a, q.b) < q.r + 4 && exk.indexOf(q.key) < 0) exk.push(q.key); }); // and whatever is right at the contact
      // frame both touching parts: centre between them, distance to fit their extent
      var pts = [r.A.a, r.A.b, r.B.a, r.B.b, r.at], cen = mul(pts.reduce(add, [0, 0, 0]), 1 / pts.length), ext = 0;
      pts.forEach(function (q) { ext = Math.max(ext, len(sub(q, cen))); });
      ext += Math.max(r.A.r, r.B.r);
      var cj = null, cd = 1e9; Object.keys(KY).forEach(function (n) { var dd = len(sub(KY[n], cen)); if (dd < cd) { cd = dd; cj = n; } });
      // xray 'all': for a contact sandwiched between the bodies, the partner (the named part half see-through) and your arms
      // go see-through, so the camera may look through them
      var xall = show.xray === 'all', camEx = exk.slice(), gY = [];
      if (xall) all.forEach(function (q) { if ((q.key.indexOf('P:') === 0 || /^Y:(sh|el|hd)[RL]-/.test(q.key)) && camEx.indexOf(q.key) < 0) camEx.push(q.key); });
      o.focus = { j: bj, off: sub(r.at, KY[bj]), cj: cj, coff: sub(cen, KY[cj]), say: show.say || contactName(show), skip: skip.filter(Boolean), ex: camEx,
        keep: (xall ? exk.filter(function (k) { return k.indexOf('Y:') === 0; }) : exk).concat(show.solid || []), half: xall ? exk.filter(function (k) { return k.indexOf('P:') === 0; }) : [], xall: xall,
        dist: show.dist || Math.max(105, ext * 3.4), view: show.view || null, thru: show.thru || [], fade: show.fade || null, look: show.look || null };
    }
  }
  if (st.via) o.via = st.via.map(function (v) { return API.frameOf({ sol: v.sol, hl: st.hl }); });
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
  ['R', 'L'].forEach(function (s) { // a thumb rides on its hand; it shows in a tween only when both key poses have it
    if (Ka['tb' + s] && Kb['tb' + s] && K['hd' + s]) K['tb' + s] = add(K['hd' + s], lerp(sub(Ka['tb' + s], Ka['hd' + s]), sub(Kb['tb' + s], Kb['hd' + s]), t));
  });
  Object.keys(Ka).forEach(function (n) { if (!K[n] && Kb[n] && !/^tb/.test(n)) K[n] = lerp(Ka[n], Kb[n], t); });
  var lift = floorPen(K) - ((1 - t) * floorPen(Ka) + t * floorPen(Kb));
  if (lift > 0) Object.keys(K).forEach(function (n) { K[n] = [K[n][0], K[n][1] + lift, K[n][2]]; });
  return { K: K, frames: { pelvis: { up: pf.up, fwd: pf.fwd, right: pf.right }, chest: { up: cf.up, fwd: cf.fwd, right: cf.right } } };
}
API.mix = function (a, b, t) {
  if (b.via && t > 0 && t < 1) { // equal legs a -> via(s) -> b, meeting exactly at each via pose
    var ch = [a].concat(b.via, Object.assign({}, b, { via: null })), u = t * (ch.length - 1), i = Math.min(ch.length - 2, Math.floor(u)), m = API.mix(ch[i], ch[i + 1], u - i);
    m.hl = b.hl; m.focus = (t > 0.5 ? b : a).focus; return m;
  }
  var o = { hl: t > 0 ? b.hl : a.hl, focus: (t > 0.5 ? b : a).focus };
  ['Y', 'P'].forEach(function (k) {
    if (!a[k] || !b[k]) { o[k] = (t < 0.5 ? a : b)[k]; return; }
    o[k] = t <= 0 ? a[k] : t >= 1 ? b[k] : tweenFigure(a[k], b[k], t);
  });
  return o;
};

// The two bodies passing through each other while Play blends step a into step b (both from build()).
// Same limits as check() on a still frame, plus BLEND_SLACK cm, because a brief brush in motion does not read as a fault.
// Steps that Play cuts into or out of (cut, textOnly) have no blend. Returns the worst moment of each pair of parts.
function withFeet(K) { return parts(K).concat([{ a: K.shL, b: K.shR, r: R.shBar, n: 'shoulders' }, { a: K.anR, b: K.toR, r: R.ft, n: 'R foot' }, { a: K.anL, b: K.toL, r: R.ft, n: 'L foot' }]); }
var BLEND_SLACK = 2, BLEND_STEPS = 60; // a limb can brush past within 1/30 of a blend, so sample finely
// Which side of each other two crossing arms are on: +1 or -1 while the bones cross, 0 while they don't.
// A change of sign between two samples means one arm went through the other. The last 7% (the palm) is left out: a grip sits there.
var ARMS = [['shR', 'elR', 'R upper arm', 1], ['elR', 'hdR', 'R forearm', 0.93], ['shL', 'elL', 'L upper arm', 1], ['elL', 'hdL', 'L forearm', 0.93]];
var SIDE_NAMES = []; ARMS.forEach(function (x) { ARMS.forEach(function (y) { SIDE_NAMES.push('your ' + x[2] + ' goes through their ' + y[2]); }); });
function armSides(fd) { // one number per pair, in SIDE_NAMES order
  var out = [], KY = fd.Y.K, KP = fd.P.K;
  for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) {
    var x = ARMS[i], y = ARMS[j], p = KY[x[0]], q = KP[y[0]], u = sub(KY[x[1]], p), v = sub(KP[y[1]], q), r = sub(q, p);
    var n = cross(u, v), nn = dot(n, n), s = nn > 1 ? dot(cross(r, v), n) / nn : -1, t = nn > 1 ? dot(cross(r, u), n) / nn : -1, d = nn > 1 ? dot(r, n) / Math.sqrt(nn) : 0;
    var on = s > 0.02 && s < x[3] && t > 0.02 && t < y[3] && Math.abs(d) < 12;
    out.push(on ? (d > 0 ? 1 : -1) : 0);
  }
  return out;
}
var PRESS_ARMS = [5, 6, 7, 8], PRESS_ON = [1, 2, 4, 13]; // in withFeet order: the four arm parts; belly, chest, head, shoulders
var PRESS_NAMES = null;
function armPress(A, B) { // depth of each arm part in the other torso; A, B from withFeet
  var out = [];
  for (var k = 0; k < 2; k++) { var X = k ? B : A, T = k ? A : B;
    for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) { var x = X[PRESS_ARMS[i]], y = T[PRESS_ON[j]]; out.push(x.r + y.r - segDist(x.a, x.b, y.a, y.b)); } }
  if (!PRESS_NAMES) { PRESS_NAMES = []; [['your ', 'their '], ['their ', 'your ']].forEach(function (q) { PRESS_ARMS.forEach(function (i) { PRESS_ON.forEach(function (j) { PRESS_NAMES.push(q[0] + A[i].n + ' / ' + q[1] + A[j].n + ' (pressed in)'); }); }); }); }
  return out;
}
// Both checks below take an optional number of samples and ready-made frames, so a search can look coarsely first and share the work.
API.blendFrames = function (a, b, n) { var A = API.frameOf(a), B = API.frameOf(b), out = []; n = n || BLEND_STEPS; for (var i = 1; i < n; i++) out.push({ t: i / n, m: API.mix(A, B, i / n) }); return out; };
API.blendCheck = function (a, b, n, frames) {
  if (b.cut || a.textOnly || b.textOnly || !a.sol.Y || !a.sol.P || !b.sol.Y || !b.sol.P) return [];
  var A = API.frameOf(a), B = API.frameOf(b), worst = {};
  var note = function (n, over, t) { if (over > BLEND_SLACK && (!worst[n] || over > worst[n].over)) worst[n] = { n: n, over: over, t: t }; };
  // An arm that clamps or pushes may press into the other body, but no deeper part-way than 5 cm or than in either step.
  var pa = armPress(withFeet(A.Y.K), withFeet(A.P.K)), pb = armPress(withFeet(B.Y.K), withFeet(B.P.K)), sides = armSides(A);
  var la = legOver(withFeet(A.Y.K), withFeet(A.P.K)), lb = legOver(withFeet(B.Y.K), withFeet(B.P.K));
  var ta = legTorso(withFeet(A.Y.K), withFeet(A.P.K)), tb = legTorso(withFeet(B.Y.K), withFeet(B.P.K));
  (frames || API.blendFrames(a, b, n)).forEach(function (fr) {
    var t = fr.t, m = fr.m, ys = withFeet(m.Y.K), ps = withFeet(m.P.K), i, j, over;
    var sd = armSides(m);
    for (j = 0; j < sd.length; j++) if (sd[j] * sides[j] < 0) note(SIDE_NAMES[j], 6, t);
    sides = sd;
    var lo = legOver(ys, ps);
    for (j = 0; j < lo.length; j++) { over = lo[j] - Math.max(10, la[j], lb[j]); if (over > BLEND_SLACK) note('your ' + ys[LEGI[j >> 2]].n + ' / their ' + ps[LEGI[j & 3]].n + ' (leg through leg)', over, t); }
    var lt = legTorso(ys, ps);
    for (j = 0; j < lt.length; j++) { over = lt[j] - Math.max(10, ta[j], tb[j]); if (over > BLEND_SLACK) { var k = j % 20, who = j < 20; note((who ? 'your ' : 'their ') + (who ? ys : ps)[LEGI[k / 5 | 0]].n + ' / ' + (who ? 'their ' : 'your ') + (who ? ps : ys)[TORSOI[k % 5]].n + ' (leg into body)', over, t); } }
    var pr = armPress(ys, ps);
    for (j = 0; j < pr.length; j++) { over = pr[j] - Math.max(5, pa[j], pb[j]); if (over > BLEND_SLACK) note(PRESS_NAMES[j], over, t); }
    for (i = 0; i < ys.length; i++) for (j = 0; j < ps.length; j++) {
      if (i > 4 && i < 9 && j > 4 && j < 9) continue; // arms may grip arms; armThrough covers the rest
      var x = ys[i], y = ps[j]; over = pairLimit(x, y) - segDist(x.a, x.b, y.a, y.b);
      if (over > BLEND_SLACK) note('your ' + x.n + ' / their ' + y.n, over, t);
    }
    armThrough(m.Y.K, m.P.K).forEach(function (o) { note(o.n.replace(/^arm through arm: | \([^)]*\)$/g, ''), o.v, t); });
  });
  return Object.keys(worst).map(function (k) { return worst[k]; }).sort(function (p, q) { return q.over - p.over; });
};

// A hand that holds the same part of the other body in both steps must not let go on the way. Only the stretch beyond both steps' own gap counts.
// A step whose text says to change the grip lists that hand: regrip: ['rh'] (yours) or ['P.rh'] (theirs).
var GRIP_SLACK = 4;
var GRIP_HOLD = 3; // a hand this close to a part in both steps is holding it (a stated contact counts as touching at 3 cm)
function gripParts(fd, w, H, s) { // gap from a hand to every part of the other body, and to the owner's other arm (a figure four grips your own wrist)
  var T = withFeet(fd[w === 'Y' ? 'P' : 'Y'].K).map(function (p, i) { return { n: (w === 'Y' ? 'their ' : 'your ') + p.n, gap: segDist(H, H, p.a, p.b) - p.r - R.hand, i: i, own: false }; });
  if (s) { var o = s === 'R' ? 'L' : 'R'; withFeet(fd[w].K).forEach(function (p, i) { if (p.n === o + ' forearm' || p.n === o + ' upper arm') T.push({ n: (w === 'Y' ? 'your own ' : 'their own ') + p.n, gap: segDist(H, H, p.a, p.b) - p.r - R.hand, i: i, own: true }); }); }
  return T;
}
API.gripCheck = function (a, b, n, frames) {
  if (b.cut || a.textOnly || b.textOnly || !a.sol.Y || !a.sol.P || !b.sol.Y || !b.sol.P) return [];
  var A = API.frameOf(a), B = API.frameOf(b), out = [], free = b.regrip || [];
  var grips = [];
  ['Y', 'P'].forEach(function (w) { ['R', 'L'].forEach(function (s) {
    var l = s === 'R' ? 'rh' : 'lh'; if (free.indexOf(w === 'Y' ? l : 'P.' + l) >= 0) return;
    var ga = gripParts(A, w, A[w].K['hd' + s], s), gb = gripParts(B, w, B[w].K['hd' + s], s), best = -1;
    ga.forEach(function (g, i) { if (g.gap < GRIP_HOLD && gb[i].gap < GRIP_HOLD && (best < 0 || g.gap + gb[i].gap < ga[best].gap + gb[best].gap)) best = i; });
    if (best >= 0) grips.push({ w: w, s: s, i: ga[best].i, own: ga[best].own, n: (w === 'Y' ? 'your ' : 'their ') + (s === 'R' ? 'right' : 'left') + ' hand leaves ' + ga[best].n, lim: Math.max(0, ga[best].gap, gb[best].gap), over: 0, t: 0 });
  }); });
  if (grips.length) (frames || API.blendFrames(a, b, n)).forEach(function (fr) { grips.forEach(function (g) {
    var p = withFeet(fr.m[g.own ? g.w : g.w === 'Y' ? 'P' : 'Y'].K)[g.i], H = fr.m[g.w].K['hd' + g.s], o = segDist(H, H, p.a, p.b) - p.r - R.hand - g.lim;
    if (o > g.over) { g.over = o; g.t = fr.t; }
  }); });
  return grips.filter(function (g) { return g.over > GRIP_SLACK; }).map(function (g) { return { n: g.n, over: g.over, t: g.t }; }).sort(function (p, q) { return q.over - p.over; });
};

// A limb passing through its own body, or the torso sinking into the mat, while Play blends step a into step b. Neighbouring parts (which always touch) are left out.
// A key pose may hold a limb against the body on purpose, so only what goes deeper than both key poses counts.
var OWN = (function () {
  var out = [];
  ['R', 'L'].forEach(function (s) {
    var o = s === 'R' ? 'L' : 'R', add2 = function (limb, list) { list.forEach(function (b) { out.push([s + ' ' + limb, b]); }); };
    add2('shin', ['hips', 'belly', 'chest', 'head', o + ' thigh']);
    add2('forearm', ['hips', 'belly', 'chest', 'head', 'R thigh', 'L thigh', 'R shin', 'L shin']);
    add2('upper arm', ['hips', 'R thigh', 'L thigh', 'R shin', 'L shin']);
  });
  ['R', 'L'].forEach(function (s) { var o = s === 'R' ? 'L' : 'R'; ['foot', 'shin', 'thigh'].forEach(function (b) { if (s === 'R' || b !== 'foot') out.push([s + ' foot', o + ' ' + b]); }); });
  out.push(['R shin', 'L shin']); return out;
})();
function ownOver(K) {
  var by = {}; withFeet(K).forEach(function (p) { by[p.n] = p; });
  return OWN.map(function (q) { var x = by[q[0]], y = by[q[1]]; return (x.r + y.r) * 0.5 - segDist(x.a, x.b, y.a, y.b); });
}
// How far the torso's surface sits in the mat. check() allows SINK_MAX in a still.
function torsoSink(K) {
  return torsoHeights(K).reduce(function (m, h) { return Math.max(m, -h.v); }, 0);
}
// A body that lies on its back on the mat in both steps stays down while Play moves between them.
function rests(sol, w) {
  return sol[w] && sol[w].frames.chest.fwd[1] > 0.7 && Math.abs(sol[w].frames.chest.up[1]) < 0.45 && !floats({ Y: w === 'Y' && sol.Y, P: w === 'P' && sol.P }).some(function (o) { return o.bad; });
}
// How far the lowest point of the torso is above the mat: sitting, lying or rolling, the body weight rests there.
function torsoGap(K) {
  return [['pelvis', R.ab], ['mid', R.ab], ['nb', R.ch], ['shR', R.shBar], ['shL', R.shBar], ['hipR', R.hipBar], ['hipL', R.hipBar]]
    .reduce(function (m, q) { return Math.min(m, K[q[0]][1] - q[1]); }, 1e9);
}
function headDown(K) { return K.pelvis[1] > K.nb[1] + 20 && K.head[1] < S.headR + 3; }
API.ownCheck = function (a, b, n, frames) {
  if (b.cut || a.textOnly || b.textOnly) return [];
  var A = API.frameOf(a), B = API.frameOf(b), worst = {};
  var who = ['Y', 'P'].filter(function (w) { return A[w] && B[w]; }), ends = {}, down = {}, sat = {};
  who.forEach(function (w) { down[w] = rests(a.sol, w) && rests(b.sol, w); sat[w] = Math.max(torsoGap(A[w].K), torsoGap(B[w].K)) <= 5; var p = ownOver(A[w].K), q = ownOver(B[w].K); ends[w] = p.map(function (v, i) { return Math.max(0, v, q[i]); }); ends[w].sink = Math.max(torsoSink(A[w].K), torsoSink(B[w].K)); });
  (frames || API.blendFrames(a, b, n)).forEach(function (fr) {
    var t = fr.t, m = fr.m;
    who.forEach(function (w) {
      var sk = torsoSink(m[w].K) - ends[w].sink, sn = (w === 'Y' ? 'your' : 'their') + ' torso / the mat';
      if (sk > BLEND_SLACK && (!worst[sn] || sk > worst[sn].over)) worst[sn] = { n: sn, over: sk, t: t };
      // Rolling over the head: upside down (hips well above the neck) with the head on the mat means the neck takes the weight.
      var Km = m[w].K, hn = S.headR + 3 - Km.head[1], hk = (w === 'Y' ? 'your' : 'their') + ' head takes the weight upside down';
      if (Km.pelvis[1] > Km.nb[1] + 20 && hn > 0 && !(headDown(A[w].K) || headDown(B[w].K)) && (!worst[hk] || hn + 4 > worst[hk].over)) worst[hk] = { n: hk, over: hn + 4, t: t };
      var tg = torsoGap(m[w].K) - 5, tn = (w === 'Y' ? 'your' : 'their') + ' whole torso lifts off the mat';
      if (sat[w] && tg > BLEND_SLACK && (!worst[tn] || tg > worst[tn].over)) worst[tn] = { n: tn, over: tg, t: t };
      if (down[w]) floats(m).forEach(function (o) {
        var fn = (w === 'Y' ? 'your ' : 'their ') + o.n + ' lift off the mat', ov = o.v - (o.n === 'hips' ? 6 : 4);
        if (o.w === w && ov > BLEND_SLACK && (!worst[fn] || ov > worst[fn].over)) worst[fn] = { n: fn, over: ov, t: t };
      });
      ownOver(m[w].K).forEach(function (v, j) {
      var over = v - ends[w][j]; if (!(over > BLEND_SLACK)) return;
      var n = (w === 'Y' ? 'your ' : 'their ') + OWN[j][0] + ' / own ' + OWN[j][1];
      if (!worst[n] || over > worst[n].over) worst[n] = { n: n, over: over, t: t };
    }); });
  });
  return Object.keys(worst).map(function (k) { return worst[k]; }).sort(function (p, q) { return q.over - p.over; });
};
API.ownStill = function (sol) { // how deep limbs sit in their own body in a key pose, for review
  var out = []; ['Y', 'P'].forEach(function (w) { if (sol[w]) ownOver(sol[w].K).forEach(function (v, j) { if (v > 0) out.push({ n: w + ' ' + OWN[j].join(' / '), over: v }); }); });
  return out.sort(function (p, q) { return q.over - p.over; });
};

root.Pose3D = API;
if (typeof module !== 'undefined') module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
