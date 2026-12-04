// Section 3: Defenses (escapes). You start on your back, head toward -x (your right is +z).
var SUP = function (o) { return as('Y', LIB.supine(0, 0, '-x', o)); };
var FLAT = function (o) { return as('Y', LIB.supine(0, 0, '-x', LIB.feetFlat(o))); };
var ESC = { az: 25, el: 30, dist: 300 };
SEC({ id: '3', title: 'Defenses', items: [
 { code: '3.1', req: '2 side mount escapes', need: 2, t: [
  { n: 'Escape from side mount, recovering the guard', a: 'hip escape to guard', cam: ESC,
    s: ['Frames: left forearm across their neck, right hand blocking their near hip', 'Bridge: drive your hips up into them to open a gap', 'Shrimp: hip escape away and turn onto your right side, facing them', 'Knee: slide your right knee across their belly, shin between you', 'Guard: square your hips and close the guard'],
    k: 'Shrimp as you come down from the bridge. Keep your elbows bent.',
    steps: [
      { Y: FLAT({ lh: { to: ['P.throat', [0, -2, 0]], elbow: ['P.collarL', [0, -2, 0]] }, rh: { to: ['P.pelvis', [0, -6, -18]], pole: ['down', 'out'] } }), P: as('P', LIB.sideOn('Y', '-x', 1)) },
      { Y: { at: [0, 30, 0], up: [-1, -0.32, 0] }, hl: ['rf', 'lf'] },
      { P: as('P', LIB.sideOn('Y', '-x', 1, { at: [-10, 38, 32] })), Y: { at: [0, 14, -24], up: '-x', fwd: [0, 0.55, 0.85], rf: { to: [34, 8, -18], pole: 'fwd' }, lf: { to: [30, 7, -36], pole: 'fwd' } }, hl: ['rf', 'lf'] },
      { Y: { rf: { knee: [-12, 30, 10], to: [16, 26, 24] }, lf: { to: [34, 7, -30], pole: 'fwd' } }, hl: ['rf'] },
      { Y: as('Y', gBottom('-x')), P: as('P', gTop('-x', [0, 0], { up: [-0.3, 1, 0] })), hl: ['rf', 'lf'] }
    ] },
  { n: 'Escape from side mount, underhook to the knees', a: 'turn in to the knees', cam: ESC,
    s: ['Block: left forearm stops the crossface, right hand on their near hip', 'Underhook: swim your right arm under their right armpit, hand on their back', 'Bridge: bump and turn your belly toward them', 'Knees: come up on your knees, head tight on their hip', 'Finish: wrap their legs and drive them over'],
    k: 'No underhook, no turn. Turning without it gives them your back.',
    steps: [
      { Y: FLAT({ lh: { to: ['P.throat', [0, -2, 0]], elbow: ['P.collarL', [0, -2, 0]] }, rh: { to: ['P.pelvis', [0, -6, -18]], pole: ['down', 'out'] } }), P: as('P', LIB.sideOn('Y', '-x', 1)) },
      { Y: { rh: { to: ['P.backHi', [0, 4, 4]], elbow: ['P.armpitR', [0, -4, 0]] } } },
      { P: as('P', LIB.sideOn('Y', '-x', 1, { at: [-8, 46, 34], up: [-0.3, 0.5, -1] })), Y: { at: [-2, 24, -4], up: [-1, 0.05, 0.3], fwd: [0, 0.2, 1] }, hl: ['rf', 'lf'] },
      { Y: { reset: 1, at: [4, 46, -8], up: [-0.1, 0.55, 1], fwd: '+z', head: 'up', rf: { knee: [-12, 8, -8], to: [-12, 6, -48], toe: '-z' }, lf: { knee: [20, 8, -8], to: [20, 6, -48], toe: '-z' },
          rh: { to: ['P.backHi', [0, 4, 4]] }, lh: { to: ['P.kneeR', [0, 6, -6]] } },
        P: { reset: 1, at: [-6, 30, 46], up: [-0.6, 1, 0.3], fwd: '-z', rf: { knee: [16, 24, 30], to: [40, 7, 56] }, lf: { knee: [-36, 26, 34], to: [-40, 7, 66] },
          lh: { to: [-48, 6, 60] }, rh: { to: ['Y.backHi', [0, 6, 0]] } }, hl: ['rf', 'lf', 'lh'] },
      { Y: { at: [4, 40, 14], up: [0, 0.45, 1], rh: { to: ['P.kneeL', [0, 6, 0]] }, lh: { to: ['P.kneeR', [0, 6, 0]] } },
        P: { reset: 1, at: [2, 14, 70], up: '+z', fwd: '+y', head: ['up', 'fwd'], rf: { to: [-30, 22, 20], pole: 'fwd' }, lf: { to: [30, 22, 20], pole: 'fwd' }, rh: { to: [-40, 8, 110], pole: 'out' }, lh: { to: [44, 8, 110], pole: 'out' } }, hl: ['rh', 'lh'] }
    ] }
 ] },
 { code: '3.2', req: '2 mount escapes', need: 2, t: [
  { n: 'Escape from the mount using the bridge', a: 'upa, trap and roll', cam: { az: 30, el: 34, dist: 300 },
    s: ['Arm: trap their right arm to your chest, left hand on the wrist, right hand on the elbow', 'Foot: step your left foot over the outside of their right foot', 'Bridge: drive your hips straight up', 'Roll: turn over your left shoulder, toward the trapped side', 'Posture: land in their guard and sit up straight'],
    k: 'Arm and foot must be trapped on the same side.',
    steps: [
      { Y: FLAT({ lh: { to: 'P.wristR' }, rh: { to: 'P.elbowR' } }), P: as('P', LIB.mountOn('Y', '-x', { rh: { to: ['Y.chest', [0, 4, -8]] }, lh: { to: ['Y.chest', [0, 4, 10]] } })) },
      { Y: { lf: { to: ['P.ankleR', [0, 4, -12]], pole: ['fwd', 'out'] } } },
      { Y: { at: [0, 32, 0], up: [-1, -0.38, 0] }, hl: ['rf', 'lf'] },
      { Y: { at: [0, 26, -12], fwd: [0, 0.45, -0.9] }, P: { at: [-16, 40, -30], up: [-0.35, 0.45, -1] }, hl: ['rf', 'lf'] },
      { P: as('P', gBottom('-x', [0, -40])), Y: as('Y', gTop('-x', [0, -40], { up: [-0.12, 1, 0], rh: { to: '#.hipFrontL', pole: ['down', 'back'] }, lh: { to: '#.hipFrontR', pole: ['down', 'back'] } })), hl: ['rh', 'lh'] }
    ] },
  { n: 'Knee-elbow mount escape', a: 'elbow escape', cam: { az: 20, el: 40, dist: 300 },
    s: ['Side: turn onto your right side, elbows in, hands on their hips', 'Flatten: straighten your right leg along the mat', 'Pry: your right elbow pushes their left knee back as your right knee slides inside it', 'Switch: turn to your left side and free your left knee the same way', 'Guard: close your legs around them'],
    k: 'Frames go on the hips. Never push their chest with straight arms.',
    steps: [
      { Y: FLAT({ at: [0, 14, 0], fwd: [0, 0.65, 0.75], rh: { to: ['P.hipFrontL', [0, 0, 0]] }, lh: { to: ['P.hipFrontR', [0, 0, 0]] } }), P: as('P', LIB.mountOn('Y', '-x')) },
      { Y: { rf: { to: [64, 9, 10], pole: 'fwd' } } },
      { Y: { rh: { to: ['P.kneeL', [0, 8, -4]], elbow: ['P.kneeL', [-8, 10, -6]] }, rf: { knee: ['P.kneeL', [6, 6, -14]], to: ['P.ankleL', [0, 2, -10]] } } },
      { Y: { fwd: [0, 0.65, -0.75], lh: { to: ['P.kneeR', [0, 8, 4]], elbow: ['P.kneeR', [-8, 10, 6]] }, lf: { knee: ['P.kneeR', [6, 6, 14]], to: ['P.ankleR', [0, 2, 10]] } } },
      { Y: as('Y', gBottom('-x')), P: as('P', gTop('-x')), hl: ['rf', 'lf'] }
    ] }
 ] },
 { code: '3.3', req: '2 back control escapes', need: 2, t: [
  { n: 'Back escape to the underhook side', a: 'shoulders to the mat', cam: { az: 25, el: 42, dist: 300 },
    s: ['Neck: both hands on their choking (right) arm, chin down', 'Side: lean toward their underhook side, your left', 'Slide: scoot down until your shoulders reach the mat beside them', 'Hips: push their left hook off and bring your hips over that leg', 'Turn: face them and come up on top'],
    k: 'Once your back is on the mat there is no back control. Guard the neck the whole way.',
    steps: [
      { P: { reset: 1, at: [0, 14, 0], up: '-x', fwd: '+y', head: ['up', 'fwd'], rf: { to: ['Y.thighInR', [0, 4, 0]], pole: ['fwd', 'out'] }, lf: { to: ['Y.thighInL', [0, 4, 0]], pole: ['fwd', 'out'] },
          rh: { to: ['Y.collarL', [0, 2, 0]], elbow: ['Y.shoulderR', [0, 4, 0]] }, lh: { to: ['Y.chest', [-4, 0, 0]], elbow: ['Y.armpitL', [0, -6, 0]] } },
        Y: { reset: 1, at: [10, 40, 0], up: [-1, 0.25, 0], fwd: '+y', head: ['up', 'fwd'], rf: { to: [86, 14, 22], pole: 'fwd' }, lf: { to: [86, 14, -22], pole: 'fwd' },
          rh: { to: ['P.forearmR', [0, 4, 0]] }, lh: { to: ['P.wristR', [0, 4, 0]] } }, hl: ['rh', 'lh'] },
      { Y: { at: [10, 36, -10], fwd: [0, 0.85, -0.5] }, hl: ['rf', 'lf'] },
      { Y: { at: [24, 20, -30], up: [-1, -0.05, 0.1], chest: { up: [-1, -0.15, 0.05] }, fwd: [0, 1, -0.2], rf: { to: [90, 9, 0], pole: 'fwd' }, lf: { to: [86, 9, -36], pole: 'fwd' } },
        P: { lf: { to: ['Y.thighInL', [0, 4, 0]], pole: ['fwd', 'out'] } }, hl: ['rf', 'lf'] },
      { Y: { at: [10, 24, -26], up: [-1, 0, -0.2], fwd: [0, 0.6, 0.8], lh: { to: 'P.ankleL', pole: ['down', 'out'] }, rf: { to: [60, 9, 10], pole: 'fwd' } },
        P: { lf: { to: [60, 8, -44], pole: ['fwd', 'out'] } }, hl: ['lh', 'rf'] },
      { Y: as('Y', LIB.sideOn('P', '-x', -1)), P: { reset: 1, at: [0, 14, 0], up: '-x', fwd: '+y', head: ['up', 'fwd'], rf: { to: [80, 9, 14], pole: 'fwd' }, lf: { to: [80, 9, -14], pole: 'fwd' }, rh: { to: [-30, 8, 34], pole: 'out' }, lh: { to: ['Y.ribsR', [0, 6, 0]] } }, hl: ['rh', 'lh', 'rf', 'lf'] }
    ] },
  { n: 'Back escape clearing the hook', a: 'step over the hook', cam: { az: 25, el: 42, dist: 300 },
    s: ['Neck: both hands on their choking (right) arm', 'Hook: straighten your right leg and push their right hook off with your right hand', 'Trap: step your right foot over their right foot so the hook cannot return', 'Hips: hip escape over the trapped leg to the mat on your right', 'Turn: elbow in, face them and come up on top'],
    k: 'Only one hand clears hooks. The other always guards the neck.',
    steps: [
      { P: { reset: 1, at: [0, 14, 0], up: '-x', fwd: '+y', head: ['up', 'fwd'], rf: { to: ['Y.thighInR', [0, 4, 0]], pole: ['fwd', 'out'] }, lf: { to: ['Y.thighInL', [0, 4, 0]], pole: ['fwd', 'out'] },
          rh: { to: ['Y.collarL', [0, 2, 0]], elbow: ['Y.shoulderR', [0, 4, 0]] }, lh: { to: ['Y.chest', [-4, 0, 0]], elbow: ['Y.armpitL', [0, -6, 0]] } },
        Y: { reset: 1, at: [10, 40, 0], up: [-1, 0.25, 0], fwd: '+y', head: ['up', 'fwd'], rf: { to: [86, 14, 22], pole: 'fwd' }, lf: { to: [86, 14, -22], pole: 'fwd' },
          rh: { to: ['P.forearmR', [0, 4, 0]] }, lh: { to: ['P.wristR', [0, 4, 0]] } }, hl: ['rh', 'lh'] },
      { Y: { rf: { to: [92, 16, 14], pole: 'fwd' }, rh: { to: ['P.ankleR', [0, 6, 0]], pole: ['down', 'out'] } }, P: { rf: { to: [56, 10, 36], pole: ['fwd', 'out'] } }, hl: ['rh', 'rf'] },
      { Y: { rf: { to: ['P.ankleR', [-2, 8, 10]], pole: ['fwd', 'out'] } } },
      { Y: { at: [22, 22, 26], up: [-1, -0.05, -0.1], fwd: [0, 0.7, -0.7], rh: { to: ['P.forearmR', [0, 4, 0]] } }, hl: ['rf', 'lf'] },
      { Y: as('Y', LIB.sideOn('P', '-x', 1)), P: { reset: 1, at: [0, 14, 0], up: '-x', fwd: '+y', head: ['up', 'fwd'], rf: { to: [80, 9, 14], pole: 'fwd' }, lf: { to: [80, 9, -14], pole: 'fwd' }, lh: { to: [-30, 8, -34], pole: 'out' }, rh: { to: ['Y.ribsL', [0, 6, 0]] } }, hl: ['rh', 'lh', 'rf', 'lf'] }
    ] }
 ] },
 { code: '3.4', req: '2 knee on belly escapes', need: 2, t: [
  { n: 'Knee on belly escape pushing the belt knot', a: 'half technical lift + ankle pick', cam: ESC,
    s: ['Frame: both hands on their knee at your belt knot', 'Push: push the knee down toward your feet while you hip escape away', 'Lift: come up into a half technical lift, left hand posted, right foot flat', 'Pick: catch their near ankle and drive your shoulder into their thigh'],
    k: 'Push and escape at the same time. Pushing alone only tires your arms.',
    steps: [
      { Y: FLAT({ rh: { to: ['P.kneeR', [0, 4, 4]] }, lh: { to: ['P.kneeR', [0, 4, -6]] } }), P: as('P', LIB.kobOn('Y', '-x', 1)) },
      { Y: { at: [4, 14, -22], fwd: [0, 0.6, 0.8] }, P: { at: [-4, 72, 22], rf: { knee: [16, 22, 4], to: [30, 7, 18] } }, hl: ['rh', 'lh', 'rf', 'lf'] },
      { Y: { reset: 1, at: [2, 18, -26], up: [-0.45, 1, 0.2], fwd: '+z', head: 'up', lh: { to: [-26, 6, -46], pole: ['back', 'out'] }, rh: { to: ['P.kneeR', [0, 4, -4]] },
          rf: { to: [26, 6, -10], pole: 'fwd' }, lf: { to: [44, 8, -48], pole: 'up' } }, hl: ['lh', 'rf'] },
      { Y: { reset: 1, at: [8, 44, -6], up: [0.1, 0.5, 1], fwd: '+z', head: 'up', rf: { knee: [20, 8, -12], to: [24, 6, -52] }, lf: { knee: [-6, 8, -14], to: [-8, 6, -54] },
          rh: { to: ['P.ankleR', [0, 4, 0]] }, lh: { to: ['P.kneeL', [0, 6, 0]] } },
        P: { reset: 1, at: [-2, 40, 44], up: [0.1, 1, 0.55], fwd: '-z', rf: { to: [26, 7, 22], pole: 'fwd' }, lf: { to: [-34, 7, 34], pole: 'fwd' }, rh: { to: ['Y.backHi', [0, 6, 0]] }, lh: { to: [-40, 40, 70] } }, hl: ['rh', 'lh'] }
    ] },
  { n: 'Knee on belly escape to half guard', a: 'knee-elbow escape', cam: ESC,
    s: ['Hand: right palm on their knee, elbow bent, left hand guarding your collar', 'Shrimp: hip escape away as you push their knee toward your legs', 'Knee: bring your right knee in between you as a shield', 'Half guard: trap their right leg between your legs'],
    k: 'Push with the near hand only. Reaching across with the far arm gives up the armbar.',
    steps: [
      { Y: FLAT({ rh: { to: ['P.kneeR', [0, 4, 4]], pole: ['down', 'out'] }, lh: { to: ['Y.collarR', [0, 4, 0]], pole: ['down', 'out'] } }), P: as('P', LIB.kobOn('Y', '-x', 1)) },
      { Y: { at: [4, 14, -20], fwd: [0, 0.6, 0.8] }, P: { at: [-4, 70, 22], rf: { knee: [10, 24, 2], to: [26, 7, 14] } }, hl: ['rf', 'lf'] },
      { Y: { rf: { knee: [-6, 28, 0], to: [22, 22, 8] } } },
      { Y: { at: [4, 14, -14], fwd: [0, 0.75, 0.6], rf: { to: ['P.ankleR', [0, 6, 2]], pole: ['fwd', 'out'] }, lf: { to: ['P.ankleR', [0, -2, 8]], pole: ['fwd', 'out'] } },
        P: { at: [-6, 46, 16], up: [-0.2, 1, -0.4], rf: { knee: [16, 8, 8], to: [50, 7, 10] }, lf: { to: [-30, 7, 60], pole: 'fwd' } }, hl: ['rf', 'lf'] }
    ] }
 ] }
] });
