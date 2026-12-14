// Technique poses. Y = you (blue), P = partner (white). Units cm, mat at y=0.
var TECH = {};
(function () {
// ---------- base positions ----------
// Closed guard: you on your back, head toward -x. Partner kneeling between your legs, facing -x.
// Your right is +z, their right is -z.
function guardY(o) {
  return Object.assign({ reset: 1, at: [16, 26, 0], up: [-1, -0.32, 0], fwd: '+y', chest: { up: [-1, 0.3, 0] }, head: ['up', 'fwd', 'fwd'],
    rf: { to: ['P.backLo', [4, -2, -9]], pole: ['fwd', 'out', 'out'] }, lf: { to: ['P.backLo', [4, -6, 9]], pole: ['fwd', 'out', 'out'] },
    rh: { to: 'P.collarR' }, lh: { to: 'P.sleeveR' } }, o || {});
}
function guardP(o) {
  return Object.assign({ reset: 1, at: [44, 42, 0], up: [-0.75, 1, 0], fwd: '-x',
    rf: { knee: [18, 8, -18], to: [60, 6, -14], toe: '+x' }, lf: { knee: [18, 8, 18], to: [60, 6, 14], toe: '+x' },
    rh: { to: ['Y.ribsL', [0, 8, -2]], pole: ['down', 'out', 'out'] }, lh: { to: ['Y.ribsR', [0, 8, 2]], pole: ['down', 'out', 'out'] } }, o || {});
}
// Partner postured up in your guard: hands on your hips, back straight.
function postureP(o) {
  return guardP(Object.assign({ at: [46, 44, 0], up: [-0.08, 1, 0], rh: { to: ['Y.hipFrontL', [6, 8, -4]], pole: ['down', 'back'] }, lh: { to: ['Y.hipFrontR', [6, 8, 4]], pole: ['down', 'back'] } }, o || {}));
}
var CGCAM = { az: 34, el: 20, dist: 300, at: [10, 40, 0], auto: true };
// Partner lying on their back after a sweep. dir -1: fell to their right (-z), dir +1: fell to their left (+z).
function sweptP(dir, o) {
  return Object.assign({ reset: 1, at: [26, 14, dir * 38], up: dir < 0 ? '-z' : '+z', fwd: '+y', head: ['up', 'fwd'],
    rh: { to: [dir < 0 ? -10 : 62, 8, dir * 50], pole: 'out' }, lh: { to: [dir < 0 ? 62 : -10, 8, dir * 50], pole: 'out' },
    rf: { to: [dir < 0 ? 4 : 48, 9, dir * -50], pole: ['fwd', 'out'] }, lf: { to: [dir < 0 ? 48 : 4, 9, dir * -50], pole: ['fwd', 'out'] } }, o || {});
}
// Mounted on the partner, facing their head.
function mountY(dir, o) {
  // sitting on their belly: hips low on the belt line, knees forward on the mat beside their ribs, shins flat back along their sides
  return Object.assign({ reset: 1, at: ['P.pelvis', [0, 22, 21], 'P'], up: [0, 1, dir * 0.4], fwd: dir < 0 ? '-z' : '+z',
    rf: { knee: ['P.pelvis', [-25, 44, -7], 'P'], to: ['P.pelvis', [-17, 6, -8], 'P'], toe: 'back' },
    lf: { knee: ['P.pelvis', [25, 44, -7], 'P'], to: ['P.pelvis', [17, 6, -8], 'P'], toe: 'back' },
    rh: { to: ['P.chest', [-12, 4, 0], 'L'] }, lh: { to: ['P.chest', [12, 4, 0], 'L'] } }, o || {});
}
function MT(dir) { return { az: dir < 0 ? 90 : 90, el: 24, dist: 290, at: [26, 30, dir * 34], auto: true, span: 30 }; }

// ---------- 4.1 Pulling to the closed guard ----------
TECH['4.1-0'] = { relax: true, publish: true, n: 'Pulling to the closed guard using the foot on the hip', cam: { az: 20, el: 14, dist: 430, at: [0, 70, 0], auto: 'card', span: 50 },
  s: ['Grips', 'Foot on the hip', 'Sit', 'Close', 'Break'],
  steps: [
    { P: { reset: 1, at: [34, 96, 0], up: '+y', fwd: '-x', rf: { to: [36, 6, -16] }, lf: { to: [30, 6, 16] },
        rh: { to: ['P.nb', [16, -34, 20], 'L'] }, lh: { to: ['P.nb', [-16, -34, 20], 'L'] } },
      Y: { reset: 1, at: [-34, 96, 0], up: '+y', fwd: '+x', rf: { to: [-30, 6, 16] }, lf: { to: [-38, 6, -16] },
        rh: { to: 'P.collarL', pole: ['down', 'out'] }, lh: { to: 'P.sleeveR', pole: ['down', 'out'] } },
      hl: ['rh', 'lh'], cam: { az: 20, el: 14, dist: 430, at: [0, 70, 0], auto: 'card', span: 50, inset: true } },
    { Y: { at: [-36, 92, 2], up: [-0.12, 1, 0], lf: { to: 'P.hipFrontR', pole: ['fwd', 'out'], toe: 'up' } }, hl: ['lf'] },
    { Y: { at: [-12, 20, 6], up: [-1, 0.7, 0], head: ['up', 'fwd'], rf: { to: [-2, 7, 26], pole: ['fwd', 'out'] }, lf: { to: 'P.hipFrontR', pole: 'fwd', toe: 'up' } },
      P: { at: [28, 70, 0], up: [-0.75, 1, 0], rf: { knee: [12, 30, -18], to: [40, 6, -16], toe: '-x' }, lf: { knee: [12, 30, 18], to: [40, 6, 16], toe: '-x' } }, hl: ['rf'] },
    { Y: guardY({ rh: { to: 'P.lapelLowL' }, lh: { to: 'P.sleeveR' } }), P: postureP(), hl: ['rf', 'lf'] },
    { P: guardP({ at: [42, 38, 0], up: [-0.95, 0.75, 0], rh: { to: [-2, 6, -34], pole: ['out', 'back'] }, lh: { to: [-2, 6, 34], pole: ['out', 'back'] } }), Y: guardY({ rh: { to: 'P.collarL' } }), hl: ['rf', 'lf', 'rh'] }
  ] };

// ---------- 4.2 Closed guard sweeps ----------
TECH['4.2-0'] = { relax: true, hold: 'review round 7 (2026-12-10): steps 1, 3, 6 and the step 5 close-up pass; step 2 shin reads as running up their chest and the hip-out does not show; step 4 shin is sandwiched between the two torsos (x-ray close-up added, untested by review, still murky); step 5 main view hides the top leg behind them', n: 'Scissor sweep', cam: { az: 205, el: 24, dist: 300, at: [12, 36, 0], norot: true },
  s: ['Grips', 'Angle', 'Leg', 'Load', 'Scissor', 'Mount'],
  steps: [
    { Y: guardY({ lh: { to: 'P.wristR' } }), P: guardP({ rh: { to: ['Y.hipL', [0, 4, 0]], pole: ['down', 'out'] } }), hl: ['rh', 'lh'], cam: { az: 215, el: 42, dist: 300, at: [12, 36, 0], norot: true },
      touch: [{ a: 'Y.handR', b: 'P.collarR', gap: 6, say: 'your right hand in their collar' }, { a: 'Y.handL', b: 'P:forearmR', gap: 4, say: 'your left hand on their right sleeve' }] },
    { Y: { at: [0, 16, 16], up: [-1, 0, 0.75], fwd: [0.3, 0.45, -0.85], chest: { up: [-1, 0.35, 0.6], fwd: [0.3, 0.55, -0.8] }, head: ['up', 'fwd'],
        rf: { knee: ['P.ribsL', [0, 0, 8]], to: ['P.hipFrontR', [0, 0, -6]] },
        lf: { to: [24, 7, -40], pole: ['fwd', 'out'] } },
      P: { at: [44, 44, 0], up: [-0.55, 1, 0], rh: { to: ['Y.ribsL', [0, 10, 0]], pole: ['down', 'out'] }, lh: { to: ['Y.ribsR', [0, 10, 0]], pole: ['down', 'out'] } }, hl: ['rf'],
      cam: { az: 300, el: 50, dist: 300, at: [10, 30, 4], norot: true, insetLeft: true },
      touch: [{ a: 'Y:shinR', b: 'P:belly', gap: 3, side: ['P', 'fwd'], align: ['P', 'right', 0.7], say: 'your right shin across their belly', show: true, xray: 'all', view: [90, 35] }] },
    { Y: { lf: { knee: [10, 8, -30], to: [40, 7, -32], pole: 'fwd', toe: '+x' } }, hl: ['lf'], cam: { az: 135, el: 24, dist: 290, at: [16, 30, -10], norot: true },
      touch: [{ a: 'Y:shinL', b: 'mat', flat: true, gap: 4, say: 'your left leg flat on the mat' }, { a: 'Y:shinL', b: 'P.kneeR', gap: 4, say: 'your left leg against their right knee', show: true }] },
    { Y: { at: [0, 16, 14], up: [-1, 0, 0.22], fwd: [0, 0.45, -0.9], chest: { up: [-1, 0.35, 0.1], fwd: [0, 0.55, -0.85] } }, P: { at: [33, 42, 4], up: [-1.35, 1, 0.12], lh: { to: [-16, 6, 30], pole: ['down', 'out'] } }, hl: ['rh', 'lh'], cam: { az: 0, el: 30, dist: 290, at: [16, 34, 0], norot: true },
      touch: [{ a: 'Y:shinR', b: 'P:belly', gap: 2, side: ['P', 'fwd'], ring: 0.5, say: 'their weight on your right shin', show: true, xray: 'all', view: [90, 35] }] },
    { P: { at: [28, 32, -22], up: [-0.5, 0.75, -1.0], rf: { knee: [12, 18, -42], to: [44, 10, -40], toe: '+x' }, lf: { knee: [26, 8, 4], to: [58, 6, 10], toe: '+x' }, lh: { to: ['Y.chest', [0, 8, 0]], pole: ['down', 'out'] } },
      Y: { at: [4, 16, 8], rf: { knee: ['P.ribsL', [0, 10, 8]], to: ['P.belly', [0, 0, -4]] }, lf: { knee: [-6, 8, -44], to: [26, 9, -52], pole: 'fwd', toe: '+x' } }, hl: ['rf', 'lf'],
      touch: [{ a: 'Y:shinL', b: 'P.kneeR', gap: 3, side: ['P', ['right', 'back']], cos: 0.2, say: 'your left calf behind their right knee', show: true }, { a: 'Y:shinR', b: 'P:torso', gap: 4, say: 'your right shin on their body' }],
      cam: { az: 150, el: 40, dist: 330, at: [18, 26, -16], fixed: true, insetLeft: true } },
    { P: sweptP(-1, { rh: { to: [8, 8, -108], pole: 'out' }, lh: { to: [44, 8, -108], pole: 'out' } }), Y: mountY(-1), hl: [], cam: { az: 270, el: 35, dist: 300, at: [26, 24, -50], fixed: true } }
  ] };

TECH['4.2-1'] = { relax: true, publish: true, n: 'Sit-up sweep', cam: { az: 300, el: 30, dist: 300, at: [10, 40, 0], norot: true },
  s: ['Trigger', 'Sit up', 'Reach', 'Bump', 'Mount'],
  steps: [
    { Y: guardY({ rh: { to: 'P.sleeveL' }, lh: { to: 'P.sleeveR' } }), P: postureP(), hl: [] },
    { hl: ['lh'], Y: { at: [0, 15, 2], up: [-0.5, 0.85, -0.25], fwd: [0.85, 0.5, 0], chest: null, head: 'up',
        rf: { to: [26, 7, 34], pole: ['fwd', 'out'] }, lf: { to: [24, 7, -24], pole: ['fwd', 'out'] },
        lh: { to: [-34, 6, -26], pole: ['back', 'out'] } },
      touch: [{ a: 'Y:handL', b: 'mat', gap: 2, say: 'your left hand posted on the mat' }] },
    { Y: { rh: { to: ['P.tricepL', [0, -4, -12], 'L'], elbow: ['P.shoulderL', [0, 14, -4], 'L'] } }, hl: ['rh'], cam: { az: 10, el: 12, dist: 260, at: [22, 52, 12], norot: true },
      touch: [{ a: 'Y.elbowR', b: 'P.shoulderL', gap: 8, side: ['W', '+y'], cos: 0.4, say: 'your right elbow over their left shoulder' },
        { a: 'Y:forearmR', b: 'P:upperarmL', gap: 3, say: 'your right arm clamps their arm above the elbow' }] },
    { Y: { at: [24, 46, 10], up: [0.15, 1, 0.1], lh: { to: [-2, 6, -28], pole: ['back', 'out'] }, rf: { to: [26, 9, 34], pole: ['fwd', 'out'], toe: '+y' }, lf: { to: [24, 9, -24], pole: ['fwd', 'out'], toe: '+y' } }, P: { at: [54, 42, 24], up: [0.6, 1, 0.9], lh: { to: ['Y.ribsR', [8, 2, -8]], pole: ['down', 'out'] } }, hl: [], cam: { az: 300, el: 24, dist: 300, at: [28, 40, 10], norot: true },
      touch: [{ a: 'Y:hips', b: 'P:hips', gap: 3, say: 'your hips drive into theirs' }, { a: 'Y:forearmR', b: 'P:upperarmL', gap: 3, say: 'their left arm still clamped under your right arm' }, { a: 'P:forearmL', b: 'Y:torso', gap: 4, say: 'their left arm pinned to your side' }] },
    { P: sweptP(1, { rh: { to: [44, 8, 108], pole: 'out' }, lh: { to: [8, 8, 108], pole: 'out' } }), Y: mountY(1), cam: { az: 270, el: 35, dist: 300, at: [26, 24, 50], norot: true }, hl: [] }
  ] };

TECH['4.2-2'] = { relax: true, publish: true, n: 'Pendulum sweep', cam: { az: 20, el: 30, dist: 300, at: [10, 30, 0], norot: true },
  s: ['Grips', 'Open', 'Swing', 'Kick', 'Mount'],
  steps: [
    { Y: guardY({ lh: { to: 'P.wristR' }, rh: { to: ['P.kneeL', [6, 10, 6]], pole: ['down', 'out'] } }), P: guardP(), hl: ['rh', 'lh'],
      touch: [{ a: 'Y.handL', b: 'P:forearmR', gap: 4, say: 'your left hand on their right sleeve' }, { a: 'Y:handR', b: 'P:thighL', gap: 3, ring: 0.5, say: 'your right hand under their left knee', show: true }] },
    { Y: { at: [14, 22, -6], up: [-0.75, -0.1, 0.65], chest: { up: [-0.7, 0.25, 0.65] }, head: ['up', 'fwd'],
        lf: { to: [44, 34, -40], pole: ['fwd', 'out'] }, rf: { knee: ['P.ribsL', [0, 4, 10]], to: ['P.hipL', [0, 0, 6]] } }, hl: ['rh'],
      cam: { az: 20, el: 55, dist: 320, at: [14, 26, 0], norot: true } },
    { Y: { lf: { to: [38, 7, -76], pole: ['fwd', 'out'], toe: 'fwd' } }, hl: ['lf'], cam: { az: 240, el: 15, dist: 330, at: [14, 24, -24], norot: true },
      touch: [{ a: 'Y:footL', b: 'mat', gap: 4, say: 'your left leg swings wide to the mat' }] },
    { textOnly: 'review round 6 (2026-12-10): the kick and the hand under the knee read, but the knee lifting off the mat (about 22 cm) is hidden by the legs around it from every angle tried',
      Y: { rh: { to: ['P.kneeL', [0, -9, -2]], pole: ['down', 'out'] }, rf: { to: ['P.armpitL', [0, 4, 4]], pole: ['fwd', 'out'] }, lf: { to: [38, 7, -76], pole: ['fwd', 'out'], toe: 'fwd' } },
      P: { at: [40, 48, -6], up: [-0.1, 1, -0.5], lf: { knee: [1, 22, 24], to: [44, 7, 26], toe: '+x', exact: true } }, hl: ['rf', 'rh'], cam: { az: 30, el: 8, dist: 340, at: [18, 36, 0], norot: true },
      touch: [{ a: 'Y:footR', b: 'P.armpitL', gap: 6, say: 'your right foot drives into their left armpit' }, { a: 'Y:handR', b: 'P:thighL', gap: 4, say: 'your hand lifts their knee off the mat' }] },
    { P: sweptP(-1, { rh: { to: [-8, 8, -78], pole: 'out' }, lh: { to: [44, 8, -108], pole: 'out' } }), Y: mountY(-1, { lh: { to: 'P.wristR', pole: ['out', 'down'] } }), hl: ['lh'], cam: { az: 235, el: 40, dist: 300, at: [20, 22, -62], norot: true },
      touch: [{ a: 'Y.handL', b: 'P:forearmR', gap: 4, say: 'your left hand still pins their right sleeve' }] }
  ] };

// ---------- 7.1 Closed guard submissions ----------
var CGSUB = { az: 30, el: 24, dist: 290, at: [6, 42, 0], auto: true };
TECH['7.1-0'] = { relax: true, hold: 'four fingers inside and the forearm blades at the neck cannot be shown; grips stay hidden behind the head', n: 'Cross collar choke, four fingers inside', cam: { az: 22, el: 24, dist: 300, at: [10, 40, 0], norot: true },
  s: ['Posture', 'First grip', 'Second grip', 'Blades', 'Finish'],
  steps: [
    { Y: guardY({ rh: { to: 'P.lapelL' }, lh: { to: 'P.lapelR' } }), P: guardP({ at: [42, 38, 0], up: [-0.95, 0.75, 0] }), hl: ['rf', 'lf'] },
    { Y: { rh: { to: ['P.nb', [9, 4, -7], 'L'], pole: ['down', 'out'] } }, hl: ['rh'], cam: { az: 22, el: 24, dist: 300, at: [10, 40, 0], norot: true, inset: true } },
    { Y: { lh: { to: ['P.nb', [-9, 4, -7], 'L'], pole: ['down', 'down', 'in'] } }, hl: ['lh'], cam: { az: 22, el: 24, dist: 300, at: [10, 40, 0], norot: true, inset: true } },
    { Y: { rh: { to: ['P.nb', [10, 6, -3], 'L'], pole: ['out', 'out', 'up'] }, lh: { to: ['P.nb', [-10, 6, -3], 'L'], pole: ['out', 'out', 'up'] } }, hl: ['rh', 'lh'], cam: { az: 22, el: 24, dist: 300, at: [10, 40, 0], norot: true, inset: true } },
    { P: { at: [36, 32, 0], up: [-1.1, 0.5, 0] },
      Y: { rh: { to: ['P.nb', [10, 6, -3], 'L'], elbow: ['Y.ribsR', [0, 6, 6]] }, lh: { to: ['P.nb', [-10, 6, -3], 'L'], elbow: ['Y.ribsL', [0, 6, 6]] } }, hl: ['rh', 'lh'], cam: { az: 22, el: 24, dist: 300, at: [10, 40, 0], norot: true, inset: true } }
  ] };

TECH['7.1-1'] = { relax: true, publish: true, n: 'Straight armbar from closed guard', cam: { az: 205, el: 28, dist: 270, at: [10, 38, -4], norot: true },
  s: ['Control', 'Foot on the hip', 'Pivot', 'Leg over the head', 'Finish'],
  steps: [
    { Y: guardY({ rh: { to: 'P.wristR' }, lh: { to: 'P.elbowR' } }), P: guardP({ rh: { to: ['Y.chest', [0, 4, 0]] } }), hl: ['rh', 'lh'],
      touch: [{ a: 'Y.handR', b: 'P.wristR', gap: 6, say: 'your right hand on their wrist' }, { a: 'Y.handL', b: 'P.elbowR', gap: 6, say: 'your left hand on their elbow' },
        { a: 'P:forearmR', b: 'Y:chest', gap: 4, say: 'their arm pinned to your chest' }] },
    { Y: { at: [16, 38, 0], up: [-0.82, -0.57, 0], chest: { up: [-0.88, -0.47, 0] }, lf: { to: ['P.hipR', [0, 0, -2]], pole: ['fwd', 'out'], toe: 'out' } }, hl: ['lf'],
      touch: [{ a: 'Y:footL', b: 'P:hips', gap: 4, say: 'your left foot on their right hip' },
        { a: 'Y:hips', b: 'mat', gap: 40, say: 'your hips lifted off the mat', show: true, xray: 'all', view: [200, 2], dist: 170 }], cam: { az: 205, el: 6, dist: 270, at: [10, 34, -4], norot: true } },
    // Pivot: hips swing under their right shoulder, head toward their left knee (+z), right leg high across their back
    { cut: 'the hips pass under them while the wrapped right leg crosses their body; no blend avoids passing through them',
      Y: { reset: 1, at: [-2, 28, -24], up: [-0.05, -0.12, 0.99], fwd: [0, 0.99, 0.12], head: ['up', 'fwd'],
        rh: { to: 'P.wristR', pole: 'down' }, lh: { to: 'P.elbowR', pole: 'out' },
        rf: { knee: [12, 72, -6], to: [14, 48, 32], toe: '+z', exact: true },
        lf: { knee: [22, 40, -36], to: ['P.hipR', [0, 0, -4]], toe: 'out' } },
      P: { at: [48, 36, 0], up: [-1, 0.25, 0], rf: { knee: [28, 8, -20], to: [66, 6, -14], toe: '+x' }, lf: { knee: [30, 8, 24], to: [66, 6, 14], toe: '+x' }, rh: { to: [4, 30, 28], pole: '+y' }, lh: { to: [38, 6, 32], pole: ['out', 'back'] } }, hl: ['rf'], relax: { lock: ['Y', 'P'] }, cam: { az: 345, el: 35, dist: 240, at: [4, 36, 0], norot: true },
      touch: [{ a: 'Y:shinR', b: 'P:chest', gap: 6, side: ['PL', 'back'], say: 'your right leg high across their back' }, { a: 'Y:footL', b: 'P:hips', gap: 5, say: 'your left foot still on their hip' }], },
    // Leg over the head: left knee over their head, shin down in front of the face, heel to the mat
    { Y: { lf: { knee: [-28, 69, -9], to: [-49, 36, 15], toe: '+z', exact: true } }, P: { at: [48, 36, 0], up: [-1, 0.3, 0], rh: { to: [2, 31, 28], pole: '+y' } }, hl: ['lf'], relax: { lock: ['Y', 'P'] }, cam: { az: 345, el: 18, dist: 230, at: [0, 34, 0], norot: true },
      touch: [{ a: 'Y:shinL', b: 'P:head', gap: 8, side: ['PL', 'up'], say: 'your left leg over their head' }, { a: 'Y:shinR', b: 'P:chest', gap: 6, side: ['PL', 'back'], say: 'your right leg across their back' }] },
    // Finish: knees pinched around their arm, hips up into their shoulder, their thumb up
    { textOnly: 'review round 6 (2026-12-11): the arm straight between pinched knees and the thumb up read in the close-up, but the hips raised off the mat cannot be shown in the same frame (one close-up per step; every main view hides the gap under the pelvis)',
      Y: { reset: 1, at: [0, 35, -32], up: [-0.12, -0.3, 0.95], fwd: [0, 0.95, 0.3], head: ['up', 'fwd'],
        rh: { to: ['P.wristR', [0, 0, 0]], pole: ['down', '-y'] }, lh: { to: ['P.wristR', [0, 5, 0]], pole: 'out' },
        rf: { knee: [14, 78, -15], to: [10, 60, 27], toe: '+z', exact: true }, lf: { knee: [-10, 78, -17], to: [-21, 65, 25], toe: '+z', exact: true } },
      P: { at: [48, 36, 0], up: [-1, 0.12, 0], head: ['up', 'up', '+y'], rh: { to: [0, 26, 30], pole: '+y', thumb: '+y' } }, hl: [], relax: { lock: ['Y', 'P'] },
      cam: { az: 270, el: 8, dist: 240, at: [0, 34, 0], norot: true },
      touch: [{ a: 'Y:thighL', b: 'P:upperarmR', gap: 4, say: 'your left knee pinches their arm' }, { a: 'Y:thighR', b: 'P:upperarmR', gap: 4, say: 'their arm straight between your knees, thumb up', show: true, view: [330, 50], dist: 170,
          solid: ['P:shR-elR', 'P:elR-hdR', 'P:hdR-hdR'], thru: ['Y:shR-elR', 'Y:elR-hdR', 'Y:hdR-hdR', 'Y:shL-elL', 'Y:elL-hdL', 'Y:hdL-hdL'] },
        { a: 'Y.handR', b: 'P.wristR', gap: 6, say: 'both hands on their wrist' }, { a: 'Y:shinL', b: 'P:head', gap: 8, say: 'your left leg over their head' }] }
  ] };

TECH['7.1-2'] = { relax: true, hold: 'needs a rebuild: partner must be pulled down to your chest, and the engine cannot yet place a knee exactly over your own ankle for the lock', n: 'Triangle choke from closed guard', cam: { az: 58, el: 28, dist: 300, at: [10, 42, 0], auto: true },
  s: ['Arms', 'Shoot', 'Angle', 'Lock', 'Finish'],
  steps: [
    { Y: guardY({ lh: { to: 'P.sleeveR' }, rh: { to: 'P.wristL' } }), P: guardP({ lh: { to: ['P.belt', [-6, 0, 0], 'L'], pole: ['out', 'down'] } }) },
    { Y: { at: [16, 30, 0], rf: { knee: ['P.shoulderL', [0, 14, 0]], to: ['P.nape', [12, -4, -6], 'L'] },
        lf: { to: ['P.armpitR', [8, -8, -10], 'L'], pole: ['fwd', 'out'] }, rh: { to: ['P.belt', [0, 6, 0]] } } },
    { Y: { at: [14, 26, -8], up: [-0.6, -0.2, 0.75], chest: { up: [-0.55, 0.15, 0.8] }, lh: { to: 'Y.shinR', pole: ['down', 'out'] },
        lf: { to: ['P.hipR', [0, 0, -4]], pole: ['fwd', 'out'] } } },
    { Y: { lf: { knee: ['Y.ankleR', [0, 4, 0]], to: ['P.backHi', [12, -18, -10], 'L'] } } },
    { Y: { at: [16, 32, -8], lh: { to: ['P.backHead', [0, 4, 0]], pole: ['up', 'out'] }, rh: { to: ['P.backHead', [4, 4, 0]], pole: ['up', 'out'] } },
      P: { at: [42, 36, 0], up: [-1, 0.6, 0] }, hl: ['rh', 'lh', 'rf', 'lf'] }
  ] };

TECH['7.1-3'] = { relax: true, hold: 'figure-four grip hidden behind the partner; leg must cross their lower back, body on an angle', n: 'Kimura from closed guard', cam: { az: 36, el: 32, dist: 300, at: [10, 38, -6], auto: true },
  s: ['Trigger', 'Grip', 'Sit up and lock', 'Fall', 'Finish'],
  steps: [
    { Y: guardY({ rh: { to: 'P.collarL' }, lh: { to: 'P.sleeveR' } }), P: guardP({ rh: { to: [6, 6, -36], pole: ['out', 'back'] } }) },
    { Y: { lh: { to: 'P.wristR' } } },
    { Y: { at: [6, 18, 4], up: [-0.45, 0.75, -0.45], fwd: [0.8, 0.5, 0], chest: null, head: 'up',
        rf: { to: [30, 7, 32], pole: ['fwd', 'out'] }, lf: { to: [30, 7, -26], pole: ['fwd', 'out'] },
        rh: { to: ['Y.wristL', [0, 0, 0]], elbow: ['P.shBackR', [0, 10, 0]] } } },
    { Y: { at: [8, 16, 12], up: [-1, 0.1, -0.4], fwd: '+y', head: ['up', 'fwd'],
        rf: { knee: [34, 62, 10], to: ['P.backHi', [0, -6, -20], 'L'] }, lf: { to: ['P.hipR', [0, 0, -6]], pole: ['fwd', 'out'] } },
      P: { rh: { to: [0, 34, -26], elbow: [24, 54, -26] } } },
    { P: { rh: { to: ['P.backHi', [10, 2, -24], 'L'], elbow: ['P.shoulderR', [4, -30, -10], 'L'] } }, hl: ['rh', 'lh'] }
  ] };

TECH['7.1-4'] = { relax: true, hold: 'steps 3-5 face the wrong way relative to the partner; finish needs re-posing', n: 'Omoplata from closed guard', cam: { az: 70, el: 36, dist: 320, at: [16, 32, -16], auto: true },
  s: ['Setup', 'Leg over', 'Turn', 'Flatten', 'Finish'],
  steps: [
    { Y: guardY({ lh: { to: 'P.sleeveR' } }), P: guardP({ rh: { to: [10, 6, -36], pole: ['out', 'back'] } }) },
    { Y: { at: [8, 16, 22], up: [-0.85, 0, -0.4], fwd: [0, 0.55, 0.85], chest: null, head: 'up',
        lf: { knee: ['P.shoulderR', [0, 18, -10], 'L'], to: ['P.shBackR', [6, -10, -10], 'L'] },
        rf: { to: ['P.hipL', [0, 0, 6]], pole: ['fwd', 'out'] } } },
    { P: { at: [46, 26, -6], up: [-1, 0.25, 0], fwd: [0, -1, 0], rh: { to: [-4, 10, -40], elbow: [8, 26, -34] }, lh: { to: [10, 6, 26] },
        rf: { knee: [36, 8, -24], to: [70, 6, -22], toe: '+x' }, lf: { knee: [36, 8, 12], to: [70, 6, 12], toe: '+x' } },
      Y: { at: [-14, 14, -40], up: [-0.6, 0.3, -0.75], fwd: [0.75, 0.5, -0.45], head: 'up',
        lf: { knee: [6, 24, -24], to: [22, 18, -2], toe: 'fwd' }, rf: { knee: [6, 34, -40], to: [20, 30, -20], toe: 'fwd' },
        lh: { to: ['P.sleeveR', [0, 0, 0]] }, rh: { to: [-36, 6, -60] } } },
    { P: { at: [50, 15, -8], up: '-x', fwd: '-y', head: ['up', 'fwd'], rh: { to: [-14, 22, -50], elbow: [-2, 22, -34] }, lh: { to: [-18, 6, 22] },
        rf: { to: [96, 7, -18], pole: 'back', toe: 'back' }, lf: { to: [96, 7, 6], pole: 'back', toe: 'back' } },
      Y: { at: [-12, 17, -56], up: [0.2, 1, 0], fwd: '+x', head: ['up', 'fwd'],
        rf: { knee: [8, 30, -36], to: [30, 22, -20], toe: 'fwd' }, lf: { knee: [10, 22, -54], to: [30, 9, -46], toe: 'fwd' },
        rh: { to: ['P.hipL', [0, 8, 0]] }, lh: { to: [-40, 6, -72] } } },
    { Y: { at: [-8, 14, -54], up: [0.7, 1, 0.25], lh: { to: ['P.backLo', [0, 10, 0]] } }, hl: ['rh', 'rf', 'lf'] }
  ] };

// ---------- In-between poses for Play ----------
// Found by docs/animation-audit/via-search.js so that neither body passes through the other (or itself) between steps.
// Re-run the search for a step if it, or the step before it, is re-posed; tween-check.js reports when that is needed.
TECH['4.1-0'].steps[2].via = {Y: {reset: 1, at: [-24.7, 71.4, 5.9], up: [-0.47, 0.89, 0.04], fwd: [0.91, 0.52, 0.06], chest: {up: [-0.47, 0.89, 0.04], fwd: [0.91, 0.52, 0.06]}, head: [-0.12, 0.99, -0.02], rh: {to: [6.9, 125.8, 7.5], elbow: [-19, 107.2, 18.2]}, rf: {to: [-16.4, 6.3, 21.1], knee: [10, 39.6, 35.9], toe: [0.97, -0.03, -0.24]}, lh: {to: [13.5, 98.7, -18.6], elbow: [-14.5, 94.3, -24.3]}, lf: {to: [20.2, 82.9, -9.1], knee: [22.6, 51.8, -22.6], toe: [-0.49, 0.87, -0.04]}}, P: {reset: 1, at: [32.5, 84.6, 0.55], up: [-0.31, 0.93, 0.01], fwd: [-0.94, -0.31, 0], chest: {up: [-0.31, 0.93, 0.01], fwd: [-0.94, -0.31, 0]}, head: [-0.31, 0.95, 0], rh: {to: [5, 93.3, -15.4], elbow: [29.3, 105.4, -33]}, rf: {to: [39.1, 6.2, -16.1], knee: [15.5, 42.2, -24.3], toe: [-1, -0.06, 0]}, lh: {to: [5.5, 92.3, 16.3], elbow: [30.3, 105.9, 32.3]}, lf: {to: [35.7, 6.4, 15.9], knee: [9.4, 41.9, 18.1], toe: [-1, -0.03, 0]}}}; // your left foot stays on their hip while you sit
TECH['4.1-0'].steps[3].via = [{Y: {reset: 1, at: [-11.4, 18.4, 14.8], up: [-0.88, 0.41, -0.24], fwd: [0.47, 0.7, -0.54], chest: {up: [-0.77, 0.61, -0.22], fwd: [0.62, 0.6, -0.51]}, head: [-0.13, 0.99, -0.01], face: [0.99, 0.14, 0.06], rh: {to: [7.9, 78.3, 11.1], elbow: [-19.9, 64, 18.7]}, rf: {to: [31.8, 17.3, 22.6], knee: [15.8, 52.6, 45.5], toe: [0.68, 0.75, 0.04]}, lh: {to: [-6, 65.2, -14.3], elbow: [-25.2, 39.7, -20.6]}, lf: {to: [-18, 89.2, -39], knee: [-9.9, 50.7, -17.1], toe: [-0.75, 0.65, 0.14]}}, P: {reset: 1, at: [31.7, 67.1, 1.7], up: [-0.34, 0.94, 0.05], fwd: [-0.94, -0.34, -0.01], chest: {up: [-0.34, 0.94, 0.05], fwd: [-0.94, -0.34, -0.01]}, head: [-0.43, 0.9, 0], face: [-0.9, -0.43, 0.02], rh: {to: [-3.5, 54.9, -22.5], elbow: [8.4, 83.7, -16.4]}, rf: {to: [50.5, 5.9, -16.1], knee: [11.4, 28.2, -16.8], toe: [-0.5, 0.86, -0.06]}, lh: {to: [9.1, 63, 15.9], elbow: [29.6, 85.1, 26]}, lf: {to: [49.8, 5.9, 11.9], knee: [10.7, 27.3, 18], toe: [-0.5, 0.86, -0.1]}}}, {Y: {reset: 1, at: [8.9, 25.6, 0.52], up: [-0.99, 0.11, -0.04], fwd: [0.11, 0.99, -0.01], chest: {up: [-0.87, 0.49, -0.04], fwd: [0.49, 0.87, 0]}, head: [-0.15, 0.99, 0], face: [0.99, 0.15, 0.03], rh: {to: [16.3, 67.2, 9.2], elbow: [-13.7, 60.8, 20.1]}, rf: {to: [53.3, 34.8, 7.7], knee: [28.7, 52.6, 40.3], toe: [0.78, 0.04, -0.62]}, lh: {to: [22.2, 60.9, -18.5], elbow: [-6.5, 48.1, -24.1]}, lf: {to: [45, 77.9, -48.9], knee: [6.1, 56.5, -40.7], toe: [-0.39, 0.83, 0.36]}}, P: {reset: 1, at: [38, 52.8, -0.8], up: [-0.24, 0.97, 0.03], fwd: [-0.97, -0.24, 0.02], chest: {up: [-0.24, 0.97, 0.03], fwd: [-0.97, -0.24, 0.02]}, head: [-0.26, 0.97, 0], face: [-0.97, -0.26, 0.01], rh: {to: [14.4, 58, -16.2], elbow: [41.1, 74.4, -23]}, rf: {to: [60.9, 5.9, -14.3], knee: [16.7, 13.9, -17.8], toe: [0.53, 0.85, -0.07]}, lh: {to: [16.2, 56.7, 14.6], elbow: [41.5, 73.2, 25.8]}, lf: {to: [61.8, 5.8, 13.7], knee: [17.7, 13.5, 17.8], toe: [0.46, 0.9, -0.01]}}}]; // your left leg comes off the hip, swings wide and wraps behind them
TECH['4.2-1'].steps[2].via = {Y: {reset: 1, at: [4.5, 22.2, 1.57], up: [-0.42, 0.89, -0.22], fwd: [0.89, 0.43, -0.1], chest: {up: [-0.42, 0.89, -0.22], fwd: [0.89, 0.43, -0.1]}, head: [-0.44, 0.86, -0.26], rh: {to: [39.7, 58.5, 15.3], elbow: [8.6, 65.5, 19]}, rf: {to: [26, 7, 34], knee: [27.6, 51.7, 37.4], toe: [0.98, -0.02, -0.18]}, lh: {to: [-34, 6.1, -26], elbow: [-32.3, 35, -39.8]}, lf: {to: [24, 7, -24], knee: [19.7, 49.4, -38.4], toe: [1, 0.1, 0.01]}}, P: {reset: 1, at: [37.7, 35.5, -10.9], up: [-0.16, 0.99, 0], fwd: [-0.99, -0.16, 0], chest: {up: [-0.16, 0.99, 0], fwd: [-0.99, -0.16, 0]}, head: [-0.16, 0.99, 0], rh: {to: [23.3, 29.7, -14.9], elbow: [40.1, 55, -24.8]}, rf: {to: [47.8, 6.4, -14.5], knee: [2.9, 8, -15.9], toe: [1, 0, 0]}, lh: {to: [23.5, 36.6, 15.7], elbow: [46.6, 58, 9.5]}, lf: {to: [56.2, 6.1, 14.9], knee: [12.1, 8, 23.9], toe: [1, 0, 0]}}}; // your arm goes over theirs, not through it
TECH['4.2-1'].steps[3].via = {Y: {reset: 1, at: [13, 27, 4.3], up: [-0.31, 0.98, -0.27], fwd: [0.9, 0.12, -0.21], chest: {up: [-0.31, 0.98, -0.27], fwd: [0.9, 0.12, -0.21]}, head: [-0.28, 0.93, -0.25], rh: {to: [46.6, 57.3, 27], elbow: [32.7, 75.2, 19.1]}, rf: {to: [26, 6.9, 34], knee: [46, 48.4, 40], toe: [0.73, 0.54, -0.3]}, lh: {to: [-18.9, 6.8, -27.6], elbow: [-12.5, 35.9, -21.9]}, lf: {to: [24, 8, -24], knee: [38, 52, -31.9], toe: [0.57, 0.71, -0.04]}}, P: {reset: 1, at: [40, 33.9, 3.1], up: [0.13, 0.95, 0.29], fwd: [-1.03, 0.07, 0.05], chest: {up: [0.13, 0.95, 0.29], fwd: [-1.03, 0.07, 0.05]}, head: [0.07, 0.95, 0.29], rh: {to: [33.5, 39, -10.9], elbow: [51.8, 56.5, -11.4]}, rf: {to: [55.6, 6.5, -13.4], knee: [10.8, 7.7, -13.6], toe: [1.05, -0.09, -0.05]}, lh: {to: [19.1, 38.9, 5.6], elbow: [47.1, 47.1, 22.5]}, lf: {to: [50.8, 6.7, 15.4], knee: [7.2, 6.7, 22.7], toe: [1, 0.01, -0.05]}}}; // your right knee stays clear of their trapped arm
TECH['4.2-1'].steps[4].via = [{Y: {reset: 1, at: [36.4, 51.7, 1.9], up: [-0.02, 0.94, 0.34], fwd: [0.96, -0.08, 0.28], chest: {up: [-0.02, 0.94, 0.34], fwd: [0.96, -0.08, 0.28]}, head: [0, 1, -0.06], rh: {to: [37.1, 32.7, 53.5], elbow: [30.2, 61.7, 46.1]}, rf: {to: [5.2, 6, 31.1], knee: [31.3, 34.6, 53.7], toe: [-0.42, 0.79, -0.4]}, lh: {to: [30.2, 43.5, -8.4], elbow: [30.7, 75.1, -2.7]}, lf: {to: [32.5, 12, -9.7], knee: [70.3, 27.7, 9.5], toe: [-0.45, 0.87, -0.21]}}, P: {reset: 1, at: [36.7, 29.2, 23.3], up: [0.45, 0.48, 0.76], fwd: [-0.73, 0.67, 0], chest: {up: [0.45, 0.48, 0.76], fwd: [-0.73, 0.67, 0]}, head: [0.2, 0.65, 0.73], rh: {to: [49.8, 33.6, 12.7], elbow: [70.5, 57.4, 17.7]}, rf: {to: [60.5, 7, -26], knee: [17.4, 15.1, -16.5], toe: [0.69, 0.47, 0.64]}, lh: {to: [25.1, 54.5, 41.5], elbow: [20.6, 32.7, 64.4]}, lf: {to: [28.7, 7.1, -3.5], knee: [-10.4, 16.5, 15.1], toe: [0.66, 0.43, 0.64]}}}, {Y: {reset: 1, at: [25.3, 33.9, 37.4], up: [0.05, 0.99, 0.11], fwd: [0.54, -0.12, 0.84], chest: {up: [0.05, 0.99, 0.11], fwd: [0.54, -0.12, 0.84]}, head: [0.06, 0.99, 0.16], rh: {to: [22.4, 24.8, 75.5], elbow: [13.7, 52.4, 63.7]}, rf: {to: [2.8, 6, 36.2], knee: [14, 8, 80], toe: [-0.45, 0.74, -0.48]}, lh: {to: [49.5, 30.5, 29.4], elbow: [51, 58.5, 15]}, lf: {to: [48.6, 6.1, 13.7], knee: [65.8, 13.1, 55.6], toe: [-0.47, 0.67, -0.62]}}, P: {reset: 1, at: [31.3, 17.3, 30.5], up: [0.28, 0.21, 0.94], fwd: [-0.4, 0.91, -0.09], chest: {up: [0.28, 0.21, 0.94], fwd: [-0.4, 0.91, -0.09]}, head: [0.04, 0.64, 0.77], rh: {to: [57.1, 26.3, 55], elbow: [85.3, 41.6, 53.2]}, rf: {to: [54.8, 7.5, -37.9], knee: [21.4, 25.3, -13.6], toe: [0.08, 0.83, 0.55]}, lh: {to: [26.3, 36.5, 74.8], elbow: [-1.8, 23, 82]}, lf: {to: [17.7, 7.9, -28.7], knee: [-11.2, 17.9, 4.4], toe: [-0.09, 0.64, 0.72]}}}]; // they tip onto their side first, then you follow on top
TECH['4.2-2'].steps[1].via = {Y: {reset: 1, at: [15.3, 26.5, -2.5], up: [-0.9, -0.19, 0.36], fwd: [-0.2, 0.97, -0.03], chest: {up: [-0.87, 0.29, 0.36], fwd: [0.25, 0.95, -0.18]}, head: [-0.32, 0.94, 0.13], rh: {to: [20.1, 21.3, 26.8], elbow: [1.16, 22.2, 52.2]}, rf: {to: [55.8, 54.6, -5.2], knee: [23.4, 70, 18], toe: [-0.03, 0.96, 0.2]}, lh: {to: [-12.6, 30.8, -13.5], elbow: [-30.8, 6.6, -22.6]}, lf: {to: [57.1, 44, -16.8], knee: [20.4, 58.1, -40.6], toe: [0.29, 0.83, 0.33]}}, P: {reset: 1, at: [44.5, 41.6, -0.79], up: [-0.6, 0.8, 0], fwd: [-0.8, -0.6, -0.02], chest: {up: [-0.6, 0.8, 0], fwd: [-0.8, -0.6, -0.02]}, head: [-0.6, 0.8, 0], rh: {to: [-13.1, 26.9, -11.6], elbow: [3.5, 52.1, -22.1]}, rf: {to: [60.2, 6, -14], knee: [15.4, 8, -18.8], toe: [1, -0.01, -0.02]}, lh: {to: [-1.9, 26.7, 22.5], elbow: [12.1, 53.5, 33.8]}, lf: {to: [60, 6, 14], knee: [15.2, 8, 18.8], toe: [1, 0, 0]}}}; // your right leg slides up their side
TECH['4.1-0'].steps[4].via = {Y: {reset: 1, at: [20.8, 28.4, -0.99], up: [-1.02, -0.3, -0.02], fwd: [-0.32, 1, 0], chest: {up: [-1.03, 0.29, -0.02], fwd: [0.28, 1, 0]}, head: [-0.17, 0.99, 0], rh: {to: [11.7, 74.5, 6.4], elbow: [3.3, 37.8, 23.2]}, rf: {to: [59, 52.9, -7.9], knee: [39.5, 61.2, 31.9], toe: [-0.45, 1.12, -0.35]}, lh: {to: [16.2, 34.4, -27.1], elbow: [-4.2, 17.1, -33.6]}, lf: {to: [58.9, 49.3, 8.9], knee: [38.7, 60.4, -33.2], toe: [-0.19, 0.98, 0.32]}}, P: {reset: 1, at: [45, 42, 0.25], up: [-0.47, 0.86, 0], fwd: [-0.88, -0.47, 0.01], chest: {up: [-0.47, 0.86, 0], fwd: [-0.88, -0.47, 0.01]}, head: [-0.47, 0.88, 0], rh: {to: [8.2, 28.7, -26.5], elbow: [25.2, 55.1, -24.6]}, rf: {to: [63.3, 5.8, -12.7], knee: [19, 7.8, -20.3], toe: [1, 0.03, 0]}, lh: {to: [6.6, 28.8, 24.9], elbow: [25.1, 54.9, 24.3]}, lf: {to: [63, 5.8, 14.3], knee: [18.2, 7.9, 19.9], toe: [1, 0, 0]}}}; // your left arm stays beside your thigh as you pull them down
TECH['4.2-1'].steps[1].via = [{Y: {reset: 1, at: [8.5, 22.7, 0.62], up: [-1, 0.07, -0.07], fwd: [0.07, 1, -0.06], chest: {up: [-0.89, 0.46, -0.07], fwd: [0.46, 0.88, -0.04]}, head: [-0.29, 0.95, -0.08], rh: {to: [19.4, 48.2, 14.7], elbow: [-7.9, 33.7, 23.1]}, rf: {to: [60.4, 37.4, 8.4], knee: [31.7, 50.5, 37.6], toe: [0.32, 0.91, -0.21]}, lh: {to: [8.8, 38.3, -49.5], elbow: [-12.7, 34, -46]}, lf: {to: [65, 27.8, -3.3], knee: [34, 46.8, -36.7], toe: [0.27, 0.95, 0.16]}}, P: {reset: 1, at: [42.9, 42.7, -2.8], up: [-0.07, 1, 0], fwd: [-1, -0.07, -0.01], chest: {up: [-0.07, 1, 0], fwd: [-1, -0.07, -0.01]}, head: [-0.07, 1, 0], rh: {to: [14.7, 39.7, -16.3], elbow: [38.7, 60.7, -19.6]}, rf: {to: [59.6, 5.9, -13.8], knee: [14.7, 8.1, -17.1], toe: [1, 0, 0]}, lh: {to: [15.2, 42.1, 14.9], elbow: [40.2, 60.3, 15.4]}, lf: {to: [62, 5.9, 13.8], knee: [16.9, 8.3, 19.3], toe: [0.97, 0.01, -0.05]}}}, {Y: {reset: 1, at: [3.5, 20.3, 1.06], up: [-0.86, 0.49, -0.17], fwd: [0.51, 0.86, -0.03], chest: {up: [-0.74, 0.66, -0.17], fwd: [0.68, 0.74, -0.01]}, head: [-0.39, 0.91, -0.16], rh: {to: [20.1, 45.4, 14.4], elbow: [-11.8, 38.9, 22.4]}, rf: {to: [47.7, 14.4, 23.3], knee: [22.7, 48.5, 41.2], toe: [0.72, 0.64, -0.19]}, lh: {to: [-15.5, 24.6, -54.9], elbow: [-24, 34, -48]}, lf: {to: [45.9, 15.3, -16.7], knee: [21.9, 43.3, -41.3], toe: [0.63, 0.74, 0.1]}}, P: {reset: 1, at: [40.2, 41.3, -7], up: [-0.07, 1, 0], fwd: [-1, -0.07, 0], chest: {up: [-0.07, 1, 0], fwd: [-1, -0.07, 0]}, head: [-0.07, 1, 0], rh: {to: [14.8, 34.8, -16.2], elbow: [33.2, 59.7, -21.7]}, rf: {to: [55, 6, -14.2], knee: [10.2, 7.9, -16.6], toe: [1, 0.05, 0]}, lh: {to: [13.5, 38.8, 15.2], elbow: [38.1, 59.3, 13]}, lf: {to: [60.4, 5.9, 14], knee: [15.9, 8, 20.5], toe: [0.99, 0.03, 0]}}}]; // your left hand goes around your thigh to the mat
TECH['7.1-1'].steps[1].via = [{Y: {reset: 1, at: [12.4, 25.9, 1.3], up: [-0.96, -0.29, 0.01], fwd: [-0.29, 0.95, -0.11], chest: {up: [-0.96, -0.29, 0.01], fwd: [-0.29, 0.95, -0.11]}, head: [-0.69, 0.72, -0.09], face: [0.73, 0.69, -0.06], rh: {to: [-10.4, 43.4, -1.23], elbow: [-4.4, 18.6, 18.1]}, rf: {to: [55.6, 58.2, -9], knee: [34.6, 60.8, 30.7], toe: [-0.19, 0.96, -0.2]}, lh: {to: [11.3, 51, -17.9], elbow: [-8, 25.7, -21.3]}, lf: {to: [54.1, 48.6, -29.4], knee: [11.1, 58.6, -38.3], toe: [0.33, 0.56, -0.76]}}, P: {reset: 1, at: [44, 42, -0.23], up: [-0.6, 0.8, 0.01], fwd: [-0.8, -0.6, 0], chest: {up: [-0.6, 0.8, 0.01], fwd: [-0.8, -0.6, 0]}, head: [-0.6, 0.8, 0.01], face: [-0.8, -0.6, 0], rh: {to: [-13.9, 42.9, 0], elbow: [11.6, 50.8, -17.7]}, rf: {to: [60.5, 6, -13.9], knee: [15.8, 8, -18.7], toe: [1, 0, 0]}, lh: {to: [-9.1, 26.4, 19], elbow: [6.9, 52.7, 27.7]}, lf: {to: [60.6, 6, 14], knee: [15.9, 8, 18.6], toe: [1, 0, 0]}}}, {Y: {reset: 1, at: [16.2, 32, 0.21], up: [-0.89, -0.45, -0.05], fwd: [-0.45, 0.89, 0], chest: {up: [-0.91, -0.42, -0.05], fwd: [-0.42, 0.91, 0]}, head: [-0.78, 0.62, -0.02], face: [0.62, 0.78, 0.04], rh: {to: [-12.9, 42.5, -2.5], elbow: [0.26, 21.3, 17.5]}, rf: {to: [55.6, 58.2, -9], knee: [36.9, 65.5, 31.3], toe: [-0.24, 0.91, -0.34]}, lh: {to: [8.7, 52.2, -16.1], elbow: [0.72, 23.4, -27.5]}, lf: {to: [43.5, 42.3, -38.2], knee: [2, 59, -42.8], toe: [-0.04, 0.05, -1]}}, P: {reset: 1, at: [44, 42, -0.21], up: [-0.6, 0.8, 0.01], fwd: [-0.8, -0.6, 0], chest: {up: [-0.6, 0.8, 0.01], fwd: [-0.8, -0.6, 0]}, head: [-0.6, 0.8, 0.01], face: [-0.8, -0.6, 0], rh: {to: [-16.2, 41.1, 0.73], elbow: [8.8, 51.3, -16.4]}, rf: {to: [60.5, 6, -14], knee: [15.8, 8, -18.7], toe: [1, 0, 0]}, lh: {to: [-7.8, 28, 19], elbow: [8.7, 53.1, 30.1]}, lf: {to: [60.5, 6, 13.9], knee: [16, 8, 18.6], toe: [1, 0, 0]}}}]; // your left foot comes around their side to the hip
TECH['7.1-1'].steps[3].via = {Y: {reset: 1, at: [0.06, 27.2, -24], up: [-0.03, -0.13, 0.99], fwd: [-0.07, 0.99, 0.14], chest: {up: [-0.03, -0.13, 0.99], fwd: [-0.07, 0.99, 0.14]}, head: [-0.04, 0.62, 0.79], rh: {to: [3.9, 33.7, 25.4], elbow: [13.3, 28.7, -4.8]}, rf: {to: [14, 47.8, 32.8], knee: [11.8, 70.2, -6.9], toe: [0.02, -0.02, 0.98]}, lh: {to: [3, 56.2, 9.7], elbow: [-28.3, 49.9, 11]}, lf: {to: [-24, 95.5, 27], knee: [-19.9, 71, -12.3], toe: [0.01, 0.01, 1.04]}}, P: {reset: 1, at: [48, 36, 0], up: [-0.97, 0.24, 0], fwd: [-0.25, -0.97, 0], chest: {up: [-0.97, 0.24, 0], fwd: [-0.25, -0.97, 0]}, head: [-0.97, 0.24, 0], rh: {to: [4, 30, 28], elbow: [3, 56.2, 9.8]}, rf: {to: [60.2, 6.2, -15.4], knee: [16.5, 8, -25.8], toe: [1, 0.02, 0]}, lh: {to: [38, 6, 32], elbow: [23.2, 34.1, 34.8]}, lf: {to: [62.2, 6.2, 15.5], knee: [20.2, 8, 31.6], toe: [1.01, 0, -0.01]}}}; // your left leg lifts over both of you before it comes down past their head
})();
