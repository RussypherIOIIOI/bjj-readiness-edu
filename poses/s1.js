// Section 1: Fundamentals (solo). You face +x when standing; on your back your head points -x.
var SECS = [];
function SEC(o) {
  SECS.push(o);
  o.items.forEach(function (it) { it.t.forEach(function (t, i) {
    if (t.steps) TECH[it.code + '-' + i] = { n: t.n, s: t.s, cam: t.cam, steps: t.steps };
  }); });
}
var SOLO = { az: 22, el: 16, dist: 330, at: [0, 45, 0], norot: true };
var standYou = function (o) { return as('Y', LIB.stand(0, 0, '+x', o)); };

SEC({ id: '1', title: 'Fundamentals', items: [
 { code: '1.1', req: 'Break falls, all directions', need: 4, t: [
  { n: 'Back break fall', a: 'ushiro ukemi', cam: { az: 48, el: 16, dist: 330, at: [0, 45, 0], norot: true },
    s: ['Squat: drop your hips low and sit close to your heels, arms reaching forward', 'Chin: tuck it to your chest and cross your arms in front of you', 'Roll: sit down and roll back along a rounded spine', 'Slap: both arms hit the mat at 45 degrees from your body, palms down, legs up'],
    k: 'Your head never touches the mat, and your hands never post behind you.',
    steps: [
      { Y: { reset: 1, at: [-8, 36, 0], up: [0.45, 1, 0], fwd: '+x', rf: { to: [8, 6, 17], pole: 'fwd', toe: '+x' }, lf: { to: [8, 6, -17], pole: 'fwd', toe: '+x' },
          rh: { to: ['Y.nb', [10, -6, 46], 'L'] }, lh: { to: ['Y.nb', [-10, -6, 46], 'L'] } }, hl: ['rh', 'lh'] },
      { Y: { at: [-10, 34, 0], up: [0.3, 1, 0], head: ['up', 'fwd', 'fwd'],
          rh: { to: ['Y.nb', [-15, -14, 12], 'L'], pole: ['fwd', 'down'] }, lh: { to: ['Y.nb', [15, -10, 15], 'L'], pole: ['fwd', 'down'] } }, hl: ['rh', 'lh'], cam: { az: 70, el: 14, dist: 330, at: [0, 45, 0], norot: true } },
      { Y: { at: [-14, 16, 0], up: [-1, 0.2, 0], chest: { up: [-0.8, 0.6, 0] }, head: ['up', 'fwd', 'fwd'],
          rf: { to: [18, 44, 14], pole: ['fwd', 'out'] }, lf: { to: [18, 44, -14], pole: ['fwd', 'out'] } }, hl: [], cam: { az: 20, el: 14, dist: 330, at: [0, 30, 0], norot: true } },
      { Y: { at: [-4, 16, 0], up: [-1, 0.05, 0], chest: { up: [-1, -0.1, 0] }, head: ['up', 'fwd'], rf: { to: [28, 62, 12], pole: 'fwd' }, lf: { to: [28, 62, -12], pole: 'fwd' },
          rh: { to: [-16, 6, 59], pole: '+y' }, lh: { to: [-16, 6, -59], pole: '+y' } }, hl: ['rh', 'lh'], cam: { az: -62, el: 50, dist: 330, at: [0, 30, 0], norot: true } }
    ] },
  { n: 'Side break fall', a: 'yoko ukemi, both sides', cam: { az: 84, el: 16, dist: 330, at: [0, 40, 0], norot: true },
    s: ['Sweep: swing your right leg across in front of your left', 'Drop: bend the standing leg and sit down onto the side of your right hip', 'Slap: your right arm hits the mat at 45 degrees, palm down', 'Chin: keep it tucked, left hand resting on your belt'],
    k: 'Never reach for the floor with a straight arm.',
    steps: [
      { Y: standYou({ extra: { rf: { to: [34, 28, -32], pole: 'fwd', toe: 'fwd' }, rh: { to: ['Y.nb', [30, -10, 26], 'L'] } } }), hl: ['rf'], cam: { az: 58, el: 16, dist: 330, at: [0, 40, 0], norot: true } },
      { Y: { at: [-4, 24, 12], up: [0.1, 1, 1.05], rh: { to: ['Y.nb', [8, -10, 24], 'L'], pole: ['fwd', 'in'] }, lh: { to: ['Y.nb', [-12, -16, 20], 'L'] }, lf: { to: [14, 7, -20], pole: ['fwd', 'out'], toe: 'fwd' }, rf: { to: [34, 9, -16], pole: 'fwd' } }, hl: ['lf'] },
      { Y: { at: [4, 14, 0], up: [0.15, 0.1, 1], fwd: [0.45, 0.9, 0], head: ['up', 'fwd', 'fwd'], rf: { to: [42, 7, -76], pole: 'fwd' }, lf: { to: [30, 7, -40], pole: ['fwd', 'up'], toe: [0.3, 0, -1] },
          rh: { to: [58, 6, 10], pole: '+y' }, lh: { to: ['Y.nb', [8, -12, 16], 'L'] } }, hl: ['rh'], cam: { az: 96, el: 46, dist: 330, at: [0, 30, 0], norot: true } },
      { Y: { lh: { to: ['Y.belt', [0, 2, 2]] } }, hl: ['lh'] }
    ] },
  { n: 'Front break fall', a: 'mae ukemi, from the knees', cam: { az: 40, el: 16, dist: 320, at: [10, 36, 0], norot: true },
    s: ['Start: kneel tall, body straight, hands up in front of your face', 'Arms: forearms and palms form a triangle in front of your face as you fall forward', 'Land: both forearms hit the mat together, head turned to one side', 'Toes: straighten your legs onto your toes, hips and belly off the mat'],
    k: 'The whole forearm absorbs the fall, not the wrists or elbows.',
    steps: [
      { Y: as('Y', LIB.kneel(0, 0, '+x', { extra: { rh: { to: ['Y.face', [4, 0, 16], 'L'], pole: ['down', 'out'] }, lh: { to: ['Y.face', [-4, 0, 16], 'L'], pole: ['down', 'out'] } } })), hl: ['rh', 'lh'] },
      { Y: { at: [8, 48, 0], up: [0.6, 1, 0], rh: { to: ['Y.face', [2, -2, 22], 'L'], pole: ['out', 'out', 'down'] }, lh: { to: ['Y.face', [-2, -2, 22], 'L'], pole: ['out', 'out', 'down'] } }, hl: ['rh', 'lh'], cam: { az: 82, el: 10, dist: 320, at: [10, 36, 0], norot: true } },
      { Y: { at: [8, 47, 0], up: [1, -0.3, 0], fwd: '-y', head: ['up', 'up', 'back'], face: 'right',
          rf: { knee: [2, 8, 15], to: [-40, 6, 14], toe: '-x' }, lf: { knee: [2, 8, -15], to: [-40, 6, -14], toe: '-x' },
          rh: { to: [86, 6, 4], elbow: [56, 10, 18] }, lh: { to: [86, 6, -4], elbow: [56, 10, -18] } }, hl: ['rh', 'lh'], cam: { az: 8, el: 16, dist: 320, at: [30, 20, 0], norot: true } },
      { Y: { at: [18, 27, 0], up: [1, 0.08, 0], rf: { to: [-70, 18, 12], pole: '-y', toe: [0.45, -0.89, 0] }, lf: { to: [-70, 18, -12], pole: '-y', toe: [0.45, -0.89, 0] } }, hl: ['rf', 'lf'], cam: { az: 28, el: 18, dist: 320, at: [10, 20, 0], norot: true } }
    ] },
  { n: 'Forward roll break fall', a: 'zenpo kaiten ukemi, both sides', cam: { az: 38, el: 14, dist: 360, at: [10, 40, 0], norot: true },
    s: ['Stance: right foot forward, right arm curved like a wheel', 'Tuck: bend forward, right hand on the mat, chin to your left shoulder', 'Roll: roll diagonally from your right shoulder to your left hip', 'Finish: slap with your left arm into a side break fall'],
    k: 'Contact runs from shoulder to the opposite hip. The neck carries no weight.',
    steps: [
      { Y: standYou({ stag: 'R', lean: 0.3, extra: { rh: { to: ['Y.nb', [-6, -36, 44], 'L'], pole: ['out', 'up', 'up'] }, lh: { to: ['Y.nb', [-14, -24, 24], 'L'] } } }), hl: ['rh'] },
      { Y: { at: [-6, 52, 0], up: [1, 0.35, 0.1], head: ['up', 'fwd', 'fwd'], face: ['left', 'fwd'],
          rf: { to: [18, 6, 14], pole: 'fwd', toe: '+x' }, lf: { to: [-24, 6, -14], pole: 'fwd', toe: '+x' },
          rh: { to: [44, 6, 22], pole: ['up', 'out'] }, lh: { to: ['Y.kneeL', [0, 8, 0]] } }, hl: ['rh'], cam: { az: 100, el: 20, dist: 360, at: [10, 40, 0], norot: true } },
      { Y: { at: [35, 57, 16], up: [0.62, -0.78, -0.08], fwd: [-0.14, -0.01, -0.99], head: ['left', 'down'], face: ['left', 'down'],
          rf: { to: [10, 36, 22], pole: 'fwd' }, lf: { to: [2, 30, 4], pole: 'fwd' },
          rh: { to: [82, 6, 34], pole: '+y' }, lh: { to: ['Y.nb', [-10, -20, 16], 'L'] } }, hl: [], cam: { az: 5, el: 15, dist: 270, at: [50, 30, 10], fixed: true } },
      { via: { Y: { at: [80, 34, -4], up: [-0.85, -0.45, 0.25], fwd: [0.45, 0.85, 0.1], head: ['fwd', 'fwd', 'down'], face: ['fwd', 'left'],
          rf: { to: ['Y.pelvis', [12, 30, 40], 'P'], pole: 'up' }, lf: { to: ['Y.pelvis', [-12, 26, 40], 'P'], pole: 'up' },
          rh: { to: [48, 6, 44], pole: '+y' }, lh: { to: ['Y.nb', [10, -14, 18], 'L'] } } },
        Y: { reset: 1, at: [110, 14, 0], up: [-1, 0.1, 0], fwd: [0, 0.6, -0.8], head: ['up', 'fwd'],
          lf: { to: [195, 7, -10], pole: 'fwd' }, rf: { to: [156, 7, 22], pole: ['fwd', 'up'], toe: '+x' },
          lh: { to: [103, 6, -54], pole: '+y' }, rh: { to: ['Y.belt', [0, 2, 2]] } }, hl: ['lh'], cam: { az: 160, el: 20, dist: 320, at: [125, 14, -6], fixed: true } }
    ] }
 ] },
 { code: '1.2', req: 'Technical lift', need: 1, t: [
  { n: 'Technical lift', a: 'levantada técnica, both sides', cam: { az: 168, el: 14, dist: 340, at: [0, 45, 0], norot: true },
    s: ['Sit: right foot flat with the knee up, left leg on the mat', 'Post: left hand on the mat behind your hip, right arm guarding your face', 'Lift: push on the hand and the right foot until your hips leave the mat', 'Swing: bring your left leg back under you, foot behind your posted hand', 'Stand: come up in a staggered base, hands up, eyes forward'],
    k: 'Lift the hips high enough that the leg passes through without dragging.',
    steps: [
      { Y: { reset: 1, at: [0, 15, 0], up: [-0.45, 1, 0], fwd: '+x', head: 'up', rf: { to: [36, 6, 14], pole: 'fwd', toe: '+x' }, lf: { to: [82, 8, -10], pole: 'up' },
          rh: { to: ['Y.thighR', [0, 8, 0]] }, lh: { to: ['Y.thighL', [0, 8, 0]] } }, hl: ['rf'] },
      { Y: { at: [2, 15, 2], up: [-0.6, 1, 0.2], rh: { to: ['Y.face', [12, -8, 18], 'L'], pole: ['down', 'out'] }, lh: { to: [-30, 6, -26], pole: ['back', 'out'] } }, hl: ['lh', 'rh'] },
      { Y: { at: [6, 40, 0], up: [-1, 0.45, -0.25], head: ['up', 'up', 'fwd'], lf: { to: [56, 34, -16], pole: 'fwd' } }, hl: ['lh', 'rf'] },
      { Y: { at: [-6, 30, -4], up: [-0.75, 0.6, -0.3], lf: { to: [-58, 6, -22], pole: 'fwd', toe: '+x' } }, hl: ['lf'] },
      { Y: standYou({ stag: 'R', wide: 18, y: 90, extra: { rf: { to: [24, 6, 16], toe: '+x' }, lf: { to: [-26, 6, -16], toe: '+x' }, rh: { to: ['Y.face', [10, -6, 26], 'L'] }, lh: { to: ['Y.face', [-12, -8, 22], 'L'] } } }), hl: ['rh', 'lh'], cam: { az: 160, el: 12, dist: 340, at: [0, 45, 0], norot: true } }
    ] }
 ] },
 { code: '1.3', req: 'Bridge', need: 1, t: [
  { n: 'Bridge', a: 'upa, both sides', cam: { az: -45, el: 30, dist: 330, at: [-6, 22, 4], fixed: true },
    s: ['Feet: heels close to your glutes, feet flat, hip width', 'Drive: push through your feet and send your hips to the ceiling', 'Shoulder: turn onto your right shoulder and look over it at the mat', 'Reach: your left arm goes across and past your head on the right side'],
    k: 'Go up first, then over. Your weight lands on the shoulder, not the neck.',
    steps: [
      { Y: as('Y', LIB.supine(0, 0, '-x', { rf: { to: [44, 6, 16], pole: 'fwd', toe: '+x' }, lf: { to: [44, 6, -16], pole: 'fwd', toe: '+x' }, rh: { to: [-20, 8, 30], pole: 'out' }, lh: { to: [-20, 8, -30], pole: 'out' } })), hl: ['rf', 'lf'] },
      { Y: { at: [6, 44, 0], up: [-1, -0.55, 0] }, hl: ['rf', 'lf'] },
      { Y: { at: [6, 40, 6], up: [-1, -0.5, 0.1], fwd: [0, 0.8, 0.6], chest: { up: [-1, -0.4, 0], fwd: [0, 0.6, 0.8] }, head: 'up', face: ['+z', '-y', '-y'],
          rh: { to: [-12, 6, 42], pole: '+y' } }, hl: [] },
      { Y: { lh: { to: [-94, 14, 22], pole: '+y' } }, hl: ['lh'] }
    ] }
 ] },
 { code: '1.4', req: 'Hip escape forward and backwards', need: 2, t: [
  { n: 'Hip escape', a: 'fuga de quadril, shrimp', cam: { az: 180, el: 58, dist: 340, at: [-6, 15, 14], fixed: true },
    s: ['Turn: onto your left side, right foot planted near your glutes', 'Frame: both hands up as if pushing a hip away', 'Push: drive off the right foot and shoot your hips back', 'Fold: finish bent in an L shape, hands near your knees', 'Reset: lie flat, switch sides, repeat'],
    k: 'Your shoulders stay where they are. Only the hips travel.',
    steps: [
      { Y: { reset: 1, at: [0, 15, 0], up: '-x', fwd: [0, 0.2, -1], head: ['up', 'fwd'], rf: { to: [34, 6, -8], pole: 'fwd', toe: '+x' }, lf: { to: [58, 9, -2], pole: 'fwd' },
          rh: { to: ['Y.nb', [6, -14, 26], 'L'] }, lh: { to: ['Y.nb', [-6, -18, 24], 'L'], pole: ['fwd', 'up', 'right'] } }, hl: ['rf'] },
      { Y: { rh: { to: ['Y.nb', [4, -18, 46], 'L'] }, lh: { to: ['Y.nb', [-4, -26, 44], 'L'], pole: ['fwd', 'up', 'right'] } }, hl: ['rh', 'lh'] },
      { Y: { at: [4, 15, 30], up: [-1, 0, -0.45], rf: { to: [40, 7, 8], pole: 'fwd', toe: '+x' }, lf: { to: [60, 9, 14], pole: 'fwd' } }, hl: ['rf'] },
      { Y: { at: [2, 15, 36], up: [-1, 0, -0.6], rf: { to: [54, 9, -6], pole: 'fwd' }, lf: { to: [62, 9, -18], pole: 'fwd' },
          rh: { to: ['Y.kneeR', [-4, 4, -8]] }, lh: { to: ['Y.kneeL', [-4, 4, -8]] } }, hl: ['rh', 'lh'] },
      { Y: as('Y', LIB.supine(0, 36, '-x')), hl: [] }
    ] },
  { n: 'Reverse hip escape', a: 'forward shrimp', cam: { az: 180, el: 58, dist: 340, at: [14, 15, 0], fixed: true },
    s: ['Side: lie on your left side with your knees pulled toward your chest', 'Dig: plant both heels and your bottom shoulder into the mat', 'Pull: drag your hips down toward your heels', 'Switch: roll to the other side and repeat down the mat'],
    k: 'Your heels pull you. You should travel feet-first.',
    steps: [
      { Y: { reset: 1, at: [0, 15, 0], up: '-x', fwd: [0, 0.2, -1], head: ['up', 'fwd'], rf: { to: [24, 16, -24], pole: 'fwd' }, lf: { to: [20, 9, -36], pole: 'fwd' },
          rh: { to: ['Y.nb', [6, -16, 26], 'L'] }, lh: { to: ['Y.nb', [-8, -18, 22], 'L'], pole: ['fwd', 'up', 'right'] } }, hl: ['rf', 'lf'] },
      { Y: { rf: { to: [62, 7, -8], pole: 'fwd', toe: '+x' }, lf: { to: [66, 7, -20], pole: 'fwd', toe: '+x' } }, hl: ['rf', 'lf'] },
      { Y: { at: [30, 15, -4], up: [-1, 0, 0.1] }, hl: ['rf', 'lf'] },
      { Y: { at: [34, 15, 0], fwd: [0, 0.2, 1], rf: { to: [60, 7, 22], pole: 'fwd' }, lf: { to: [66, 9, 32], pole: 'fwd' },
          rh: { to: ['Y.nb', [6, -18, 22], 'L'], pole: ['fwd', 'up', 'left'] }, lh: { to: ['Y.nb', [-6, -16, 26], 'L'] } }, hl: ['rf', 'lf'] }
    ] }
 ] }
] });
