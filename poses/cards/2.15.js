// 2.15 Defense of the front kick using the elbow. You stand on the -x side facing +x (your right is +z), right foot leading as in 2.12/2.13.
// They face you (their right is -z) and front-kick with the right leg, straight at your belly. You step off the line to your right (+z),
// so the kick passes on your left; your right (lead) elbow drops down and across and turns the leg past you, your left arm scoops
// under the calf, you lift the leg and step in, and your right leg reaps their standing (left) leg.
(function () {
var CAM = { az: 210, el: 40, dist: 340, at: [-6, 74, -4], fixed: true, norot: true };
TECH['2.15-0'] = { relax: true, hold: 'awaiting review', n: 'Front kick defense: elbow deflection to trip', cam: CAM,
  steps: [
    // Angle: they kick with a straight right leg; you have stepped off the line to your right, hands up.
    { relax: { wD: 0.3 },
      P: { reset: 1, at: [36, 92, 0], up: [0.22, 1, 0], fwd: '-x', head: ['up', 'fwd'], face: [-1, -0.1, 0],
        lf: { to: [44, 6, 10], pole: ['fwd', 'out'], toe: [-1, 0, 0.2] }, rf: { to: [-30, 100, -8], pole: '+y', toe: [-0.3, 1, 0] },
        rh: { to: ['P.nb', [14, 8, 18], 'L'], pole: ['down', 'out'] }, lh: { to: ['P.nb', [-14, 8, 18], 'L'], pole: ['down', 'out'] } },
      Y: { reset: 1, at: [-48, 90, 32], up: [0.04, 1, 0], fwd: [1, 0, -0.2], chest: { up: [0.05, 1, 0], fwd: [1, 0, -0.35] }, head: ['up', 'fwd'],
        rf: { to: [-24, 6, 46], pole: ['fwd', 'out'], toe: [1, 0, 0] }, lf: { to: [-64, 6, 14], pole: ['fwd', 'out'], toe: [1, 0, -0.4] },
        rh: { to: ['Y.nb', [12, 14, 20], 'L'], pole: ['down', 'out'] }, lh: { to: ['Y.nb', [-12, 14, 20], 'L'], pole: ['down', 'out'] } },
      hl: ['rf', 'lf'], cam: { az: 245, el: 32, dist: 340, at: [-6, 78, 6], fixed: true, norot: true } },
    // Deflect: your right elbow drops down and across onto their shin and turns the leg past your left side.
    { relax: { wD: 0.3 }, cam: CAM,
      P: { up: [0.25, 1, -0.1], rf: { to: [-52, 96, -22], pole: '+y', toe: [-0.3, 1, -0.2] } },
      Y: { at: [-46, 88, 20], up: [0.08, 1, -0.06], chest: { up: [0.18, 1, -0.15], fwd: [0.55, -0.1, -0.85] }, head: ['up', 'fwd'], face: [0.4, -0.4, -0.8],
        rh: { to: ['Y.nb', [-8, 8, 22], 'L'], elbow: ['P.calfR', [6, 8, 0]] }, lh: { to: ['Y.nb', [-14, 12, 20], 'L'], pole: ['down', 'out'] } },
      hl: ['rh'],
      touch: [{ a: 'Y.elbowR', b: 'P:shinR', gap: 3, say: 'your right elbow drops onto their shin' }] },
    // Catch: your left arm scoops under the calf.
    { relax: { wD: 0.3 },
      Y: { lh: { to: ['P.calfR', [0, -9, 0]], pole: ['down', 'out'] }, rh: { to: ['P.kneeR', [0, 7, 0]], pole: ['down', 'out'] } },
      hl: ['lh'],
      touch: [{ a: 'Y:forearmL', b: 'P:shinR', gap: 3, side: ['W', '-y'], cos: 0.5, say: 'your left forearm under their calf' }] },
    // Lift: the leg goes up under your left arm and you step in close to their standing leg.
    { relax: { wD: 0.3 },
      P: { at: [38, 92, 0], up: [0.35, 1, 0], rf: { to: [-14, 118, -26], pole: '+y', toe: [-0.2, 1, 0] }, lf: { to: [44, 6, 10], pole: ['fwd', 'out'], toe: [-1, 0, 0.2] } },
      Y: { at: [-12, 90, 12], up: [0.05, 1, 0], fwd: [1, 0, -0.1], chest: { up: [0.1, 1, 0], fwd: [1, 0, -0.3] }, head: ['up', 'fwd'], face: [1, 0, -0.1],
        rf: { to: [14, 6, 28], pole: ['fwd', 'out'], toe: [1, 0, 0] }, lf: { to: [-34, 6, -6], pole: ['fwd', 'out'], toe: [1, 0, -0.3] },
        lh: { to: ['P.calfR', [0, -9, 0]], pole: ['down', 'out'] }, rh: { to: ['P.kneeR', [0, 7, 0]], pole: ['down', 'out'] } },
      hl: ['rf', 'lf'], cam: { az: 190, el: 40, dist: 340, at: [-6, 74, -4], fixed: true, norot: true },
      touch: [{ a: 'Y:forearmL', b: 'P:shinR', gap: 3, side: ['W', '-y'], cos: 0.5, say: 'their leg lifted on your left arm' }] },
    // Trip: your right leg reaps their standing leg from behind; they fall backward with the leg still in your arms.
    { relax: { wD: 0.3 }, lift: { P: 'all' },
      P: { at: [52, 70, 4], up: [0.85, 1, 0], head: ['up', 'fwd'], face: [-0.6, 0.6, 0],
        rf: { to: [-8, 112, -12], pole: '+y', toe: [0.2, 1, 0] }, lf: { to: [22, 34, 16], pole: ['fwd', 'out'], toe: [-0.6, 0.8, 0] },
        rh: { to: [80, 120, -40], pole: ['down', 'out'] }, lh: { to: [80, 120, 44], pole: ['down', 'out'] } },
      Y: { at: [0, 88, 10], up: [0.3, 1, 0], fwd: [1, -0.2, -0.1],
        rf: { knee: [26, 52, 24], to: [44, 30, 20], toe: [0.2, -0.2, 1] }, lf: { to: [-22, 6, -2], pole: ['fwd', 'out'], toe: [1, 0, -0.3] },
        lh: { to: ['P.calfR', [0, -9, 0]], pole: ['down', 'out'] }, rh: { to: ['P.kneeR', [0, 7, 0]], pole: ['down', 'out'] } },
      hl: ['rf'],
      touch: [{ a: 'Y:shinR', b: 'P:shinL', gap: 3, say: 'your right leg reaps their standing leg' }] }
  ] };
TECH['2.15-0'].steps[2].via = [{Y: {reset: 1, at: [-46, 86.5, 18.5], up: [0.12, 0.98, -0.13], fwd: [0.96, -0.15, -0.21], chest: {up: [0.21, 0.95, -0.21], fwd: [0.48, -0.3, -0.82]}, head: [0.5, 0.46, -0.74], face: [0.13, -0.88, -0.46], rh: {to: [-24.4, 128.5, -23.1], elbow: [-15.1, 109.8, 0.25]}, rf: {to: [-24, 6.1, 46], knee: [-22.8, 51, 43.9], toe: [1.02, 0.04, -0.01]}, lh: {to: [-24.8, 122, -19.8], elbow: [-55.8, 115.8, -23.8]}, lf: {to: [-64, 6, 14], knee: [-45.9, 42.8, -4.9], toe: [0.91, 0, -0.38]}}, P: {reset: 1, at: [33.6, 91.8, 2.5], up: [0.24, 0.96, -0.09], fwd: [-0.97, 0.24, -0.02], chest: {up: [0.24, 0.96, -0.09], fwd: [-0.97, 0.24, -0.02]}, head: [-0.52, 0.85, -0.09], face: [-0.86, -0.51, 0.04], rh: {to: [30.3, 152.9, -17.5], elbow: [21.4, 130.5, -38.6]}, rf: {to: [-52, 96, -22], knee: [-8.7, 105.6, -14.5], toe: [-0.28, 0.95, -0.19]}, lh: {to: [30.2, 155.7, 10.4], elbow: [21.4, 137.9, 35.5]}, lf: {to: [44, 6, 10], knee: [31.7, 48.4, 18.6], toe: [-0.99, 0.02, 0.2]}}}, {Y: {reset: 1, at: [-46.2, 87.4, 20.8], up: [0.11, 1, -0.11], fwd: [0.97, -0.12, -0.2], chest: {up: [0.21, 0.97, -0.19], fwd: [0.5, -0.26, -0.82]}, head: [0.49, 0.5, -0.71], face: [0.15, -0.86, -0.49], rh: {to: [-16.7, 120.1, -22], elbow: [-11.3, 110.2, 8]}, rf: {to: [-24, 6, 46], knee: [-22.7, 50.9, 45.5], toe: [1.01, 0, 0]}, lh: {to: [-22.5, 103.7, -11.6], elbow: [-52.4, 112.1, -14.7]}, lf: {to: [-64, 6, 14], knee: [-46, 43.6, -2.9], toe: [0.93, 0.04, -0.37]}}, P: {reset: 1, at: [34.4, 91.8, 1.4], up: [0.24, 0.96, -0.08], fwd: [-0.97, 0.23, -0.02], chest: {up: [0.24, 0.96, -0.08], fwd: [-0.97, 0.23, -0.02]}, head: [-0.52, 0.85, -0.09], face: [-0.86, -0.51, 0.04], rh: {to: [31.7, 153.1, -18.7], elbow: [22.8, 130.5, -39.9]}, rf: {to: [-52, 96, -22], knee: [-8.1, 103.3, -15.3], toe: [-0.28, 0.94, -0.19]}, lh: {to: [31.9, 155.7, 9], elbow: [22.8, 137.9, 34.1]}, lf: {to: [43.9, 6, 10], knee: [32.1, 48.5, 18.2], toe: [-0.98, 0, 0.2]}}}]; // the leg is carried along
TECH['2.15-0'].steps[4].via = [{Y: {reset: 1, at: [-8.1, 88.7, 12.8], up: [0.08, 1, -0.06], fwd: [0.98, -0.1, -0.15], chest: {up: [0.05, 1, -0.06], fwd: [0.94, -0.07, -0.33]}, head: [0.7, 0.66, -0.27], face: [0.71, -0.69, 0.14], rh: {to: [30.5, 137, -10.4], elbow: [25.8, 123, 17.5]}, rf: {to: [24.8, 9.5, 22.2], knee: [11.8, 49.7, 37.4], toe: [0.88, -0.16, 0.4]}, lh: {to: [9.3, 105.3, -13], elbow: [-16.1, 112, -25.3]}, lf: {to: [-30, 6, -1.6], knee: [-10.4, 45.6, -12.6], toe: [1.02, -0.02, -0.32]}}, P: {reset: 1, at: [43.2, 84.1, 1.42], up: [0.44, 0.9, -0.01], fwd: [-0.9, 0.45, 0.02], chest: {up: [0.44, 0.9, -0.01], fwd: [-0.9, 0.45, 0.02]}, head: [-0.32, 0.95, 0], face: [-0.95, -0.32, -0.01], rh: {to: [54.4, 146, -22.7], elbow: [43.4, 120.4, -38.3]}, rf: {to: [-9.5, 117.1, -21], knee: [29.5, 126.6, -11.8], toe: [-0.03, 1.01, 0.02]}, lh: {to: [53.7, 146.1, 24.5], elbow: [44.4, 120.6, 41.2]}, lf: {to: [30, 8.6, 13.9], knee: [21.1, 49.7, 30.1], toe: [-0.94, 0.3, 0.14]}}}, {Y: {reset: 1, at: [-3.5, 88.3, 12.9], up: [0.14, 1, 0], fwd: [0.97, -0.19, -0.12], chest: {up: [0.03, 1.01, 0], fwd: [0.95, -0.08, -0.31]}, head: [0.72, 0.65, -0.25], face: [0.69, -0.72, 0.13], rh: {to: [34.9, 129.2, -8.3], elbow: [29.5, 114.9, 21.2]}, rf: {to: [35.2, 17.9, 19.2], knee: [12.1, 50.1, 40.8], toe: [0.65, -0.25, 0.74]}, lh: {to: [12.5, 106.1, -14.6], elbow: [-8, 113.4, -29.9]}, lf: {to: [-26.4, 5.9, -3.1], knee: [-5.9, 46, -12.1], toe: [0.95, -0.01, -0.28]}}, P: {reset: 1, at: [50.6, 78.8, 0.94], up: [0.55, 0.84, -0.01], fwd: [-0.84, 0.55, 0.02], chest: {up: [0.55, 0.84, -0.01], fwd: [-0.84, 0.55, 0.02]}, head: [-0.2, 0.98, 0.01], face: [-0.98, -0.2, -0.01], rh: {to: [67.8, 135, -31.8], elbow: [56.6, 105.5, -38.3]}, rf: {to: [-11, 113.8, -16.9], knee: [33, 119.7, -10.2], toe: [0.3, 0.59, 0.38]}, lh: {to: [67.3, 134.8, 34.8], elbow: [58.6, 105, 43]}, lf: {to: [21.7, 19.1, 16.2], knee: [16.4, 58.2, 37.7], toe: [-0.81, 0.58, 0.03]}}}]; // your right leg swings in behind their standing leg
})();
