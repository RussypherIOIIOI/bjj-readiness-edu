(function () {
// ---------- 2.3 Escape from the standing side headlock ----------
// They stand facing +x (their right is +z) and bend over you. You are bent at the waist on their right side, also facing +x,
// your head against their right hip, their right arm round your neck (over the back of the neck, forearm under the throat),
// their hands clasped in front of their belly. Your near arm is your left (round their back), your far hand your right.
// They fall backward over your left leg and land on their back, head toward -x: that is CG.smBottom (cards/3.1.js),
// and you on their right side in CG.smTop. Those load after this file, so the last step builds on first use.
function late(o) {
  ['Y', 'P'].forEach(function (k) {
    var f = o[k], v = null; if (typeof f !== 'function') return; delete o[k];
    Object.defineProperty(o, k, { enumerable: true, configurable: true, get: function () { return v || (v = f()); },
      set: function (x) { Object.defineProperty(o, k, { value: x, enumerable: true, writable: true, configurable: true }); } });
  });
  return o;
}
var APART = function (list) { return list.map(function (q) { return { a: 'Y:' + q[0], b: 'P:' + q[1], gap: 400, pen: q[2] }; }); };
// Shared with 2.4: the standing side headlock. sd1HeadlockP is them, sd1HeadlockY is you.
CG.sd1HeadlockP = function (o) {
  return Object.assign({ reset: 1, at: [32, 92, 2], up: [0.05, 1, 0.12], fwd: '+x', chest: { up: [0.08, 1, 0.22], fwd: '+x' }, head: ['up', 'up', 'fwd', 'right'], face: [1, -0.6, 0.3],
    rf: { to: [36, 6, 16], pole: ['fwd', 'out'], toe: [1, 0, 0.2] }, lf: { to: [28, 6, -14], pole: ['fwd', 'out'], toe: [1, 0, -0.2] },
    rh: { to: ['Y.nb', [-14, 2, 18], 'L'], elbow: ['Y.nb', [14, -1, 11], 'L'] }, lh: { to: ['P.handR', [2, 0, -6]], pole: ['down', 'out'] } }, o || {});
};
CG.sd1HeadlockY = function (o) {
  return Object.assign({ reset: 1, at: [-28, 88, 42], up: [0.85, 0.5, -0.2], fwd: [0.5, -0.85, 0], chest: { up: [0.88, 0.42, -0.2], fwd: [0.42, -0.9, 0] }, head: 'up', face: [0.3, -0.9, -0.3],
    lf: { to: [4, 6, 30], pole: ['fwd', 'out'], toe: [1, 0, -0.2] }, rf: { to: [-40, 6, 70], pole: ['fwd', 'out'], toe: [1, 0, 0.3] },
    lh: { to: ['P.backLo', [0, -2, -8]], pole: ['down', 'out'] }, rh: { to: ['Y.head', [12, 4, 6], 'L'], pole: ['down', 'out'] } }, o || {});
};
// Their arm round your neck: forearm under the throat, upper arm over the back of the neck, your head pinned to their side.
var LOW = { a: 'P:forearmR', b: ['Y.nb', [0, 4.5, 11], 'L'], gap: -2, align: ['YL', 'right', 0.85], say: 'their forearm low on your neck, about 4 to 5 cm above its base' };
var LOCK = [LOW, { a: 'P:forearmR', b: 'Y:neck', gap: 3, side: ['YH', 'fwd'], cos: 0.3, say: 'their forearm under your throat' },
  { a: 'P:forearmR', b: 'Y.head', gap: 16, near: true, side: ['YH', 'down'], cos: 0.75, say: 'on the neck, below the jaw' },
  { a: 'P:upperarmR', b: 'Y:neck', gap: 5, side: ['YL', 'back'], cos: 0.2, say: 'their arm over the back of your neck' },
  { a: 'Y:head', b: 'P:torso', gap: 4, say: 'your head pinned against their right side' }];
var C1 = { az: 235, el: 18, dist: 360, at: [10, 84, 20], fixed: true, norot: true };
TECH['2.3-0'] = { relax: true, hold: 'awaiting review', n: 'Escape from the standing side headlock', cam: C1,
  steps: [
    { relax: { wD: 0.3 }, P: CG.sd1HeadlockP({ lh: { to: ['Y.backHi', [0, 6, 0]], pole: ['down', 'out'] }, rh: { to: ['Y.nb', [-9, 2, 18], 'L'], elbow: ['Y.nb', [14, -1, 11], 'L'] } }), Y: CG.sd1HeadlockY({ head: [0.68, 0.7, -0.22], face: [0.67, -0.68, -0.3] }), hl: ['lh', 'rh', 'rf', 'lf'],
      touch: [{ a: 'P:forearmR', b: 'Y:neck', gap: 3, side: ['YH', 'fwd'], cos: 0.3, say: 'their forearm low under your throat', show: true, view: [115, 0], dist: 100, solid: ['P:shR-elR', 'P:elR-hdR', 'P:hdR-hdR'] }].concat([LOW], LOCK.slice(2), [{ a: 'Y:handL', b: 'P:hips', gap: 6, say: 'your left arm round their back' }]) },
    { relax: { wD: 0.6, wL: 0.6 },
      Y: { at: [-18, 82, 36], lf: { to: [16, 6, -18], knee: [24, 44, 14], toe: [0.3, 0, -1] } }, P: { rh: { to: ['Y.nb', [-9, 1, 18], 'L'], elbow: ['Y.nb', [14, -2, 11], 'L'] } }, hl: ['lf'], cam: { az: 270, el: 15, dist: 360, at: [10, 70, 10], fixed: true, norot: true },
      touch: LOCK.concat([{ a: 'Y:shinL', b: 'P:shinR', gap: 12, near: true, side: ['P', 'back'], cos: 0.3, say: 'your left leg behind their legs' }]) },
    { relax: { wD: 0.6 },
      Y: { at: [-14, 85, 34], up: [0.7, 0.6, -0.25], chest: { up: [0.65, 0.65, -0.3], fwd: [0.4, -0.9, 0] }, rh: { to: ['P.face', [0, -6, -4]], pole: ['down', 'out'] }, lh: { to: ['P.backLo', [0, -4, -10]], pole: ['down', 'out'] } },
      P: { head: ['up', 'back'], face: [0.6, 0.5, 0], rh: { to: ['Y.nb', [-9, 6, 18], 'L'], elbow: ['Y.nb', [14, 3, 11], 'L'] } }, hl: ['rh'], cam: C1,
      touch: LOCK.concat([{ a: 'Y:handR', b: 'P:head', gap: 3, side: ['PH', 'fwd'], cos: 0.4, say: 'your right palm under their nose' }]) },
    { lift: { P: 'all' }, relax: { wD: 0.6 }, cam: { az: 205, el: 18, dist: 340, at: [10, 60, 14], fixed: true, norot: true },
      P: { at: [10, 54, -14], up: [-0.7, 0.62, -0.3], fwd: [0.6, 0.75, -0.1], chest: { up: [-0.75, 0.6, -0.3], fwd: [0.55, 0.8, -0.1] }, head: ['up', 'back'], face: [0.2, 0.9, 0],
        rf: { to: [42, 16, 14], pole: '+y', toe: [0.3, 1, 0] }, lf: { to: [36, 22, -14], pole: '+y', toe: [0.3, 1, 0] }, lh: { to: [-30, 50, -36], pole: ['down', 'out'] },
        rh: { to: ['Y.nb', [-14, 4, 16], 'L'], elbow: ['Y.nb', [14, 2, 13], 'L'] } },
      Y: { at: [-6.5, 54.5, 32.5], up: [0.25, 0.9, -0.3], fwd: [0.6, -0.4, 0.3], chest: { up: [0.15, 0.85, -0.5], fwd: [0.4, -0.55, 0.6] }, head: ['up', 'fwd'], face: [0.3, -0.8, -0.3],
        rf: { knee: [28, 8, 56], to: [-14, 14, 58], toe: '-x' }, lf: { to: [16, 6, -18], pole: ['+y', '-z'], toe: [0.3, 0, -1] },
        rh: { to: ['P.face', [0, -4, 0]], pole: ['down', 'out'] }, lh: { to: ['P.backHi', [4, 0, -12]], pole: ['down', 'out'] } }, hl: ['rh', 'lf'],
      touch: [{ a: 'Y:handR', b: 'P:head', gap: 3, say: 'you push their head back' }, { a: 'P:forearmR', b: 'Y:neck', gap: 3, say: 'their arm still round your neck' }].concat(APART([['chest', 'forearmR', 10]])) },
    late({ relax: { wD: 0.3, wS: 6 }, cut: 'landing: their headlock arm and your near arm change sides; three via searches found no path without one arm passing through the other', cam: { az: 200, el: 30, dist: 300, at: [-14, 30, 14], fixed: true, norot: true },
      P: function () { return CG.smBottom({ rh: { to: ['Y.shBackL', [0, 6, 0]], pole: ['+y', '-x'] }, lh: { to: [-20, 8, -42], pole: ['+y', '-z'] } }); },
      Y: function () { return CG.smTop({ head: [0.3, 1, -0.4], face: [0.2, -0.3, -1], lh: { to: [-62, 6, -16], elbow: [-60, 22, 14] }, rh: { to: ['P.hipFrontR', [2, 0, 0], 'P'], pole: ['+y', '+x'] } }); }, hl: ['rh', 'lh'],
      touch: [{ a: 'Y:chest', b: 'P:chest', gap: 3, say: 'your chest on their chest' }] })
  ] };
TECH['2.3-0'].steps[3].via = [{Y: {reset: 1, at: [-9.5, 73.3, 39], up: [0.59, 0.65, -0.32], fwd: [0.76, -0.55, 0.18], chest: {up: [0.5, 0.68, -0.4], fwd: [0.83, -0.45, 0.2]}, head: [0.66, 0.66, -0.3], face: [0.72, -0.63, -0.35], rh: {to: [1.32, 155, -4.4], elbow: [4.6, 137.3, 21.2]}, rf: {to: [-29.2, 6, 84.4], knee: [-16, 35.5, 59.8], toe: [0.39, 0.78, 0.47]}, lh: {to: [8.2, 105.6, -18.3], elbow: [-11, 88.9, 0.83]}, lf: {to: [15.7, 7, -17.5], knee: [16.2, 51.9, -4.4], toe: [0.32, 0.02, -0.96]}}, P: {reset: 1, at: [24.8, 80.4, -6.5], up: [-0.26, 0.96, -0.03], fwd: [0.96, 0.26, -0.03], chest: {up: [-0.26, 0.96, 0.04], fwd: [0.96, 0.26, -0.03]}, head: [-0.87, 0.5, 0.07], face: [0.5, 0.87, 0], rh: {to: [38.4, 97.5, 11.7], elbow: [26.8, 113.9, 36.6]}, rf: {to: [43.1, 6, 17.6], knee: [50.5, 49.4, 23.3], toe: [0.89, 0.4, 0.19]}, lh: {to: [-14.1, 99.5, 6.5], elbow: [0.19, 98.7, -21.4]}, lf: {to: [38.6, 5.4, -10.1], knee: [51.5, 44.1, -12.4], toe: [0.91, 0.38, -0.08]}}}, {Y: {reset: 1, at: [-11.2, 61.3, 36.1], up: [0.49, 0.83, -0.36], fwd: [0.89, -0.36, 0.18], chest: {up: [0.37, 0.82, -0.49], fwd: [0.93, -0.18, 0.27]}, head: [0.69, 0.67, -0.26], face: [0.6, -0.68, -0.46], rh: {to: [-24.5, 133.7, -19.2], elbow: [-15.8, 121.6, 10.4]}, rf: {to: [-20.3, 6.3, 93.1], knee: [-14.1, 22.1, 51.9], toe: [-0.53, 0.8, 0.28]}, lh: {to: [-10.2, 95.4, -24.6], elbow: [-7.4, 68.3, -6]}, lf: {to: [15.6, 6.9, -17.5], knee: [13, 50.8, -11.5], toe: [0.34, 0.02, -0.99]}}, P: {reset: 1, at: [19.3, 68.8, -10.5], up: [-0.49, 0.87, -0.12], fwd: [0.87, 0.49, -0.08], chest: {up: [-0.51, 0.86, -0.08], fwd: [0.86, 0.51, -0.06]}, head: [-0.97, 0.25, -0.02], face: [0.25, 1.02, 0.02], rh: {to: [32.3, 95.4, 11.7], elbow: [11.1, 113.1, 28.8]}, rf: {to: [45.6, 9.5, 17.1], knee: [53.8, 53.4, 23.3], toe: [0.65, 0.76, 0.12]}, lh: {to: [-23.8, 75, -15.5], elbow: [-2.6, 78.5, -39.2]}, lf: {to: [42.8, 8.4, -9.5], knee: [58.5, 50.5, -6.2], toe: [0.67, 0.75, -0.02]}}}]; // their head goes back and they tip over your leg; your palm stays on their face and their arm stays round your neck
})();
