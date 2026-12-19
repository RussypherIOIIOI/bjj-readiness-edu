// 2.11 Escape from the ground headlock: frame and leg over the head.
// You lie with your head toward -x, on your right side facing +z. They sit on the mat at your right side (+z), hip by your ribs,
// leaning over your head and facing it (kesa gatame style). Their right side is toward you, their back toward your feet (+x).
// Their right arm goes over the top of your head and round the back of your neck, so it stays behind your face and never
// crosses your frame. Your top (left) forearm goes over their right shoulder and across their jaw; your bottom (right) hand
// comes up in front of your chest and holds your left wrist. The push tips their chin up and moves their head away (+z).
// Play: they sit up off you, your top leg swings up high over their head and the calf drops onto the front of the neck
// (they grab at it); your hands take their right arm as it comes off your head. The leg drives them onto their back (head toward
// +x, beside your legs) and you sit up facing them, hips by their right shoulder, their right arm held to your chest.
// Cameras: from beside your head (az 252) for the frame, panning to az 292 for the leg and the sit-up, so the hook and both hands show.
(function () {
var CAM = { az: 252, el: 26, dist: 250, at: [-26, 40, 26], fixed: true, norot: true, insetLeft: true }, CAM2 = { az: 292, el: 32, dist: 285, at: [-14, 34, 34], fixed: true, norot: true, insetLeft: true };
var NECK = [{ a: 'P:forearmR', b: 'Y:neck', gap: 3, side: ['YH', 'back'], cos: 0.2, say: 'their arm round the back of your neck' },
  { a: 'P:upperarmR', b: 'Y:head', gap: 3, side: ['W', '+y'], cos: 0.3, say: 'over the top of your head' }];
TECH['2.11-0'] = { relax: true, hold: 'awaiting review', n: 'Escape from the ground headlock', cam: CAM,
  steps: [
    // Side: on your right side facing them, knees bent; your bottom hand on their hip, top hand on their shoulder.
    { relax: { wD: 0.3, wS: 6 },
      Y: { reset: 1, at: [14, 21, 0], up: [-1, 0.09, 0], fwd: '+z', head: ['up', 'fwd'], face: [0, 0.3, 1],
        rf: { knee: [42, 9, 20], to: [72, 7, 2], toe: '+x' }, lf: { knee: [46, 30, 26], to: [76, 9, 10], pole: ['fwd'], toe: '+x' },
        rh: { to: ['P.hipR', [0, 0, 0]], elbow: [-38, 10, 26] }, lh: { to: ['P.shoulderR', [0, 0, 0]], pole: ['down', 'fwd'] } },
      P: { reset: 1, at: [-8, 14, 54], up: [-0.55, 0.7, -0.45], fwd: [-0.55, -0.75, -0.35], head: 'up', face: [-0.5, -0.6, -0.6],
        rf: { knee: [-38, 16, 76], to: [-70, 7, 94], toe: '+y' }, lf: { knee: [-24, 16, 98], to: [-58, 7, 118], toe: '+y' },
        rh: { to: ['Y.nape', [0, 2, -3]], elbow: ['Y.head', [-4, 14, -8]] }, lh: { to: [-36, 6, 80], pole: ['out', 'down'] } },
      hl: [], touch: [Object.assign({ show: true, view: [225, 30], dist: 120 }, NECK[0]), NECK[1]] },
    // Frame: top forearm over their right shoulder and across the jaw, bottom hand on that wrist (in front of their arm).
    { relax: { wD: 0.3, wS: 6 },
      Y: { lh: { to: ['P.head', [-6, -9, -2]], elbow: ['P.shoulderR', [2, 8, 2]] }, rh: { to: 'Y.wristL', elbow: [-42, 14, 32] } },
      hl: ['lh', 'rh'],
      touch: NECK.concat([{ a: 'Y:forearmL', b: 'P:head', gap: 3, side: ['PH', ['fwd', 'down']], cos: 0.2, say: 'your forearm across their jaw', show: true, view: [220, 30], dist: 110 },
        { a: 'Y:handR', b: 'Y.wristL', gap: 3, say: 'your other hand holds your wrist' }]) },
    // Push: both arms straighten; their head goes away from you. Their arm is still round your neck.
    { relax: { wD: 0.3, wS: 6 },
      Y: { chest: { up: [-1, 0.06, 0], fwd: [0, 0.3, 1] }, lh: { to: ['P.head', [-6, -11, -2]], elbow: ['P.shoulderR', [-2, 12, 0]] }, rh: { to: 'Y.wristL', elbow: [-44, 18, 22] } },
      P: { at: [-8, 14, 55], up: [-0.62, 0.58, -0.24], head: ['up', 'back'], face: [-0.6, 0.6, -0.2], rh: { to: ['Y.nape', [0, 4, -2]], elbow: ['Y.head', [-2, 16, -6]] } },
      hl: ['lh', 'rh'],
      touch: [{ a: 'Y:forearmL', b: 'P:head', gap: 3, say: 'the frame pushes their head away' }, { a: 'Y:handR', b: 'Y.wristL', gap: 3, say: 'your other hand still on your wrist' },
        { a: 'P:forearmR', b: 'Y:head', gap: 3, say: 'their arm still round your head' }] },
    // Leg: your top leg comes up over their face, the calf across the front of their neck; they tip back and grab your leg. Your hands take their arm.
    { relax: { wD: 0.3, wS: 6 }, lift: { Y: 'hips' }, cam: CAM2, regrip: ['lh', 'rh', 'P.rh'],
      P: { at: [-5, 14, 62], up: [0.8, 0.5, 0.3], fwd: [-0.5, 0.86, 0], head: ['up', 'fwd'], face: [-0.5, 0.7, -0.5],
        rf: { knee: [-36, 22, 76], to: [-68, 7, 92], toe: '-x' }, lf: { knee: [-24, 18, 98], to: [-58, 7, 116], toe: '-x' },
        rh: { to: [-6, 34, 26], pole: ['down', 'out'] }, lh: { to: 'Y.calfL', pole: ['down', 'out'] } },
      Y: { at: [16, 22, 12], up: [-0.92, 0.2, -0.35], fwd: [0.3, 0.5, 0.85], head: ['up', 'fwd'], face: [0.3, 0.3, 1],
        rf: { knee: [50, 9, 20], to: [82, 6, -10], toe: '+x' }, lf: { knee: [26, 52, 50], to: [32, 46, 94], toe: '+z', exact: true },
        lh: { to: 'P.wristR', pole: ['down', 'fwd'] }, rh: { to: 'P.forearmR', pole: ['down', 'fwd'] } },
      hl: ['lf'],
      touch: [{ a: 'Y:shinL', b: 'P:neck', gap: 3, side: ['PH', 'fwd'], cos: 0.2, say: 'your calf across the front of their neck' }] },
    // Sit: the leg drives them onto their back; you sit up facing them, left leg over the neck, their right arm held to your chest.
    { relax: { wD: 0.3, wS: 6 },
      P: { reset: 1, at: [-20, 14, 54], up: [0.86, 0, 0.51], fwd: '+y', head: ['up', 'fwd'],
        rf: { knee: [-50, 28, 52], to: [-76, 6, 52], toe: '-x' }, lf: { knee: [-56, 28, 74], to: [-82, 6, 84], toe: '-x' },
        rh: { to: ['Y.chest', [0, 0, 4]], pole: ['+y', '-z'] }, lh: { to: [16, 6, 112], pole: ['out', 'down'] } },
      Y: { reset: 1, at: [28, 14, 34], up: [0, 1, 0.12], fwd: '+z', head: ['up', 'fwd'],
        lf: { knee: [36, 40, 54], to: [34, 10, 98], toe: '+z' }, rf: { knee: [-20, 9, 30], to: [10, 6, 46], toe: '+x' },
        lh: { to: 'P.wristR', pole: ['down', 'out'] }, rh: { to: 'P.forearmR', pole: ['down', 'out'] } },
      hl: ['lh', 'rh', 'lf'],
      touch: [{ a: 'Y:shinL', b: 'P:neck', gap: 3, say: 'your left leg over their neck' }, { a: 'Y:handL', b: 'P:forearmR', gap: 3, say: 'you keep their arm' }] }
  ] };
TECH['2.11-0'].steps[1].via = {Y: {reset: 1, at: [13.9, 20.5, 0.04], up: [-1, 0.1, 0.01], fwd: [-0.01, 0.01, 1], chest: {up: [-1, 0.1, 0.01], fwd: [-0.01, 0.01, 1]}, head: [-0.71, 0.06, 0.71], face: [0.68, 0.34, 0.65], rh: {to: [-29.9, 32.5, 19.1], elbow: [-36.8, 13.1, 17.9]}, rf: {to: [80.6, 6.2, -7.3], knee: [50.1, 9, 25.6], toe: [0.98, 0.01, -0.02]}, lh: {to: [-36.1, 62.5, 12.3], elbow: [-16, 58, 6.1]}, lf: {to: [76, 9, 10], knee: [45.6, 33.4, 32.6], toe: [1, -0.01, -0.02]}}, P: {reset: 1, at: [-7.9, 14.2, 54], up: [-0.55, 0.7, -0.44], fwd: [-0.59, -0.7, -0.38], chest: {up: [-0.55, 0.7, -0.44], fwd: [-0.59, -0.7, -0.38]}, head: [-0.55, 0.71, -0.44], face: [-0.44, -0.7, -0.56], rh: {to: [-44, 28.5, -12.1], elbow: [-53, 46.2, 12.6]}, rf: {to: [-70, 7, 94], knee: [-31.8, 24.7, 78], toe: [0, 1, 0]}, lh: {to: [-36, 6, 80], elbow: [-46.6, 35.9, 75.1]}, lf: {to: [-58, 7, 118], knee: [-16.3, 19.8, 106.9], toe: [0, 1, 0]}}}; // your bottom hand comes up in front of your chest, the top elbow rises over their shoulder
TECH['2.11-0'].steps[4].via = [{Y: {reset: 1, at: [19.7, 22, 7.2], up: [-0.7, 0.65, 0], fwd: [0.46, 0.3, 0.78], chest: {up: [-0.7, 0.65, 0], fwd: [0.46, 0.3, 0.78]}, head: [-0.2, 0.67, 0.71], face: [0.83, -0.27, 0.49], rh: {to: [16.9, 56.3, 35.5], elbow: [-15.3, 39.8, 32.1]}, rf: {to: [61.4, 5.3, 18.1], knee: [22.4, 13.4, 31.1], toe: [0.95, -0.05, -0.16]}, lh: {to: [9.6, 62.7, 35.9], elbow: [16.7, 91.2, 24.5]}, lf: {to: [22.3, 56.5, 89.1], knee: [21.6, 70.9, 57.5], toe: [-0.02, -0.1, 1.09]}}, P: {reset: 1, at: [-10.6, 12.3, 60], up: [0.8, 0.34, 0.46], fwd: [-0.36, 0.91, -0.04], chest: {up: [0.8, 0.34, 0.46], fwd: [-0.36, 0.91, -0.04]}, head: [0.3, 0.9, 0.31], face: [-0.65, 0.43, -0.62], rh: {to: [2.3, 52.6, 30.6], elbow: [24.4, 27.8, 35.9]}, rf: {to: [-70.6, 7.8, 78.2], knee: [-38.3, 37.9, 69.8], toe: [-1, 0.01, 0.07]}, lh: {to: [-11.7, 6.1, 93.4], elbow: [4.2, 20.5, 118.6]}, lf: {to: [-66, 6.7, 105.3], knee: [-33, 36.9, 101.2], toe: [-1, 0.04, 0.01]}}}, {Y: {reset: 1, at: [25.7, 16.6, 20.3], up: [-0.4, 0.88, 0.02], fwd: [0.14, 0.07, 0.97], chest: {up: [-0.4, 0.88, 0.02], fwd: [0.14, 0.07, 0.97]}, head: [-0.05, 0.62, 0.78], face: [0.46, -0.68, 0.57], rh: {to: [19.6, 67.5, 39.7], elbow: [-11.5, 55.4, 37.5]}, rf: {to: [26.6, 6, 40], knee: [-4.1, 9.3, 32], toe: [0.4, 0.24, -0.13]}, lh: {to: [17.9, 71.3, 45.3], elbow: [40.7, 87.8, 34.2]}, lf: {to: [34.1, 61.6, 98.6], knee: [24.2, 76.8, 64.2], toe: [-0.08, -0.01, 1.12]}}, P: {reset: 1, at: [-16.7, 13.2, 57.9], up: [0.75, 0.11, 0.66], fwd: [-0.13, 1, 0.01], chest: {up: [0.75, 0.11, 0.66], fwd: [-0.13, 1, 0.01]}, head: [0.51, 0.79, 0.35], face: [-0.6, 0.62, -0.5], rh: {to: [21.3, 58.8, 42.1], elbow: [21.8, 25.2, 39.2]}, rf: {to: [-73.3, 6.3, 65.3], knee: [-45, 40.8, 61.6], toe: [-0.9, 0.06, 0.1]}, lh: {to: [3.5, 6.1, 102.7], elbow: [-3.8, 31.8, 119.4]}, lf: {to: [-74.3, 6.3, 95.1], knee: [-47.1, 41.9, 88.4], toe: [-1, -0.01, 0.01]}}}]; // they tip onto their back while you sit up, both hands on their arm
TECH['2.11-0'].steps[3].via = [{Y: {reset: 1, at: [14.7, 22.4, 5.5], up: [-0.95, 0.16, -0.12], fwd: [-0.09, 0.22, 0.99], chest: {up: [-0.95, 0.16, -0.12], fwd: [-0.09, 0.22, 0.99]}, head: [-0.75, 0.28, 0.6], face: [0.64, 0.07, 0.77], rh: {to: [-44.6, 45.5, 19], elbow: [-39.3, 21, 22]}, rf: {to: [84.9, 5.7, -10], knee: [54.5, 9, 25.9], toe: [0.95, 0.02, 0.02]}, lh: {to: [-48.9, 48.7, 24.1], elbow: [-26.5, 66.2, 10]}, lf: {to: [53, 72.5, 45.9], knee: [36.3, 57, 22], toe: [0.82, -0.17, 0.47]}}, P: {reset: 1, at: [-6.2, 11.2, 51.7], up: [0, 0.95, 0.15], fwd: [-0.96, 0.1, -0.3], chest: {up: [0, 0.95, 0.15], fwd: [-0.96, 0.1, -0.3]}, head: [0.3, 0.92, 0.24], face: [-0.81, 0.43, -0.4], rh: {to: [-50, 46.7, 4.3], elbow: [-30.1, 58, 19.9]}, rf: {to: [-69.3, 7, 94.1], knee: [-26.4, 20.1, 86.2], toe: [0.72, 0.08, 0.69]}, lh: {to: [-37.2, 9.6, 82.8], elbow: [-30, 36, 92.1]}, lf: {to: [-58, 6.9, 117.8], knee: [-13.9, 13.9, 111.8], toe: [0.71, 0.14, 0.73]}}}, {Y: {reset: 1, at: [17.8, 21.4, 9.9], up: [-0.81, 0.22, -0.19], fwd: [-0.27, 0.11, 0.88], chest: {up: [-0.81, 0.22, -0.19], fwd: [-0.27, 0.11, 0.88]}, head: [-0.82, 0.23, 0.53], face: [0.53, -0.04, 0.84], rh: {to: [-13.9, 38.8, 28.9], elbow: [-22.2, 13.7, 29.5]}, rf: {to: [83.4, 5.7, -13.4], knee: [55.5, 9, 26.2], toe: [1.02, 0.01, -0.02]}, lh: {to: [-20.1, 40.3, 22.9], elbow: [-18.8, 60.9, 10]}, lf: {to: [24.6, 97.8, 68.9], knee: [19.9, 69.3, 29.9], toe: [0.43, -0.2, 0.95]}}, P: {reset: 1, at: [-5.8, 12.3, 66.4], up: [0.65, 0.65, 0.3], fwd: [-0.65, 0.7, -0.15], chest: {up: [0.65, 0.65, 0.3], fwd: [-0.65, 0.7, -0.15]}, head: [0.43, 0.87, 0.25], face: [-0.6, 0.53, -0.6], rh: {to: [-14, 40, 22], elbow: [10.3, 39, 31.7]}, rf: {to: [-69.7, 10.1, 93.7], knee: [-28.9, 34.9, 85.2], toe: [-0.36, -0.58, 0.71]}, lh: {to: [-3.8, 49.1, 84.3], elbow: [2, 40, 100]}, lf: {to: [-57.9, 9.4, 117.6], knee: [-16.5, 32.3, 112.4], toe: [-0.18, -0.55, 0.83]}}}]; // they sit up off you, your top leg swings up high over their head while they tip back, then the calf drops onto the front of the neck
})();
