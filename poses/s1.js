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
      { Y: { at: [4, 14, 0], up: [0.15, 0.1, 1], fwd: [0.45, 0.9, 0], head: ['up', 'fwd', 'fwd'], rf: { to: [42, 7, -76], pole: 'fwd' }, lf: { to: [8, 7, -48], pole: ['+y', 'fwd'], toe: [0.5, 0, -1] },
          rh: { to: [67, 6, -1], pole: '+y' }, lh: { to: ['Y.nb', [4, -16, 24], 'L'] } }, hl: ['rh'], cam: { az: 96, el: 46, dist: 330, at: [0, 30, 0], norot: true } },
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
      { Y: { at: [35, 57, 16], up: [0.62, -0.78, -0.08], fwd: [-0.14, -0.01, -0.99], head: ['left', 'fwd', 'fwd'], face: ['fwd', 'down', 'left'],
          rf: { to: [10, 36, 22], pole: 'fwd' }, lf: { to: [18, 30, 4], pole: 'fwd' },
          rh: { to: [14, 6, -6], pole: ['-z', '-x'] }, lh: { to: ['Y.nb', [-10, -20, 16], 'L'] } }, hl: [], cam: { az: 175, el: 16, dist: 290, at: [84, 36, 0], fixed: true, insetLeft: true },
        touch: [{ a: 'Y.shoulderR', b: 'mat', gap: 4, say: 'your right shoulder on the mat, head clear', show: true, view: [140, 4], dist: 125 }] },
      { Y: { reset: 1, at: [110, 17, 0], up: [-1, 0.1, 0], fwd: [0, 0.6, -0.8], head: ['up', 'fwd'],
          lf: { to: [195, 7, -10], pole: 'fwd' }, rf: { to: [156, 7, 22], pole: ['fwd', 'up'], toe: '+x' },
          lh: { to: [103, 6, -54], pole: '+y' }, rh: { to: ['Y.belt', [0, 2, 2]] } }, hl: ['lh'], cam: { az: 200, el: 38, dist: 320, at: [125, 16, -10], fixed: true } }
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
  { n: 'Hip escape', a: 'fuga de quadril, shrimp', cam: { az: 130, el: 48, dist: 310, at: [10, 8, 6], fixed: true },
    s: ['Turn: onto your left side, right foot planted near your glutes', 'Frame: both hands up as if pushing a hip away', 'Push: drive off the right foot and shoot your hips back', 'Fold: finish bent in an L shape, hands near your knees', 'Reset: lie flat, switch sides, repeat'],
    k: 'Your shoulders stay where they are. Only the hips travel.',
    steps: [
      // On your side the spine sits higher than on your back: the bottom shoulder and hip rest on the mat, the spine is above them.
      { Y: { reset: 1, at: [0, 21, 0], up: [-1, 0.09, 0], fwd: [0, 0.3, -1], head: [-1, -0.2, -0.3], face: [-0.1, 0.2, -1], rf: { to: [35, 6, 0], pole: ['+y', '+y', '-z'], toe: '+x' }, lf: { to: [78, 8, -14], pole: '-z', toe: [0.6, 0.1, -1] },
          rh: { to: ['Y.nb', [8, -24, 21], 'L'], pole: ['down', 'right'] }, lh: { to: ['Y.nb', [-8, -20, 24], 'L'], pole: 'down' } }, hl: ['rf'] },
      { Y: { rh: { to: ['Y.nb', [8, -24, 50], 'L'], pole: ['down', 'right'] }, lh: { to: ['Y.nb', [-10, -24, 50], 'L'], pole: 'down' } }, hl: ['rh', 'lh'] },
      { touch: [{ a: 'Y:footR', b: 'mat', gap: 2, say: 'your right foot still planted' }, { a: 'Y:shoulders', b: 'mat', gap: 2, say: 'your left shoulder on the mat' }], Y: { at: [-22, 21, 40], up: [-0.35, 0.09, -0.93], chest: { up: [-0.75, 0.09, -0.65], fwd: [0.65, 0.3, -0.75] }, fwd: [0.93, 0.3, -0.35], lf: { to: [42, 8, -24], pole: '-z', toe: [0.6, 0.1, -1] } }, hl: ['rf'] },
      { touch: [{ a: 'Y:handR', b: 'Y:thighR', gap: 6, pen: 9, say: 'your right hand near your knee' }, { a: 'Y:handL', b: 'Y:thighL', gap: 8, pen: 9, say: 'your left hand near your knee' }], Y: { at: [-22, 21, 41], up: [-0.3, 0.09, -0.95], fwd: [0.95, 0.3, -0.3], rf: { to: [42, 21, -8], pole: '-z', toe: [0.3, 0.2, -1] }, lf: { to: [42, 8, -16], pole: '-z', toe: [0.3, 0.2, -1] },
          rh: { to: ['Y.kneeR', [-8, 6, -10]] }, lh: { to: ['Y.kneeL', [-12, 4, -8]], pole: '-z' } }, hl: ['rh', 'lh'] },
      { Y: as('Y', LIB.supine(-16, 38, '-x', { rf: { to: [67, 8, 50], pole: 'fwd', toe: [0.5, 1, 0.3] }, lf: { to: [67, 8, 26], pole: 'fwd', toe: [0.5, 1, -0.3] } })), hl: [] }
    ] },
  { n: 'Reverse hip escape', a: 'forward shrimp', cam: { az: 105, el: 45, dist: 285, at: [12, 12, 0], fixed: true, insetLeft: true },
    s: ['Side: lie on your left side with your knees pulled toward your chest', 'Dig: plant both heels and your bottom shoulder into the mat', 'Pull: drag your hips down toward your heels', 'Switch: roll to the other side and repeat down the mat'],
    k: 'Your heels pull you. You should travel feet-first.',
    steps: [
      { Y: { reset: 1, at: [0, 21, 0], up: [-1, 0.09, 0], fwd: [0, 0.3, -1], head: [-1, -0.2, -0.3], face: [-0.1, 0.2, -1], rf: { to: [17, 24, -22], pole: ['-x', '-x', '-z'], toe: [1, 0, -0.4] }, lf: { to: [17, 8, -30], pole: ['-x', '-x', '-z'], toe: [1, 0, -0.4] },
          rh: { to: ['Y.nb', [8, -14, 27], 'L'], pole: ['down', 'right'] }, lh: { to: ['Y.nb', [-8, -14, 27], 'L'], pole: 'down' } }, hl: ['rf', 'lf'] },
      { touch: [{ a: 'Y:shoulders', b: 'mat', gap: 2, ring: 0, say: 'your left shoulder on the mat', show: true, view: [165, 14], dist: 120 }, { a: 'Y.heelR', b: 'mat', gap: 6, say: 'your right heel on the mat' }, { a: 'Y.heelL', b: 'mat', gap: 6, say: 'your left heel on the mat' }], Y: { rf: { to: [62, 7, 2], pole: ['-z', '+y'], toe: [0.6, 1, 0] }, lf: { to: [66, 7, -16], pole: '-z', toe: [0.6, 1, -0.4] } }, hl: ['rf', 'lf'] },
      { Y: { at: [30, 21, 0] }, hl: ['rf', 'lf'] },
      { Y: { at: [34, 21, 0], fwd: [0, 0.3, 1], head: [-1, -0.2, 0.3], face: [-0.1, 0.2, 1], rf: { to: [66, 7, 16], pole: '+z', toe: [0.6, 1, 0.4] }, lf: { to: [62, 7, -2], pole: ['+z', '+y'], toe: [0.6, 1, 0] },
          rh: { to: ['Y.nb', [8, -14, 27], 'L'], pole: 'down' }, lh: { to: ['Y.nb', [-8, -14, 27], 'L'], pole: ['down', 'left'] } }, hl: ['rf', 'lf'], cam: { az: 78, el: 45, dist: 285, at: [12, 12, 0], fixed: true } }
    ] }
 ] }
] });

// ---------- In-between poses for Play ----------
// Found by docs/animation-audit/via-search.js so that no limb passes through the body between steps; see the same block in data.js.
TECH['1.1-0'].steps[3].via = {Y: {reset: 1, at: [-9.2, 13.4, 0.29], up: [-0.99, -0.1, 0.01], fwd: [-0.14, 0.99, 0], chest: {up: [-1, 0.05, 0.01], fwd: [0.01, 1, 0]}, head: [-0.35, 0.94, 0], rh: {to: [-34.1, 15.9, 17.8], elbow: [-53, 34.2, 32.8]}, rf: {to: [25.3, 57.4, 13.8], knee: [-17, 52, 27.6], toe: [-0.01, 1.02, 0]}, lh: {to: [-38.3, 14.1, -17.6], elbow: [-55.2, 35, -33]}, lf: {to: [26.2, 57, -12.9], knee: [-15.2, 52.6, -28.1], toe: [0.01, 0.98, 0.01]}}}; // your crossed arms open outward before they slap
TECH['1.1-1'].steps[1].via = {Y: {reset: 1, at: [-2, 59.5, 6], up: [0.02, 0.92, 0.39], fwd: [1, -0.03, -0.02], chest: {up: [0.02, 0.92, 0.39], fwd: [1, -0.03, -0.02]}, head: [0.03, 0.92, 0.39], rh: {to: [37.8, 74.5, 20.3], elbow: [6, 79, 18.5]}, rf: {to: [39.7, 21.3, -34], knee: [40.5, 46.5, 3.3], toe: [1, -0.06, -0.05]}, lh: {to: [21.6, 92.8, 5.3], elbow: [-3.3, 91.4, -14.9]}, lf: {to: [7, 6.5, -17.5], knee: [22.3, 44.6, -35.9], toe: [0.99, -0.03, -0.02]}}}; // your right arm swings in front of your chest
TECH['1.1-3'].steps[2].via = {Y: {reset: 1, at: [13.8, 58.2, 17.5], up: [0.95, -0.38, 0.15], fwd: [-0.06, -0.64, -0.76], chest: {up: [0.95, -0.38, 0.15], fwd: [-0.06, -0.64, -0.76]}, head: [0.24, -0.5, -0.83], face: [-0.46, 0.7, -0.55], rh: {to: [63.6, 6, 28], elbow: [52.1, 18, 0.5]}, rf: {to: [7.4, 21, 17.4], knee: [-0.23, 25.6, -22.8], toe: [0.38, -0.9, 0.25]}, lh: {to: [37.6, 41.9, -16.2], elbow: [41.4, 72.1, -9.2]}, lf: {to: [-13.3, 23.3, -0.72], knee: [18.3, 31, -27], toe: [0.47, -0.88, -0.17]}}}; // your right arm stays outside your chest
TECH['1.1-3'].steps[3].via = [{Y: {reset: 1, at: [81.2, 59.1, 14.1], up: [-0.4, -0.76, -0.45], fwd: [-0.85, 0.05, 0.5], chest: {up: [-0.4, -0.76, -0.45], fwd: [-0.85, 0.05, 0.5]}, head: [-1, 0.2, 0.07], face: [0.16, 0.96, 0.23], rh: {to: [54.7, 5.8, 27.1], elbow: [46.2, 32.6, 11.8]}, rf: {to: [16.5, 53.2, 48.1], knee: [42.7, 45.2, 12.5], toe: [-0.76, -0.64, 0.16]}, lh: {to: [34.4, 23.3, -12.6], elbow: [43.8, 49.9, 2.9]}, lf: {to: [-1.28, 35.3, 10.3], knee: [36.3, 54.7, -3.7], toe: [-0.96, -0.3, -0.1]}}}, {Y: {reset: 1, at: [92.4, 34.3, 1.7], up: [-0.9, -0.36, -0.1], fwd: [-0.39, 0.91, 0.24], chest: {up: [-0.9, -0.36, -0.1], fwd: [-0.39, 0.91, 0.24]}, head: [-0.7, 0.7, -0.06], face: [0.74, 0.67, -0.05], rh: {to: [39, 16.8, 18.2], elbow: [65.1, 34.1, 22.2]}, rf: {to: [57.3, 71.3, 29.7], knee: [46.5, 30.8, 13.3], toe: [-0.95, 0.23, 0.21]}, lh: {to: [36.2, 40.5, 1.4], elbow: [67, 34.4, -3.6]}, lf: {to: [41.2, 87.6, 13.1], knee: [47.7, 46.5, -3.8], toe: [-0.96, 0.23, 0.24]}}}, {Y: {reset: 1, at: [95, 21.8, -1.11], up: [-0.94, -0.09, 0.34], fwd: [-0.26, 0.83, -0.46], chest: {up: [-0.94, -0.09, 0.34], fwd: [-0.26, 0.83, -0.46]}, head: [-0.74, 0.62, -0.23], face: [0.65, 0.56, -0.51], rh: {to: [45.3, 50.6, 18.9], elbow: [75.7, 40.5, 18.7]}, rf: {to: [120.5, 69.7, -2.5], knee: [76.2, 65.4, 4.8], toe: [-0.09, 0.94, -0.37]}, lh: {to: [65.8, 58.6, -21.3], elbow: [66.5, 27.5, -14.1]}, lf: {to: [116.8, 91, -31.7], knee: [86, 62.4, -15.7], toe: [-0.57, 0.81, -0.09]}}}]; // tucked over the shoulder, knees clear of your face, then onto the side
TECH['1.2-0'].steps[2].lift = { Y: 'all' }; // the hips leave the mat: that is the lift
TECH['1.2-0'].steps[1].via = {Y: {reset: 1, at: [0.17, 11, 2.9], up: [-0.52, 0.85, -0.01], fwd: [0.85, 0.52, -0.04], chest: {up: [-0.52, 0.85, -0.01], fwd: [0.85, 0.52, -0.04]}, head: [-0.46, 0.88, 0.09], rh: {to: [10.8, 62, 14.7], elbow: [-0.64, 41.3, 36.1]}, rf: {to: [36, 6, 14], knee: [24, 49.3, 10.9], toe: [1.01, 0, -0.01]}, lh: {to: [-0.36, 12.7, -16.4], elbow: [-23.4, 26.2, -33.8]}, lf: {to: [82, 8, -10], knee: [41.7, 28, -7.6], toe: [0.55, 0.84, 0.07]}}}; // your left hand goes around the thigh to post behind you
TECH['1.2-0'].steps[4].via = {Y: {reset: 1, at: [-2.6, 60, -4.2], up: [-0.5, 0.53, -0.51], fwd: [0.91, 0.31, -0.31], chest: {up: [-0.5, 0.53, -0.51], fwd: [0.91, 0.31, -0.31]}, head: [-0.19, 0.96, -0.22], rh: {to: [6, 131.4, -7.4], elbow: [4.4, 114.1, 18.6]}, rf: {to: [30.2, 6, 14.9], knee: [40.4, 49.9, 8.9], toe: [0.99, 0, -0.04]}, lh: {to: [-9.9, 84.2, -25.7], elbow: [-20.3, 85.3, -55.9]}, lf: {to: [-36.8, 6, -19.8], knee: [-16.2, 32.7, -45], toe: [0.99, -0.01, -0.08]}}}; // your posted hand leaves the mat inside your left leg
TECH['1.4-1'].steps[3].via = {Y: {reset: 1, at: [32, 19.8, -0.03], up: [-1, 0.09, 0], fwd: [0.09, 1, 0], chest: {up: [-1, 0.09, 0], fwd: [0.09, 1, 0]}, head: [-0.96, 0.29, 0], face: [0.29, 0.96, 0], rh: {to: [-2.7, 52.5, 7.6], elbow: [12.9, 31.1, 25.6]}, rf: {to: [64, 7, 9], knee: [64.5, 51.3, 16.7], toe: [0.77, 0.62, 0.12]}, lh: {to: [-2.7, 52.5, -7.5], elbow: [12.9, 31.1, -25.6]}, lf: {to: [64, 7, -9.1], knee: [64.6, 51.5, -15.9], toe: [0.78, 0.62, -0.12]}}}; // both knees swing over together
