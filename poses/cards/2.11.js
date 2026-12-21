// 2.11 Escape from the ground headlock: frame and leg over the head.
// You lie with your head toward -x, on your right side facing +z. They sit on the mat at your right side (+z), hip by your ribs,
// leaning over your head and facing it (kesa gatame style). Their right side is toward you, their back toward your feet (+x).
// Their right arm goes over the top of your head and round the back of your neck, so it stays behind your face and never
// crosses your frame. Your top (left) forearm goes over their right shoulder and across their jaw; your bottom (right) hand
// comes up in front of your chest and holds your left wrist. Push: you roll a little toward your back and both arms straighten
// (left elbow about 167 degrees); their chin tips up and they are pushed back onto their hips, their arm still round your neck.
// Leg: they have not moved yet; you turn your hips in, your top leg swings up high over their head and the calf comes down across
// the front of their neck, and their arm slips off your head into your hands. Sit: with the calf held on their neck the whole way,
// the leg drives them back onto the mat and you sit up over them, their right arm between your legs and held to your chest.
// Cameras: from beside your head (az 252) for steps 1-3, a 16 degree turn to az 268 while the leg comes over (they do not move then);
// no turn during the fall.
(function () {
var CAM = { az: 252, el: 26, dist: 250, at: [-26, 40, 26], fixed: true, norot: true, insetLeft: true }, CAM2 = { az: 268, el: 36, dist: 300, at: [-22, 32, 36], fixed: true, norot: true, insetLeft: true };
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
      touch: NECK.concat([{ a: 'Y:forearmL', b: 'P:head', gap: 3, side: ['PH', ['fwd', 'down']], cos: 0.2, say: 'your forearm across their jaw', ring: 0.45, show: true, view: [215, 12], dist: 110, fade: ['Y:armR', 'P:armR'] },
        { a: 'Y:handR', b: 'Y.wristL', gap: 3, say: 'your other hand holds your wrist' }]) },
    // Push: both arms straighten as you roll a little toward your back; their head goes away from you. Their arm is still round your neck.
    { relax: { wD: 3, wS: 6, lock: ['P'] },
      Y: { at: [14, 23, 4], up: [-1, 0.1, 0], fwd: [0, 0.57, 0.82], chest: { up: [-1, 0.06, 0], fwd: [0, 0.6, 0.8] },
        rf: { knee: [42, 9, 20], to: [72, 7, -2], toe: '+x' }, lf: { knee: [46, 30, 24], to: [76, 9, 8], pole: ['fwd'], toe: '+x' },
        lh: { to: ['P.head', [-10, -9, -1]], pole: ['up', 'out'] }, rh: { to: 'Y.wristL', elbow: [-40, 16, 22] } },
      P: { at: [10, 14, 68], up: [-0.85, 0.45, -0.27], fwd: [-0.4, -0.85, -0.3], head: ['up', 'back'], face: [-0.6, 0.6, -0.3],
        rf: { knee: [-20, 16, 90], to: [-52, 7, 108], toe: '+y' }, lf: { knee: [-6, 16, 112], to: [-40, 7, 132], toe: '+y' },
        rh: { to: ['Y.nape', [0, 8, -12]], elbow: ['Y.head', [-24, 6, -16]] }, lh: { to: [-18, 6, 96], pole: ['out', 'down'] } },
      hl: ['lh', 'rh'],
      touch: [{ a: 'Y:handL', b: 'P:head', gap: 3, say: 'the frame pushes their head away' }, { a: 'Y:handR', b: 'Y.wristL', gap: 3, say: 'your other hand still on your wrist' },
        { a: 'P:forearmR', b: 'Y:head', gap: 3, say: 'their arm still round your head' }] },
    // Leg: you pivot your hips in toward their head and your top leg comes up over their face, the calf across the front of their neck.
    // They have not moved yet; their arm slips off your head as you turn and your hands catch it in front of your chest.
    { relax: { wD: 0.4, wS: 6, lock: ['P'] }, lift: { Y: 'hips' }, cam: CAM2, regrip: ['lh', 'rh', 'P.rh'],
      P: { rh: { to: ['Y.nb', [10, -12, 16], 'L'], pole: ['down', 'out'] } },
      Y: { at: [2, 21, 12], up: [-0.88, 0.12, -0.45], fwd: [-0.42, 0.3, 0.86], chest: { up: [-0.88, 0.15, -0.45], fwd: [-0.38, 0.38, 0.84] }, head: ['up', 'fwd'], face: [-0.2, 0.4, 1],
        rf: { knee: [26, 9, 36], to: [54, 7, 18], toe: '+x' }, lf: { knee: ['P.nb', [2, 6, -25]], to: ['P.nb', [-25, -3, 10]], toe: '+z', exact: true },
        lh: { to: 'P.wristR', pole: ['down', 'fwd'] }, rh: { to: 'P.forearmR', pole: ['down', 'fwd'] } },
      hl: ['lf'],
      touch: [{ a: 'Y:shinL', b: 'P:neck', gap: 3, side: ['PH', 'fwd'], cos: 0.2, say: 'your calf across the front of their neck' }] },
    // Sit: the leg drives them onto their back; you sit up over them, left leg over the neck, their right arm between your legs at your chest.
    { relax: { wD: 0.3, wS: 6 },
      P: { reset: 1, at: [-32, 14, 54], up: [0.86, 0, 0.51], fwd: '+y', head: ['up', 'fwd'],
        rf: { knee: [-66, 16, 50], to: [-108, 7, 46], toe: '+y' }, lf: { knee: [-72, 16, 72], to: [-112, 7, 80], toe: '+y' },
        rh: { to: ['Y.chest', [0, 0, 4]], pole: ['+y', '-z'] }, lh: { to: [16, 6, 112], pole: ['out', 'down'] } },
      Y: { reset: 1, at: [28, 14, 38], up: [0, 1, 0.35], fwd: '+z', head: ['up', 'fwd'],
        lf: { knee: [28, 40, 58], to: [20, 10, 100], toe: '+z' }, rf: { knee: [-20, 9, 30], to: [10, 6, 46], toe: '+x' },
        lh: { to: 'P.wristR', pole: ['down', 'out'] }, rh: { to: 'P.forearmR', pole: ['down', 'out'] } },
      hl: ['lh', 'lf'],
      touch: [{ a: 'Y:shinL', b: 'P:neck', gap: 3, say: 'your left leg over their neck' }, { a: 'Y:handL', b: 'P:forearmR', gap: 3, say: 'you keep their arm' }] }
  ] };
TECH['2.11-0'].steps[1].via = {Y: {reset: 1, at: [13.9, 20.5, 0.04], up: [-1, 0.1, 0.01], fwd: [-0.01, 0.01, 1], chest: {up: [-1, 0.1, 0.01], fwd: [-0.01, 0.01, 1]}, head: [-0.71, 0.06, 0.71], face: [0.68, 0.34, 0.65], rh: {to: [-29.9, 32.5, 19.1], elbow: [-36.8, 13.1, 17.9]}, rf: {to: [80.6, 6.2, -7.3], knee: [50.1, 9, 25.6], toe: [0.98, 0.01, -0.02]}, lh: {to: [-36.1, 62.5, 12.3], elbow: [-16, 58, 6.1]}, lf: {to: [76, 9, 10], knee: [45.6, 33.4, 32.6], toe: [1, -0.01, -0.02]}}, P: {reset: 1, at: [-7.9, 14.2, 54], up: [-0.55, 0.7, -0.44], fwd: [-0.59, -0.7, -0.38], chest: {up: [-0.55, 0.7, -0.44], fwd: [-0.59, -0.7, -0.38]}, head: [-0.55, 0.71, -0.44], face: [-0.44, -0.7, -0.56], rh: {to: [-44, 28.5, -12.1], elbow: [-53, 46.2, 12.6]}, rf: {to: [-70, 7, 94], knee: [-31.8, 24.7, 78], toe: [0, 1, 0]}, lh: {to: [-36, 6, 80], elbow: [-46.6, 35.9, 75.1]}, lf: {to: [-58, 7, 118], knee: [-16.3, 19.8, 106.9], toe: [0, 1, 0]}}}; // your bottom hand comes up in front of your chest, the top elbow rises over their shoulder
TECH['2.11-0'].steps[4].via = [{Y: {reset: 1, at: [3.8, 15.8, 16.4], up: [-0.56, 0.69, -0.33], fwd: [0.14, 0.3, 0.99], chest: {up: [-0.56, 0.69, -0.33], fwd: [0.14, 0.3, 0.99]}, head: [-0.39, 0.79, 0.48], face: [0.48, -0.27, 0.83], rh: {to: [-11.5, 59.4, 24.6], elbow: [-38.7, 42.9, 27.1]}, rf: {to: [44, 6.9, 21.4], knee: [22.7, 8.8, 43.9], toe: [1.01, -0.24, -0.42]}, lh: {to: [-25.8, 67, 26], elbow: [3.9, 83.4, 27.1]}, lf: {to: [-1.8, 64.2, 69.3], knee: [5, 60.6, 45.6], toe: [0.04, 0.14, 1.6]}}, P: {reset: 1, at: [0, 12.4, 59.7], up: [0.36, 0.96, -0.07], fwd: [-0.93, 0.07, -0.3], chest: {up: [0.36, 0.96, -0.07], fwd: [-0.93, 0.07, -0.3]}, head: [0.35, 0.91, 0.24], face: [-0.78, 0.41, -0.48], rh: {to: [-28.1, 71.6, 15.4], elbow: [-4.9, 58.8, 25.1]}, rf: {to: [-72.4, 8.7, 87], knee: [-26, 17.9, 91.5], toe: [0.02, 0.98, -0.07]}, lh: {to: [-6.7, 12.5, 104.2], elbow: [-20.8, 41.2, 103.7]}, lf: {to: [-66, 8.7, 106.2], knee: [-18.7, 2.5, 113.4], toe: [0.06, 0.96, 0.02]}}}, {Y: {reset: 1, at: [19.1, 22, 13.2], up: [-0.38, 0.76, 0.15], fwd: [0.04, -0.26, 0.9], chest: {up: [-0.38, 0.76, 0.15], fwd: [0.04, -0.26, 0.9]}, head: [-0.06, 0.59, 0.8], face: [0.23, -0.77, 0.59], rh: {to: [1.9, 71.5, 39.1], elbow: [-31.7, 60.5, 40.8]}, rf: {to: [25, 5.9, 30.5], knee: [-2.5, 8.4, 36.5], toe: [1.05, 0.19, 0.07]}, lh: {to: [-0.95, 82.3, 42.3], elbow: [30.9, 79, 41.1]}, lf: {to: [21.5, 66.5, 95.5], knee: [30.1, 48.4, 55.9], toe: [-0.09, -0.11, 0.71]}}, P: {reset: 1, at: [-29.8, 14.3, 59.8], up: [0.65, 0.41, 0.53], fwd: [-0.67, 0.67, 0.05], chest: {up: [0.65, 0.41, 0.53], fwd: [-0.67, 0.67, 0.05]}, head: [0.46, 0.81, 0.37], face: [-0.79, 0.55, -0.27], rh: {to: [7.7, 85.6, 42.2], elbow: [5.6, 63.8, 37.5]}, rf: {to: [-94.4, 7.6, 66.3], knee: [-45.3, 15.5, 79.8], toe: [0.16, 1.18, 0.04]}, lh: {to: [4.7, 8, 106.7], elbow: [-8.9, 41.6, 120.5]}, lf: {to: [-87.6, 8.1, 98.1], knee: [-45.1, 6.6, 100.1], toe: [-0.13, 0.99, -0.07]}}}]; // your leg keeps the neck hooked and drives them back onto the mat while you sit up holding their arm
TECH['2.11-0'].steps[2].via = {Y: {reset: 1, at: [14.1, 21.8, 2.2], up: [-1, 0.05, -0.02], fwd: [-0.01, 0.24, 0.97], chest: {up: [-1, 0.03, -0.03], fwd: [-0.02, 0.26, 0.97]}, head: [-0.72, 0.2, 0.66], face: [0.69, 0.21, 0.69], rh: {to: [-48.8, 53.7, 34.1], elbow: [-48.3, 22.7, 25.9]}, rf: {to: [79.7, 6.2, -10.2], knee: [53.1, 9, 26], toe: [1, 0, 0]}, lh: {to: [-55.3, 45, 42.9], elbow: [-33.4, 56.4, 22.4]}, lf: {to: [76, 9, 10.1], knee: [45.4, 33.3, 32.2], toe: [1, 0, 0]}}, P: {reset: 1, at: [1, 14.1, 61.1], up: [-0.72, 0.59, -0.36], fwd: [-0.5, -0.8, -0.33], chest: {up: [-0.72, 0.59, -0.36], fwd: [-0.5, -0.8, -0.33]}, head: [-0.47, 0.86, -0.21], face: [-0.56, -0.48, -0.67], rh: {to: [-43.2, 26.9, -14.5], elbow: [-50.7, 40.4, 13.6]}, rf: {to: [-61, 7, 101], knee: [-22.3, 24.5, 86.1], toe: [0, 1, 0.01]}, lh: {to: [-27, 6, 88], elbow: [-41.3, 34.6, 89.4]}, lf: {to: [-49, 7, 125], knee: [-7.6, 20.9, 114.1], toe: [0, 1, 0.01]}}}; // you roll back a little and both arms straighten as they are pushed back onto their hips
TECH['2.11-0'].steps[3].via = [{Y: {reset: 1, at: [10.2, 25.6, 4.3], up: [-0.97, 0.05, -0.12], fwd: [-0.16, 0.39, 0.89], chest: {up: [-0.97, 0.03, -0.12], fwd: [-0.17, 0.44, 0.87]}, head: [-0.81, 0.33, 0.49], face: [0.55, 0.14, 0.82], rh: {to: [-38, 31.5, 27.6], elbow: [-44.8, 13.9, 17.1]}, rf: {to: [74.7, 6.1, -6.4], knee: [48.7, 9.2, 32.4], toe: [1.01, -0.03, 0]}, lh: {to: [-39.7, 40.3, 32.2], elbow: [-44.4, 52.4, 10]}, lf: {to: [7.7, 81.1, 46.3], knee: [20.1, 54.6, 22.1], toe: [0.86, 0.04, 0.5]}}, P: {reset: 1, at: [10, 14, 68], up: [-0.85, 0.45, -0.27], fwd: [-0.37, -0.89, -0.28], chest: {up: [-0.85, 0.45, -0.27], fwd: [-0.37, -0.89, -0.28]}, head: [-0.34, 0.94, 0.02], face: [-0.72, -0.25, -0.65], rh: {to: [-47.2, 44.3, 0.1], elbow: [-40, 58.2, 22]}, rf: {to: [-52, 7, 108], knee: [-13, 24.4, 94], toe: [0, 1, 0]}, lh: {to: [-18, 6, 96], elbow: [-35.8, 31.9, 102.4]}, lf: {to: [-40, 7, 132], knee: [1.31, 21.2, 121], toe: [0.01, 1, 0]}}}, {Y: {reset: 1, at: [4.6, 21, 8.4], up: [-0.94, 0.05, -0.34], fwd: [-0.3, 0.35, 0.89], chest: {up: [-0.94, 0.06, -0.34], fwd: [-0.29, 0.42, 0.86]}, head: [-0.87, 0.33, 0.37], face: [0.45, 0.18, 0.88], rh: {to: [-30.1, 27.8, 14], elbow: [-46.1, 5.8, 3.9]}, rf: {to: [67.4, 6.2, 1.24], knee: [40, 9.2, 37.4], toe: [1.01, -0.01, -0.04]}, lh: {to: [-43.3, 32.6, 13.2], elbow: [-31.6, 48.4, -6.2]}, lf: {to: [-55.9, 73.6, 49.9], knee: [-20.4, 65.5, 25.4], toe: [0.5, 0.04, 0.84]}}, P: {reset: 1, at: [10, 14, 68], up: [-0.85, 0.45, -0.27], fwd: [-0.37, -0.88, -0.29], chest: {up: [-0.85, 0.45, -0.27], fwd: [-0.37, -0.88, -0.29]}, head: [-0.34, 0.94, 0.02], face: [-0.72, -0.25, -0.65], rh: {to: [-44, 33.7, 13.9], elbow: [-21.7, 40, 20]}, rf: {to: [-52, 7, 108], knee: [-13, 24.4, 93.9], toe: [-0.01, 1, 0]}, lh: {to: [-18, 6, 96], elbow: [-35.7, 32, 102.4]}, lf: {to: [-40, 7, 132], knee: [1.28, 21.2, 121], toe: [0, 1, 0]}}}]; // you turn your hips in, the top leg swings up high and comes down over their face onto the neck while their arm slips off your head into your hands
})();
