// 2.11 Escape from the ground headlock: frame and leg over the head.
// You lie with your head toward -x. They sit on the mat at your right side (+z), facing your head, and hold your head in both arms:
// their right arm under your neck, their left arm over your head, hands clasped behind your head.
// You turn onto your right side to face them, frame your left forearm across their jaw with your right hand on your left wrist,
// push their head away toward your feet, swing your right leg over their face, hook the neck and drive them onto their back,
// then sit up beside them holding their right arm.
(function () {
var CAM = { az: 300, el: 55, dist: 300, at: [-14, 30, 16], fixed: true, norot: true };
TECH['2.11-0'] = { relax: true, hold: 'awaiting review', n: 'Escape from the ground headlock', cam: CAM,
  steps: [
    // Side: on your right side facing them, knees bent, never flat.
    { relax: { wD: 0.3, wS: 6 },
      Y: { reset: 1, at: [14, 21, 0], up: [-1, 0.09, 0], fwd: '+z', head: ['up', 'fwd'], face: [-0.2, 0, 1],
        rf: { knee: [40, 9, 16], to: [70, 7, -8], toe: '+x' }, lf: { knee: [44, 30, 24], to: [76, 9, 6], pole: ['fwd'], toe: '+x' },
        rh: { to: ['P.hipFrontR', [0, 0, 0]], pole: ['down', 'out'] }, lh: { to: ['P.elbowR', [0, 4, 0]], pole: ['down', 'out'] } },
      P: { reset: 1, at: [-10, 14, 46], up: [-0.45, 0.75, -0.5], fwd: [-0.55, -0.2, -0.8], head: ['up', 'fwd'], face: [-0.3, -0.6, -0.7],
        rf: { knee: [-42, 30, 40], to: [-62, 6, 52], toe: '-x' }, lf: { knee: [26, 14, 66], to: [64, 6, 70], toe: '+x' },
        rh: { to: ['Y.head', [8, -6, -18]], elbow: ['Y.head', [10, -12, 8]] }, lh: { to: ['Y.head', [12, -2, -14]], elbow: [-60, 44, 4] } },
      hl: ['rf', 'lf'], lift: { Y: 'all' },
      touch: [{ a: 'P:forearmR', b: 'Y:neck', gap: 3, say: 'their right arm round your neck' }, { a: 'P:forearmR', b: 'Y.head', gap: 20, near: true, side: ['YH', 'down'], cos: 0.5, say: 'under the head, not across the face' }] },
    // Frame: your left forearm across their jaw, your right hand on your left wrist.
    { relax: { wD: 0.3, wS: 6 }, lift: { Y: 'all' },
      Y: { lh: { to: [-44, 62, 14], elbow: [-20, 40, 14] }, rh: { to: 'Y.wristL', pole: ['down', 'out'] } },
      hl: ['lh', 'rh'],
      touch: [{ a: 'Y:forearmL', b: 'P:head', gap: 3, say: 'your left forearm across their jaw' }, { a: 'Y:handR', b: 'Y.wristL', gap: 3, say: 'your right hand on your left wrist' }] },
    // Push: the frame straightens and drives their head up and away; their right arm is still round your neck but the head control is gone.
    { relax: { wD: 0.3, wS: 6 }, lift: { Y: 'all' }, regrip: ['P.lh'],
      P: { up: [0.35, 0.9, -0.1], fwd: [-1, 0.2, -0.3], head: ['up', 'fwd'], face: [-0.8, -0.2, -0.5],
        lh: { to: ['Y.elbowL', [0, 6, 0]], pole: ['down', 'out'] } },
      Y: { lh: { to: ['P.throat', [0, 0, 0]], pole: ['down', 'out'] } },
      hl: ['lh'],
      touch: [{ a: 'Y:handL', b: 'P:neck', gap: 3, say: 'your straight arm pushes their head away' }] },
    // Leg: onto your back; your right leg comes up over their face and the calf hooks the front of their neck.
    { relax: { wD: 0.3, wS: 6 }, lift: { P: 'all' },
      P: { at: [-4, 14, 50], up: [0.7, 0.6, 0], fwd: [-0.6, 0.7, 0], head: ['up', 'fwd'], face: [-0.5, 0.8, 0],
        rh: { to: ['Y.shoulderL', [0, 4, 0]], pole: ['down', 'out'] }, lh: { to: [-30, 6, 74], pole: ['out', 'down'] } },
      Y: { reset: 1, at: [8, 16, 6], up: [-1, 0.05, -0.2], fwd: '+y', head: ['up', 'fwd'], face: [0.3, 1, 0.3],
        rf: { knee: [24, 52, 34], to: [40, 40, 70], toe: '+z' }, lf: { knee: [40, 30, -10], to: [60, 7, -18], pole: '+y', toe: '+x' },
        lh: { to: ['P.throat', [0, 0, 0]], pole: ['down', 'out'] }, rh: { to: ['P.wristR', [0, 0, 0]], pole: ['down', 'out'] } },
      hl: ['rf'], cam: { az: 0, el: 58, dist: 300, at: [10, 30, 30], fixed: true, norot: true },
      touch: [{ a: 'Y:shinR', b: 'P:neck', gap: 3, say: 'your right calf hooks the front of their neck' }] },
    // Sit: the leg drives them onto their back; you sit up beside them, right leg across the neck, both hands on their right arm.
    { relax: { wD: 0.3, wS: 6 },
      P: { reset: 1, at: [-2, 14, 52], up: '+x', fwd: '+y', head: ['up', 'up', 'fwd'],
        rf: { knee: [-34, 36, 42], to: [-52, 6, 44], toe: '-x' }, lf: { knee: [-34, 36, 62], to: [-52, 6, 66], toe: '-x' },
        rh: { to: ['Y.chest', [0, 2, 0]], pole: ['+y', '-x'] }, lh: { to: [56, 6, 92], pole: ['out', 'down'] } },
      Y: { reset: 1, at: [6, 14, 10], up: [0.1, 1, 0.25], fwd: [0.2, 0, 1], head: ['up', 'fwd'], face: [0.4, -0.4, 1],
        rf: { knee: [38, 34, 36], to: [62, 24, 72], toe: '+z' }, lf: { knee: [-24, 9, 18], to: [-40, 7, 46], toe: '+z' },
        rh: { to: ['P.wristR', [0, 0, 0]], pole: ['down', 'out'] }, lh: { to: ['P.elbowR', [0, 2, 0]], pole: ['down', 'out'] } },
      hl: ['rh', 'lh', 'rf'], cam: { az: 60, el: 45, dist: 300, at: [20, 26, 36], fixed: true, norot: true },
      touch: [{ a: 'Y:shinR', b: 'P:neck', gap: 3, say: 'your right leg across their neck' }, { a: 'Y:handR', b: 'P:forearmR', gap: 3, say: 'you keep their right arm' }] }
  ] };
TECH['2.11-0'].steps[1].via = [{Y: {reset: 1, at: [11.7, 19.3, -2], up: [-0.99, 0.11, -0.04], fwd: [-0.08, -0.09, 1.04], chest: {up: [-0.99, 0.11, -0.04], fwd: [-0.08, -0.09, 1.04]}, head: [-0.74, 0.05, 0.68], face: [0.67, -0.06, 0.74], rh: {to: [0.14, 28.4, 37.4], elbow: [-14.3, 12.5, 14.5]}, rf: {to: [75, 6.5, -14.4], knee: [53.9, 9.2, 25], toe: [0.96, 0.04, -0.01]}, lh: {to: [-30.5, 46.8, 4.9], elbow: [-13.6, 56.5, 15.3]}, lf: {to: [76, 8.6, 6], knee: [44.3, 32.2, 29.5], toe: [0.91, 0.07, -0.05]}}, P: {reset: 1, at: [-9.5, 11, 49.5], up: [-0.42, 0.74, -0.52], fwd: [-0.35, -0.65, -0.66], chest: {up: [-0.42, 0.74, -0.52], fwd: [-0.35, -0.65, -0.66]}, head: [-0.55, 0.06, -0.83], face: [0.14, -0.98, -0.16], rh: {to: [-48.6, 14.7, -2.1], elbow: [-30.6, 27.8, 21.1]}, rf: {to: [-62, 6, 52.4], knee: [-36, 38.9, 35.7], toe: [-1.08, 0.02, -0.05]}, lh: {to: [-50.7, 24.3, -9], elbow: [-60.4, 48.1, 10]}, lf: {to: [71.6, 5.7, 70.7], knee: [27.2, 10.1, 66.8], toe: [1, 0, 0]}}}, {Y: {reset: 1, at: [15.6, 19.2, 0.15], up: [-0.99, 0.1, 0], fwd: [0.05, -0.07, 1], chest: {up: [-0.99, 0.1, 0], fwd: [0.05, -0.07, 1]}, head: [-0.71, 0.03, 0.71], face: [0.71, -0.03, 0.71], rh: {to: [-15.6, 39.2, 15.7], elbow: [-14.3, 19.4, 13.4]}, rf: {to: [76.1, 6.5, -16.3], knee: [48.5, 9, 21.8], toe: [1.03, 0.01, -0.08]}, lh: {to: [-44.6, 54, 20.5], elbow: [-25.6, 62, 14.5]}, lf: {to: [76, 9, 5.8], knee: [45.6, 32.1, 31.1], toe: [1.07, -0.01, -0.02]}}, P: {reset: 1, at: [-9.6, 12, 51], up: [-0.43, 0.75, -0.51], fwd: [-0.36, -0.66, -0.66], chest: {up: [-0.43, 0.75, -0.51], fwd: [-0.36, -0.66, -0.66]}, head: [-0.56, 0.06, -0.82], face: [0.15, -0.97, -0.18], rh: {to: [-48.3, 13.5, 0.94], elbow: [-31.6, 27.1, 24.9]}, rf: {to: [-62, 6, 52], knee: [-36.7, 39.4, 35.5], toe: [-1.03, 0, 0]}, lh: {to: [-50, 21.8, -4.2], elbow: [-60.4, 48.5, 10.1]}, lf: {to: [70.3, 5.9, 70.7], knee: [26.1, 9.9, 67.1], toe: [1, 0, 0]}}}, {Y: {reset: 1, at: [15, 27.4, 0.52], up: [-0.92, 0.06, 0.01], fwd: [0.05, -0.02, 1.01], chest: {up: [-0.92, 0.06, 0.01], fwd: [0.05, -0.02, 1.01]}, head: [-0.68, 0.01, 0.74], face: [0.74, 0, 0.68], rh: {to: [-28, 52.2, 11.2], elbow: [-19.9, 29.3, 12.5]}, rf: {to: [73.6, 7.3, -11.4], knee: [47.4, 9, 20.9], toe: [0.99, -0.02, -0.02]}, lh: {to: [-39.7, 56.9, 14], elbow: [-38.1, 59, 7.5]}, lf: {to: [76, 9, 6], knee: [47.4, 32.8, 31.2], toe: [0.97, 0.04, -0.05]}}, P: {reset: 1, at: [-10, 9.5, 52.6], up: [-0.44, 0.75, -0.5], fwd: [-0.36, -0.65, -0.66], chest: {up: [-0.44, 0.75, -0.5], fwd: [-0.36, -0.65, -0.66]}, head: [-0.57, 0.07, -0.82], face: [0.16, -0.97, -0.19], rh: {to: [-45.8, 11.6, 5.2], elbow: [-30.7, 25.7, 28.8]}, rf: {to: [-62, 6, 52], knee: [-37.4, 39.8, 35.4], toe: [-1.02, 0, 0]}, lh: {to: [-49.4, 20.2, 1.44], elbow: [-60.1, 48.8, 10.4]}, lf: {to: [69.3, 5.5, 70.5], knee: [23.4, 10.3, 66.8], toe: [1.05, 0, 0.01]}}}]; // your arms come up into the frame
})();
