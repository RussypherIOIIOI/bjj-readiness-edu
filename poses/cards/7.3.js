// 7.3 Submissions from side mount and knee on belly. The partner lies along x, head toward -x, belly up: their right is +z, left -z.
// You are on their right side (+z), chest down, head toward -z: your left arm is the head-side arm, your right arm the hip-side arm.
// Side mount figures come from cards/3.1.js (CG.smTop, CG.smBottom), knee on belly from CG.kobTop.
(function () {
var sideTop = CG.smTop, sideBottom = CG.smBottom;

// Kimura on their far (left) arm: your right hand holds their left wrist, your left arm goes round their upper arm and grips your own right wrist.
var K0 = { az: 186, el: 15, dist: 240, at: [-32, 34, 0], fixed: true }, K1 = { az: 172, el: 24, dist: 285, at: [-30, 48, 0], fixed: true }, K2 = { az: 162, el: 24, dist: 300, at: [0, 56, 4], fixed: true, insetLeft: true }, K3 = { az: 160, el: 28, dist: 330, at: [2, 62, 6], fixed: true, insetLeft: true };
var KG = [{ a: 'Y:handR', b: 'P:forearmL', gap: 3, say: 'your right hand on their left wrist' }, { a: 'Y:handL', b: 'Y:forearmR', gap: 4, pen: 9, say: 'your left hand grips your own right wrist' }, { a: 'Y:forearmL', b: 'P:upperarmL', gap: 3, pen: 7, say: 'your left arm round their upper arm' }];
TECH['7.3-2'] = { relax: true, hold: 'awaiting review', n: 'Kimura from side mount', cam: K0,
  steps: [
    { relax: { wD: 0.3, wS: 6 },
      P: sideBottom({ lh: { to: [-14, 30, -44], elbow: [-44, 38, -37], exact: true }, rh: { to: ['Y.hipFrontR', [6, 2, 0], 'Y'], pole: ['-y', '+z'] } }),
      Y: sideTop({ at: [-32, 30, 36], head: [-0.2, 1, -0.7], lh: { to: ['P.elbowL', [18, -11, 1]], elbow: ['P.elbowL', [-13, -17, 7]], exact: true }, rh: { to: ['P.sleeveL', [5, 3, 9]], pole: ['+x', '+y'] } }), hl: ['rh', 'lh'], cam: K0,
      touch: KG.concat([{ a: 'Y:chest', b: 'P:chest', gap: 3, say: 'your chest on theirs' }]) },
    { relax: { wD: 0.3, wS: 6, lock: ['P'] },
      P: { at: [2, 21, -2], up: [-1, 0.09, 0], fwd: [0, 0.25, 1], chest: null, head: ['up', 'fwd'], rf: { knee: [40, 9, 12], to: [60, 7, -26], toe: '+x' }, lf: { knee: [38, 26, 22], to: [66, 12, -8], toe: '+x' }, lh: { to: [-11, 69, -12], elbow: [-42, 73, -10], exact: true }, rh: { to: [10, 17, 20], elbow: [-20, 7, 15], exact: true } },
      Y: { at: [-34, 48, 33], up: [0, 1, -0.45], fwd: '-z', chest: null, head: ['up', 'fwd'], rf: { knee: [-10, 8, 36], to: [-10, 6, 80], toe: '+z' }, lf: { knee: [-58, 8, 34], to: [-58, 6, 78], toe: '+z' },
        lh: { to: ['P.elbowL', [13, 2, -10]], elbow: ['P.elbowL', [-18, 0, -2]], exact: true }, rh: { to: ['P.sleeveL', [0, 10, 0]], pole: ['+x', '+y'] } }, hl: ['rh', 'lh'], cam: K1,
      touch: KG },
    { relax: { wD: 0.3, wS: 6, lock: ['P'] },
      Y: { at: [-96, 42, 8], up: [0.75, 0.66, -0.05], fwd: '+x', chest: null, head: ['up', 'fwd'], lf: { knee: [-66, 8, -2], to: [-108, 6, -16], toe: '-x' }, rf: { knee: [-82, 8, 46], to: [-118, 6, 52], toe: '-x' },
        lh: { to: ['P.elbowL', [12, 0, -11]], pole: ['-y', '-z'] }, rh: { to: ['P.sleeveL', [0, 10, 0]], pole: ['+z', '+y'] } }, hl: ['lf'], cam: K2,
      touch: KG.concat([{ a: 'Y:thighL', b: 'P:head', gap: 4, side: ['P', 'back'], cos: 0.1, say: 'your left knee by the back of their head', show: true, view: [106, 46], dist: 140, fade: ['Y:upper', 'Y:hips', 'P:arms'] }]) },
    { relax: { wD: 0.3, wS: 6, lock: ['P'] },
      P: { lh: { to: [-0.5, 44.4, -12.8], elbow: [-25.2, 63.3, -20.3], exact: true } },
      Y: { lh: { to: ['P.elbowL', [10, -8, -12]], pole: ['-y', '-z'] }, rh: { to: ['P.sleeveL', [2, 8, 2]], pole: ['+z', '+y'] } }, hl: ['rh', 'lh'], cam: K3,
      touch: KG.concat([{ a: 'P:handL', b: 'P:torso', gap: 6, say: 'their elbow bent to 90, hand turned behind their back', show: true, view: [185, 35], dist: 140, fade: ['Y:arms', 'Y:head'] }]) }
  ] };

// Paper cutter. Your right arm goes under their right arm (the near arm, it lies out between your knees) to the collar behind the neck,
// your left hand takes the far collar and the left elbow drops to the mat on the near side, so the forearm lies across the throat.
var C0 = { az: 285, el: 34, dist: 310, at: [-36, 46, 44], fixed: true }, C1 = { az: 282, el: 36, dist: 300, at: [-36, 46, 40], fixed: true }, C2 = { az: 280, el: 30, dist: 310, at: [-44, 26, 44], fixed: true };
TECH['7.3-0'] = { relax: true, hold: 'awaiting review', n: 'Paper cutter choke from side mount', cam: C0,
  steps: [
    { relax: { wD: 0.3, wS: 6, lock: ['P'] },
      P: sideBottom({ chest: { up: [-1, 0, 0], fwd: [0, 1, -0.36] }, head: 'up', rh: { to: [-30, 6, 76], elbow: [-36, 8, 46], exact: true }, lh: { to: [-16, 8, -46], elbow: [-42, 12, -48] } }),
      Y: sideTop({ at: [-42, 30, 42], head: [0.2, 0.5, -1], lf: { to: [-70, 16, 126], pole: ['-y', '-x'], toe: [0, -0.7, 0.7] }, rf: { knee: [6, 8, 24], to: [2, 6, 70], toe: '+z' },
        rh: { to: [-57, 7, 7], elbow: [-28, 17, 19], exact: true }, lh: { to: [-58, 6, -42], pole: ['-z', '+y'] } }), hl: ['rh'], cam: C0,
      touch: [{ a: 'Y:handR', b: 'P:neck', gap: 3, say: 'your right hand on the collar behind the neck', show: true, view: [325, 12], dist: 110, fade: ['Y:torso', 'Y:head', 'Y:hips', 'Y:legs', 'Y:armL'] }, { a: 'Y:chest', b: 'P:chest', gap: 3, say: 'your chest on theirs' }] },
    { relax: { wD: 0.3, wS: 6, lock: ['P'] }, Y: { lh: { to: [-59, 22, -11], pole: ['-x', '-z'] } }, hl: ['lh'], cam: C1,
      touch: [{ a: 'Y:handL', b: 'P:neck', gap: 3, say: 'your left hand on the far collar beside the neck', show: true, view: [165, 32], dist: 118, fade: ['Y:torso', 'Y:head', 'Y:hips', 'Y:legs'] }, { a: 'Y:handR', b: 'P:neck', gap: 3, say: 'your right hand still on the collar' }] },
    { relax: { wD: 0.3, wS: 6, lock: ['P'] }, Y: { at: [-42, 30, 58], chest: { up: [0, 0.18, -1], fwd: [0.3, -0.95, 0] }, lh: { to: [-58, 29, -9], elbow: [-61, 7, 19], exact: true } }, hl: ['lh'], cam: { az: 276, el: 38, dist: 290, at: [-34, 46, 34], fixed: true },
      touch: [{ a: 'Y:forearmL', b: 'P:neck', gap: 2, side: ['W', '+y'], say: 'your left forearm across the throat', show: true, view: [242, 40], dist: 112, fade: ['Y:torso', 'Y:head', 'Y:hips', 'Y:legs', 'Y:armR'] }, { a: 'Y:forearmL', b: 'mat', gap: 3, say: 'your left elbow down to the mat' }, { a: 'Y:handR', b: 'P:neck', gap: 3, say: 'your right hand still on the collar' }] },
    { relax: { wD: 0.3, wS: 6, lock: ['P'] }, Y: { at: [-42, 21, 58], up: [0, 0.4, -1], chest: { up: [0, 0.28, -1], fwd: [0.3, -0.95, 0] }, lh: { to: [-58, 29, -9], elbow: [-61, 7, 19] }, rf: { to: [-22, 16, 138], pole: ['-y', '+x'], toe: [0, -0.7, 0.7] }, lf: { to: [-66, 16, 138], pole: ['-y', '-x'], toe: [0, -0.7, 0.7] } }, hl: ['rf', 'lf', 'rh'], cam: C2,
      touch: [{ a: 'Y:forearmL', b: 'P:neck', gap: 2, side: ['W', '+y'], say: 'your left forearm across the throat' }, { a: 'Y:handR', b: 'P:neck', gap: 3, say: 'your right hand pulls the collar' }] }
  ] };

// Spinning armbar on their far (left) arm. You turn to your right, round their head, and sit on their left side (-z).
var S0 = { az: 195, el: 24, dist: 300, at: [-24, 46, 6], fixed: true }, S2 = { az: 222, el: 28, dist: 320, at: [-46, 40, -14], fixed: true }, S3 = { az: 222, el: 28, dist: 320, at: [-46, 40, -14], fixed: true };
TECH['7.3-1'] = { relax: true, hold: 'awaiting review', n: 'Spinning armbar from knee on belly', cam: S0,
  steps: [
    { relax: { wD: 0.3, wS: 6 },
      P: sideBottom({ lh: { to: ['Y.kneeR', [6, 8, -6]], pole: ['-z', '-y'] }, rh: { to: [-24, 8, 44], pole: ['+z', '-x'] } }),
      Y: CG.kobTop({ lh: { to: ['P.collarR', [0, 4, 2]], pole: ['-x', '+y'] }, rh: { to: ['Y.nb', [20, -34, 22], 'L'], pole: ['+x', '+y'] } }), hl: ['rf'], cam: S0,
      touch: [{ a: 'P:handL', b: 'Y:thighR', gap: 4, say: 'their left hand pushes your right knee' }, { a: 'Y:shinR', b: 'P:belly', gap: 3, pen: 6, say: 'your knee and shin on their belly' }] },
    { relax: { wD: 0.3, wS: 6 },
      P: { lh: { to: [-28, 68, -6], elbow: [-38, 39, -14], exact: true } },
      Y: { at: [-13, 57, 34], up: [-0.22, 0.65, -0.7], rh: { to: [-38, 52, -17], elbow: [-7, 60, -21], exact: true } }, hl: ['rh'], cam: S0,
      touch: [{ a: 'Y:forearmR', b: 'P:forearmL', gap: 3, say: 'your right arm hugs their left arm to your chest' }] },
    { relax: { wD: 0.3, wS: 6 },
      P: { lh: { to: [-47, 74, -17], elbow: [-48, 44, -19] } },
      Y: { at: [-82, 62, 2], up: [0.5, 0.35, -0.78], fwd: [0.9, -0.1, 0.3], head: ['up'], rf: { to: [-10, 22, 38], pole: ['+x', '+y'], toe: ['+x', '+z'] }, lf: { to: [-86, 6, -38], pole: ['-x', '+y'], toe: ['-z', '+x'] },
        lh: { to: [-52, 6, -64], pole: ['-z', '+y'] }, rh: { to: [-42, 58, -31], elbow: [-32, 66, -2] } }, hl: ['lh', 'lf'], cam: S2,
      touch: [{ a: 'Y:forearmR', b: 'P:forearmL', gap: 4, say: 'their left arm still hugged' }, { a: 'Y:handL', b: 'mat', gap: 2, say: 'your left hand posted' }, { a: 'Y:footL', b: 'P:head', gap: 45, pen: 0, near: true, side: ['W', '-z'], ring: 0.4, say: 'your left foot has stepped round the head', show: true, view: [197, 38], dist: 170, look: [-74, 14, -12], fade: ['Y:upper', 'Y:hips'] }] },
    { relax: { wD: 0.3, wS: 6 },
      P: { head: 'up', lh: { to: [-49, 60, -58], elbow: [-49, 37, -37], exact: true } },
      Y: { at: [-49, 12, -44], up: [0, 0.75, -0.66], fwd: [0, 0.66, 0.75], rf: { knee: [-68, 36, -6], to: [-70, 14, 32], exact: true, toe: ['+z', '+y'] }, lf: { knee: [-35, 37, -6], to: [-34, 14, 32], exact: true, toe: ['+z', '+y'] },
        rh: { to: ['P.sleeveL', [4, 4, 8]], pole: ['-x', '+z'] }, lh: { to: ['P.sleeveL', [-3, 4, 2]], pole: ['+x', '+z'] } }, hl: ['rf', 'lf'], cam: S3,
      touch: [{ a: 'Y:hips', b: 'P:shoulders', gap: 5, say: 'your hips close to their left shoulder' }] },
    { relax: { wD: 0.3, wS: 6 }, lift: { Y: 'hips' },
      P: { lh: { to: [-49, 44, -76], elbow: [-49, 33, -45], exact: true, thumb: '+y' } },
      Y: { at: [-49, 23, -46], up: [0, -0.18, -1], fwd: [0, 1, -0.18], head: ['up', 'fwd'], rf: { knee: [-63, 37, -5], to: [-69, 14, 33], exact: true, toe: ['+z', '+y'] }, lf: { knee: [-37, 37, -5], to: [-34, 14, 33], exact: true, toe: ['+z', '+y'] },
        rh: { to: ['P.wristL', [-4, 6, 4]], pole: ['-x', '+y'] }, lh: { to: ['P.wristL', [4, 6, -2]], pole: ['+x', '+y'] } }, hl: ['rh', 'lh'], cam: S3 }
  ] };
TECH['7.3-0'].steps[2].via = {Y: {at: [-42, 31, 46], up: [0, 0.36, -1], chest: {up: [0, 0.38, -1], fwd: [-0.35, -1, -0.36]}, lh: {to: [-58, 27, -10], elbow: [-80, 32, 12]}, rh: {to: [-57, 7, 7], elbow: [-27, 14, 20]}}}; // your chest lifts a little and the left elbow swings over their head to the near side
TECH['7.3-2'].steps[2].via = [{Y: {lf: {knee: [-92, 8, 30], to: [-124, 6, 60], toe: [-0.6, 0, 0.8]}, rf: {knee: [-30, 8, 46], to: [-44, 6, 88], toe: [-0.2, 0, 1]}, at: [-56, 52, 36], fwd: [0.45, 0, -0.9], chest: null}}, {Y: {at: [-76, 52, 16], fwd: [0.85, 0, -0.5], lf: {knee: [-96, 8, -10], to: [-134, 6, 0], toe: [-1, 0, 0]}, rf: {knee: [-54, 8, 40], to: [-86, 6, 70], toe: [-0.7, 0, 0.7]}, chest: null}}]; // your left knee walks round the top of their head, the grips stay
TECH['7.3-1'].steps[2].via = [{Y: {at: [-38, 58, 23], up: [-0.15, 0.72, -0.6], fwd: [0.2, -0.5, -0.9], lf: {to: [-86, 24, 48], knee: [-76, 62, 40]}, lh: {to: [-58, 46, -16], elbow: [-72, 62, 8]}, rh: {to: [-44, 58, -22], elbow: [-20, 70, -22]}, chest: null}, P: {lh: {to: [-38, 73, -12], elbow: [-43, 43, -17]}}}, {Y: {at: [-66, 52, 16], up: [0.1, 0.75, -0.65], fwd: [0.7, -0.3, -0.5], lf: {to: [-106, 16, 0], knee: [-102, 48, 14]}, lh: {to: [-62, 28, -58], elbow: [-74, 50, -40]}, rh: {to: [-44, 58, -30], elbow: [-26, 68, -14]}, rf: {knee: [-30, 36, 4], to: [-8, 22, 38], toe: [0.7, 0, 0.7]}, chest: null}, P: {lh: {to: [-45, 75, -15], elbow: [-46, 43, -19]}}}]; // your left foot swings round the top of their head, the arm stays hugged
TECH['7.3-2'].steps[1].via = [{P: {rh: {to: [-8, 27, 14], elbow: [-27, 12, 27]}}}, {Y: {at: [-33, 38, 32], up: [0, 0.6, -0.85], fwd: [0, -0.65, -0.75], lh: {to: [-28, 50, -36], elbow: [-60, 46, -28]}, rh: {to: [-18, 60, -26], elbow: [4, 78, -20]}, rf: {knee: [4, 8, 34], to: [-2, 6, 76], toe: [0, 0, 1]}, lf: {knee: [-72, 8, 30], to: [-62, 6, 74], toe: [0, 0, 1]}, chest: null}, P: {at: [1, 18, -1], up: [-1, 0.05, 0], fwd: [0, 0.75, 0.65], lh: {to: [-13, 52, -32], elbow: [-43, 58, -28]}, rh: {to: [2, 19, 19], elbow: [-25, 16, 20]}, lf: {knee: [36, 44, 0], to: [58, 20, -12], toe: [1, 0, 0]}, rf: {knee: [38, 22, 14], to: [58, 7, 0], toe: [1, 0, 0]}, chest: null}}]; // they turn onto their side as you pull the arm up
TECH['7.3-2'].steps[3].via = {Y: {reset: 1, at: [-95.3, 42, 9.8], up: [0.76, 0.64, -0.04], fwd: [0.64, -0.74, -0.02], chest: {up: [0.76, 0.64, -0.04], fwd: [0.64, -0.74, -0.02]}, head: [1, -0.08, 0.02], face: [-0.08, -0.99, 0.07], rh: {to: [-11.2, 68, -9.9], elbow: [-33, 76.3, 12]}, rf: {to: [-126.8, 5.8, 53.4], knee: [-82.2, 8, 45.3], toe: [-1.02, 0.02, -0.02]}, lh: {to: [-20.4, 65, -18.3], elbow: [-46.9, 51.2, -29.5]}, lf: {to: [-113.1, 6, -28.9], knee: [-70.3, 8, -17.3], toe: [-1, 0, 0]}}, P: {reset: 1, at: [2, 21, -2], up: [-1, 0.09, 0], fwd: [0.02, 0.24, 0.97], chest: {up: [-1, 0.09, 0], fwd: [0.02, 0.24, 0.97]}, head: [-0.69, 0.23, 0.69], face: [0.72, 0.11, 0.69], rh: {to: [9.9, 17, 20], elbow: [-20.1, 7, 14.9]}, rf: {to: [61, 6.9, -28.4], knee: [44.3, 9, 13.3], toe: [0.98, 0, 0]}, lh: {to: [-3.1, 56.7, -10.8], elbow: [-31.7, 70.9, -8.7]}, lf: {to: [66, 12, -8], knee: [37.6, 26.5, 23.8], toe: [1, 0, 0]}}}; // their elbow lowers toward their side as you turn the hand behind their back
TECH['7.3-1'].steps[3].via = [{Y: {reset: 1, at: [-70.8, 34, -8.7], up: [0.21, 0.75, -0.63], fwd: [0.94, 0.04, 0.35], chest: {up: [0.21, 0.75, -0.63], fwd: [0.94, 0.04, 0.35]}, head: [0.21, 0.75, -0.63], face: [0.94, 0.04, 0.35], rh: {to: [-44.2, 64, -23.8], elbow: [-50.3, 84.7, 0.36]}, rf: {to: [-14, 31.3, 42], knee: [-29.4, 46.5, 2.6], toe: [0.51, 0.24, 0.83]}, lh: {to: [-54, 8, -78], elbow: [-44.3, 36.2, -68.5]}, lf: {to: [-75.1, 9.5, -51], knee: [-99, 42.8, -44.2], toe: [0.43, 0, -0.9]}}, P: {reset: 1, at: [1.9, 12.3, 0.54], up: [-1, -0.03, 0.04], fwd: [-0.04, 1, 0.01], chest: {up: [-1, -0.01, 0.04], fwd: [-0.02, 1, 0.01]}, head: [-0.71, 0.7, 0.04], face: [0.7, 0.71, -0.02], rh: {to: [-24, 8, 44], elbow: [-56.1, 10.4, 49.6]}, rf: {to: [42, 6, 14], knee: [29.3, 49.2, 12.9], toe: [1, 0, 0]}, lh: {to: [-48, 73.9, -21.9], elbow: [-50.4, 42.3, -17.3]}, lf: {to: [42, 6, -14], knee: [28.8, 49, -12.5], toe: [1, 0, 0]}}}, {Y: {reset: 1, at: [-62.7, 22.2, -25.1], up: [0.16, 0.84, -0.62], fwd: [0.59, 0.4, 0.68], chest: {up: [0.16, 0.84, -0.62], fwd: [0.59, 0.4, 0.68]}, head: [0.13, 0.78, -0.62], face: [0.62, 0.42, 0.66], rh: {to: [-36, 58.2, -24], elbow: [-66, 67.2, -17.1]}, rf: {to: [-26.5, 57.1, 46.9], knee: [-43.4, 50.1, 7.1], toe: [0.28, 0.74, 0.56]}, lh: {to: [-38.3, 11.8, -102], elbow: [-25.2, 37.7, -84.4]}, lf: {to: [-36.4, 9, -60.4], knee: [-49.1, 49.5, -60.5], toe: [0.92, -0.09, -0.27]}}, P: {reset: 1, at: [1.7, 12.5, 0.8], up: [-1, -0.02, 0.04], fwd: [-0.02, 1.01, 0.01], chest: {up: [-1, 0, 0.04], fwd: [0, 1.01, 0.01]}, head: [-0.71, 0.71, 0.04], face: [0.71, 0.71, -0.02], rh: {to: [-24, 8, 44], elbow: [-56.2, 10.8, 50]}, rf: {to: [42, 6, 14], knee: [29.2, 49.1, 12.9], toe: [1, -0.01, 0.03]}, lh: {to: [-49, 70.2, -33.7], elbow: [-50.8, 41.6, -24.3]}, lf: {to: [42.2, 6.1, -14], knee: [29, 49, -12.7], toe: [1, 0, 0.04]}}}, {Y: {reset: 1, at: [-52.9, 18.5, -41.4], up: [-0.05, 0.76, -0.58], fwd: [0.2, 0.68, 0.77], chest: {up: [-0.05, 0.76, -0.58], fwd: [0.2, 0.68, 0.77]}, head: [0, 0.77, -0.63], face: [0.15, 0.63, 0.76], rh: {to: [-46.5, 64.3, -34.1], elbow: [-78.1, 60.1, -42.6]}, rf: {to: [-57.5, 48, 38.5], knee: [-63.4, 43.7, -5.9], toe: [0.15, 0.7, 0.68]}, lh: {to: [-46.7, 59, -52], elbow: [-13.4, 60.7, -56.3]}, lf: {to: [-23.2, 29.2, -14], knee: [-30.7, 56.2, -48.8], toe: [0.68, 0.65, 0.66]}}, P: {reset: 1, at: [1.42, 13.2, -0.37], up: [-1, -0.02, 0.03], fwd: [-0.02, 1, 0], chest: {up: [-1, 0, 0.03], fwd: [0, 1, 0]}, head: [-0.71, 0.71, 0.02], face: [0.71, 0.71, -0.02], rh: {to: [-24.4, 8, 44], elbow: [-55.4, 10.5, 49.5]}, rf: {to: [42, 6, 14], knee: [29.2, 49.1, 12.8], toe: [1, 0, 0]}, lh: {to: [-49, 65.2, -49.7], elbow: [-49.9, 39.9, -30.2]}, lf: {to: [42, 6, -14], knee: [28.8, 49, -12.7], toe: [1, 0, -0.03]}}}]; // you sit down on their left side, your left foot slides round, the right leg swings over the head; their trapped arm stays against your chest
})();
