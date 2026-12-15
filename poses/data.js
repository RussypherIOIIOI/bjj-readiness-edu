// Technique poses. Y = you (blue), P = partner (white). Units cm, mat at y=0.
var TECH = {};
(function () {
// ---------- base positions ----------
// Closed guard: your back flat on the mat, head toward -x. Partner kneeling between your legs, sitting on
// their heels with their knees wide around your hips, facing -x.
// Your right is +z, their right is -z.
function guardY(o) {
  return Object.assign({ reset: 1, at: [20, 14, 0], up: [-1, -0.02, 0], fwd: '+y', chest: { up: [-1, 0, 0] }, head: ['up', 'fwd'],
    rf: { to: ['P.backLo', [4, 4, -10]], pole: ['fwd', 'out', 'out'] }, lf: { to: ['P.backLo', [8, -6, 10]], pole: ['fwd', 'out', 'out'] },
    rh: { to: 'P.collarR' }, lh: { to: 'P.sleeveR' } }, o || {});
}
function guardP(o) {
  return Object.assign({ reset: 1, at: [43, 29, 0], up: [-0.75, 1, 0], fwd: '-x',
    rf: { knee: [10, 8, -34], to: [54, 6, -18], toe: '+x' }, lf: { knee: [10, 8, 34], to: [54, 6, 18], toe: '+x' },
    rh: { to: ['Y.ribsL', [0, 8, -2]], pole: ['down', 'out', 'out'] }, lh: { to: ['Y.ribsR', [0, 8, 2]], pole: ['down', 'out', 'out'] } }, o || {});
}
// Partner postured up in your guard: hands on your hips, back straight.
function postureP(o) {
  return guardP(Object.assign({ at: [44, 29, 0], up: [-0.12, 1, 0], rh: { to: ['Y.hipFrontL', [6, 8, -4]], pole: ['down', 'back'] }, lh: { to: ['Y.hipFrontR', [6, 8, 4]], pole: ['down', 'back'] } }, o || {}));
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
TECH['4.1-0'] = { relax: true, publish: true, n: 'Pulling to the closed guard using the foot on the hip', cam: { az: 180, el: 18, dist: 430, at: [0, 70, 0], norot: true },
  s: ['Grips', 'Foot on the hip', 'Sit', 'Close', 'Break'],
  steps: [
    { P: { reset: 1, at: [34, 96, 0], up: '+y', fwd: '-x', rf: { to: [36, 6, -16] }, lf: { to: [30, 6, 16] },
        rh: { to: ['P.nb', [16, -34, 20], 'L'] }, lh: { to: ['P.nb', [-16, -34, 20], 'L'] } },
      Y: { reset: 1, at: [-34, 96, 0], up: '+y', fwd: '+x', rf: { to: [-30, 6, 16] }, lf: { to: [-38, 6, -16] },
        rh: { to: 'P.collarL', pole: ['down', 'out'] }, lh: { to: 'P.sleeveR', pole: ['down', 'out'] } },
      hl: ['rh', 'lh'], cam: { az: 180, el: 18, dist: 430, at: [0, 70, 0], norot: true, inset: true } },
    { Y: { at: [-36, 92, 2], up: [-0.12, 1, 0], lf: { to: 'P.hipFrontR', pole: ['fwd', 'out'], toe: 'up' } }, hl: ['lf'] },
    { touch: [{ a: 'Y:hips', b: 'mat', gap: 3, say: 'your hips on the mat' }, { a: 'Y.heelR', b: 'Y:hips', gap: 12, say: 'your hips close to your right heel', show: true, view: [325, 25], dist: 150, thru: ['P:hipL-knL', 'P:knL-anL'] }], cam: { az: 180, el: 18, dist: 360, at: [44, 58, 0], fixed: true, norot: true, insetLeft: true }, Y: { at: [-12, 13, 6], up: [-1, 0.7, 0], head: ['up', 'fwd'], rf: { to: [10, 7, 26], pole: ['fwd', 'out'], toe: '+x' }, lf: { to: 'P.hipFrontR', pole: ['-x', '-z', '-z'], toe: 'up' } },
      P: { at: [28, 70, 0], up: [-0.75, 1, 0], rf: { knee: [12, 30, -18], to: [40, 6, -16], toe: '-x' }, lf: { knee: [12, 30, 18], to: [40, 6, 16], toe: '-x' } }, hl: ['rh', 'lh'] },
    { Y: guardY({ rh: { to: 'P.collarL' }, lh: { to: 'P.sleeveR' } }), P: postureP({ up: [-0.6, 1, 0] }), hl: ['rf', 'lf'], relax: { wD: 0.15 },
      touch: [{ a: 'Y.handR', b: 'P.collarL', gap: 6, say: 'your right hand still on the collar' }, { a: 'Y:shinR', b: 'Y:shinL', gap: 2, pen: 20, say: 'your ankles crossed behind their back', show: true, view: [90, 22], dist: 110 }], cam: { az: 180, el: 18, dist: 320, at: [52, 36, 0], fixed: true, norot: true, insetLeft: true } },
    { P: guardP({ at: [42, 33, 0], up: [-1, 0.25, 0], rh: { to: [-34, 6, -38], pole: ['out', 'back'] }, lh: { to: [-34, 6, 38], pole: ['out', 'back'] } }), Y: guardY({ rh: { to: 'P.collarL' } }), hl: ['rf', 'lf', 'rh'], cam: { az: 180, el: 18, dist: 430, at: [0, 70, 0], norot: true } }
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
        rf: { to: [30, 7, 50], pole: ['fwd', 'out'] }, lf: { to: [28, 7, -46], pole: ['fwd', 'out'] },
        lh: { to: [-34, 6, -26], pole: ['back', 'out'] } },
      touch: [{ a: 'Y:handL', b: 'mat', gap: 2, say: 'your left hand posted on the mat' }] },
    { relax: { wD: 0.1 }, Y: { rh: { to: ['P.tricepL', [-9, -4, -6], 'L'], elbow: ['P.shoulderL', [0, 14, -4], 'L'] } }, P: { up: [-0.3, 1, 0] }, hl: ['rh'], cam: { az: 10, el: 12, dist: 260, at: [22, 52, 12], norot: true },
      touch: [{ a: 'Y:hips', b: 'mat', gap: 5, say: 'your hips on the mat' }, { a: 'Y.elbowR', b: 'P.shoulderL', gap: 8, side: ['W', '+y'], cos: 0.4, say: 'your right elbow over their left shoulder' },
        { a: 'Y:forearmR', b: 'P:upperarmL', gap: 3, say: 'your right arm clamps their arm above the elbow' }] },
    { Y: { at: [24, 46, 10], up: [0.15, 1, 0.1], lh: { to: [-2, 6, -28], pole: ['back', 'out'] }, rf: { to: [30, 7, 50], pole: ['fwd', 'out'], toe: '+x' }, lf: { to: [28, 7, -46], pole: ['fwd', 'out'], toe: '+x' } }, P: { at: [54, 42, 24], up: [0.6, 1, 0.9], lh: { to: ['Y.ribsR', [8, 2, -8]], pole: ['down', 'out'] } }, hl: [], cam: { az: 300, el: 24, dist: 300, at: [28, 40, 10], norot: true },
      touch: [{ a: 'Y:hips', b: 'P:hips', gap: 3, say: 'your hips drive into theirs' }, { a: 'Y:forearmR', b: 'P:upperarmL', gap: 3, say: 'their left arm still clamped under your right arm' }, { a: 'P:forearmL', b: 'Y:torso', gap: 4, say: 'their left arm pinned to your side' }] },
    { P: sweptP(1, { rh: { to: [44, 8, 108], pole: 'out' }, lh: { to: [8, 8, 108], pole: 'out' } }), Y: mountY(1), cam: { az: 270, el: 35, dist: 300, at: [26, 24, 50], norot: true }, hl: [] }
  ] };

TECH['4.2-2'] = { relax: true, publish: true, n: 'Pendulum sweep', cam: { az: 320, el: 40, dist: 300, at: [39, 28, 24], keepAt: true, norot: true },
  s: ['Grips', 'Open', 'Swing', 'Kick', 'Mount'],
  steps: [
    { Y: guardY({ lh: { to: 'P.wristR' }, rh: { to: ['P.kneeL', [6, 10, 6]], pole: ['down', 'out'] } }), P: guardP(), hl: ['rh', 'lh'],
      touch: [{ a: 'Y.handL', b: 'P:forearmR', gap: 4, say: 'your left hand on their right sleeve' }, { a: 'Y:handR', b: 'P:thighL', gap: 3, ring: 0.5, say: 'your right hand under their left knee', show: true, view: [10, 15] }] },
    { Y: { at: [14, 22, -6], up: [-0.75, -0.1, 0.65], chest: { up: [-0.7, 0.25, 0.65] }, head: ['up', 'fwd'],
        lf: { to: [44, 34, -40], pole: ['fwd', 'out'] }, rf: { knee: ['P.ribsL', [0, 4, 10]], to: ['P.hipL', [0, 0, 6]] } }, hl: ['rh'],
      cam: { az: 320, el: 55, dist: 320, at: [14, 26, 0], norot: true } },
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
    { lift: { Y: 'hips' }, Y: { at: [16, 38, 0], up: [-0.82, -0.57, 0], chest: { up: [-0.88, -0.47, 0] }, lf: { to: ['P.hipR', [0, 0, -2]], pole: ['fwd', 'out'], toe: 'out' } }, hl: ['lf'],
      touch: [{ a: 'Y:footL', b: 'P:hips', gap: 4, say: 'your left foot on their right hip' },
        { a: 'Y:hips', b: 'mat', gap: 40, say: 'your hips lifted off the mat', show: true, xray: 'all', view: [200, 2], dist: 170 }], cam: { az: 205, el: 6, dist: 270, at: [10, 34, -4], norot: true } },
    // Pivot: hips swing under their right shoulder, head toward their left knee (+z), right leg high across their back
    { lift: { Y: 'hips' }, cut: 'the hips pass under them while the wrapped right leg crosses their body; no blend avoids passing through them',
      Y: { reset: 1, at: [-2, 28, -24], up: [-0.05, -0.25, 0.97], fwd: [0, 0.97, 0.25], head: ['up', 'fwd'],
        rh: { to: 'P.wristR', pole: 'down' }, lh: { to: 'P.elbowR', pole: 'out' },
        rf: { knee: [12, 72, -6], to: [14, 48, 32], toe: '+z', exact: true },
        lf: { knee: [22, 40, -36], to: ['P.hipR', [0, 0, -4]], toe: 'out' } },
      P: { at: [48, 36, 0], up: [-1, 0.25, 0], rf: { knee: [28, 8, -20], to: [66, 6, -14], toe: '+x' }, lf: { knee: [30, 8, 24], to: [66, 6, 14], toe: '+x' }, rh: { to: [4, 30, 28], pole: '+y' }, lh: { to: [38, 6, 32], pole: ['out', 'back'] } }, hl: ['rf'], relax: { lock: ['Y', 'P'] }, cam: { az: 345, el: 35, dist: 240, at: [4, 36, 0], norot: true },
      touch: [{ a: 'Y:shinR', b: 'P:chest', gap: 6, side: ['PL', 'back'], say: 'your right leg high across their back' }, { a: 'Y:footL', b: 'P:hips', gap: 5, say: 'your left foot still on their hip' }], },
    // Leg over the head: left knee over their head, shin down in front of the face, heel to the mat
    { lift: { Y: 'hips' }, Y: { lf: { knee: [-28, 69, -9], to: [-49, 36, 15], toe: '+z', exact: true } }, P: { at: [48, 36, 0], up: [-1, 0.3, 0], rh: { to: [2, 31, 28], pole: '+y' } }, hl: ['lf'], relax: { lock: ['Y', 'P'] }, cam: { az: 345, el: 18, dist: 230, at: [0, 34, 0], norot: true },
      touch: [{ a: 'Y:shinL', b: 'P:head', gap: 8, side: ['PL', 'up'], say: 'your left leg over their head' }, { a: 'Y:shinR', b: 'P:chest', gap: 6, side: ['PL', 'back'], say: 'your right leg across their back' }] },
    // Finish: knees pinched around their arm, hips up into their shoulder, their thumb up
    { lift: { Y: 'hips' }, textOnly: 'review round 6 (2026-12-11): the arm straight between pinched knees and the thumb up read in the close-up, but the hips raised off the mat cannot be shown in the same frame (one close-up per step; every main view hides the gap under the pelvis)',
      Y: { reset: 1, at: [0, 35, -32], up: [-0.12, -0.38, 0.92], fwd: [0, 0.92, 0.38], head: ['up', 'fwd'],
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
TECH['4.1-0'].steps[2].via = {Y: {reset: 1, at: [-21.6, 52.2, 4.6], up: [-0.51, 0.91, -0.02], fwd: [0.88, 0.48, 0.03], chest: {up: [-0.51, 0.91, -0.02], fwd: [0.88, 0.48, 0.03]}, head: [-0.11, 0.99, 0], face: [0.99, 0.11, 0.02], rh: {to: [0.5, 125.9, 9.2], elbow: [-16.5, 107.9, 19.3]}, rf: {to: [-10.1, 6.5, 21], knee: [15.3, 39.9, 37.9], toe: [0.94, -0.13, 0.03]}, lh: {to: [11.2, 97.3, -20], elbow: [-15, 91.7, -23.8]}, lf: {to: [16.1, 81.3, -11.5], knee: [-8.7, 72.4, -45], toe: [-0.51, 0.9, -0.03]}}, P: {reset: 1, at: [27.8, 83.5, 0.9], up: [-0.34, 0.94, 0], fwd: [-0.94, -0.35, 0.01], chest: {up: [-0.34, 0.94, 0], fwd: [-0.94, -0.35, 0.01]}, head: [-0.35, 0.94, 0], face: [-0.94, -0.35, 0], rh: {to: [2.3, 92.6, -15.2], elbow: [26, 106.1, -31.8]}, rf: {to: [38, 6.2, -16], knee: [10.7, 42, -19.3], toe: [-1, -0.08, -0.01]}, lh: {to: [2.3, 92.6, 16.7], elbow: [26.5, 106.2, 33.1]}, lf: {to: [35, 6.2, 15.7], knee: [8.7, 42.7, 18.2], toe: [-1, -0.03, 0]}}}; // your left foot stays on their hip, your right hand on the collar, while you sit
TECH['4.1-0'].steps[3].via = [{Y: {reset: 1, at: [-6.6, 12.8, 0.87], up: [-0.66, 0.56, -0.53], fwd: [0.63, 0.77, 0.07], chest: {up: [-0.66, 0.57, -0.52], fwd: [0.64, 0.76, 0.08]}, head: [0.01, 0.95, -0.31], face: [0.9, 0.13, 0.43], rh: {to: [-11.3, 84.3, 6.2], elbow: [-28.1, 57.6, 15.1]}, rf: {to: [33.4, 16.7, 26.3], knee: [2, 44.7, 43.2], toe: [0.94, 0.34, 0.05]}, lh: {to: [6.5, 63.1, -17.5], elbow: [-17.7, 42.4, -12.2]}, lf: {to: [24.3, 26.2, -51.7], knee: [-6.2, 50.5, -28.7], toe: [-0.61, 0.77, 0.13]}}, P: {reset: 1, at: [31.1, 54.6, 1.27], up: [-0.58, 0.77, -0.04], fwd: [-0.77, -0.63, -0.02], chest: {up: [-0.58, 0.77, -0.04], fwd: [-0.77, -0.63, -0.02]}, head: [-0.63, 0.77, -0.02], face: [-0.77, -0.63, -0.02], rh: {to: [3.2, 59.3, -14.6], elbow: [26.1, 77.2, -27.7]}, rf: {to: [44.7, 6, -16.4], knee: [3.1, 22.2, -22.1], toe: [-0.42, 0.91, -0.08]}, lh: {to: [4.9, 59.5, 17.2], elbow: [26.5, 79.8, 28.6]}, lf: {to: [45.4, 6, 15.8], knee: [3.5, 20.8, 22.3], toe: [-0.53, 0.83, -0.16]}}}, {Y: {reset: 1, at: [5.1, 20.3, -0.23], up: [-0.98, 0.2, 0.08], fwd: [0.21, 0.96, 0.18], chest: {up: [-0.97, 0.21, 0.08], fwd: [0.22, 0.95, 0.18]}, head: [-0.52, 0.83, 0.18], face: [0.85, 0.52, 0.06], rh: {to: [-2.7, 69, 8.9], elbow: [-16.4, 43.5, 22.4]}, rf: {to: [53.8, 32.1, 13.9], knee: [20.9, 45.9, 41.6], toe: [0.39, 0.9, -0.13]}, lh: {to: [14, 51.8, -17.4], elbow: [-14.4, 28.1, -24]}, lf: {to: [61.2, 39.5, -53.6], knee: [19.6, 49.2, -42.9], toe: [-0.5, 0.81, 0.32]}}, P: {reset: 1, at: [38.2, 37.4, 2.1], up: [-0.6, 0.8, 0], fwd: [-0.8, -0.6, 0.01], chest: {up: [-0.6, 0.8, 0], fwd: [-0.8, -0.6, 0.01]}, head: [-0.6, 0.8, 0], face: [-0.8, -0.6, 0], rh: {to: [11.1, 47.3, -14.7], elbow: [36.8, 65.5, -24.5]}, rf: {to: [46.8, 6, -17.3], knee: [4.3, 16.2, -28.3], toe: [0.5, 0.85, -0.15]}, lh: {to: [14, 49.6, 16.9], elbow: [38, 68.2, 27.6]}, lf: {to: [49.4, 5.9, 18.5], knee: [6.8, 12, 31.5], toe: [0.52, 0.84, -0.16]}}}]; // your left leg comes off the hip, swings wide and wraps behind them
TECH['4.2-1'].steps[2].via = [{Y: {reset: 1, at: [2.9, 19.5, -0.08], up: [-0.48, 0.86, -0.2], fwd: [0.88, 0.46, -0.1], chest: {up: [-0.48, 0.86, -0.2], fwd: [0.88, 0.46, -0.1]}, head: [-0.47, 0.86, -0.21], face: [0.88, 0.46, -0.1], rh: {to: [34.3, 51.5, 16.2], elbow: [4.5, 57.6, 24]}, rf: {to: [30, 7.1, 49.9], knee: [25.6, 49.2, 36.4], toe: [1.01, 0.12, -0.15]}, lh: {to: [-34, 6, -26], elbow: [-34.2, 33.1, -42.6]}, lf: {to: [28, 7, -46], knee: [20.6, 49.8, -34.3], toe: [0.94, 0.19, -0.13]}}, P: {reset: 1, at: [37.3, 31.4, -6.1], up: [-0.16, 0.98, 0.01], fwd: [-0.99, -0.15, 0], chest: {up: [-0.16, 0.98, 0.01], fwd: [-0.99, -0.15, 0]}, head: [-0.15, 0.99, 0], face: [-0.99, -0.15, 0.01], rh: {to: [21.5, 28.4, -15.5], elbow: [41.1, 51.9, -22.9]}, rf: {to: [47.3, 5.9, -16.1], knee: [3, 8, -22.2], toe: [1, 0.01, 0]}, lh: {to: [20.5, 34, 15], elbow: [45.8, 53.3, 11.9]}, lf: {to: [56.2, 6.1, 16.9], knee: [14.8, 7.8, 28.7], toe: [1, -0.01, 0.01]}}}, {Y: {reset: 1, at: [6.7, 20.2, 2.1], up: [-0.35, 0.92, -0.18], fwd: [0.93, 0.36, -0.13], chest: {up: [-0.35, 0.92, -0.18], fwd: [0.93, 0.36, -0.13]}, head: [-0.35, 0.92, -0.18], face: [0.94, 0.33, -0.12], rh: {to: [45, 61.6, 18.2], elbow: [16.8, 73.4, 28.2]}, rf: {to: [29.9, 7.1, 49.9], knee: [34, 49.5, 35.7], toe: [0.98, -0.01, -0.07]}, lh: {to: [-34, 6, -26], elbow: [-27.3, 36.8, -33.9]}, lf: {to: [27.9, 7, -46.1], knee: [23.7, 50, -33.3], toe: [1, 0.12, -0.17]}}, P: {reset: 1, at: [38.2, 30.5, -6.2], up: [-0.23, 0.97, -0.01], fwd: [-0.98, -0.23, -0.01], chest: {up: [-0.23, 0.97, -0.01], fwd: [-0.98, -0.23, -0.01]}, head: [-0.23, 0.97, -0.01], face: [-0.97, -0.23, -0.01], rh: {to: [25.1, 28.1, -14.4], elbow: [43.5, 53.1, -22.2]}, rf: {to: [45, 6.1, -16.6], knee: [0.91, 8, -23.2], toe: [1, -0.01, 0]}, lh: {to: [25.8, 34.5, 14.7], elbow: [48.3, 57.2, 13]}, lf: {to: [53.5, 6.2, 17.8], knee: [12.7, 8.1, 30.8], toe: [1.01, 0, 0]}}}]; // your arm goes over theirs, not through it
TECH['4.2-1'].steps[3].via = [{Y: {reset: 1, at: [12.4, 24, 9.9], up: [-0.31, 0.96, -0.13], fwd: [0.92, 0.28, -0.25], chest: {up: [-0.31, 0.96, -0.13], fwd: [0.92, 0.28, -0.25]}, head: [-0.31, 0.95, -0.1], face: [0.92, 0.27, -0.26], rh: {to: [44, 59.1, 36.2], elbow: [22.5, 82, 40.6]}, rf: {to: [30, 7.1, 49.8], knee: [47.4, 46.9, 40.3], toe: [0.91, 0.38, 0.14]}, lh: {to: [-23.7, 6.7, -22.5], elbow: [-16.1, 37.9, -21.3]}, lf: {to: [28.1, 6.7, -45.9], knee: [35.9, 47.6, -27.6], toe: [0.83, 0.55, -0.25]}}, P: {reset: 1, at: [44.1, 31.4, 2.9], up: [-0.04, 0.97, 0.22], fwd: [-0.98, -0.01, -0.12], chest: {up: [-0.04, 0.97, 0.22], fwd: [-0.98, -0.01, -0.12]}, head: [-0.04, 0.97, 0.22], face: [-0.99, -0.01, -0.13], rh: {to: [31.9, 34.9, -12], elbow: [55.2, 57.1, -13.8]}, rf: {to: [51.9, 6, -15.6], knee: [7.3, 8.3, -20.8], toe: [0.99, 0.03, -0.13]}, lh: {to: [24.4, 33.2, 7.9], elbow: [49.2, 48.2, 21.5]}, lf: {to: [49.1, 6.2, 19.8], knee: [7, 8.1, 36.3], toe: [1, 0.01, -0.05]}}}, {Y: {reset: 1, at: [11.3, 27.5, 12.1], up: [-0.36, 0.92, -0.14], fwd: [0.9, 0.3, -0.29], chest: {up: [-0.36, 0.92, -0.14], fwd: [0.9, 0.3, -0.29]}, head: [-0.37, 0.91, -0.19], face: [0.9, 0.31, -0.31], rh: {to: [40.5, 49.5, 37.2], elbow: [26.8, 78.1, 25.3]}, rf: {to: [30, 7, 50], knee: [50.4, 46.3, 41.2], toe: [0.77, 0.48, -0.24]}, lh: {to: [-15.6, 5.5, -24], elbow: [-8.8, 39.8, -27.9]}, lf: {to: [28.1, 7.1, -46], knee: [38.7, 45.1, -24.2], toe: [0.82, 0.54, 0]}}, P: {reset: 1, at: [42.7, 36.3, 7.2], up: [0.28, 0.88, 0.41], fwd: [-0.96, 0.25, 0.1], chest: {up: [0.28, 0.88, 0.41], fwd: [-0.96, 0.25, 0.1]}, head: [0.28, 0.87, 0.41], face: [-0.96, 0.26, 0.09], rh: {to: [33.3, 37, -9.1], elbow: [56.4, 58.9, -4.9]}, rf: {to: [57.5, 6, -17.3], knee: [12.1, 7.9, -14.4], toe: [1.01, 0.01, -0.04]}, lh: {to: [17.8, 46.4, 7.4], elbow: [42.2, 46.8, 27.8]}, lf: {to: [48.3, 6.2, 20.1], knee: [6.4, 7.6, 36.3], toe: [1, 0.01, -0.04]}}}]; // your right knee stays clear of their trapped arm
TECH['4.2-1'].steps[4].via = [{Y: {reset: 1, at: [36.7, 51.7, -3], up: [-0.01, 0.9, 0.34], fwd: [0.98, -0.04, 0.27], chest: {up: [-0.01, 0.9, 0.34], fwd: [0.98, -0.04, 0.27]}, head: [-0.01, 0.94, 0.34], face: [0.98, -0.06, 0.2], rh: {to: [29.2, 42.6, 70.2], elbow: [25.6, 62.1, 38.2]}, rf: {to: [0.05, 5.4, 32.5], knee: [30.7, 37.2, 49.4], toe: [-0.57, 0.57, -0.33]}, lh: {to: [30, 47.8, -10.1], elbow: [29.3, 75.6, 0.47]}, lf: {to: [37.9, 12, -5.5], knee: [75, 36.3, 5.3], toe: [-0.46, 0.81, -0.35]}}, P: {reset: 1, at: [37.3, 29.2, 23.3], up: [0.43, 0.57, 0.73], fwd: [-0.78, 0.68, 0.05], chest: {up: [0.43, 0.57, 0.73], fwd: [-0.78, 0.68, 0.05]}, head: [0.24, 0.63, 0.73], face: [-0.86, 0.5, -0.15], rh: {to: [49.8, 33.6, 14.3], elbow: [70.7, 57.6, 17.5]}, rf: {to: [59.8, 7, -25.7], knee: [16.8, 15.7, -15.6], toe: [0.67, 0.43, 0.61]}, lh: {to: [25.4, 56.3, 40.2], elbow: [23.4, 32.2, 64.1]}, lf: {to: [28.7, 7.4, -3.5], knee: [-10.3, 17.5, 16.5], toe: [0.65, 0.42, 0.63]}}}, {Y: {reset: 1, at: [26.2, 31.7, 37.8], up: [0.07, 0.96, 0.2], fwd: [0.5, -0.09, 0.83], chest: {up: [0.07, 0.96, 0.2], fwd: [0.5, -0.09, 0.83]}, head: [0.05, 0.99, 0.11], face: [0.51, -0.12, 0.85], rh: {to: [22.5, 34.9, 82.3], elbow: [13.1, 54, 63.4]}, rf: {to: [1.55, 5.6, 34.8], knee: [13.1, 8.6, 75.5], toe: [-0.5, 0.7, -0.49]}, lh: {to: [49.1, 30.2, 27.6], elbow: [51.5, 59.5, 13.4]}, lf: {to: [48.7, 5.7, 14.2], knee: [65.9, 12.3, 55.2], toe: [-0.46, 0.57, -0.65]}}, P: {reset: 1, at: [30.7, 16.6, 31.2], up: [0.26, 0.21, 0.94], fwd: [-0.39, 0.92, -0.09], chest: {up: [0.26, 0.21, 0.94], fwd: [-0.39, 0.92, -0.09]}, head: [0.04, 0.64, 0.76], face: [-0.48, 0.69, -0.55], rh: {to: [57, 25.9, 55], elbow: [85.4, 41.1, 52.2]}, rf: {to: [54.6, 7.2, -38], knee: [21.4, 25.3, -13.6], toe: [0.05, 0.84, 0.54]}, lh: {to: [27.4, 36.1, 75.6], elbow: [-1.7, 22.7, 81.2]}, lf: {to: [17.3, 7.8, -28.7], knee: [-11.4, 17.8, 4.2], toe: [-0.09, 0.67, 0.77]}}}]; // they tip onto their side first, then you follow on top
TECH['4.2-2'].steps[1].via = {Y: {reset: 1, at: [11.8, 13.8, -1.22], up: [-0.93, -0.12, 0.35], fwd: [-0.11, 1, 0.03], chest: {up: [-0.93, 0.06, 0.36], fwd: [0.06, 1, -0.07]}, head: [-0.62, 0.76, 0.21], face: [0.7, 0.65, -0.3], rh: {to: [19.9, 18.2, 37.6], elbow: [-4.2, 6.1, 53.5]}, rf: {to: [58.5, 46.4, -5], knee: [25.1, 57.1, 17.6], toe: [0.15, 0.94, 0.23]}, lh: {to: [-10.7, 30.6, -7.8], elbow: [-22.5, 4.4, -23.4]}, lf: {to: [61.1, 38.2, -16.3], knee: [21.3, 46.8, -38.2], toe: [0.17, 0.97, 0.14]}}, P: {reset: 1, at: [46.6, 30.2, -0.19], up: [-0.6, 0.8, 0], fwd: [-0.8, -0.6, -0.01], chest: {up: [-0.6, 0.8, 0], fwd: [-0.8, -0.6, -0.01]}, head: [-0.6, 0.8, 0], face: [-0.8, -0.6, 0], rh: {to: [-13.2, 20.7, -9], elbow: [6, 42, -23]}, rf: {to: [57.4, 5.9, -16.9], knee: [14.8, 8.2, -30.9], toe: [1, 0, 0]}, lh: {to: [-5.9, 19.2, 24.1], elbow: [12.4, 43.8, 34.2]}, lf: {to: [57.6, 5.8, 16.8], knee: [15.2, 7.9, 30.4], toe: [1, 0, 0]}}}; // your right leg slides up their side
TECH['4.1-0'].steps[4].via = {Y: {reset: 1, at: [15.6, 18.3, -0.16], up: [-1, -0.03, -0.02], fwd: [-0.03, 0.99, 0.13], chest: {up: [-1, -0.01, -0.01], fwd: [-0.01, 0.99, 0.13]}, head: [-0.71, 0.69, 0.09], face: [0.7, 0.71, 0.1], rh: {to: [5.7, 46.4, 10.2], elbow: [-3.6, 21.9, 21.7]}, rf: {to: [53.9, 52.7, -7.5], knee: [36.1, 48.9, 33.4], toe: [-0.04, 0.99, 0.09]}, lh: {to: [1.07, 28.2, -38.4], elbow: [-3.4, 12.4, -16.9]}, lf: {to: [57, 45.1, 8.6], knee: [44.8, 43.1, -34.6], toe: [-0.02, 1, 0.1]}}, P: {reset: 1, at: [48.8, 30.7, 1.35], up: [-0.82, 0.56, 0.02], fwd: [-0.56, -0.83, 0], chest: {up: [-0.82, 0.56, 0.02], fwd: [-0.56, -0.83, 0]}, head: [-0.83, 0.56, 0.01], face: [-0.56, -0.83, 0], rh: {to: [-4.9, 19.8, -40.7], elbow: [19.2, 39.7, -39]}, rf: {to: [59, 5.9, -16.8], knee: [16.1, 7.9, -30.2], toe: [1, -0.03, 0]}, lh: {to: [-3.8, 29.8, 46.8], elbow: [19.1, 52.1, 48.4]}, lf: {to: [57.9, 5.9, 16.6], knee: [15.5, 8, 31.6], toe: [1, 0, 0]}}}; // your left arm stays beside your thigh as you pull them down
TECH['4.2-1'].steps[1].via = [{Y: {reset: 1, at: [6.8, 20.4, 1.35], up: [-0.97, 0.08, -0.07], fwd: [0.07, 0.97, -0.19], chest: {up: [-0.86, 0.47, -0.07], fwd: [0.46, 0.86, -0.17]}, head: [-0.53, 0.84, -0.08], face: [0.85, 0.53, 0], rh: {to: [19.6, 48.6, 14.3], elbow: [-9, 33.7, 22.6]}, rf: {to: [59.6, 37.7, 8.1], knee: [29.2, 50.7, 38.8], toe: [0.38, 0.92, -0.25]}, lh: {to: [8.3, 38.2, -49.5], elbow: [-22.4, 31.1, -47.7]}, lf: {to: [65, 27.8, -3.3], knee: [38.2, 46.2, -34.1], toe: [0.19, 0.93, 0.15]}}, P: {reset: 1, at: [42.9, 42.7, -2.7], up: [-0.07, 1, 0], fwd: [-1, -0.07, 0], chest: {up: [-0.07, 1, 0], fwd: [-1, -0.07, 0]}, head: [-0.07, 1, 0], face: [-1, -0.07, -0.01], rh: {to: [14.7, 39.7, -16.3], elbow: [38.6, 60.8, -19.6]}, rf: {to: [59.5, 5.9, -13.5], knee: [14.6, 8, -17.1], toe: [1, 0, 0]}, lh: {to: [15.2, 42.1, 14.9], elbow: [41.3, 60.6, 15.4]}, lf: {to: [61.1, 5.7, 14.3], knee: [16.5, 7.9, 19.5], toe: [1.01, 0.01, -0.05]}}}, {Y: {reset: 1, at: [4, 19.2, 0.35], up: [-0.85, 0.49, -0.16], fwd: [0.5, 0.87, -0.02], chest: {up: [-0.73, 0.66, -0.16], fwd: [0.67, 0.75, 0]}, head: [-0.54, 0.82, -0.17], face: [0.83, 0.55, 0.03], rh: {to: [20.2, 45.5, 14.4], elbow: [-10.7, 39, 20.9]}, rf: {to: [47.7, 14.4, 23.3], knee: [23.1, 47.7, 42.1], toe: [0.75, 0.65, -0.19]}, lh: {to: [-15.6, 24.2, -54.9], elbow: [-38.5, 47, -55.9]}, lf: {to: [46.4, 14.9, -17.2], knee: [22.4, 45.1, -42.8], toe: [0.6, 0.73, 0.09]}}, P: {reset: 1, at: [40.2, 41.3, -7], up: [-0.07, 0.99, 0], fwd: [-1, -0.07, 0], chest: {up: [-0.07, 0.99, 0], fwd: [-1, -0.07, 0]}, head: [-0.07, 1, 0], face: [-1, -0.07, 0], rh: {to: [14.8, 34.8, -16.2], elbow: [34.2, 59.3, -21.8]}, rf: {to: [54.9, 6, -14.2], knee: [10, 7.9, -16.8], toe: [1, 0.05, 0]}, lh: {to: [13.5, 38.8, 15.2], elbow: [38.3, 59.3, 13.2]}, lf: {to: [60.1, 5.9, 14], knee: [15.6, 8, 20.3], toe: [1, 0.03, 0]}}}]; // your left hand goes around your thigh to the mat
TECH['7.1-1'].steps[1].via = [{Y: {reset: 1, at: [12.4, 25.9, 1.3], up: [-0.96, -0.29, 0.01], fwd: [-0.29, 0.95, -0.11], chest: {up: [-0.96, -0.29, 0.01], fwd: [-0.29, 0.95, -0.11]}, head: [-0.69, 0.72, -0.09], face: [0.73, 0.69, -0.06], rh: {to: [-10.4, 43.4, -1.23], elbow: [-4.4, 18.6, 18.1]}, rf: {to: [55.6, 58.2, -9], knee: [34.6, 60.8, 30.7], toe: [-0.19, 0.96, -0.2]}, lh: {to: [11.3, 51, -17.9], elbow: [-8, 25.7, -21.3]}, lf: {to: [54.1, 48.6, -29.4], knee: [11.1, 58.6, -38.3], toe: [0.33, 0.56, -0.76]}}, P: {reset: 1, at: [44, 42, -0.23], up: [-0.6, 0.8, 0.01], fwd: [-0.8, -0.6, 0], chest: {up: [-0.6, 0.8, 0.01], fwd: [-0.8, -0.6, 0]}, head: [-0.6, 0.8, 0.01], face: [-0.8, -0.6, 0], rh: {to: [-13.9, 42.9, 0], elbow: [11.6, 50.8, -17.7]}, rf: {to: [60.5, 6, -13.9], knee: [15.8, 8, -18.7], toe: [1, 0, 0]}, lh: {to: [-9.1, 26.4, 19], elbow: [6.9, 52.7, 27.7]}, lf: {to: [60.6, 6, 14], knee: [15.9, 8, 18.6], toe: [1, 0, 0]}}}, {Y: {reset: 1, at: [16.2, 33.3, 0.21], up: [-0.89, -0.45, -0.05], fwd: [-0.45, 0.89, 0], chest: {up: [-0.91, -0.42, -0.05], fwd: [-0.42, 0.91, 0]}, head: [-0.78, 0.62, -0.02], face: [0.62, 0.78, 0.04], rh: {to: [-12.9, 42.5, -2.5], elbow: [0.26, 21.3, 17.5]}, rf: {to: [55.6, 58.2, -9], knee: [36.9, 65.5, 31.3], toe: [-0.24, 0.91, -0.34]}, lh: {to: [8.7, 52.2, -16.1], elbow: [0.72, 23.4, -27.5]}, lf: {to: [43.5, 42.3, -38.2], knee: [2, 59, -42.8], toe: [-0.04, 0.05, -1]}}, P: {reset: 1, at: [44, 42, -0.21], up: [-0.6, 0.8, 0.01], fwd: [-0.8, -0.6, 0], chest: {up: [-0.6, 0.8, 0.01], fwd: [-0.8, -0.6, 0]}, head: [-0.6, 0.8, 0.01], face: [-0.8, -0.6, 0], rh: {to: [-16.2, 41.1, 0.73], elbow: [8.8, 51.3, -16.4]}, rf: {to: [60.5, 6, -14], knee: [15.8, 8, -18.7], toe: [1, 0, 0]}, lh: {to: [-7.8, 28, 19], elbow: [8.7, 53.1, 30.1]}, lf: {to: [60.5, 6, 13.9], knee: [16, 8, 18.6], toe: [1, 0, 0]}}}]; // your left foot comes around their side to the hip
TECH['7.1-1'].steps[3].via = {Y: {reset: 1, at: [0.26, 26.7, -24.1], up: [-0.04, -0.15, 0.99], fwd: [-0.11, 0.98, 0.14], chest: {up: [-0.04, -0.15, 0.99], fwd: [-0.11, 0.98, 0.14]}, head: [-0.09, 0.6, 0.8], face: [-0.06, 0.8, -0.6], rh: {to: [3.9, 33.7, 25.5], elbow: [13.7, 28.4, -4.6]}, rf: {to: [14, 47.8, 32.4], knee: [11.8, 69.5, -6.8], toe: [0.02, -0.02, 1]}, lh: {to: [3, 56.2, 9.7], elbow: [-26.9, 45.3, 12.7]}, lf: {to: [-24, 95.7, 27], knee: [-18.5, 66.1, -6.5], toe: [0.01, 0, 1]}}, P: {reset: 1, at: [48, 36, 0], up: [-0.97, 0.24, 0], fwd: [-0.24, -0.97, 0], chest: {up: [-0.97, 0.24, 0], fwd: [-0.24, -0.97, 0]}, head: [-0.97, 0.24, 0], face: [-0.24, -0.97, 0], rh: {to: [4, 30, 28], elbow: [3, 56.2, 9.7]}, rf: {to: [60.2, 6.2, -15.4], knee: [16.5, 8, -25.8], toe: [1, 0.02, 0]}, lh: {to: [38, 6.1, 32], elbow: [23.1, 34.2, 34.8]}, lf: {to: [62.1, 6.2, 15.5], knee: [20.2, 8, 31.6], toe: [1, 0, -0.01]}}}; // your left leg lifts over both of you before it comes down past their head
})();
