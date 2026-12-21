(function () {
// ---------- 2.8 Distance management + technical lift ----------
// You sit on the mat with your hips at the origin, facing +x, as in the technical lift 1.2-0 (s1.js): left hand posted behind,
// right hand guarding the face. They stand facing you, left foot leading. They circle to your right (+z); you pivot on your hip
// a twelfth of a turn so your feet point at them again, push-kick their lead knee as they step in, and stand up with the
// technical lift as they stagger back. The lift and the stand are the merged poses of 1.2-0 steps 3 and 5, turned with
// CG.smTurned (cards/3.1.js, loaded after this file, so those steps build on first use).
function late(o) {
  ['Y', 'P'].forEach(function (k) {
    var f = o[k], v = null; if (typeof f !== 'function') return; delete o[k];
    Object.defineProperty(o, k, { enumerable: true, configurable: true, get: function () { return v || (v = f()); },
      set: function (x) { Object.defineProperty(o, k, { value: x, enumerable: true, writable: true, configurable: true }); } });
  });
  return o;
}
var LIFT = TECH['1.2-0'].steps;
function lift(k, o) { // 1.2-0 step k+1, every delta merged up to it
  var y = {}; for (var i = 0; i <= k; i++) { var d = LIFT[i].Y; if (!d) continue; if (d.reset) y = JSON.parse(JSON.stringify(d)); else Object.assign(y, JSON.parse(JSON.stringify(d))); }
  y.reset = 1; return Object.assign(y, o || {});
}
var TURN = -30; // they circle to your right: +x turns toward +z
// Them standing at (x, z), facing the origin, left foot forward, hands up.
function them(x, z, o) {
  var f = [-x, 0, -z], l = Math.hypot(f[0], f[2]); f = [f[0] / l, 0, f[2] / l];
  return LIB.M(as('P', LIB.stand(x, z, f, { stag: 'L', wide: 15, y: 92, extra: { rh: { to: ['@.face', [8, -10, 14], 'L'], pole: ['down', 'out'] }, lh: { to: ['@.face', [-8, -8, 18], 'L'], pole: ['down', 'out'] } } })), o || {});
}
var rot = function (p) { var c = Math.cos(TURN * Math.PI / 180), n = Math.sin(TURN * Math.PI / 180); return [p[0] * c + p[2] * n, p[1], -p[0] * n + p[2] * c]; };
var SHAPE = { rf: { to: [50, 32, 8], knee: [22, 40, 12], toe: [1, 0.15, 0] } }; // the top (right) foot up, aimed at their lead knee
var C1 = { az: 268, el: 42, dist: 470, at: [62, 50, 30], fixed: true, norot: true };
TECH['2.8-0'] = { relax: true, hold: 'awaiting review', n: 'Distance management + technical lift', cam: C1,
  steps: [
    { relax: { wD: 0.6, wS: 6 }, Y: lift(1, SHAPE), P: them(140, 0), hl: ['rf', 'lh'],
      touch: [{ a: 'Y:handL', b: 'mat', gap: 2, say: 'your left hand posted' }] },
    late({ relax: { wD: 0.6, wS: 6 }, Y: function () { return CG.smTurned(lift(1, SHAPE), TURN, 0, 0); }, P: function () { var p = rot([140, 0, 0]); return them(p[0], p[2]); }, hl: ['rf', 'lf'],
      touch: [{ a: 'Y:handL', b: 'mat', gap: 2, say: 'your left hand posted' }] }),
    late({ relax: { wD: 0.6, wS: 6 }, Y: function () { return CG.smTurned(lift(1, { up: [-0.75, 1, 0.1], rf: { to: [78, 46, 14], pole: '+y', toe: [0.2, 1, 0] } }), TURN, 0, 0); },
      P: function () { var p = rot([96, 0, 0]); return them(p[0], p[2]); }, hl: ['rf'],
      touch: [{ a: 'Y:footR', b: 'P:shinL', gap: 3, say: 'your heel drives into their lead knee' }, { a: 'Y:handL', b: 'mat', gap: 2, say: 'your left hand posted' }] }),
    late({ lift: { Y: 'all' }, relax: { wD: 0.6 }, Y: function () { return CG.smTurned(lift(2), TURN, 0, 0); },
      P: function () { var p = rot([132, 0, 0]); return them(p[0], p[2], { up: [0.3, 1, 0.17] }); }, hl: ['lh', 'rf', 'lf'] }),
    late({ relax: { wD: 0.6 }, Y: function () { return CG.smTurned(lift(4), TURN, -14, -8); }, P: function () { var p = rot([140, 0, 0]); return them(p[0], p[2]); }, hl: ['rh', 'lh', 'lf'] })
  ] };
TECH['2.8-0'].steps[3].via = {Y: {reset: 1, at: [2.9, 25.9, 3], up: [-0.63, 0.66, -0.47], fwd: [0.64, 0.77, 0.21], chest: {up: [-0.63, 0.66, -0.47], fwd: [0.64, 0.77, 0.21]}, head: [-0.44, 0.79, -0.42], face: [0.77, 0.58, 0.28], rh: {to: [-18.8, 92.2, -10.2], elbow: [-19.5, 77, 17.6]}, rf: {to: [47.6, 15.5, 53.9], knee: [38.7, 47.5, 18.4], toe: [0.82, 0.57, 0.19]}, lh: {to: [-13, 6, -37.2], elbow: [-21.3, 32.2, -54.4]}, lf: {to: [69.8, 22.1, 22.4], knee: [41.2, 52.9, 4.8], toe: [0.75, 0.63, 0.06]}}, P: {reset: 1, at: [99.6, 91.1, 55.2], up: [0.09, 0.99, 0.1], fwd: [-0.79, 0.14, -0.6], chest: {up: [0.09, 0.99, 0.1], fwd: [-0.79, 0.14, -0.6]}, head: [0.1, 0.99, 0.1], face: [-0.79, 0.14, -0.6], rh: {to: [91.7, 154.9, 40.7], elbow: [101.6, 133.5, 19.2]}, rf: {to: [118.4, 6, 51], knee: [101.2, 46.4, 41.2], toe: [-0.87, 0, -0.5]}, lh: {to: [79.1, 157.3, 51.2], elbow: [64.6, 134.3, 67.5]}, lf: {to: [75.6, 6, 61.1], knee: [74.5, 50.5, 54.7], toe: [-0.87, 0, -0.5]}}}; // your heel leaves their knee as your hips lift
})();
