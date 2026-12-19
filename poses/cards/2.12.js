// 2.12 Attack with jab and double leg. The double leg of 8.1-2 (cards/8.1.js) thrown off a jab.
// You stand on the -x side facing +x (your right is +z), they face you (their right is -z). As in 8.1-2 your right foot leads,
// so your jab is the right (lead) hand. Your head goes outside on their right side (z < 0), your right shoulder meets the middle of their hips,
// and you land in side mount on their right side.
// cards/2.*.js load before cards/3.1.js and cards/8.1.js, so the positions used from there are copied here (CG.gripP/gripY, 8.1-2 steps 2-5, CG.smTop/smBottom/smTurned).
(function () {
var APART = function (list) { return list.map(function (q) { return { a: 'Y:' + q[0], b: 'P:' + q[1], gap: 400, pen: q[2] }; }); };
// Side mount (copy of cards/3.1.js sideTop / sideBottom / turned): bottom on the back along x, head toward -x; top from the bottom's right side (+z).
function sideTop(o) {
  return Object.assign({ reset: 1, at: [-32, 28, 44], up: [0, 0.26, -1], fwd: '-y', chest: { up: [0, 0.18, -1], fwd: '-y' }, head: [0.1, 0.55, -1],
    rf: { knee: [6, 8, 26], to: [2, 6, 72], toe: '+z' }, lf: { knee: [-72, 8, 28], to: [-64, 6, 74], toe: '+z' } }, o || {});
}
function sideBottom(o) {
  return Object.assign({ reset: 1, at: [0, 14, 0], up: [-1, -0.02, 0], fwd: '+y', chest: { up: [-1, 0, 0] }, head: ['up', 'fwd'],
    rf: { to: [42, 6, 14], pole: '+y', toe: '+x' }, lf: { to: [42, 6, -14], pole: '+y', toe: '+x' } }, o || {});
}
function turned(f, deg, dx, dz) {
  var c = Math.cos(deg * Math.PI / 180), n = Math.sin(deg * Math.PI / 180), W = { '+x': [1, 0, 0], '-x': [-1, 0, 0], '+z': [0, 0, 1], '-z': [0, 0, -1] };
  var rot = function (p) { return [p[0] * c + p[2] * n, p[1], -p[0] * n + p[2] * c]; }, s = JSON.parse(JSON.stringify(f));
  var pt = function (p) { if (!Array.isArray(p) || typeof p[0] !== 'number') return p; var q = rot(p); return [q[0] + dx, q[1], q[2] + dz]; };
  var dir = function (d) { if (typeof d === 'string') return W[d] ? rot(W[d]) : d; if (!Array.isArray(d)) return d; return typeof d[0] === 'number' ? rot(d) : d.map(dir); };
  s.at = pt(s.at); ['up', 'fwd', 'head', 'face'].forEach(function (k) { if (s[k]) s[k] = dir(s[k]); });
  if (s.chest) ['up', 'fwd'].forEach(function (k) { if (s.chest[k]) s.chest[k] = dir(s.chest[k]); });
  ['rf', 'lf', 'rh', 'lh'].forEach(function (l) { if (!s[l]) return; ['to', 'knee', 'elbow'].forEach(function (k) { if (s[l][k]) s[l][k] = pt(s[l][k]); }); ['pole', 'toe'].forEach(function (k) { if (s[l][k]) s[l][k] = dir(s[l][k]); }); });
  return s;
}
Object.assign(CG, { sd2SideTop: sideTop, sd2SideBottom: sideBottom, sd2Turned: turned });

TECH['2.12-0'] = { relax: true, hold: 'awaiting review', n: 'Jab to the double leg takedown', cam: { az: 162, el: 14, dist: 340, at: [-4, 88, -4], fixed: true, norot: true },
  steps: [
    // Jab: your right (lead) hand straight to their face; they cover with both hands up and look up.
    { relax: { wD: 0.3 },
      P: { reset: 1, at: [30, 92, 0], up: [0.04, 1, 0], fwd: '-x', head: ['up', 'up', 'back'], face: [-1, 0.25, 0],
        rf: { to: [14, 6, -16], pole: ['fwd', 'out'], toe: '-x' }, lf: { to: [44, 6, 17], pole: ['fwd', 'out'], toe: [-1, 0, 0.35] },
        rh: { to: ['P.nb', [8, 18, 17], 'L'], pole: ['down', 'out'] }, lh: { to: ['P.nb', [-8, 18, 17], 'L'], pole: ['down', 'out'] } },
      Y: { reset: 1, at: [-52, 91, 0], up: [0.05, 1, 0], fwd: [1, 0, -0.2], chest: { up: [0.08, 1, 0], fwd: [1, 0, -0.4] }, head: ['up', 'fwd'],
        rf: { to: [-27, 6, 17], pole: ['fwd', 'out'], toe: [1, 0, 0.25] }, lf: { to: [-66, 6, -17], pole: ['fwd', 'out'], toe: [1, 0, -0.35] },
        rh: { to: ['P.handL', [-6, 0, 0]], pole: ['down', 'out'] }, lh: { to: ['Y.nb', [-10, 14, 18], 'L'], pole: ['down', 'out'] } },
      hl: ['rh'], cam: { az: 200, el: 16, dist: 340, at: [-4, 88, -4], fixed: true, norot: true },
      touch: [{ a: 'Y:handR', b: 'P:handL', gap: 3, say: 'your jab lands on their raised hands' }] },
    // Level: knees bent as the jab comes back, back straight, hands low in front.
    { relax: { wD: 0.3 }, cam: { az: 162, el: 14, dist: 340, at: [-4, 88, -4], fixed: true, norot: true }, Y: { reset: 1, at: [-54, 62, -4], up: [0.62, 1, 0], fwd: [1, 0, 0], head: ['up', 'back'], rf: { to: [-25, 6, 17], pole: ['fwd', 'out'], toe: [1, 0, 0.25] }, lf: { to: [-44, 6, -18], pole: ['fwd', 'out'], toe: [1, 0, -0.3] },
        rh: { to: [8, 84, 14], pole: ['down', 'out'] }, lh: { to: [8, 84, -22], pole: ['down', 'out'] } }, hl: ['rf', 'lf'] },
    // Step: right foot between their feet, left knee down, head outside on their right ribs.
    { relax: { wD: 0.3 }, Y: { at: [-18, 54, -14], up: [0.75, 1, -0.02], head: ['up', 'left'], face: 'fwd', rf: { to: [24, 6, 1], pole: 'fwd', toe: '+x' }, lf: { to: [-50, 8, -26], pole: ['fwd', 'down'], toe: [1, -0.35, 0] },
        rh: { to: ['P.hipL', [2, -4, 6]], pole: ['out', 'down'] }, lh: { to: ['P.hipR', [2, -4, -6]], pole: ['out', 'down'] } },
      P: { rf: { to: [22, 6, -19], pole: ['fwd', 'out'], toe: [-1, 0, -0.2] }, rh: { to: ['Y.backHi', [0, 0, -8]], pole: ['down', 'out'] }, lh: { to: ['Y.backHi', [0, 0, 10]], pole: ['down', 'out'] } }, hl: ['rf'],
      touch: APART([['chest', 'belly', 5], ['chest', 'hips', 5], ['head', 'hips', 0], ['shoulders', 'belly', 5]]), cam: { az: 124, el: 14, dist: 330, at: [4, 80, -4], fixed: true, norot: true } },
    // Hands: cup behind both knees.
    { relax: { wD: 0.3 }, Y: { at: [-12, 48, -14], rh: { to: ['P.kneeL', [11, 1, 0]], pole: ['out', 'up'] }, lh: { to: ['P.kneeR', [11, 1, 0]], pole: ['out', 'up'] } },
      touch: [{ a: 'Y:handR', b: 'P:shinL', ring: 0.1, gap: 3, side: ['W', '+x'], cos: 0.6, say: 'right hand cupped behind their left knee' }, { a: 'Y:handL', b: 'P:shinR', gap: 3, side: ['W', '+x'], cos: 0.6, say: 'left hand cupped behind their right knee' }].concat(APART([['chest', 'belly', 5], ['chest', 'hips', 5], ['head', 'hips', 0], ['neck', 'hips', 0], ['shoulders', 'belly', 5]])), hl: ['rh', 'lh'] },
    // Drive: they go over backward (the drive and fall of 8.1-2); you turn the corner to their right side and settle into side mount:
    // chest on chest, knees on the mat, your left (head-side) arm under their head, your right hand at their far (left) hip.
    { regrip: ['rh', 'lh'], relax: { wS: 6, wD: 0.3 },
      P: turned(sideBottom({ rh: { to: ['Y.shoulderL', [0, 4, 0]], pole: ['out', 'down'] }, lh: { to: ['Y.backHi', [-4, 2, 4], 'L'], pole: ['out', 'down'] } }), 180, 52, 4),
      Y: turned(sideTop({ lh: { to: ['P.backHead', [0, -4, -4], 'L'], pole: ['out', 'down'] }, rh: { to: ['P.hipL', [0, 4, 0]], pole: ['out', 'back'] } }), 180, 52, 4),
      hl: ['rh', 'lh'], cam: { az: 110, el: 40, dist: 320, at: [66, 34, -14], fixed: true, norot: true },
      touch: [{ a: 'Y:chest', b: 'P:chest', gap: 3, say: 'your chest on their chest' }, { a: 'Y:forearmL', b: 'P:head', gap: 3, side: ['PH', 'back'], cos: 0.3, say: 'your left arm under their head' },
        { a: 'Y:handR', b: 'P:hips', gap: 3, say: 'your right hand at their far hip' }] }
  ] };
TECH['2.12-0'].steps[2].via = {Y: {reset: 1, at: [-25.8, 51.4, -3.4], up: [0.59, 0.7, 0], fwd: [0.65, -0.56, -0.01], chest: {up: [0.59, 0.7, 0], fwd: [0.65, -0.56, -0.01]}, head: [0.12, 0.89, -0.45], face: [0.98, -0.21, -0.01], rh: {to: [21.1, 83.9, 20.7], elbow: [-12.7, 78, 29]}, rf: {to: [12.7, 6, 10.7], knee: [4.8, 49.8, 17.7], toe: [1.17, 0.01, 0.12]}, lh: {to: [21.5, 86.7, -21.5], elbow: [1.49, 72.2, -44.1]}, lf: {to: [-47, 7, -22], knee: [-8.7, 26.6, -35.1], toe: [0.97, -0.17, -0.15]}}, P: {reset: 1, at: [30.1, 91, 0.13], up: [-0.1, 0.97, 0.08], fwd: [-0.94, -0.08, 0], chest: {up: [-0.1, 0.97, 0.08], fwd: [-0.94, -0.08, 0]}, head: [-0.06, 1, 0.01], face: [-1, -0.06, 0], rh: {to: [-16.1, 121.7, -17.1], elbow: [13.9, 125.8, -31.5]}, rf: {to: [18, 6, -17.1], knee: [17.8, 50.6, -22.7], toe: [-1, 0, -0.32]}, lh: {to: [-14.3, 118.6, 4.7], elbow: [8.6, 116.3, 27.4]}, lf: {to: [44, 5.1, 17], knee: [28, 47.7, 22.6], toe: [-0.94, 0, 0.33]}}}; // you slide in under their arms
TECH['2.12-0'].steps[4].via = [{Y: {reset: 1, at: [-17.1, 43.3, -18], up: [0.99, 0.64, 0.17], fwd: [0.42, -0.83, 0.2], chest: {up: [0.99, 0.64, 0.17], fwd: [0.42, -0.83, 0.2]}, head: [0.71, 0.48, -0.51], face: [0.53, -0.85, 0], rh: {to: [31.5, 75.5, 34.6], elbow: [53.9, 93, 33.4]}, rf: {to: [24.6, 12.1, -1.8], knee: [44.7, 48.3, 17.2], toe: [0.95, 0.12, 0.12]}, lh: {to: [28.7, 64.9, -41.3], elbow: [52.5, 85.4, -61.5]}, lf: {to: [3.4, 7.8, -14.6], knee: [-12.2, 25.6, -40.7], toe: [0.85, 0.09, 0.05]}}, P: {reset: 1, at: [50.3, 70, 1.47], up: [0.51, 0.84, 0.07], fwd: [-0.83, 0.57, -0.15], chest: {up: [0.51, 0.84, 0.07], fwd: [-0.83, 0.57, -0.15]}, head: [0.72, 0.69, 0.03], face: [-0.69, 0.72, -0.04], rh: {to: [22.3, 97.1, -20.5], elbow: [53.9, 100.7, -20.3]}, rf: {to: [15.8, 12.6, -19.9], knee: [23.4, 71.1, -40.4], toe: [-0.59, 0.91, -0.01]}, lh: {to: [25, 92.9, -9.1], elbow: [51.9, 100.1, 11.6]}, lf: {to: [10.6, 10, 24.1], knee: [14.3, 71, 42.1], toe: [-0.25, 0.89, 0.03]}}}, {Y: {reset: 1, at: [18, 43.3, -40.7], up: [0.91, 0.32, 0.59], fwd: [0.05, -0.88, 0.14], chest: {up: [0.91, 0.32, 0.59], fwd: [0.05, -0.88, 0.14]}, head: [0.86, 0.49, 0.15], face: [0.43, -0.89, 0.15], rh: {to: [38.5, 46.9, 35.4], elbow: [51.5, 53.7, 32.5]}, rf: {to: [-16.7, 6, -75.4], knee: [-9.5, 33, -46.2], toe: [-0.41, -0.05, 0.5]}, lh: {to: [39.9, 67.1, -14.7], elbow: [64.1, 49.3, -51.9]}, lf: {to: [14.9, 8, -71.4], knee: [25.9, 21.3, -57.6], toe: [-1.11, -0.4, -0.21]}}, P: {reset: 1, at: [66.8, 32.1, -2.8], up: [0.9, 0.24, 0.11], fwd: [-0.2, 1.06, 0.06], chest: {up: [0.9, 0.24, 0.11], fwd: [-0.2, 1.06, 0.06]}, head: [0.93, 0.35, 0.12], face: [-0.36, 0.93, 0.08], rh: {to: [66.9, 77.2, -37.3], elbow: [77.3, 66.8, -38.1]}, rf: {to: [0.24, 9.1, 9.2], knee: [29.2, 60.4, -5], toe: [-0.38, 0.81, 0.58]}, lh: {to: [58, 72.4, 1.52], elbow: [74.5, 72.6, 6.5]}, lf: {to: [9.5, 12, 39.4], knee: [31.2, 54.4, 16.7], toe: [-0.46, 0.59, 0.58]}}}, {Y: {reset: 1, at: [61, 27.2, -43.1], up: [0.34, 0.22, 0.84], fwd: [-0.13, -0.98, 0.33], chest: {up: [0.34, 0.22, 0.84], fwd: [-0.13, -0.98, 0.33]}, head: [0.38, 0.47, 0.8], face: [-0.04, -0.87, 0.49], rh: {to: [48.8, 48.2, 35.8], elbow: [37.6, 65.2, 12.6]}, rf: {to: [-1.29, 7.6, -93], knee: [23.9, 11.8, -67.2], toe: [-0.55, 0.13, -0.92]}, lh: {to: [129.4, 26.7, 32.5], elbow: [116.3, 37.2, 12.6]}, lf: {to: [67.4, 7.5, -110.6], knee: [103.2, 8, -74.6], toe: [-0.06, -0.24, -1.17]}}, P: {reset: 1, at: [62.5, 11.6, -2.2], up: [1, 0.04, 0.49], fwd: [-0.04, 0.96, -0.1], chest: {up: [1, 0.04, 0.49], fwd: [-0.04, 0.96, -0.1]}, head: [0.85, 0.52, 0], face: [-0.52, 0.85, 0.03], rh: {to: [101.1, 49, -39.1], elbow: [105.1, 20.4, -48.6]}, rf: {to: [19.5, 8.8, 30.3], knee: [46.4, 49.2, 0.32], toe: [-0.46, 0.24, 0.77]}, lh: {to: [62.5, 57.5, 3.4], elbow: [100.5, 35.2, 5.8]}, lf: {to: [21.9, 8.3, 44.7], knee: [47.3, 49.2, 19.6], toe: [-0.52, 0.25, 0.83]}}}]; // they are lifted and tip over backward; you turn the corner and settle into side mount
})();
