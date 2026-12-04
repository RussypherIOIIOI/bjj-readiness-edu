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
  { n: 'Back break fall', a: 'ushiro ukemi', cam: SOLO,
    s: ['Squat: drop your hips low and sit close to your heels, arms reaching forward', 'Chin: tuck it to your chest and cross your arms in front of you', 'Roll: sit down and roll back along a rounded spine', 'Slap: both arms hit the mat at 45 degrees from your body, palms down, legs up'],
    k: 'Your head never touches the mat, and your hands never post behind you.',
    steps: [
      { Y: { reset: 1, at: [0, 54, 0], up: [0.3, 1, 0], fwd: '+x', rf: { to: [6, 6, 16], pole: 'fwd', toe: 'fwd' }, lf: { to: [6, 6, -16], pole: 'fwd', toe: 'fwd' },
          rh: { to: ['Y.nb', [10, -6, 46], 'L'] }, lh: { to: ['Y.nb', [-10, -6, 46], 'L'] } }, hl: ['rh', 'lh'] },
      { Y: { at: [-4, 44, 0], up: [0.15, 1, 0], head: ['up', 'fwd', 'fwd'], rh: { to: ['Y.chest', [-8, 2, 10], 'L'], pole: ['down', 'out'] }, lh: { to: ['Y.chest', [8, 6, 10], 'L'], pole: ['down', 'out'] } }, hl: ['rh', 'lh'] },
      { Y: { at: [-12, 15, 0], up: [-0.8, 0.6, 0], chest: { up: [-0.6, 0.8, 0] }, head: ['up', 'fwd'], rf: { to: [26, 16, 14], pole: ['fwd', 'out'] }, lf: { to: [26, 16, -14], pole: ['fwd', 'out'] } }, hl: ['rf', 'lf'] },
      { Y: { at: [-6, 18, 0], up: [-1, -0.05, 0], chest: { up: [-1, 0.25, 0] }, head: ['up', 'fwd', 'fwd'], rf: { to: [28, 62, 12], pole: 'fwd' }, lf: { to: [28, 62, -12], pole: 'fwd' },
          rh: { to: [-44, 6, 44], pole: '+y' }, lh: { to: [-44, 6, -44], pole: '+y' } }, hl: ['rh', 'lh'] }
    ] },
  { n: 'Side break fall', a: 'yoko ukemi, both sides', cam: { az: 70, el: 16, dist: 330, at: [0, 40, 0], norot: true },
    s: ['Sweep: swing your right leg across in front of your left', 'Drop: bend the standing leg and sit down onto the side of your right hip', 'Slap: your right arm hits the mat at 45 degrees, palm down', 'Chin: keep it tucked, left hand resting on your belt'],
    k: 'Never reach for the floor with a straight arm.',
    steps: [
      { Y: standYou({ extra: { rf: { to: [24, 20, -22], pole: 'fwd', toe: 'fwd' }, rh: { to: ['Y.nb', [30, -10, 26], 'L'] } } }), hl: ['rf'] },
      { Y: { at: [-2, 30, 4], up: [0, 1, 0.35], lf: { to: [12, 6, -20], pole: ['fwd', 'out'] }, rf: { to: [30, 10, -12], pole: 'fwd' } }, hl: ['lf'] },
      { Y: { at: [0, 15, 8], up: [-0.35, 0.3, 0.9], fwd: [0.6, 0.3, -0.3], head: ['up', 'fwd'], rf: { to: [46, 9, 4], pole: 'fwd' }, lf: { to: [30, 30, -10], pole: 'fwd' },
          rh: { to: [-20, 6, 70], pole: '+y' }, lh: { to: ['Y.belt', [0, 2, 2]] } }, hl: ['rh'] },
      { Y: { head: ['up', 'fwd', 'fwd'] }, hl: ['lh'] }
    ] },
  { n: 'Front break fall', a: 'mae ukemi, from the knees', cam: { az: 12, el: 18, dist: 320, at: [10, 36, 0], norot: true },
    s: ['Start: kneel tall, body straight, hands up in front of your face', 'Arms: forearms and palms form a triangle in front of your face as you fall forward', 'Land: both forearms hit the mat together, head turned to one side', 'Toes: straighten your legs onto your toes, hips and belly off the mat'],
    k: 'The whole forearm absorbs the fall, not the wrists or elbows.',
    steps: [
      { Y: as('Y', LIB.kneel(0, 0, '+x', { extra: { rh: { to: ['Y.face', [6, 0, 18], 'L'], pole: ['down', 'out'] }, lh: { to: ['Y.face', [-6, 0, 18], 'L'], pole: ['down', 'out'] } } })), hl: ['rh', 'lh'] },
      { Y: { at: [4, 50, 0], up: [0.55, 1, 0] }, hl: ['rh', 'lh'] },
      { Y: { at: [-4, 24, 0], up: [1, 0.12, 0], fwd: '-y', head: ['up', 'right'], rh: { to: [62, 6, 8], elbow: [40, 6, 18] }, lh: { to: [62, 6, -8], elbow: [40, 6, -18] },
          rf: { to: [-92, 6, 12], pole: '-y', toe: '-x' }, lf: { to: [-92, 6, -12], pole: '-y', toe: '-x' } }, hl: ['rh', 'lh'] },
      { Y: { at: [-12, 26, 0], up: [1, 0.1, 0], rf: { to: [-100, 16, 12], pole: '+y', toe: [-0.5, -0.85, 0] }, lf: { to: [-100, 16, -12], pole: '+y', toe: [-0.5, -0.85, 0] } }, hl: ['rf', 'lf'] }
    ] },
  { n: 'Forward roll break fall', a: 'zenpo kaiten ukemi, both sides', cam: { az: 50, el: 20, dist: 360, at: [10, 40, 0], norot: true },
    s: ['Stance: right foot forward, right arm curved like a wheel', 'Tuck: bend forward, right hand on the mat, chin to your left shoulder', 'Roll: roll diagonally from your right shoulder to your left hip', 'Finish: slap with your left arm into a side break fall'],
    k: 'Contact runs from shoulder to the opposite hip. The neck carries no weight.',
    steps: [
      { Y: standYou({ stag: 'R', extra: { rh: { to: ['Y.nb', [-6, -32, 34], 'L'], pole: ['up', 'out'] }, lh: { to: ['Y.nb', [-16, -30, 26], 'L'] } } }), hl: ['rh'] },
      { Y: { at: [-6, 62, 0], up: [1, 0.5, 0.1], head: ['up', 'left', 'fwd'], rh: { to: [30, 6, 6], pole: ['up', 'out'] }, lh: { to: [24, 6, -18] },
          rf: { to: [16, 6, 14], pole: 'fwd' }, lf: { to: [-22, 6, -14], pole: 'fwd' } }, hl: ['rh'] },
      { Y: { at: [18, 62, 2], up: [0.45, -0.85, 0.3], fwd: [0, 0.2, -1], head: ['fwd', 'fwd', 'up'], rh: { to: [10, 30, 44], pole: 'up' }, lh: { to: [16, 40, -30] },
          rf: { to: [-10, 70, 20], pole: 'fwd' }, lf: { to: [-14, 66, -10], pole: 'fwd' } }, hl: ['rf', 'lf'] },
      { Y: { at: [56, 15, -4], up: [-0.35, 0.3, 0.9], fwd: [0.6, 0.3, -0.3], head: ['up', 'fwd'], rf: { to: [100, 9, -4], pole: 'fwd' }, lf: { to: [84, 30, -18], pole: 'fwd' },
          lh: { to: [30, 6, 60], pole: '+y' }, rh: { to: ['Y.belt', [0, 2, 2]] } }, hl: ['lh'] }
    ] }
 ] },
 { code: '1.2', req: 'Technical lift', need: 1, t: [
  { n: 'Technical lift', a: 'levantada técnica, both sides', cam: { az: 28, el: 14, dist: 340, at: [0, 45, 0], norot: true },
    s: ['Sit: right foot flat with the knee up, left leg on the mat', 'Post: left hand on the mat behind your hip, right arm guarding your face', 'Lift: push on the hand and the right foot until your hips leave the mat', 'Swing: bring your left leg back under you, foot behind your posted hand', 'Stand: come up in a staggered base, hands up, eyes forward'],
    k: 'Lift the hips high enough that the leg passes through without dragging.',
    steps: [
      { Y: { reset: 1, at: [0, 15, 0], up: [-0.45, 1, 0], fwd: '+x', head: 'up', rf: { to: [36, 6, 14], pole: 'fwd' }, lf: { to: [82, 8, -10], pole: 'up' },
          rh: { to: ['Y.face', [14, -8, 20], 'L'], pole: ['down', 'out'] }, lh: { to: ['Y.nb', [-22, -36, 16], 'L'] } }, hl: ['rf'] },
      { Y: { at: [2, 15, 2], up: [-0.6, 1, 0.2], lh: { to: [-30, 6, -26], pole: ['back', 'out'] } }, hl: ['lh'] },
      { Y: { at: [6, 38, 0], up: [-0.75, 1, 0.3], lf: { to: [50, 14, -14], pole: 'fwd' }, lh: { to: [-14, 6, -22], pole: ['back', 'out'] } }, hl: ['lh', 'rf'] },
      { Y: { at: [-2, 40, -2], up: [-0.55, 1, 0.1], lf: { to: [-46, 6, -20], pole: 'fwd', toe: '+x' } }, hl: ['lf'] },
      { Y: standYou({ stag: 'R', y: 92, extra: { rh: { to: ['Y.face', [10, -6, 26], 'L'] }, lh: { to: ['Y.face', [-12, -8, 22], 'L'] } } }), hl: ['rh', 'lh'] }
    ] }
 ] },
 { code: '1.3', req: 'Bridge', need: 1, t: [
  { n: 'Bridge', a: 'upa, both sides', cam: { az: 30, el: 18, dist: 330, at: [0, 30, 0], norot: true },
    s: ['Feet: heels close to your glutes, feet flat, hip width', 'Drive: push through your feet and send your hips to the ceiling', 'Shoulder: turn onto your right shoulder and look over it at the mat', 'Reach: your left arm goes across and past your head on the right side'],
    k: 'Go up first, then over. Your weight lands on the shoulder, not the neck.',
    steps: [
      { Y: as('Y', LIB.supine(0, 0, '-x', LIB.feetFlat({ rh: { to: [-20, 8, 30], pole: 'out' }, lh: { to: [-20, 8, -30], pole: 'out' } }))), hl: ['rf', 'lf'] },
      { Y: { at: [6, 44, 0], up: [-1, -0.55, 0] }, hl: ['rf', 'lf'] },
      { Y: { at: [6, 44, 4], up: [-1, -0.55, 0.15], fwd: [0, 1, -0.6], head: ['up', 'right', 'right'] }, hl: ['rf', 'lf'] },
      { Y: { lh: { to: [-78, 18, 20], pole: ['up', 'out'] } }, hl: ['lh'] }
    ] }
 ] },
 { code: '1.4', req: 'Hip escape forward and backwards', need: 2, t: [
  { n: 'Hip escape', a: 'fuga de quadril, shrimp', cam: { az: 0, el: 55, dist: 330, at: [-6, 20, 10], norot: true },
    s: ['Turn: onto your left side, right foot planted near your glutes', 'Frame: both hands up as if pushing a hip away', 'Push: drive off the right foot and shoot your hips back', 'Fold: finish bent in an L shape, hands near your knees', 'Reset: lie flat, switch sides, repeat'],
    k: 'Your shoulders stay where they are. Only the hips travel.',
    steps: [
      { Y: { reset: 1, at: [0, 15, 0], up: '-x', fwd: [0, 0.7, -0.7], head: ['up', 'fwd'], rf: { to: [36, 6, 10], pole: 'fwd' }, lf: { to: [60, 9, -10], pole: 'fwd' },
          rh: { to: ['Y.nb', [6, -10, 30], 'L'] }, lh: { to: ['Y.nb', [-6, -16, 28], 'L'] } }, hl: ['rf'] },
      { Y: { rh: { to: ['Y.nb', [4, -22, 44], 'L'] }, lh: { to: ['Y.nb', [-4, -30, 42], 'L'] } }, hl: ['rh', 'lh'] },
      { Y: { at: [2, 15, 26], up: [-1, 0, -0.25], rf: { to: [36, 7, 24], pole: 'fwd' } }, hl: ['rf'] },
      { Y: { at: [0, 15, 32], up: [-1, 0, -0.45], rf: { to: [40, 9, -2], pole: 'fwd' }, lf: { to: [56, 9, -18], pole: 'fwd' }, rh: { to: [26, 22, -2] }, lh: { to: [30, 14, -16] } }, hl: ['rh', 'lh', 'rf', 'lf'] },
      { Y: as('Y', LIB.supine(0, 32, '-x')), hl: [] }
    ] },
  { n: 'Reverse hip escape', a: 'forward shrimp', cam: { az: 0, el: 55, dist: 330, at: [-6, 20, 0], norot: true },
    s: ['Side: lie on your left side with your knees pulled toward your chest', 'Dig: plant both heels and your bottom shoulder into the mat', 'Pull: drag your hips down toward your heels', 'Switch: roll to the other side and repeat down the mat'],
    k: 'Your heels pull you. You should travel feet-first.',
    steps: [
      { Y: { reset: 1, at: [0, 15, 0], up: '-x', fwd: [0, 0.7, -0.7], head: ['up', 'fwd'], rf: { to: [24, 16, -24], pole: 'fwd' }, lf: { to: [20, 9, -36], pole: 'fwd' },
          rh: { to: ['Y.nb', [6, -16, 26], 'L'] }, lh: { to: ['Y.nb', [-8, -18, 22], 'L'] } }, hl: ['rf', 'lf'] },
      { Y: { rf: { to: [44, 7, -10], pole: 'fwd' }, lf: { to: [48, 7, -22], pole: 'fwd' } }, hl: ['rf', 'lf'] },
      { Y: { at: [22, 15, -4], up: [-1, 0, 0.15] }, hl: ['rf', 'lf'] },
      { Y: { at: [24, 15, 0], fwd: [0, 0.7, 0.7], rf: { to: [50, 7, 22], pole: 'fwd' }, lf: { to: [56, 9, 32], pole: 'fwd' } }, hl: ['rf', 'lf'] }
    ] }
 ] }
] });
