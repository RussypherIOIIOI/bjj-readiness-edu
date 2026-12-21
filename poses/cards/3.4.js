// 3.4 Knee on belly escapes. You lie along x, head toward -x, belly up: your right is +z, left -z. They are on your right side (+z):
// right knee and shin across your belly, right foot hooked by your right hip, left foot posted wide on the mat near your head.
(function () {
var bottom = CG.smBottom;
// Shared knee on belly, also used by 7.3 with the two people swapped. The shin presses the belly, the posted foot is a world point.
function kobTop(o) {
  return Object.assign({ reset: 1, at: [-11, 63, 30], up: [-0.2, 0.75, -0.55], fwd: [-0.25, -0.5, -1], head: ['up', 'fwd'],
    rf: { knee: [-15, 33, -6], to: [-4, 20, 36], exact: true, toe: ['+x', '+z', '-y'] }, lf: { to: [-70, 6, 50], pole: ['-x', '+y'], toe: ['-x', '-z'] } }, o || {});
}
// Mirror image of a step list (left and right swapped): everything is posed with them on your right side, then flipped where the text names the other side.
function flip(v, k) {
  if (typeof v === 'string') {
    if (k === 'say') return v.replace(/\b(left|right)\b/g, function (w) { return w === 'left' ? 'right' : 'left'; });
    if (v === '+z' || v === '-z') return v === '+z' ? '-z' : '+z';
    if (v === 'left' || v === 'right') return v === 'left' ? 'right' : 'left';
    if (/^[YP]:(arm|leg)[RL]$/.test(v) || /^[YP][.:][A-Za-z]+[RL]$/.test(v) && !/^[YP][YPL]$/.test(v)) return v.slice(0, -1) + (v.slice(-1) === 'R' ? 'L' : 'R');
    return v;
  }
  if (Array.isArray(v)) {
    if (k === 'view') return [180 - v[0], v[1]];
    if (k === 'hl') return v.map(function (l) { return (l[0] === 'r' ? 'l' : 'r') + l[1]; });
    if (v.length === 3 && v.every(function (n) { return typeof n === 'number'; })) return [v[0], v[1], -v[2]];
    if (typeof v[0] === 'string' && Array.isArray(v[1]) && v.length === 3) return [flip(v[0]), [-v[1][0], v[1][1], v[1][2]], v[2]]; // [right, up, fwd] offset in a body frame
    return v.map(function (x) { return flip(x); });
  }
  if (v && typeof v === 'object') {
    var o = {}; Object.keys(v).forEach(function (n) { var m = { rh: 'lh', lh: 'rh', rf: 'lf', lf: 'rf' }[n] || n; o[m] = n === 'az' ? 180 - v[n] : flip(v[n], n); }); return o;
  }
  return v;
}
Object.assign(CG, { kobTop: kobTop, smFlip: flip });

// Posed with them on your right side, then flipped: on the card they are on your left side, so you post the left hand and the right foot.
var A0 = { az: 195, el: 24, dist: 290, at: [-16, 42, 6], fixed: true }, A2 = { az: 120, el: 22, dist: 320, at: [4, 38, 0], fixed: true };
TECH['3.4-0'] = { relax: true, hold: 'awaiting review', n: 'Knee on belly escape, pushing the belt knot', cam: flip(A2),
  steps: flip([
    { relax: { wD: 0.3, wS: 6 },
      Y: bottom({ rh: { to: ['P.kneeR', [2, 11, 1]], pole: ['-y', '+z'] }, lh: { to: ['P.kneeR', [6, 5, -9]], pole: ['-y', '-z'] } }),
      P: kobTop({ lh: { to: ['Y.collarR', [0, 4, 2]], pole: ['-x', '+y'] }, rh: { to: ['Y.lapelLowL', [0, 6, 0]], pole: ['+x', '+y'] } }), hl: ['rh', 'lh'], cam: A2,
      touch: [{ a: 'Y:handR', b: 'P:shinR', gap: 4, say: 'your right hand on their knee' }, { a: 'Y:handL', b: 'P:thighR', gap: 4, say: 'your left hand on their knee' }, { a: 'P:shinR', b: 'Y:belly', gap: 3, pen: 6, say: 'their knee and shin on your belly' }] },
    { relax: { wD: 0.3, wS: 6 },
      Y: { at: [8, 21, -32], up: [-0.9, 0.08, 0.42], fwd: [0.42, 0.1, 0.9], chest: null, head: ['up', 'fwd'], rf: { knee: [50, 9, -22], to: [56, 8, -66], toe: ['-z', '+x'] }, lf: { to: [62, 6, -34], pole: ['+y'], toe: ['+x', '+z'] },
        rh: { to: ['P.kneeR', [-6, 8, -8]], pole: ['-y', '-x'] }, lh: { to: ['P.kneeR', [-4, 12, -2]], pole: ['+y', '+x'] } },
      P: { at: [-6, 50, 38], up: [-0.15, 0.85, -0.5], rf: { knee: [10, 9, 10], to: [14, 6, 54], toe: '+z' }, lh: { to: [-52, 52, 12], pole: ['-x', '+y'] }, rh: { to: [4, 48, -22], pole: ['+x', '+y'] } }, hl: ['rh', 'lh'], cam: A2,
      touch: [{ a: 'Y:handR', b: 'P:thighR', gap: 4, say: 'your right hand pushes the knee' }, { a: 'Y:handL', b: 'P:thighR', gap: 4, say: 'your left hand pushes the knee' }] },
    { relax: { wD: 0.3, wS: 6 },
      Y: { at: [10, 20, -42], up: [-0.3, 1, -0.2], fwd: [-0.2, 0.1, 1], chest: null, head: ['up'], rh: { to: [-28, 6, -62], pole: ['-z', '-x'] }, lh: { to: ['P.kneeR', [-2, 14, -2]], pole: ['+y', '+x'] },
        lf: { to: [34, 6, -12], pole: ['+y', '+x'], toe: '+z' }, rf: { knee: [-14, 8, -10], to: [26, 7, -30], toe: ['+x'] } },
      P: { lh: { to: ['P.nb', [-18, -30, 26], 'L'], pole: ['out', 'down'] }, rh: { to: ['Y.shoulderL', [0, 4, 4]], pole: ['+x', '+y'] } }, hl: ['rh', 'lf'], cam: A2,
      touch: [{ a: 'Y:handR', b: 'mat', gap: 2, say: 'your right hand posted' }, { a: 'Y:footL', b: 'mat', gap: 3, say: 'your left foot flat' }] },
    { relax: { wD: 0.3, wS: 6 },
      Y: { at: [-4, 42, -36], up: [-0.1, 0.12, 1], fwd: '-y', head: ['up', 'back'], rf: { knee: [-16, 8, -16], to: [-12, 6, -60], toe: '-z' }, lf: { knee: [16, 8, -14], to: [20, 6, -58], toe: '-z' },
        lh: { to: ['P.ankleR', [4, 8, 2]], pole: ['+x', '+y'] }, rh: { to: ['P.calfR', [-6, 8, 4]], pole: ['-x', '-y'] } },
      P: { at: [-8, 50, 48], up: [-0.2, 1, 0.3], rh: { to: ['Y.backHi', [4, 2, 0]], pole: ['+x', '+y'] }, lh: { to: [-50, 60, 10], pole: ['-x', '-y'] } }, hl: ['rh', 'lh'], cam: A2,
      touch: [{ a: 'Y:handL', b: 'P:shinR', gap: 4, say: 'your left hand catches their right ankle' }, { a: 'Y:shoulders', b: 'P:thighR', gap: 3, say: 'your left shoulder drives into their right thigh' }] }
  ]) };

// Near arm: your right, round the shin of their right leg. Far hand: your left. You roll to your right, toward them, and come up on their right leg.
var C0 = { az: 195, el: 24, dist: 290, at: [-16, 42, 6], fixed: true }, C2 = { az: 140, el: 22, dist: 320, at: [4, 46, 8], fixed: true }, C3 = { az: 84, el: 18, dist: 360, at: [-2, 66, 22], fixed: true }, C1 = { az: 195, el: 24, dist: 300, at: [-30, 52, 8], fixed: true };
TECH['3.4-1'] = { relax: true, hold: 'awaiting review', n: 'Knee on belly escape to the single leg', cam: C0,
  steps: [
    { relax: { wD: 0.3, wS: 6 },
      Y: bottom({ rh: { to: [-1, 31, 24], elbow: [-32, 36, 30], exact: true }, lh: { to: [-30, 34, -14], pole: ['-z', '-y'] } }),
      P: kobTop({ lh: { to: ['Y.collarR', [0, 4, 2]], pole: ['-x', '+y'] }, rh: { to: ['P.nb', [20, -34, 22], 'L'], pole: ['+x', '+y'] } }), hl: ['rh'], cam: C1,
      touch: [{ a: 'Y:forearmR', b: 'P:shinR', gap: 3, side: ['W', [0, 0.9, 0.4]], say: 'your right arm wraps round their shin', show: true, view: [40, 16], dist: 150, fade: ['P:legL', 'P:hips'] }, { a: 'P:shinR', b: 'Y:belly', gap: 3, pen: 6, say: 'their knee and shin on your belly' }] },
    { relax: { wD: 0.3, wS: 6 }, Y: { lh: { to: ['P.kneeR', [7, 7, -9]], pole: ['-z', '-y'] } }, hl: ['lh'], cam: C0,
      touch: [{ a: 'Y:forearmR', b: 'P:shinR', gap: 3, side: ['W', [0, 0.9, 0.4]], say: 'your right arm round their shin' }, { a: 'Y:handL', b: 'P:shinR', gap: 3, ring: 0.5, say: 'your left hand grips the pants at their knee' }] },
    { relax: { wD: 0.3, wS: 6 },
      Y: { at: [8, 21, -16], up: [-0.97, 0.12, 0.2], fwd: [0.2, 0.15, 0.97], chest: null, head: ['up', 'fwd'], rf: { knee: [42, 10, 8], to: [60, 8, -32], toe: '+x' }, lf: { to: [44, 6, -34], pole: ['+y', '+z'], toe: ['+x', '+z'] },
        rh: { to: ['P.calfR', [5, 16, -4]], elbow: [-27, 27, 13] }, lh: { to: ['P.kneeR', [4, 10, 2]], pole: ['+y', '+x'] } },
      P: { at: [-14, 72, 46], up: [-0.1, 0.8, -0.6], rf: { knee: [-10, 30, 15], to: [2, 8, 52], exact: true, toe: ['+x', '+z'] }, lf: { to: [-66, 6, 62], pole: ['-x', '+y'], toe: ['-x', '-z'] }, lh: { to: [-60, 40, -8], pole: ['-x', '+y'] }, rh: { to: ['Y.hipL', [0, 10, 0]], pole: ['+x', '+y'] } }, hl: ['rh', 'lh'], cam: C2,
      touch: [{ a: 'Y:forearmR', b: 'P:shinR', gap: 4, side: ['W', [0, 0.85, 0.53]], say: 'your right arm still round their shin' }, { a: 'Y:handL', b: 'P:thighR', gap: 4, say: 'your left hand still at the knee' }] },
    { relax: { wD: 0.3, wS: 6 },
      Y: { at: [10, 46, -12], up: [-0.15, 0.75, 0.6], fwd: [0, -0.6, 0.75], chest: null, head: ['up'], rf: { knee: [-2, 8, 8], to: [2, 6, -36], toe: '-z' }, lf: { knee: [24, 8, 8], to: [28, 6, -36], toe: '-z' },
        rh: { to: ['P.kneeR', [2, 2, 14]], pole: ['-x', '-y'] }, lh: { to: ['P.kneeR', [4, 10, 12]], pole: ['+x', '-y'] } },
      P: { at: [-14, 84, 56], up: [-0.1, 1, -0.45], fwd: [-0.1, -0.4, -1], rf: { knee: [-2, 46, 34], to: [0, 6, 54], toe: '-z' }, lf: { to: [-50, 6, 74], pole: ['-z', '-x'], toe: ['-x', '-z'] }, rh: { to: ['Y.backHi', [0, 4, 0]], pole: ['+x', '+y'] }, lh: { to: [-44, 60, 10], pole: ['-x', '-y'] } }, hl: ['rf', 'lf'], cam: C3,
      touch: [{ a: 'Y:forearmR', b: 'P:thighR', gap: 4, say: 'your right arm hugs the leg' }, { a: 'Y:forearmL', b: 'P:thighR', gap: 4, say: 'your left arm hugs the leg' }] },
    { relax: { wD: 0.3, wS: 6 },
      Y: { at: [10, 54, -4], up: [-0.1, 0.8, 0.6], lf: { to: [26, 6, 26], pole: ['+y', '+z'], toe: '+z' }, rf: { knee: [2, 8, 4], to: [4, 6, -40], toe: '-z' } },
      P: { at: [-16, 84, 70], up: [-0.1, 1, 0.1], rf: { knee: [-4, 58, 38], to: [8, 22, 60], toe: ['-y', '+z'] }, lf: { to: [-40, 6, 92], pole: ['-z', '-x'], toe: ['-x', '-z'] }, lh: { to: [-60, 80, 40], pole: ['-x', '-y'] } }, hl: ['rh', 'lh', 'lf'], cam: C3,
      touch: [{ a: 'Y:forearmR', b: 'P:thighR', gap: 4, say: 'your right arm hugs the leg' }, { a: 'Y:forearmL', b: 'P:thighR', gap: 4, say: 'your left arm hugs the leg' }] }
  ] };
TECH['3.4-1'].steps[3].via = [{Y: {at: [9, 28, -20], up: [-0.7, 0.45, 0.45], fwd: [0.35, -0.35, 0.85], lf: {to: [74, 24, -20], knee: [46, 46, 2], toe: [0.5, 0.7, 0.5]}, rf: {to: [50, 8, -32], knee: [30, 9, 10], toe: [0.4, 0, -0.9]}, rh: {to: [-5, 38, 38], elbow: [-28, 32, 18]}, lh: {to: [2, 46, 16], elbow: [4, 62, -10]}, chest: null}, P: {at: [-14, 72, 50], rf: {knee: [-8, 36, 22], to: [1, 7, 54], toe: [0.3, 0, 0.9]}, rh: {to: [14, 66, -18], elbow: [18, 92, -2]}, lh: {to: [-54, 58, 2], elbow: [-54, 82, 12]}}}, {Y: {at: [10, 40, -16], up: [-0.35, 0.75, 0.5], fwd: [0.1, -0.55, 0.8], lf: {to: [58, 8, -32], knee: [38, 9, 10], toe: [0.4, 0, -0.9]}, rf: {to: [18, 7, -38], knee: [4, 8, 4], toe: [0, 0, -1]}, rh: {to: [-4, 42, 44], elbow: [-27, 44, 22]}, lh: {to: [8, 52, 34], elbow: [28, 56, 14]}, chest: null}, P: {at: [-14, 78, 53], rf: {knee: [-4, 42, 28], to: [0, 6, 54], toe: [0, 0, -1]}, rh: {to: [12, 80, -10], elbow: [18, 106, 2]}, lh: {to: [-46, 58, 6], elbow: [-48, 86, 18]}}}]; // your left leg steps over and you come up on both knees, the leg stays hugged
TECH['3.4-0'].steps[1].via = [{Y: {lh: {to: ["P.kneeL", [-9, 0, 0]], elbow: [-32, 10, -22]}, at: [2, 17, 16], up: [-1, 0.02, -0.05], fwd: [0.06, 0.85, -0.4], rf: {to: [50, 6, 20], knee: [33, 49, 16], toe: [0.9, 0, -0.3]}, chest: null}, P: {at: [-10, 59, -31], lf: {knee: [-6, 40, 2], to: [0, 32, -34], toe: [0.5, 0, -0.8]}, rh: {to: [-47, 36, -7], elbow: [-48, 66, -6]}}}, {Y: {at: [5, 20, 26], up: [-0.98, 0.05, -0.15], fwd: [0.15, 0.6, -0.8], rf: {to: [58, 6, 26], knee: [36, 50, 20], toe: [0.8, 0, -0.5]}, lf: {to: [40, 6, -10], knee: [28, 44, -10], toe: [1, 0, 0]}, lh: {to: ["P.kneeL", [-3, 12, 0]], elbow: [-33, 20, -18]}, rh: {to: [-5, 38, 4], elbow: [-22, 32, 30]}, chest: null}, P: {at: [-3, 57, -37], lh: {to: [4, 66, 20], elbow: [16, 78, -4]}, rh: {to: [-50, 46, -12], elbow: [-50, 70, -10]}, lf: {knee: [3, 28, -4], to: [8, 14, -44], toe: [0.3, 0, -1]}}}, {Y: {at: [6, 21, 24], rf: {to: [62, 6, 32], knee: [42, 48, 28], toe: [0.8, 0, -0.5]}, lf: {to: [36, 8, 30], knee: [40, 14, 8], toe: [0.6, 0, 0.6]}, lh: {to: ["P.kneeL", [-3, 15, 4]], elbow: [-24, 6, -12]}, rh: {to: [4, 28, -2], elbow: [-14, 38, 12]}}, P: {at: [-4, 52, -37], lh: {to: [5, 58, 22], elbow: [16, 76, -2]}, lf: {knee: [6, 14, -9], to: [11, 7, -52], toe: [0.1, 0, -1]}}}]; // your hips escape first, then their knee lifts over your belly and drops beside you
TECH['3.4-0'].steps[2].via = [{Y: {at: [8.5, 20, 34.5], up: [-0.88, 0.26, -0.33], fwd: [0.42, 0.15, -0.9], lh: {to: [-38, 8, -12], elbow: [-50, 24, 2]}, rh: {to: [4, 24, -14], elbow: [-8, 44, 2]}, rf: {to: [60, 6, 32], knee: [47, 49, 32], toe: [0.8, 0, -0.4]}, lf: {to: [54, 8, 62], knee: [50, 9, 20], toe: [0.5, 0, 0.8]}, chest: null}, P: {rh: {to: [-56, 74, -18], elbow: [-60, 82, -30]}, lh: {to: [16, 66, 24], elbow: [22, 80, -2]}}}, {Y: {at: [9, 19, 36], up: [-0.85, 0.4, -0.22], fwd: [0.42, 0.2, -0.9], lh: {to: [-54, 7, 6], elbow: [-58, 22, 24]}, rh: {to: [6, 24, -10], elbow: [-6, 42, 4]}, rf: {to: [56, 6, 30], knee: [42, 48, 28], toe: [0.8, 0, -0.5]}, lf: {to: [50, 8, 56], knee: [42, 10, 14], toe: [0.5, 0, 0.8]}, chest: null}, P: {rh: {to: [-56, 74, -18], elbow: [-60, 82, -30]}, lh: {to: [16, 66, 24], elbow: [22, 80, -2]}}}, {Y: {at: [9, 18, 39], up: [-0.6, 0.8, 0], fwd: [0.2, 0.2, -1], lh: {to: [-46, 7, 46], elbow: [-52, 28, 50]}, rh: {to: [8, 28, -4], elbow: [10, 48, 14]}, rf: {to: [44, 6, 20], knee: [36, 46, 22], toe: [0.4, 0, -0.9]}, lf: {to: [36, 8, 44], knee: [-4, 10, 10], toe: [0.8, 0, 0.4]}, chest: null}, P: {rh: {to: [-56, 74, -18], elbow: [-60, 82, -30]}, lh: {to: [16, 66, 24], elbow: [22, 80, -2]}}}]; // your left hand slides back along the mat and posts behind you
TECH['3.4-0'].steps[3].via = {Y: {reset: 1, at: [0.31, 28.1, 42.8], up: [-0.21, 0.85, -0.44], fwd: [0.04, -0.44, -0.89], chest: {up: [-0.21, 0.85, -0.44], fwd: [0.04, -0.44, -0.89]}, head: [-0.22, 0.87, -0.44], face: [-0.01, -0.45, -0.89], rh: {to: [18.4, 46.2, -9.3], elbow: [33.9, 59.5, 14.2]}, rf: {to: [34, 6.2, 39.2], knee: [18.4, 22.8, 1.9], toe: [0.7, 0, 0.7]}, lh: {to: [-26, 29.6, 16], elbow: [-41.8, 45.2, 39.1]}, lf: {to: [0.52, 6.6, 49.5], knee: [-16.2, 7.9, 7.9], toe: [0, -0.02, 0.97]}}, P: {reset: 1, at: [-6.8, 46.4, -40.7], up: [-0.18, 0.98, 0.13], fwd: [-0.33, -0.19, 0.92], chest: {up: [-0.18, 0.98, 0.13], fwd: [-0.33, -0.19, 0.92]}, head: [-0.36, 0.56, 0.75], face: [-0.11, -0.82, 0.56], rh: {to: [-37.3, 66.6, -25.2], elbow: [-49.9, 67.9, -54.6]}, rf: {to: [-70, 6, -50], knee: [-62.2, 50.3, -48.5], toe: [-0.71, 0, 0.72]}, lh: {to: [7.1, 78.5, 33.6], elbow: [15.6, 94.1, -1.37]}, lf: {to: [19.7, 4.7, -69.9], knee: [4.8, 9.2, -28], toe: [0, 0, -1]}}}; // you come up off the posted hand onto your knees; their hand stays on your back
TECH['3.4-1'].steps[2].via = [{Y: {reset: 1, at: [2.6, 23.4, -6], up: [-1.01, -0.06, -0.01], fwd: [-0.03, 0.76, 0.65], chest: {up: [-1.01, -0.06, -0.01], fwd: [-0.03, 0.76, 0.65]}, head: [-0.72, 0.52, 0.46], face: [0.7, 0.55, 0.46], rh: {to: [-1, 32, 28], elbow: [-34.1, 32.6, 24.9]}, rf: {to: [64, 7, 7.2], knee: [36.7, 42.2, 18.5], toe: [0.93, -0.01, -0.09]}, lh: {to: [-9, 42.4, -8], elbow: [-19.3, 27.8, -33.6]}, lf: {to: [44, 6, -22], knee: [45.3, 50.3, -11.2], toe: [0.96, 0.01, -0.01]}}, P: {reset: 1, at: [-12.6, 61.5, 34.3], up: [-0.24, 0.7, -0.67], fwd: [-0.13, -0.71, -0.7], chest: {up: [-0.24, 0.7, -0.67], fwd: [-0.13, -0.71, -0.7]}, head: [-0.26, 0, -0.96], face: [0.07, -1, -0.02], rh: {to: [-0.49, 69.9, 5.3], elbow: [22.8, 92.3, 5.1]}, rf: {to: [-1, 16, 42], knee: [-12.8, 37.4, 4], toe: [0.53, 0, 0.85]}, lh: {to: [-50.1, 39.3, -0.9], elbow: [-50.6, 65, 5.5]}, lf: {to: [-70, 6, 50], knee: [-62.9, 50.2, 45.7], toe: [-0.72, 0.01, -0.73]}}}, {Y: {reset: 1, at: [6.9, 23.3, -12.9], up: [-0.98, 0.12, 0.16], fwd: [0.19, 0.38, 0.94], chest: {up: [-0.98, 0.12, 0.16], fwd: [0.19, 0.38, 0.94]}, head: [-0.56, 0.36, 0.75], face: [0.83, 0.17, 0.53], rh: {to: [-2.9, 33.4, 33], elbow: [-31.8, 35.1, 19.2]}, rf: {to: [66.4, 6.9, -15.8], knee: [41, 15.3, 20.7], toe: [0.91, 0, -0.34]}, lh: {to: [-8.1, 43.6, 2.7], elbow: [-15.3, 62.6, -22]}, lf: {to: [44, 6, -30], knee: [49.5, 43.5, -5.9], toe: [0.89, 0.04, 0.45]}}, P: {reset: 1, at: [-13.9, 63.5, 39.1], up: [-0.22, 0.68, -0.72], fwd: [-0.13, -0.73, -0.67], chest: {up: [-0.22, 0.68, -0.72], fwd: [-0.13, -0.73, -0.67]}, head: [-0.24, -0.04, -0.97], face: [0.07, -1, 0.02], rh: {to: [-2.5, 71.9, 9.3], elbow: [20.4, 94.3, 9.3]}, rf: {to: [1, 12, 48], knee: [-10.8, 35.7, 11.2], toe: [0.71, 0, 0.71]}, lh: {to: [-53.2, 44.9, -2.8], elbow: [-52.9, 67.4, 3.9]}, lf: {to: [-70, 6, 50], knee: [-64.4, 50.6, 47.6], toe: [-0.71, 0, -0.71]}}}]; // you bridge and roll to your right, the leg stays hugged; their left hand keeps your collar
})();
