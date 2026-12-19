(function () {
// ---------- 2.4 Escape from the standing side headlock with punches ----------
// The headlock of 2.3-0 (CG.sd1HeadlockP / CG.sd1HeadlockY from cards/2.3.js): they face +x (their right is +z), you are bent
// at their right side, head under their right arm. Their free left fist comes round at your face; your far (right) hand catches
// that wrist and keeps it to the end. They fall backward over your left knee and leg; side mount (CG.smTop / CG.smBottom,
// cards/3.1.js, loaded after this file, so the last step builds on first use).
function late(o) {
  ['Y', 'P'].forEach(function (k) {
    var f = o[k], v = null; if (typeof f !== 'function') return; delete o[k];
    Object.defineProperty(o, k, { enumerable: true, configurable: true, get: function () { return v || (v = f()); },
      set: function (x) { Object.defineProperty(o, k, { value: x, enumerable: true, writable: true, configurable: true }); } });
  });
  return o;
}
var APART = function (list) { return list.map(function (q) { return { a: 'Y:' + q[0], b: 'P:' + q[1], gap: 400, pen: q[2] }; }); };
var LOW = { a: 'P:forearmR', b: ['Y.nb', [0, 4.5, 11], 'L'], gap: -2, align: ['YL', 'right', 0.85], say: 'their forearm low on your neck, about 4 to 5 cm above its base' };
var LOCK = [LOW, { a: 'P:forearmR', b: 'Y:neck', gap: 3, side: ['YH', 'fwd'], cos: 0.3, say: 'their forearm under your throat' },
  { a: 'P:forearmR', b: 'Y.head', gap: 16, near: true, side: ['YH', 'down'], cos: 0.75, say: 'on the neck, below the jaw' },
  { a: 'P:upperarmR', b: 'Y:neck', gap: 5, side: ['YL', 'back'], cos: 0.2, say: 'their arm over the back of your neck' }];
var WRIST = { a: 'Y:handR', b: 'P:forearmL', gap: 3, say: 'your right hand holds their punching wrist' };
var C1 = { az: 235, el: 18, dist: 360, at: [10, 84, 20], fixed: true, norot: true };
TECH['2.4-0'] = { relax: true, hold: 'awaiting review', n: 'Escape from the standing side headlock with punches', cam: C1,
  steps: [
    { relax: { wD: 0.3 },
      P: CG.sd1HeadlockP({ lh: { to: ['Y.face', [4, -10, 4]], pole: ['down', 'back'] } }),
      Y: CG.sd1HeadlockY({ lh: { to: ['Y.nb', [-14, -20, 18], 'L'], pole: ['down', 'out'] }, rh: { to: 'P.wristL', pole: ['down', 'out'] } }), hl: ['rh'],
      touch: [Object.assign({}, WRIST, { say: 'your far hand catches their punching wrist', show: true, view: [100, 5], dist: 150, solid: ['P:shL-elL', 'P:elL-hdL', 'P:hdL-hdL'] })].concat(LOCK, [{ a: 'P:handL', b: 'Y:head', gap: 14, near: true, say: 'their left fist at your face' }]) },
    { relax: { wD: 0.3 },
      Y: { at: [-24, 86, 38], face: [0.1, -0.4, -1], lh: { to: ['P.hipFrontL', [0, 4, 0]], pole: ['down', 'out'] } },
      P: { lh: { to: ['Y.head', [16, -22, 14], 'L'], pole: ['down', 'back'] }, rh: { to: ['Y.nb', [-14, 1, 18], 'L'], elbow: ['Y.nb', [14, -2, 11], 'L'] } }, hl: ['lh'],
      touch: LOCK.concat([WRIST, { a: 'Y:forearmL', b: 'P:hips', gap: 3, say: 'your left arm tight round their waist' }, { a: 'Y:head', b: 'P:torso', gap: 3, say: 'your face hidden against their ribs' }]) },
    { relax: { wD: 0.6 },
      Y: { at: [-19, 82, 37], lf: { to: [24, 6, 8], knee: [32, 44, 20], toe: [0.4, 0, -1] } }, P: { lh: { to: ['Y.nb', [30, -26, 36], 'L'], pole: ['down', 'back'] }, rh: { to: ['Y.nb', [-14, 7, 18], 'L'], elbow: ['Y.nb', [14, 4, 11], 'L'] } }, hl: ['lf'], cam: { az: 262, el: 15, dist: 360, at: [12, 72, 12], fixed: true, norot: true },
      touch: LOCK.concat([WRIST, { a: 'Y.kneeL', b: 'P:shinR', gap: 6, side: ['P', 'back'], cos: 0.4, say: 'your left knee behind their right knee' }]) },
    { lift: { P: 'all' }, relax: { wD: 0.6 }, regrip: ['rh'], cam: { az: 215, el: 18, dist: 340, at: [10, 60, 14], fixed: true, norot: true },
      P: { at: [10, 54, -14], up: [-0.7, 0.62, -0.3], fwd: [0.6, 0.75, -0.1], chest: { up: [-0.75, 0.6, -0.3], fwd: [0.55, 0.8, -0.1] }, head: ['up', 'fwd'], face: [0.4, 0.9, 0],
        rf: { to: [42, 16, 14], pole: '+y', toe: [0.3, 1, 0] }, lf: { to: [36, 22, -14], pole: '+y', toe: [0.3, 1, 0] }, lh: { to: [-30, 50, -36], pole: ['down', 'out'] },
        rh: { to: ['Y.nb', [-14, 7, 16], 'L'], elbow: ['Y.nb', [14, 5, 13], 'L'] } },
      Y: { at: [8, 56, 36], up: [0.25, 0.9, -0.3], fwd: [0.6, -0.4, 0.3], chest: { up: [0.15, 0.85, -0.5], fwd: [0.4, -0.55, 0.6] }, head: ['up', 'fwd'], face: [0.3, -0.8, -0.3],
        rf: { knee: [28, 8, 54], to: [-14, 14, 56], toe: '-x' }, lf: { knee: [26, 22, 8], to: [20, 6, -14], toe: [0.3, 0, -1] },
        rh: { to: ['P.chest', [0, 4, 0]], pole: ['down', 'out'] }, lh: { to: ['P.backHi', [0, 0, -6]], pole: ['down', 'out'] } }, hl: ['lf', 'lh', 'rh'],
      touch: [{ a: 'Y:handR', b: 'P:chest', gap: 3, say: 'your right hand pushes their chest back' }, { a: 'P:forearmR', b: 'Y:neck', gap: 3, say: 'their arm still round your neck' }].concat(APART([['chest', 'forearmR', 10]])) },
    late({ relax: { wD: 0.3, wS: 6 }, regrip: ['rh'], cut: 'landing in side mount: their headlock arm and your near arm change sides; four via searches (with starting guesses, a raised-arm pass and their arm dropped to the mat) found no path without one arm passing through the other', cam: { az: 200, el: 30, dist: 300, at: [-14, 30, 14], fixed: true, norot: true },
      P: function () { return CG.smBottom({ rh: { to: ['Y.shBackL', [0, 6, 0]], pole: ['+y', '-x'] }, lh: { to: [-26, 8, -40], pole: ['+y', '-z'] } }); },
      Y: function () { return CG.smTop({ head: [0.3, 1, -0.4], face: [0.2, -0.3, -1], lh: { to: [-62, 6, -14], elbow: [-64, 10, 18] }, rh: { to: 'P.wristL', pole: ['+y', '+x'] } }); }, hl: ['rh', 'lh'],
      touch: [{ a: 'Y:chest', b: 'P:chest', gap: 3, say: 'your chest on their chest' }, { a: 'Y:handR', b: 'P:forearmL', gap: 3, say: 'your right hand pins their left wrist' }] })
  ] };
TECH['2.4-0'].steps[1].via = {Y: {reset: 1, at: [-25.6, 88.9, 36.9], up: [0.9, 0.5, -0.21], fwd: [0.48, -0.86, -0.06], chest: {up: [0.93, 0.43, -0.22], fwd: [0.41, -0.9, -0.07]}, head: [0.89, 0.42, -0.17], face: [0.21, -0.71, -0.68], rh: {to: [34, 97.9, 25.7], elbow: [20.4, 80.7, 49]}, rf: {to: [-40, 6, 70], knee: [-24.5, 47.5, 65.7], toe: [0.94, 0, 0.29]}, lh: {to: [17.2, 97.3, -2.4], elbow: [-1.36, 96.4, -10.9]}, lf: {to: [4, 6, 30], knee: [-12.5, 47.8, 21], toe: [1, -0.01, -0.23]}}, P: {reset: 1, at: [31, 91.2, 2.3], up: [0.03, 1, 0.08], fwd: [1.01, -0.03, -0.01], chest: {up: [0.06, 0.98, 0.18], fwd: [1, -0.06, -0.01]}, head: [0.46, 0.71, 0.54], face: [0.77, -0.62, 0.16], rh: {to: [31.8, 102.1, 13.1], elbow: [29.9, 110.1, 44]}, rf: {to: [36.2, 5.9, 16], knee: [45.3, 49.1, 25.7], toe: [0.98, 0.01, 0.2]}, lh: {to: [38.8, 99.7, 33], elbow: [29.6, 118.1, 8.4]}, lf: {to: [28, 6, -14], knee: [38.9, 49.3, -19.7], toe: [0.98, 0, -0.2]}}}; // your left arm slides round their waist
TECH['2.4-0'].steps[2].via = {Y: {reset: 1, at: [-16.7, 85, 34], up: [0.76, 0.64, -0.15], fwd: [0.62, -0.78, -0.15], chest: {up: [0.81, 0.57, -0.16], fwd: [0.55, -0.83, -0.15]}, head: [0.81, 0.57, -0.16], face: [0.08, -0.38, -0.92], rh: {to: [36, 100.7, 28.4], elbow: [23.7, 84, 53]}, rf: {to: [-40, 6, 70], knee: [-17.2, 44.1, 62.8], toe: [0.96, 0, 0.29]}, lh: {to: [43.9, 104.2, -13.1], elbow: [12.6, 99.5, -17.6]}, lf: {to: [14, 6, 19], knee: [10.1, 50.8, 21.7], toe: [0.76, 0.05, -0.64]}}, P: {reset: 1, at: [28.5, 93, 3], up: [0.08, 0.99, 0.09], fwd: [0.99, -0.09, 0.09], chest: {up: [0.1, 0.98, 0.18], fwd: [0.99, -0.11, 0.08]}, head: [0.45, 0.68, 0.58], face: [0.77, -0.63, 0.15], rh: {to: [35.9, 108.9, 8.6], elbow: [34.3, 110, 40.6]}, rf: {to: [36, 6, 16], knee: [39.7, 50.3, 23.6], toe: [0.98, 0, 0.2]}, lh: {to: [39.5, 101.9, 35.8], elbow: [34.1, 121.7, 11.3]}, lf: {to: [28, 6.1, -14], knee: [37.3, 50.7, -17.5], toe: [0.98, 0, -0.2]}}}; // your left knee steps in behind their knee
TECH['2.4-0'].steps[3].via = [{Y: {reset: 1, at: [-25.9, 54.4, 34.4], up: [0.47, 0.79, -0.33], fwd: [0.82, -0.62, 0.04], chest: {up: [0.47, 0.79, -0.33], fwd: [0.83, -0.59, 0.11]}, head: [0.7, 0.65, -0.28], face: [0.22, -0.58, -0.78], rh: {to: [14.1, 96.3, 17.5], elbow: [26.3, 86.6, 45.5]}, rf: {to: [-38.1, 8.2, 65.2], knee: [4.2, 20, 60.7], toe: [0.35, 0.56, 0.76]}, lh: {to: [8.5, 121.1, -15.6], elbow: [6.8, 90.2, -27]}, lf: {to: [22.7, 6, 4.8], knee: [16.4, 44.6, 28.1], toe: [-0.17, 0.89, 0.47]}}, P: {reset: 1, at: [26, 82.3, -6.7], up: [0, 0.99, -0.14], fwd: [0.99, 0.02, 0.15], chest: {up: [0, 0.99, -0.14], fwd: [0.99, 0.02, 0.17]}, head: [0.26, 0.93, 0.27], face: [0.87, -0.35, 0.35], rh: {to: [22.2, 99.6, 10], elbow: [32.3, 121.3, 31.3]}, rf: {to: [43, 5.7, 17.9], knee: [44.9, 50.1, 25], toe: [0.91, 0.38, 0.19]}, lh: {to: [18, 88.5, 11.4], elbow: [20.6, 115.3, -5.8]}, lf: {to: [35.8, 5.9, -9.5], knee: [54.1, 46.2, -5.6], toe: [0.91, 0.42, -0.08]}}}, {Y: {reset: 1, at: [-3.7, 54.5, 44.4], up: [0.36, 0.93, -0.16], fwd: [0.9, -0.35, 0.09], chest: {up: [0.36, 0.93, -0.16], fwd: [0.89, -0.33, 0.23]}, head: [0.78, 0.61, -0.13], face: [0.42, -0.67, -0.61], rh: {to: [0.84, 100.8, 2.9], elbow: [9.4, 91.2, 29.1]}, rf: {to: [-52.2, 7.8, 69], knee: [-3.7, 10.9, 53.8], toe: [-0.43, 0.08, 0.93]}, lh: {to: [-21.8, 102.8, -18.1], elbow: [-11.8, 93.5, 8.8]}, lf: {to: [14.9, 5.9, -7.8], knee: [35.8, 35.5, 20.3], toe: [0.46, -0.03, -0.89]}}, P: {reset: 1, at: [22, 70.8, -9.9], up: [-0.42, 0.79, -0.43], fwd: [0.87, 0.49, 0.19], chest: {up: [-0.42, 0.79, -0.43], fwd: [0.86, 0.49, 0.21]}, head: [0.14, 0.99, 0.01], face: [0.9, -0.13, 0.41], rh: {to: [25.9, 106.7, 16], elbow: [20.4, 132.4, -4]}, rf: {to: [46.3, 9.9, 18], knee: [54.3, 54.2, 17.8], toe: [0.48, 0.87, 0.06]}, lh: {to: [1.1, 74, -7.6], elbow: [8, 75.7, -38.8]}, lf: {to: [43.2, 8.6, -7.3], knee: [62.1, 49.1, -2.2], toe: [0.62, 0.79, -0.02]}}}]; // your right hand lets go of the wrist and pushes their chest; they tip backward over your knee, their arm still round your neck
})();
