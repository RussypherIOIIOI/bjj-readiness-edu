// 2.11 Escape from the ground headlock: frame and leg over the head.
// You lie with your head toward -x, on your right side facing +z. They sit on the mat at your right side (+z), hip by your ribs,
// leaning over your head and facing it (kesa gatame style). Their right side is toward you, their back toward your feet (+x).
// Their right arm goes over the top of your head and round the back of your neck, so it stays behind your face and never
// crosses your frame. Your top (left) forearm goes over their right shoulder and across their jaw; your bottom (right) hand
// comes up in front of your chest and holds your left wrist. The push (and a small hip escape) sends their head back (+x, +z).
// Your top leg comes up over their face and the calf hooks the front of the neck; it drives them onto their back (head toward
// +x, beside your legs) and you sit up facing them, hips by their right shoulder, their right arm held to your chest.
(function () {
var CAM = { az: 252, el: 26, dist: 250, at: [-26, 40, 26], fixed: true, norot: true, insetLeft: true }, CAM2 = { az: 292, el: 32, dist: 285, at: [-14, 34, 34], fixed: true, norot: true, insetLeft: true };
var NECK = [{ a: 'P:forearmR', b: 'Y:neck', gap: 3, side: ['YH', 'back'], cos: 0.2, say: 'their arm round the back of your neck' },
  { a: 'P:upperarmR', b: 'Y:head', gap: 3, side: ['W', '+y'], cos: 0.3, say: 'over the top of your head' }];
TECH['2.11-0'] = { relax: true, hold: 'awaiting review', n: 'Escape from the ground headlock', cam: CAM,
  steps: [
    // Side: on your right side facing them, knees bent; your bottom hand on their hip, top hand on their arm.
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
    // Leg: your top leg comes up over their face, the calf across the front of their neck; they tip back. Your hands take their arm.
    { relax: { wD: 0.3, wS: 6 }, lift: { Y: 'hips' }, cam: CAM2, regrip: ['lh', 'rh', 'P.rh'],
      P: { at: [-5, 14, 62], up: [0.8, 0.5, 0.3], fwd: [-0.5, 0.86, 0], head: ['up', 'fwd'], face: [-0.5, 0.7, -0.5],
        rf: { knee: [-36, 22, 76], to: [-68, 7, 92], toe: '-x' }, lf: { knee: [-24, 18, 98], to: [-58, 7, 116], toe: '-x' },
        rh: { to: [-6, 34, 26], pole: ['down', 'out'] }, lh: { to: [-26, 6, 84], pole: ['out', 'down'] } },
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
})();
