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
var CAM = { az: 252, el: 26, dist: 250, at: [-26, 40, 26], fixed: true, norot: true, insetLeft: true }, CAM2 = { az: 268, el: 36, dist: 285, at: [-14, 34, 34], fixed: true, norot: true, insetLeft: true };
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
    // Push: both arms straighten; their head goes away from you. Their arm is still round your neck.
    { relax: { wD: 0.6, wS: 6, lock: ['P'] },
      Y: { at: [14, 19, 0], up: [-1, 0.09, 0], fwd: [0, 0.57, 0.82], chest: { up: [-1, 0.06, 0], fwd: [0, 0.6, 0.8] },
        rf: { knee: [42, 9, 20], to: [72, 7, -2], toe: '+x' }, lf: { knee: [46, 30, 24], to: [76, 9, 8], pole: ['fwd'], toe: '+x' },
        lh: { to: ['P.head', [-6, -8, -2]], pole: ['up', 'out'] }, rh: { to: 'Y.wristL', elbow: [-40, 16, 22] } },
      P: { at: [10, 14, 68], up: [-0.85, 0.45, -0.27], fwd: [-0.4, -0.85, -0.3], head: ['up', 'back'], face: [-0.6, 0.6, -0.3],
        rf: { knee: [-20, 16, 90], to: [-52, 7, 108], toe: '+y' }, lf: { knee: [-6, 16, 112], to: [-40, 7, 132], toe: '+y' },
        rh: { to: ['Y.nape', [0, 2, -7]], elbow: ['Y.head', [-12, 10, -12]] }, lh: { to: [-18, 6, 96], pole: ['out', 'down'] } },
      hl: ['lh', 'rh'],
      touch: [{ a: 'Y:forearmL', b: 'P:head', gap: 3, say: 'the frame pushes their head away' }, { a: 'Y:handR', b: 'Y.wristL', gap: 3, say: 'your other hand still on your wrist' },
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
    // Sit: the leg drives them onto their back; you sit up facing them, left leg over the neck, their right arm held to your chest.
    { relax: { wD: 0.3, wS: 6 },
      P: { reset: 1, at: [-20, 14, 54], up: [0.86, 0, 0.51], fwd: '+y', head: ['up', 'fwd'],
        rf: { knee: [-54, 16, 50], to: [-96, 7, 46], toe: '+y' }, lf: { knee: [-60, 16, 72], to: [-100, 7, 80], toe: '+y' },
        rh: { to: ['Y.chest', [0, 0, 4]], pole: ['+y', '-z'] }, lh: { to: [16, 6, 112], pole: ['out', 'down'] } },
      Y: { reset: 1, at: [28, 14, 38], up: [0, 1, 0.35], fwd: '+z', head: ['up', 'fwd'],
        lf: { knee: [28, 40, 58], to: [20, 10, 100], toe: '+z' }, rf: { knee: [-20, 9, 30], to: [10, 6, 46], toe: '+x' },
        lh: { to: 'P.wristR', pole: ['down', 'out'] }, rh: { to: 'P.forearmR', pole: ['down', 'out'] } },
      hl: ['lh', 'lf'],
      touch: [{ a: 'Y:shinL', b: 'P:neck', gap: 3, say: 'your left leg over their neck' }, { a: 'Y:handL', b: 'P:forearmR', gap: 3, say: 'you keep their arm' }] }
  ] };
TECH['2.11-0'].steps[1].via = {Y: {reset: 1, at: [13.9, 20.5, 0.04], up: [-1, 0.1, 0.01], fwd: [-0.01, 0.01, 1], chest: {up: [-1, 0.1, 0.01], fwd: [-0.01, 0.01, 1]}, head: [-0.71, 0.06, 0.71], face: [0.68, 0.34, 0.65], rh: {to: [-29.9, 32.5, 19.1], elbow: [-36.8, 13.1, 17.9]}, rf: {to: [80.6, 6.2, -7.3], knee: [50.1, 9, 25.6], toe: [0.98, 0.01, -0.02]}, lh: {to: [-36.1, 62.5, 12.3], elbow: [-16, 58, 6.1]}, lf: {to: [76, 9, 10], knee: [45.6, 33.4, 32.6], toe: [1, -0.01, -0.02]}}, P: {reset: 1, at: [-7.9, 14.2, 54], up: [-0.55, 0.7, -0.44], fwd: [-0.59, -0.7, -0.38], chest: {up: [-0.55, 0.7, -0.44], fwd: [-0.59, -0.7, -0.38]}, head: [-0.55, 0.71, -0.44], face: [-0.44, -0.7, -0.56], rh: {to: [-44, 28.5, -12.1], elbow: [-53, 46.2, 12.6]}, rf: {to: [-70, 7, 94], knee: [-31.8, 24.7, 78], toe: [0, 1, 0]}, lh: {to: [-36, 6, 80], elbow: [-46.6, 35.9, 75.1]}, lf: {to: [-58, 7, 118], knee: [-16.3, 19.8, 106.9], toe: [0, 1, 0]}}}; // your bottom hand comes up in front of your chest, the top elbow rises over their shoulder
TECH['2.11-0'].steps[2].via = {Y: {reset: 1, at: [14.5, 19.6, 0.36], up: [-1, 0.07, 0.1], fwd: [0.11, 0.25, 0.96], chest: {up: [-1, 0.05, 0.1], fwd: [0.11, 0.27, 0.96]}, head: [-0.63, 0.22, 0.75], face: [0.78, 0.14, 0.61], rh: {to: [-52.6, 55.8, 35.3], elbow: [-46.5, 27.3, 23.9]}, rf: {to: [79.2, 6.3, -9.3], knee: [52.4, 9, 26.5], toe: [1, -0.02, 0]}, lh: {to: [-56.8, 47, 41.7], elbow: [-37.8, 61.3, 20.6]}, lf: {to: [76, 9, 10.1], knee: [45, 33.7, 30.6], toe: [1, -0.02, 0]}}, P: {reset: 1, at: [1.02, 14.1, 61.1], up: [-0.72, 0.59, -0.36], fwd: [-0.5, -0.8, -0.33], chest: {up: [-0.72, 0.59, -0.36], fwd: [-0.5, -0.8, -0.33]}, head: [-0.47, 0.86, -0.21], face: [-0.56, -0.48, -0.67], rh: {to: [-44.6, 24, -8.5], elbow: [-51.9, 43.4, 15.9]}, rf: {to: [-61, 7, 101], knee: [-22.3, 24.5, 86.1], toe: [0, 1, 0]}, lh: {to: [-27, 6, 88], elbow: [-41.3, 34.6, 89.4]}, lf: {to: [-49, 7, 125], knee: [-7.6, 20.9, 114.1], toe: [0, 1, 0.01]}}}; // their head goes up and away while you roll back a little and straighten both arms
TECH['2.11-0'].steps[3].via = [{Y: {reset: 1, at: [11.1, 20.6, 4], up: [-1, 0.05, 0], fwd: [0, 0.41, 0.92], chest: {up: [-1, 0.05, -0.01], fwd: [0, 0.46, 0.9]}, head: [-0.71, 0.37, 0.6], face: [0.66, 0.04, 0.75], rh: {to: [-38.1, 31.7, 27.9], elbow: [-46, 14.1, 17.9]}, rf: {to: [72.8, 6.3, -4.8], knee: [47.5, 9, 32.5], toe: [1, -0.03, 0]}, lh: {to: [-40.4, 40.4, 30.5], elbow: [-45.3, 52.1, 9.7]}, lf: {to: [7.9, 80.2, 46.3], knee: [20.3, 54.6, 21.8], toe: [0.9, 0.04, 0.5]}}, P: {reset: 1, at: [10, 14, 68], up: [-0.85, 0.45, -0.27], fwd: [-0.37, -0.88, -0.29], chest: {up: [-0.85, 0.45, -0.27], fwd: [-0.37, -0.88, -0.29]}, head: [-0.34, 0.94, 0.02], face: [-0.72, -0.25, -0.65], rh: {to: [-47.8, 44.2, 0.23], elbow: [-40, 58, 22]}, rf: {to: [-52, 7, 108], knee: [-13, 24.4, 94], toe: [0, 1.02, 0.03]}, lh: {to: [-18, 6, 96], elbow: [-35.8, 31.9, 102.4]}, lf: {to: [-40, 7, 131.9], knee: [1.3, 21.2, 121], toe: [0, 1.01, 0]}}}, {Y: {reset: 1, at: [5, 20.7, 8], up: [-0.96, 0.06, -0.26], fwd: [-0.22, 0.36, 0.9], chest: {up: [-0.96, 0.07, -0.26], fwd: [-0.2, 0.42, 0.88]}, head: [-0.83, 0.35, 0.44], face: [0.51, 0.13, 0.85], rh: {to: [-29.8, 28.1, 13.9], elbow: [-46, 6, 4]}, rf: {to: [66.8, 6.3, 1.8], knee: [40.2, 9, 38.6], toe: [1.03, -0.02, -0.01]}, lh: {to: [-42.5, 33.9, 14], elbow: [-32.2, 48.1, -6.6]}, lf: {to: [-56.4, 72.2, 49.5], knee: [-19.8, 66.1, 26.6], toe: [0.47, 0.03, 0.86]}}, P: {reset: 1, at: [9.9, 14, 68], up: [-0.85, 0.45, -0.27], fwd: [-0.37, -0.88, -0.29], chest: {up: [-0.85, 0.45, -0.27], fwd: [-0.37, -0.88, -0.29]}, head: [-0.34, 0.94, 0.02], face: [-0.72, -0.25, -0.65], rh: {to: [-44, 34, 14], elbow: [-22, 40.1, 19.9]}, rf: {to: [-52.1, 7, 108], knee: [-13, 24.4, 93.9], toe: [0, 1, 0]}, lh: {to: [-17.9, 6, 96], elbow: [-35.7, 31.9, 102.4]}, lf: {to: [-40, 7, 131.9], knee: [1.28, 21.2, 121.2], toe: [0, 1, -0.01]}}}]; // you turn your hips in, the top leg swings up high and comes down over their face onto the neck while their arm slips off your head into your hands
})();
