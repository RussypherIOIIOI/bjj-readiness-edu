// Gracie Barra naming and versions. Applied to G.json -> G.gb.json
const fs = require('fs');
const G = JSON.parse(fs.readFileSync('G.json', 'utf8'));
const { P3: Pose3D, TECH, LIB, SECS } = require('./load.js')();

// Publish gate: a card gets its 3D view only when the engine's checks are clean on every frame
// (no hand or foot short of its target, nothing below the mat, no two bodies passing through
// each other, on the steps or in the blends between them) and it is not on hold after a visual review. Otherwise it stays text only.
const gate = (id, t) => {
  if (t.hold) return 'on hold: ' + t.hold;
  if (!TECH[id]) return 'no poses';
  if (t.s && TECH[id].steps.length !== t.s.length) return 'step count ' + TECH[id].steps.length + ' != text ' + t.s.length;
  // one step may be words only (textOnly) when the figures cannot show it; every other frame must pass review
  const words = TECH[id].steps.filter(d => d.textOnly).length;
  if (words > 1) return words + ' text-only steps (at most 1)';
  const bad = [];
  const built = Pose3D.build(TECH[id]);
  built.forEach((st, i) => {
    [[st.sol, '', st.touch]].concat((st.via || []).map(v => [v.sol, ' (via)'])).forEach(([sol, tag, tc]) => {
      if (!sol) return;
      const w = Pose3D.check(sol, tc).filter(x => !/(forearm|upper arm) \/ their . (forearm|upper arm)/.test(x));
      if (w.length) bad.push('step ' + (i + 1) + tag + ': ' + w.join(' | '));
    });
  });
  // Play must not move one body through the other, or a limb through its own body, between steps
  built.slice(1).forEach((st, i) => {
    const w = Pose3D.blendCheck(built[i], st).concat(Pose3D.gripCheck(built[i], st), Pose3D.ownCheck(built[i], st));
    if (w.length) bad.push('blend ' + (i + 1) + '->' + (i + 2) + ': ' + w.map(o => o.n + ' ' + o.over.toFixed(0) + ' cm too deep').join(' | '));
  });
  return bad.length ? bad.join('; ') : null;
};
const held = [];
// Fundamentals: text comes from the posed file so steps and images match exactly.
const s1 = SECS[0];
const sec1 = G.find(s => s.id === '1');
s1.items.forEach(it => {
  const dst = sec1.items.find(x => x.code === it.code);
  dst.req = it.req; dst.need = it.need;
  dst.t = it.t.map((t, i) => {
    const why = gate(it.code + '-' + i, t);
    if (why) held.push(it.code + '-' + i + ' ' + t.n + ': ' + why);
    return { n: t.n, a: t.a, s: t.s, k: t.k, v3: !why };
  });
});

const R = {
  '2.1-0': { n: 'Hook punch defense: block, clinch and hip throw', a: 'GB1 self-defense' },
  '2.2-0': { n: 'Escape from the standing rear choke', a: 'GB1 self-defense' },
  '2.3-0': { n: 'Escape from the standing side headlock', a: 'GB1 self-defense' },
  '2.4-0': { n: 'Escape from the standing side headlock with punches', a: 'GB1 self-defense' },
  '2.5-0': { n: 'Double lapel grab escape + outside hook takedown + straight armbar', a: 'GB1 self-defense',
    s: ['Pin: trap both of their wrists against your chest with your hands', 'Step: step your left foot outside their right foot and come chest to chest', 'Hook: reap your right leg behind their right leg (outside hook) and drive them down', 'Control: land on top still holding the trapped arm', 'Armbar: step over the head and finish a straight armbar'],
    k: 'Keep their hands pinned to your chest the whole time, so they cannot punch or post.' },
  '2.6-0': { n: 'Escape from the front bear hug over the arms + hip throw + knee on belly', a: 'GB1 self-defense',
    s: ['Base: drop your hips back and low so they cannot lift you', 'Frame: hands on their hips to make space between your hips and theirs', 'Grip: wrap one arm around their waist, other hand on their sleeve', 'Throw: step across in front of them and hip throw', 'Control: land in knee on belly'],
    k: 'Space at the hips kills the hug.' },
  '2.7-0': { n: 'Escape from the rear bear hug over the arms + rear takedown + side mount control', a: 'GB1 self-defense',
    s: ['Base: drop your hips and grab their locked hands', 'Shift: slide your hips out to one side', 'Step: place your near leg behind their leg', 'Takedown: reach both hands behind their knee and sit them down backward', 'Control: follow them down into side mount'],
    k: 'Get your hips lower than theirs before you try anything.' },
  '2.8-0': { n: 'Distance management + technical lift', a: 'GB1 self-defense' },
  '2.9-0': { n: 'Blocking punches from the guard with the knee shield + up-kick', a: 'GB1 self-defense' },
  '2.10-0': { n: 'Blocking punches from the closed guard + clinch + sweep or triangle', a: 'GB1 self-defense' },
  '2.11-0': { n: 'Escape from the ground headlock', a: 'GB1 self-defense, frame and leg over the head' },
  '2.12-0': { n: 'Jab to the double leg takedown', a: 'GB1 self-defense' }, // the checklist line is the jab and double leg attack; the steps teach exactly that
  '2.13-0': { n: 'Jab and cross to the single leg takedown', a: 'GB1 self-defense' },
  '2.14-0': { n: 'Double leg defense: sprawl', a: 'GB1 self-defense' },
  '2.15-0': { n: 'Front kick defense with the elbow', a: 'GB1 self-defense' }, // the elbow redirects the kick (checklist: defense of front kick using elbow)
  '3.1-0': { n: 'Escape from side mount + recovering the guard', a: 'hip escape' },
  '3.1-1': { n: 'Escape from side mount going to the knees', a: 'underhook escape' },
  '3.2-0': { n: 'Escape from the mount using the bridge', a: 'upa' },
  '3.2-1': { n: 'Knee-elbow mount escape', a: 'elbow escape' },
  '3.3-0': { n: 'Back escape: shoulders to the mat on the underhook side', a: '' },
  '3.3-1': { n: 'Back escape: clearing the hook', a: '' },
  '3.4-0': { n: 'Knee on belly escape pushing the belt knot + half technical lift + ankle pick', a: 'GB1',
    s: ['Frame: both hands on their knee at your belt knot', 'Push: push the knee down toward your feet while you hip escape away', 'Lift: come up into a half technical lift, left hand posted, right foot flat', 'Pick: catch their near ankle and drive your shoulder into their thigh'],
    k: 'Push and escape at the same time. Pushing alone only tires your arms.' },
  '3.4-1': { n: 'Knee on belly escape turning in to the single leg', a: 'scoop the shin' }, // the steps teach the single leg, not half guard
  '4.1-0': { n: 'Pulling to the closed guard using the foot on the hip', a: 'GB1' },
  '4.2-0': { n: 'Scissor sweep', a: 'GB1',
    s: ['Grips: collar and the sleeve on the side you sweep to', 'Angle: open the guard, hip out, shin across their belly', 'Leg: other leg lies flat on the mat against their knee', 'Load: pull them forward onto your shin', 'Scissor: top leg kicks across, bottom leg chops back', 'Mount: follow them over into mount'] },
  '4.2-1': { n: 'Sit-up sweep', a: 'GB1, also called hip bump sweep',
    s: ['Trigger: they posture up tall in your closed guard', 'Sit up: open the guard and sit up onto your left hand', 'Reach: your right arm goes over their left shoulder and clamps their arm above the elbow', 'Bump: drive your hips up and into them, toward the trapped arm', 'Mount: follow them over into mount'],
    k: 'If they push forward into you instead, the kimura and guillotine are open.' },
  '4.2-2': { n: 'Pendulum sweep', a: 'GB1, also called flower sweep' },
  '4.3-0': { n: 'Tripod sweep', a: 'open guard, GB1' },
  '4.3-1': { n: 'Spider guard sweep', a: '' },
  '4.3-2': { n: 'Lasso guard sweep', a: '' },
  '4.4-0': { n: 'Half guard underhook sweep with the foot grab', a: 'old school sweep' },
  '4.4-1': { n: 'Half guard underhook to the knee tap', a: 'dogfight' },
  '4.4-2': { n: 'Half guard roll-under sweep', a: 'plan B' },
  '4.5-0': { n: 'De la Riva tripod sweep', a: '' },
  '4.5-1': { n: 'De la Riva sit-up to the single leg', a: '' },
  '4.6-0': { n: 'Butterfly hook sweep', a: 'GB1' },
  '4.6-1': { n: 'Butterfly sweep with the overhook', a: '' },
  '5.1-0': { n: 'Opening the guard on the knees, hands on the hips', a: 'tailbone break' },
  '5.1-1': { n: 'Opening the guard on the knees with one knee up', a: 'combat base' },
  '5.1-2': { n: 'Opening the guard on the knees with both hands on the pants', a: 'GB1',
    s: ['Posture: back straight, head up, both hands grip their pants at the knees', 'Knee: slide one knee to the centre under their tailbone', 'Step: move the other knee back and out at 45 degrees', 'Open: push their knees down and apart until the ankles unlock', 'Pass: keep the pant grips and start the pass'],
    k: 'Elbows stay inside their thighs. Your hands never go to the mat.' },
  '5.2-0': { n: 'Opening the guard standing up with sleeve control', a: '' },
  '5.2-1': { n: 'Opening the guard standing up with two hands on the pants', a: 'GB1',
    s: ['Grip: both hands on their pants at the knees, posture tall', 'Stand: get to your feet one at a time, hips forward', 'Wedge: bring one knee to the centre against their tailbone', 'Open: sit your hips back and push the knees down until the ankles unlock', 'Control: keep the pant grips as the legs open'],
    k: 'Hips stay under you. If you lean forward they pull you back down.' },
  '5.3-0': { n: 'Knee slice pass', a: 'half guard' },
  '5.3-1': { n: 'Hip switch half guard pass', a: '' },
  '5.3-2': { n: 'Half guard pass using the hook + hip elevation + transition to mount', a: 'GB1' },
  '5.4-0': { n: 'Toreando pass', a: 'bullfighter pass' },
  '5.4-1': { n: 'Spider guard pass', a: '' },
  '5.4-2': { n: 'Lasso guard pass', a: '' },
  '5.5-0': { n: 'De la Riva pass to the knee slice', a: '' },
  '5.5-1': { n: 'Leg drag guard pass', a: 'GB1' },
  '5.6-0': { n: 'Butterfly guard pass, knees to one side', a: '' },
  '5.6-1': { n: 'Butterfly guard pass with the body lock', a: '' },
  '6.1-0': { n: 'Taking the back from the closed guard', a: 'arm drag, GB1' },
  '6.1-1': { n: 'Taking the back from the turtle position + seatbelt grip', a: 'GB1' },
  '6.1-2': { n: 'Taking the back from the mount', a: 'gift wrap' },
  '7.1-0': { n: 'Cross collar choke from closed guard with four fingers inside the collar', a: 'GB1' },
  '7.1-1': { n: 'Straight armbar from closed guard', a: 'GB1' },
  '7.1-2': { n: 'Triangle choke from closed guard', a: 'GB1' },
  '7.1-3': { n: 'Kimura from closed guard', a: 'GB1' },
  '7.1-4': { n: 'Omoplata from closed guard', a: '' },
  '7.2-0': { n: 'Americana from the mount', a: 'GB1' },
  '7.2-1': { n: 'Straight armbar from the mount', a: 'GB1' },
  '7.2-2': { n: 'Cross collar choke from the mount', a: 'GB1' },
  '7.2-3': { n: 'Ezekiel choke from the mount', a: '' },
  '7.3-0': { n: 'Paper cutter choke from side mount', a: '' },
  '7.3-1': { n: 'Spinning armbar from knee on belly', a: 'GB1' },
  '7.3-2': { n: 'Kimura from side mount', a: '' },
  '7.4-0': { n: 'Rear naked choke', a: 'GB1' },
  '7.4-1': { n: 'Bow and arrow choke', a: '' },
  '7.4-2': { n: 'Straight armbar from the back', a: '' },
  '7.5-0': { n: 'Kimura from top half guard', a: '' },
  '7.5-1': { n: 'Head and arm choke from top half guard', a: 'arm triangle' },
  '7.5-2': { n: "D'Arce choke from top half guard", a: '' },
  '7.6-0': { n: 'Kimura from half guard bottom', a: '' },
  '7.6-1': { n: 'Loop choke from half guard bottom', a: '' },
  '7.6-2': { n: 'Triangle from the knee shield', a: '' },
  '7.7-0': { n: 'Clock choke', a: 'GB1, from the turtle' },
  '7.7-1': { n: 'Anaconda choke', a: 'from the turtle' },
  '7.8-0': { n: 'Straight footlock from the open guard', a: 'GB1, sit back' },
  '7.8-1': { n: 'Straight footlock from single-leg X', a: '' },
  '7.9-0': { n: 'Wrist lock from closed guard', a: '' },
  '7.9-1': { n: 'Wrist lock when they defend the armbar', a: '' },
  '8.1-0': { n: 'One-hand shoulder throw', a: 'ippon seoi nage, GB1' },
  '8.1-1': { n: 'Body drop', a: 'tai otoshi' },
  '8.1-2': { n: 'Double leg takedown', a: 'morote gari, GB1' },
  '8.2-0': { n: 'Outside trip', a: 'o soto gari, GB1' },
  '8.2-1': { n: 'Inside trip', a: 'o uchi gari, GB1' },
  '8.2-2': { n: 'Inside foot sweep', a: 'ko uchi gari' },
  '8.3-0': { n: 'Hip throw', a: 'o goshi, GB1' },
  '8.3-1': { n: 'Sweeping hip throw', a: 'harai goshi' },
  '8.4-0': { n: 'Circle throw', a: 'tomoe nage' },
  '8.4-1': { n: 'Corner reversal', a: 'sumi gaeshi' }
};
let applied = 0;
G.forEach(sec => sec.items.forEach(it => it.t.forEach((t, i) => {
  const id = it.code + '-' + i, r = R[id];
  if (r) { Object.assign(t, r); applied++; }
})));
// Gracie Barra terms in all step text
const swap = s => String(s)
  .replace(/side control/g, 'side mount').replace(/Side control/g, 'Side mount')
  .replace(/hip bump sweep/gi, 'sit-up sweep').replace(/flower sweep/gi, 'pendulum sweep')
  .replace(/cross-collar/gi, m => m[0] === 'C' ? 'Cross collar' : 'cross collar')
  .replace(/technical stand-up/gi, 'technical lift').replace(/straight ankle lock/gi, 'straight footlock');
G.forEach(sec => { sec.title = swap(sec.title); if (sec.note) sec.note = swap(sec.note);
  sec.items.forEach(it => { it.req = swap(it.req); it.t.forEach(t => {
    if (t.s) t.s = t.s.map(swap); if (t.k) t.k = swap(t.k);
    if (t.flow) t.flow = t.flow.map(f => f.map(swap));
  }); }); });
// A card file may reword its own steps when one step holds two positions: TECH[id].text = { s: [...], k: '...' }
// O keeps the values a card's text replaces, so a card that falls back to its reviewed poses also falls back to its reviewed words.
const O = {};
G.forEach(sec => sec.items.forEach(it => it.t.forEach((t, i) => { const id = it.code + '-' + i, T = TECH[id]; if (T && T.text) { O[id] = {}; Object.keys(T.text).forEach(k => { O[id][k] = t[k]; }); Object.assign(t, T.text); } })));
G.find(s => s.id === '2').note = 'These follow the GB1 Fundamentals self-defense techniques. Where GB teaches several answers to the same attack, the card names the one used here.';
// Section 9 sequences with Gracie Barra names
const seq = G.find(s => s.id === '9').items[0].t;
seq[0].flow = [['Stand-up', 'Collar and sleeve grips', ''], ['Takedown', 'Outside trip (o soto gari)', '+2'], ['Position', 'Knee on belly', '+2'], ['Position', 'Mount', '+4'], ['Finish', 'Straight armbar from the mount', 'tap']];
seq[1].flow = [['Stand-up', 'Jab set-up', ''], ['Takedown', 'Double leg takedown', '+2'], ['Pass', 'Knee slice pass', '+3'], ['Position', 'Mount', '+4'], ['Finish', 'Cross collar choke from the mount', 'tap']];
seq[2].flow = [['Stand-up', 'Collar and sleeve grips', ''], ['Guard', 'Pulling to the closed guard', '0'], ['Sweep', 'Scissor sweep', '+2'], ['Position', 'Mount', '+4'], ['Finish', 'Straight armbar from the mount', 'tap']];
seq[3].flow = [['Stand-up', 'Collar tie', ''], ['Takedown', 'Snap-down to the turtle', '+2'], ['Back', 'Seatbelt grip and hooks', '+4'], ['Finish', 'Bow and arrow choke', 'tap']];
// Other sections: a posed card publishes when its entry says publish: true and it passes the gate.
const REVIEWED = JSON.parse(fs.readFileSync('reviewed.json', 'utf8')); // cards in cards/ that passed independent review
// A reviewed card that now fails the gate (its worker is still changing it) keeps its last good version from the previous build.
const ACCEPT = (process.env.ACCEPT || '').split(',').filter(Boolean);
const LAST = fs.existsSync('poses.json') ? JSON.parse(fs.readFileSync('poses.json', 'utf8')) : {}, KEPT = {};
// A kept (reviewed or last good) version keeps the words it was published with, so words and figures never disagree
// (a new step's text with no pose would break the page).
function keepText(t, id) {
  const L = LAST[id]; if (!L) return;
  if (O[id]) Object.keys(O[id]).forEach(k => { t[k] = O[id][k]; });
  if (L.text) Object.assign(t, L.text);
  if (L.s) t.s = L.s;
}
// A published card whose card file did not load (a worker mid-edit, a syntax error) would drop off the page, and its text override
// with it: stop before writing anything.
const LOST = Object.keys(REVIEWED).filter(id => LAST[id] && !TECH[id]);
if (LOST.length) { console.error('STOP: published cards whose card file did not load: ' + LOST.join(', ') + '. Fix the file (see the load errors above) and run again; nothing was written.'); process.exit(1); }
G.forEach(sec => { if (sec.id === '1') return; sec.items.forEach(it => it.t.forEach((t, i) => {
  const id = it.code + '-' + i, T = TECH[id], ok = T && REVIEWED[id];
  delete t.v3;
  if (!T || !(T.publish || ok)) return;
  const why = gate(id, Object.assign({}, t, { hold: ok && T.hold === 'awaiting review' ? null : T.hold }));
  if (!why) t.v3 = true;
  else if (ok && LAST[id]) { t.v3 = true; KEPT[id] = LAST[id]; keepText(t, id); held.push(id + ' ' + t.n + ': KEPT the last good version, the current one fails: ' + why); }
  else held.push(id + ' ' + t.n + ': ' + why);
})); });
// 3D pose data for posed cards only
const POSES = {};
G.forEach(sec => sec.items.forEach(it => it.t.forEach((t, i) => {
  const id = it.code + '-' + i; if (!t.v3 || !TECH[id]) return;
  if (KEPT[id]) { POSES[id] = KEPT[id]; return; }
  const fresh = (T0 => T0.relax ? (rx => Object.assign({}, T0, { steps: T0.steps.map((d, k) => rx[k] ? Object.assign({}, d, { adj: rx[k].adj }) : d) }))(Pose3D.relax(T0)) : T0)(Object.assign({}, TECH[id], { s: t.s || TECH[id].s }));
  // A reviewed card from cards/ whose poses changed since it was published keeps its reviewed version until the change is
  // re-reviewed and accepted: ACCEPT=3.2-0,7.3-0 node gb.js
  if (REVIEWED[id] && LAST[id] && JSON.stringify(fresh) !== JSON.stringify(LAST[id]) && ACCEPT.indexOf(id) < 0) { POSES[id] = LAST[id]; keepText(t, id); held.push(id + ' ' + t.n + ': changed since review, KEPT the reviewed version (ACCEPT=' + id + ' after a re-look)'); return; }
  POSES[id] = fresh; return;
  // The card's own step text drives the on-picture step label.
  const T = Object.assign({}, TECH[id], { s: t.s || TECH[id].s });
  // Bake the two-body solver result so the page does not re-solve on load.
  if (T.relax) { const rx = Pose3D.relax(T); POSES[id] = Object.assign({}, T, { steps: T.steps.map((d, k) => rx[k] ? Object.assign({}, d, { adj: rx[k].adj }) : d) }); }
  else POSES[id] = T;
})));
fs.writeFileSync('G.gb.json', JSON.stringify(G)); // after the poses, so kept versions carry their reviewed words
fs.writeFileSync('poses.json', JSON.stringify(POSES));
console.log('renamed', applied, 'posed', Object.keys(POSES).length, Object.keys(POSES).join(','));
if (held.length) console.log('text only (not published as 3D):\n  ' + held.join('\n  '));
