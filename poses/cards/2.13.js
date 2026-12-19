// 2.13 Attack with jab and cross to the single leg.
// You stand on the -x side facing +x (your right is +z), right foot leading as in 2.12 and 8.1-2: jab = right hand, cross = left hand.
// They face you (their right is -z) with their left foot leading, so the lead legs are on the same side (+z).
// You step outside their left foot (+z) with your head inside on their chest, wrap the left leg, stand up with it, then circle back
// and drive your right shoulder down the thigh: they fall onto their back with the leg still in your arms.
(function () {
var CAM = { az: 330, el: 16, dist: 340, at: [-6, 88, 8], fixed: true, norot: true };
TECH['2.13-0'] = { relax: true, hold: 'awaiting review', n: 'Jab and cross to the single leg takedown', cam: CAM,
  steps: [
    // Punch: the cross (left hand) lands on their raised guard; your right hand is back at the chin after the jab.
    { relax: { wD: 0.3 },
      P: { reset: 1, at: [30, 92, 0], up: [0.04, 1, 0], fwd: '-x', head: ['up', 'up', 'back'], face: [-1, 0.25, 0],
        lf: { to: [12, 6, 18], pole: ['fwd', 'out'], toe: [-1, 0, 0.2] }, rf: { to: [46, 6, -16], pole: ['fwd', 'out'], toe: [-0.9, 0, -0.4] },
        rh: { to: ['P.nb', [8, 18, 17], 'L'], pole: ['down', 'out'] }, lh: { to: ['P.nb', [-8, 18, 17], 'L'], pole: ['down', 'out'] } },
      Y: { reset: 1, at: [-52, 91, 0], up: [0.06, 1, 0], fwd: [1, 0, 0.15], chest: { up: [0.1, 1, 0], fwd: [1, 0, 0.45] }, head: ['up', 'fwd'],
        rf: { to: [-27, 6, 17], pole: ['fwd', 'out'], toe: [1, 0, 0.25] }, lf: { to: [-68, 8, -17], pole: ['fwd', 'out'], toe: [1, -0.25, -0.2] },
        lh: { to: ['P.handR', [-6, 0, 0]], pole: ['down', 'out'] }, rh: { to: ['Y.nb', [10, 14, 18], 'L'], pole: ['down', 'out'] } },
      hl: ['lh'],
      touch: [{ a: 'Y:handL', b: 'P:handR', gap: 3, say: 'your cross lands on their raised hands' }] },
    // Level: knees bent as the cross comes back, back straight, hands low toward their lead leg.
    { relax: { wD: 0.3 },
      Y: { reset: 1, at: [-50, 62, 6], up: [0.55, 1, 0], fwd: [1, 0, 0.1], head: ['up', 'back'],
        rf: { to: [-25, 6, 19], pole: ['fwd', 'out'], toe: [1, 0, 0.25] }, lf: { to: [-48, 6, -18], pole: ['fwd', 'out'], toe: [1, 0, -0.3] },
        rh: { to: [4, 76, 26], pole: ['down', 'out'] }, lh: { to: [4, 78, 8], pole: ['down', 'out'] } }, hl: ['rf', 'lf'] },
    // Step: right foot outside their left foot, left knee down, head inside on their chest, arms round the leg.
    { relax: { wD: 0.3 },
      Y: { reset: 1, at: [-28, 50, 14], up: [0.56, 0.82, -0.15], fwd: [0.8, -0.5, 0], head: ['up', 'fwd'], face: [1, 0.2, -0.2],
        rf: { to: [18, 6, 44], pole: ['fwd', 'out'], toe: [1, 0, 0.1] }, lf: { knee: [-34, 8, -6], to: [-72, 6, -8], toe: [-1, -0.2, 0] },
        rh: { to: ['P.kneeL', [10, 4, 8]], pole: ['out', 'down'] }, lh: { to: ['P.kneeL', [10, 4, -8]], pole: ['out', 'down'] } },
      P: { rh: { to: ['Y.backHi', [0, 2, -6]], pole: ['down', 'out'] }, lh: { to: ['Y.shoulderR', [0, 6, 0]], pole: ['down', 'out'] } },
      hl: ['rf'],
      touch: [{ a: 'Y:head', b: 'P:chest', gap: 3, say: 'your head inside, on their chest' }] },
    // Lock: you stand up tall with their left leg; the shin is pinched between your thighs, your hands locked behind their knee.
    { relax: { wD: 0.3 },
      Y: { reset: 1, at: [-24, 82, 26], up: [0.42, 0.88, -0.22], fwd: [1, -0.2, -0.3], head: ['up', 'fwd'], face: [1, 0, -0.3],
        rf: { to: [-6, 6, 40], pole: ['fwd', 'out'], toe: [1, 0, 0.2] }, lf: { to: [-42, 6, 6], pole: ['fwd', 'out'], toe: [1, 0, -0.3] },
        rh: { to: ['P.kneeL', [10, -6, 4]], pole: ['out', 'down'] }, lh: { to: ['P.kneeL', [10, -6, -2]], pole: ['out', 'down'] } },
      P: { at: [30, 92, 0], up: [-0.1, 1, 0], lf: { knee: [2, 80, 22], to: [-20, 44, 24], toe: [-0.3, -1, 0] }, rf: { to: [48, 6, -14], pole: ['fwd', 'out'], toe: [-0.9, 0, -0.4] },
        rh: { to: ['Y.shoulderL', [0, 8, 0]], pole: ['down', 'out'] }, lh: { to: ['Y.shoulderR', [0, 6, 0]], pole: ['down', 'out'] } },
      hl: ['rh', 'lh'], regrip: ['P.rh'],
      touch: [{ a: 'P:shinL', b: 'Y:thighR', gap: 3, say: 'their shin pinched between your thighs' }, { a: 'Y:head', b: 'P:chest', gap: 3, say: 'your head on their chest' }] },
    // Finish: you step back in a circle and drop, your right shoulder driving down their thigh; they tip over backward on one leg.
    { relax: { wD: 0.3 },
      P: { reset: 1, at: [42, 80, -4], up: [0.55, 1, -0.1], fwd: [-1, 0.5, 0], head: ['up', 'fwd'],
        rf: { to: [54, 6, -16], pole: ['fwd', 'out'], toe: [-0.9, 0, -0.4] }, lf: { knee: [0, 62, 24], to: [-12, 20, 28], toe: [-0.3, -1, 0] },
        rh: { to: [74, 124, -46], pole: ['down', 'out'] }, lh: { to: [62, 128, 46], pole: ['down', 'out'] } },
      Y: { reset: 1, at: [-36, 60, 32], up: [0.72, 0.64, -0.26], fwd: [0.6, -0.7, -0.2], head: ['up', 'fwd'], face: [1, -0.2, -0.3],
        rf: { to: [-30, 6, 74], pole: ['fwd', 'out'], toe: [1, 0, 0.1] }, lf: { to: [-72, 6, 8], pole: ['fwd', 'out'], toe: [1, 0, -0.4] },
        rh: { to: ['P.kneeL', [10, -6, 4]], pole: ['out', 'down'] }, lh: { to: ['P.kneeL', [10, -6, -2]], pole: ['out', 'down'] } },
      hl: ['rf', 'lf'], cam: { az: 20, el: 20, dist: 330, at: [2, 76, 10], fixed: true, norot: true },
      touch: [{ a: 'Y:shoulders', b: 'P:thighL', gap: 3, say: 'your right shoulder drives down their thigh' }, { a: 'P:shinL', b: 'Y:thighR', gap: 3, say: 'their shin still between your thighs' }] }
  ] };
TECH['2.13-0'].steps[2].via = [{Y: {reset: 1, at: [-41.5, 62.1, 8.9], up: [0.51, 0.86, -0.04], fwd: [0.85, -0.5, 0.1], chest: {up: [0.51, 0.86, -0.04], fwd: [0.85, -0.5, 0.1]}, head: [0.22, 0.97, -0.05], face: [0.87, 0.29, -0.4], rh: {to: [10.8, 71.7, 27.3], elbow: [-16.3, 79.9, 42]}, rf: {to: [-12.3, 6.2, 28.7], knee: [-18, 45.4, 52.2], toe: [0.93, 0, 0.2]}, lh: {to: [11.5, 72.8, 10.5], elbow: [-8.7, 72.8, -15.1]}, lf: {to: [-56, 6, -15.6], knee: [-17.2, 30.6, -22.7], toe: [0.39, -0.33, -0.83]}}, P: {reset: 1, at: [29.1, 91.3, -0.66], up: [0.01, 1, 0.01], fwd: [-1, 0.02, 0.02], chest: {up: [0.01, 1, 0.01], fwd: [-1, 0.02, 0.02]}, head: [0.46, 0.89, -0.01], face: [-0.89, 0.46, 0], rh: {to: [-2.1, 141.6, 5.3], elbow: [0.97, 134.4, -25.6]}, rf: {to: [46, 6, -16], knee: [29.6, 47.8, -20.9], toe: [-0.91, 0, -0.41]}, lh: {to: [3.4, 145.6, 11], elbow: [10.6, 133.1, 40]}, lf: {to: [11.9, 6, 18], knee: [14.2, 50.8, 21.1], toe: [-0.98, 0, 0.2]}}}, {Y: {reset: 1, at: [-35.3, 61.7, 11.7], up: [0.53, 0.84, -0.06], fwd: [0.83, -0.54, 0.07], chest: {up: [0.53, 0.84, -0.06], fwd: [0.83, -0.54, 0.07]}, head: [0.78, 0.62, -0.02], face: [0.43, 0.22, -0.88], rh: {to: [17, 66.6, 29.3], elbow: [-8.3, 78.3, 44.7]}, rf: {to: [4.4, 6, 35.5], knee: [-11.3, 47.5, 56.6], toe: [1, -0.04, 0.15]}, lh: {to: [16.9, 67.1, 8.7], elbow: [-2.5, 70.5, -12.1]}, lf: {to: [-63.4, 6, -11.2], knee: [-19.9, 19.7, -9.5], toe: [-0.49, -0.28, -0.61]}}, P: {reset: 1, at: [29.3, 91, -1.41], up: [-0.01, 1, 0.01], fwd: [-1, -0.01, 0.05], chest: {up: [-0.01, 1, 0.01], fwd: [-1, -0.01, 0.05]}, head: [0.43, 0.9, -0.01], face: [-0.9, 0.43, 0], rh: {to: [-13.2, 118.3, 9.7], elbow: [1.41, 124.9, -17.9]}, rf: {to: [46, 6, -16], knee: [28.6, 47.1, -22], toe: [-0.91, 0, -0.41]}, lh: {to: [-1.42, 125.3, 19.4], elbow: [20.6, 123.1, 42.5]}, lf: {to: [12, 6, 18], knee: [13.4, 50.8, 21.9], toe: [-0.99, 0, 0.2]}}}]; // you drop and step in, head to their chest
TECH['2.13-0'].steps[3].via = [{Y: {reset: 1, at: [-28.6, 73.2, 18.5], up: [0.7, 0.79, -0.06], fwd: [0.83, -0.51, 0], chest: {up: [0.7, 0.79, -0.06], fwd: [0.83, -0.51, 0]}, head: [0.97, 0.21, -0.09], face: [-0.02, -0.31, -0.95], rh: {to: [16, 73.1, 28], elbow: [-3, 91.2, 49.9]}, rf: {to: [10.4, 6, 40.4], knee: [1.8, 55.4, 60.9], toe: [1.03, -0.22, 0.12]}, lh: {to: [12.5, 71.2, 12.6], elbow: [-0.63, 82.6, -8.9]}, lf: {to: [-59.7, 6.4, -3.2], knee: [-19, 30.5, 0.54], toe: [-0.32, 0.1, 0]}}, P: {reset: 1, at: [29.3, 90.8, -1.33], up: [-0.06, 1, -0.01], fwd: [-1, -0.06, 0.03], chest: {up: [-0.06, 1, -0.01], fwd: [-1, -0.06, 0.03]}, head: [0.39, 0.92, -0.03], face: [-0.92, 0.39, 0], rh: {to: [-14.3, 110.7, 7.9], elbow: [5, 118.1, -15.6]}, rf: {to: [46.7, 6, -15.5], knee: [28.8, 46.8, -20.6], toe: [-0.94, 0, -0.44]}, lh: {to: [0.37, 118.6, 30.8], elbow: [31.9, 119.1, 38.6]}, lf: {to: [-1.05, 16, 23.5], knee: [3.1, 60.5, 27.1], toe: [-0.9, -0.34, 0.12]}}}, {Y: {reset: 1, at: [-27.1, 78.3, 23.4], up: [0.48, 0.81, -0.16], fwd: [0.86, -0.51, 0.06], chest: {up: [0.48, 0.81, -0.16], fwd: [0.86, -0.51, 0.06]}, head: [0.95, 0.25, -0.17], face: [0.11, -0.81, -0.58], rh: {to: [8.4, 80.3, 31.5], elbow: [-3.5, 101.5, 53.5]}, rf: {to: [2.2, 6.4, 39.4], knee: [1.6, 56.4, 58.2], toe: [0.99, -0.01, 0.19]}, lh: {to: [7.8, 72.8, 19.7], elbow: [-9.6, 89.7, -2.8]}, lf: {to: [-49.7, 6.5, 2.7], knee: [-14.4, 43.7, -4.5], toe: [0.45, -0.14, -0.27]}}, P: {reset: 1, at: [29.7, 91.5, -0.67], up: [-0.08, 1, -0.05], fwd: [-1, -0.08, 0.03], chest: {up: [-0.08, 1, -0.05], fwd: [-1, -0.08, 0.03]}, head: [0.37, 0.93, -0.05], face: [-0.93, 0.37, -0.01], rh: {to: [-14.1, 125, 5.4], elbow: [4, 117.4, -20.5]}, rf: {to: [46.2, 6, -16.1], knee: [30.4, 46.8, -20.6], toe: [-0.91, 0, -0.41]}, lh: {to: [0.49, 128.8, 32.4], elbow: [30.3, 120.8, 37.6]}, lf: {to: [-12, 29.1, 25.3], knee: [-4.6, 73.1, 31.1], toe: [-0.65, -0.78, 0.01]}}}]; // you come up tall with the leg, their hands slide to your shoulders
})();
