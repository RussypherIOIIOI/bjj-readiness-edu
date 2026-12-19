(function () {
// ---------- 2.2 Escape from the standing rear choke ----------
// You both face -x, they stand behind you (+x). Your right and theirs is -z. Their right arm comes over your right shoulder,
// the crook of the elbow under your chin and the forearm across your throat; their left hand holds the back of your left shoulder.
// Their chest is turned toward your left so that the right shoulder reaches your neck. You pull the arm down, sink below their hips,
// slide your hips out to the right (the choking arm's side) and throw them over your right shoulder: steps 5 and 6 are the end of
// the one-hand shoulder throw in 8.1-0 (Ippon seoi nage), with both your hands on the arm.
// CG.thrownP (cards/8.1.js) loads after this file, so the last step builds on first use.
function late(o) {
  ['Y', 'P'].forEach(function (k) {
    var f = o[k], v = null; if (typeof f !== 'function') return; delete o[k];
    Object.defineProperty(o, k, { enumerable: true, configurable: true, get: function () { return v || (v = f()); },
      set: function (x) { Object.defineProperty(o, k, { value: x, enumerable: true, writable: true, configurable: true }); } });
  });
  return o;
}
var APART = function (list) { return list.map(function (q) { return { a: 'Y:' + q[0], b: 'P:' + q[1], gap: 400, pen: q[2] }; }); };
// The choke itself: elbow under the chin, forearm across the front of the neck, their chest on your back.
var CHOKE = [{ a: 'P.elbowR', b: 'Y:head', gap: 8, near: true, side: ['YH', ['down', 'fwd']], cos: 0.5, say: 'the crook of their elbow just under your chin' },
  { a: 'P:forearmR', b: 'Y:neck', gap: 3, side: ['YH', 'fwd'], cos: 0.3, say: 'their forearm across the front of your neck' },
  { a: 'P:forearmR', b: 'Y.head', gap: 16, near: true, side: ['YH', 'down'], cos: 0.78, say: 'on the neck, below the jaw' }];
// Pulled down: the arm stays round the neck, the forearm lower, at the base of the neck.
var PULL = [{ a: 'P:forearmR', b: 'Y:neck', gap: 3, side: ['YL', 'fwd'], cos: 0.2, say: 'their forearm pulled down to the base of your neck' }];
// Their arm lies over your right shoulder, not in it.
var OVER = APART([['shoulders', 'upperarmR', 7], ['shoulders', 'forearmR', 7]]).concat([{ a: 'P:upperarmR', b: 'Y:shoulders', gap: 3, side: ['YL', 'up'], cos: 0.3, say: 'their arm over your right shoulder' }]);
var C1 = { az: 248, el: 12, dist: 370, at: [2, 96, -6], fixed: true, norot: true };
TECH['2.2-0'] = { relax: true, hold: 'awaiting review', n: 'Escape from the standing rear choke', cam: C1,
  text: { s: ['Chin: tuck and turn it into the crook of their elbow', 'Hands: both hands pull down on the choking forearm', 'Base: drop your hips lower than theirs, feet wide',
    'Step: slide your hips out to the side of the choking arm', 'Throw: bow forward and pull the arm so they roll over your shoulder', 'Land: they land on their back in front of you, keep hold of the arm'],
    k: 'Get your hips below theirs before you bow, or you lift nothing.' },
  steps: [
    { relax: { wD: 0.3 },
      Y: { reset: 1, at: [-4, 87, 0], up: [0.06, 1, 0], fwd: '-x', head: ['up', 'up', 'fwd'], face: ['fwd', 'down', 'right'],
        rf: { to: [-12, 6, -15], pole: ['fwd', 'out'], toe: [-1, 0, -0.25] }, lf: { to: [4, 6, 15], pole: ['fwd', 'out'], toe: [-1, 0, 0.3] },
        rh: { to: ['Y.nb', [12, -24, 20], 'L'], pole: ['down', 'out'] }, lh: { to: ['Y.nb', [-12, -24, 20], 'L'], pole: ['down', 'out'] } },
      P: { reset: 1, at: [31, 94, -6], up: [-0.08, 1, 0], fwd: [-0.77, 0, 0.64], chest: { up: [-0.1, 1, 0], fwd: [-0.5, 0, 0.87] }, head: ['up', 'up', 'fwd'], face: [-1, -0.2, 0.3],
        rf: { to: [18, 6, -22], pole: ['fwd', 'out'], toe: [-0.8, 0, -0.4] }, lf: { to: [36, 6, 14], pole: ['fwd', 'out'], toe: [-0.6, 0, 0.6] },
        rh: { to: ['Y.nb', [-20, -6, 4], 'L'], elbow: ['Y.nb', [4, -8, 15], 'L'] }, lh: { to: ['Y.shBackL', [0, 2, 0]], pole: ['down', 'out'] } }, hl: [],
      touch: CHOKE.concat([{ a: 'Y:chest', b: 'P:chest', gap: 3, say: 'their chest on your back' }], OVER) },
    { relax: { wD: 0.3 },
      Y: { rh: { to: 'P.forearmR', pole: ['down', 'out'] }, lh: { to: 'P.wristR', pole: ['down', 'out'] } },
      P: { rh: { to: ['Y.nb', [-14, -12, 16], 'L'], elbow: ['Y.nb', [4, -7, 16], 'L'] } }, hl: ['rh', 'lh'],
      touch: PULL.concat(OVER, [{ a: 'Y:handR', b: 'P:forearmR', gap: 3, say: 'your right hand on their forearm' }, { a: 'Y:handL', b: 'P:forearmR', gap: 3, say: 'your left hand on their wrist' }]) },
    { relax: { wD: 0.3 },
      Y: { at: [-6, 72, 0], up: [-0.16, 1, 0], rf: { to: [-12, 6, -31], pole: ['fwd', 'out'], toe: [-1, 0, -0.35] }, lf: { to: [8, 6, 29], pole: ['fwd', 'out'], toe: [-1, 0, 0.4] } },
      P: { at: [33, 84, -6], up: [-0.3, 1, 0], chest: { up: [-0.36, 1, 0], fwd: [-0.5, 0, 0.87] } }, hl: ['rf', 'lf'],
      touch: PULL.concat(OVER, [{ a: 'Y.pelvis', b: 'P.pelvis', gap: 400, side: ['W', '-y'], cos: 0.4, say: 'your hips lower than theirs' }]) },
    { relax: { wD: 0.3 },
      Y: { at: [4, 70, -20], up: [-0.2, 1, 0.04], rf: { to: [0, 6, -38], pole: ['fwd', 'out'], toe: [-1, 0, -0.35] }, lf: { to: [8, 6, 12], pole: ['fwd', 'out'], toe: [-1, 0, 0.3] } },
      P: { at: [34, 82, -6], up: [-0.3, 1, 0], chest: { up: [-0.36, 1, -0.2], fwd: [-0.5, 0, 0.87] } }, hl: ['rf', 'lf'], touch: PULL.concat(OVER) },
    // From 8.1-0 step 5 (Throw), both your hands on the arm.
    { lift: { P: 'all' }, relax: { wD: 0.3 }, cam: { az: 178, el: 12, dist: 405, at: [-102, 88, 0], fixed: true, norot: true },
      P: { at: [-32, 112, -16], up: [-0.66, -0.5, 0.5], fwd: [0.8, -0.35, 0.4], chest: null, head: ['up', 'fwd'], face: null, rf: { to: [28, 154, -52], pole: 'fwd', toe: [0.3, 1, 0] }, lf: { to: [6, 166, -56], pole: 'fwd', toe: [0.3, 1, 0] },
        rh: { to: [-24, 70, 36], pole: ['down', 'out'] }, lh: { to: [-106, 68, 22], pole: ['down', 'out'] } },
      Y: { at: [5, 87, -4], up: [-0.95, 0.15, 0.1], fwd: [-0.15, -0.95, 0], chest: { up: [-1, -0.06, 0.3], fwd: [0, -1, 0] }, head: ['up', 'left'], face: [-0.3, -0.3, 1],
        rf: { to: [8, 6, -18], pole: [-1, 0, -0.3], toe: [-1, 0, -0.3] }, lf: { to: [6, 6, 14], pole: [-1, 0, 0.2], toe: [-1, 0, 0.1] },
        rh: { to: 'P.elbowR', pole: ['down', 'out'] }, lh: { to: 'P.sleeveR', pole: ['down', 'out'] } }, hl: ['rh', 'lh'],
      touch: [{ a: 'Y:handL', b: 'P:forearmR', gap: 3, say: 'both hands pull their arm down across your chest', show: true, view: [322, 14], dist: 205, look: [-24, 84, 24], fade: ['P:armL'] }].concat(APART([['chest', 'chest', 4], ['chest', 'belly', 4], ['shoulders', 'chest', 4], ['shoulders', 'belly', 4], ['belly', 'belly', 4], ['belly', 'chest', 4], ['chest', 'hips', 4], ['belly', 'hips', 4], ['head', 'head', 0], ['head', 'chest', 0]])) },
    // From 8.1-0 step 6 (Land): CG.thrownP, on their back in front of you, head to your left.
    late({ cam: { az: 250, el: 20, dist: 350, at: [-34, 56, 4], fixed: true, norot: true },
      P: function () { return CG.thrownP(); },
      Y: { at: [4, 84, -2], up: [-0.75, 0.75, 0.1], fwd: [-0.7, -0.7, 0], chest: null, head: ['up', 'fwd'], face: 'fwd', rf: { to: [8, 6, -18], pole: [-1, 0, -0.3], toe: [-1, 0, -0.3] }, lf: { to: [6, 6, 14], pole: [-1, 0, 0.2], toe: [-1, 0, 0.1] },
        rh: { to: 'P.forearmR', pole: ['down', 'out'] }, lh: { to: 'P.sleeveR', pole: ['up', 'out'] } }, hl: ['rh', 'lh'] })
  ] };
TECH['2.2-0'].steps[4].via = [{Y: {reset: 1, at: [5.5, 76.7, -4.5], up: [-0.55, 0.83, 0.08], fwd: [-0.83, -0.55, 0], chest: {up: [-0.55, 0.83, 0.08], fwd: [-0.83, -0.55, 0]}, head: [-0.52, 0.79, 0.33], face: [-0.79, -0.61, 0.07], rh: {to: "P.elbowR", elbow: [-20, 122, -47]}, rf: {to: [8, 6, -18], knee: [-21.1, 38.4, -27.1], toe: [-0.84, -0.07, -0.41]}, lh: {to: "P.sleeveR", elbow: [-34, 92, 4]}, lf: {to: [6, 6, 14], knee: [-23.2, 37.9, 20.3], toe: [-1, -0.05, 0.14]}}, P: {reset: 1, at: [14, 120.8, -12], up: [-0.81, 0.5, 0], fwd: [-0.5, -0.85, 0], chest: {up: [-0.81, 0.5, 0], fwd: [-0.5, -0.85, 0]}, head: [-0.96, 0.27, 0], face: [-0.27, -0.96, 0], rh: {to: [-58, 106, -12], elbow: [-42, 120, -34]}, rf: {to: [74, 86, -34], knee: [44, 102, -28], toe: [0.17, -0.81, 0.56]}, lh: {to: [-44, 112, 30], elbow: [-28, 130, 36]}, lf: {to: [76.8, 86.2, 6], knee: [46, 102, 0], toe: [0.17, -0.81, 0.56]}}}, {Y: {reset: 1, at: [5.3, 87.7, -2.7], up: [-0.89, 0.42, 0.25], fwd: [-0.41, -0.89, -0.06], chest: {up: [-0.89, 0.42, 0.25], fwd: [-0.41, -0.89, -0.06]}, head: [-0.63, 0.31, 0.71], face: [-0.28, -0.96, 0.1], rh: {to: "P.elbowR", elbow: [-54, 90, -32]}, rf: {to: [8, 6, -18], knee: [-18.1, 41.9, -25.4], toe: [-0.95, -0.01, -0.31]}, lh: {to: "P.sleeveR", elbow: [-25.7, 88.9, 29.9]}, lf: {to: [6, 6, 14], knee: [-18.2, 45.3, 18.3], toe: [-0.92, 0.01, 0.28]}}, P: {reset: 1, at: [-12.9, 131.6, -19.2], up: [-0.93, -0.02, 0.22], fwd: [0, -0.98, 0.07], chest: {up: [-0.93, -0.02, 0.22], fwd: [0, -0.98, 0.07]}, head: [-0.82, -0.52, 0.22], face: [0.52, -0.85, -0.08], rh: {to: [-44, 94, 16], elbow: [-68, 106, -8.3]}, rf: {to: [57.8, 125.7, -43.9], knee: [26, 126, -30], toe: [0.86, 0.1, 0.49]}, lh: {to: [-86, 108, 31.1], elbow: [-74, 122, 32]}, lf: {to: [58.4, 139.4, -31], knee: [26, 136, -18], toe: [0.86, 0.1, 0.49]}}}]; // from 8.1-0: you bow and they roll over your right shoulder
TECH['2.2-0'].steps[5].via = [{Y: {reset: 1, at: [8.8, 81.2, -1.8], up: [-0.87, 0.26, 0.08], fwd: [-0.25, -0.93, 0], chest: {up: [-0.87, 0.26, 0.08], fwd: [-0.25, -0.93, 0]}, head: [-0.8, -0.04, 0.6], face: [0.13, -0.99, 0.11], rh: {to: [-27.4, 68.1, 18.9], elbow: [-21.6, 69, -12.6]}, rf: {to: [8, 6, -18], knee: [-16.2, 44, -23.2], toe: [-0.96, 0, -0.26]}, lh: {to: [-35.1, 69.5, 33.7], elbow: [-10, 82, 42.6]}, lf: {to: [6, 6, 14], knee: [-16.6, 44.2, 17.2], toe: [-0.98, 0, 0.2]}}, P: {reset: 1, at: [-67.1, 86.3, -23.1], up: [-0.35, -0.5, 0.8], fwd: [0.8, 0.2, 0.5], chest: {up: [-0.35, -0.5, 0.8], fwd: [0.8, 0.2, 0.5]}, head: [0.25, -0.25, 0.93], face: [0.87, 0.48, -0.11], rh: {to: [-26, 72, 36], elbow: [-50, 52, 24]}, rf: {to: [-20, 132, -68], knee: [-34, 116, -44], toe: [0, 0.84, -0.55]}, lh: {to: [-112, 42, 34], elbow: [-100, 66, 36]}, lf: {to: [-44, 146, -72], knee: [-52, 124, -46], toe: [0, 0.84, -0.55]}}}, {Y: {reset: 1, at: [4, 79, -3], up: [-0.82, 0.5, 0.05], fwd: [-0.46, -0.87, 0.05], chest: {up: [-0.82, 0.5, 0.05], fwd: [-0.46, -0.87, 0.05]}, head: [-0.94, -0.03, 0.34], face: [0.06, -0.99, 0.09], rh: {to: [-21.4, 62, 24.2], elbow: [-23, 73.4, -5.6]}, rf: {to: [8, 6, -18], knee: [-21.4, 42.5, -24.1], toe: [-0.96, 0, -0.28]}, lh: {to: [-26, 62, 30.9], elbow: [-11.1, 86.4, 44.2]}, lf: {to: [6, 6, 14], knee: [-20.1, 43.6, 16.3], toe: [-0.96, 0, 0.25]}}, P: {reset: 1, at: [-62, 34, -24], up: [-0.05, -0.1, 1], fwd: [0.3, 0.95, 0], chest: {up: [-0.05, -0.1, 1], fwd: [0.3, 0.95, 0]}, head: [0.12, 0.43, 0.9], face: [0.28, 0.85, -0.44], rh: {to: [-22, 68, 32], elbow: [-28, 40, 30]}, rf: {to: [-34, 60, -92], knee: [-38, 60, -56], toe: [-0.13, 0.42, -0.9]}, lh: {to: [-106, 20, 30], elbow: [-92, 24, 50.7]}, lf: {to: [-62, 62, -94], knee: [-64, 64, -56], toe: [-0.13, 0.42, -0.9]}}}]; // they turn over in the air and land on their back, both your hands keep the arm
})();
