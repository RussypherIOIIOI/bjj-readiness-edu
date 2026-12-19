// What a learner cannot see: for every highlighted hand or foot, is it hidden from the step's camera, does its badge end on another limb,
// is it under the close-up box or out of the frame? usage: node tools/look.js [id regex]
// A hidden limb gets a hollow, dashed badge. That is acceptable only when the step's close-up shows the limb, or when the step is about something else.
// Contacts and grips still need your own eyes.
const { P3, TECH } = require('../load.js')(); const re = new RegExp(process.argv[2] || '.');
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a.reduce((z, v, i) => z + v * b[i], 0), len = a => Math.sqrt(dot(a, a)), norm = a => a.map(v => v / (len(a) || 1)), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const R = P3.R, S = P3.S, END = { rh: 'hdR', lh: 'hdL', rf: 'anR', lf: 'anL' }, NAME = { rh: 'right hand', lh: 'left hand', rf: 'right leg', lf: 'left leg' }, BADGE = { rh: 'RH', lh: 'LH', rf: 'RL', lf: 'LL' };
const ASPECTS = [1140 / 750, 16 / 11]; // review sheet, page
function parts(fig, who) {
  const K = fig.K, p = (a, b, r, limb, n) => ({ a: K[a], b: K[b], r, limb, n: (who === 'Y' ? 'your ' : 'their ') + n });
  return [p('hipL', 'hipR', R.hipBar, '', 'hips'), p('pelvis', 'mid', R.ab, '', 'belly'), p('mid', 'nb', R.ch, '', 'chest'), p('shL', 'shR', R.shBar, '', 'shoulders'), p('nb', 'head', R.neck, '', 'neck'), p('head', 'head', S.headR, '', 'head'),
    p('shR', 'elR', R.ua, 'rh', 'right arm'), p('elR', 'hdR', R.fa, 'rh', 'right arm'), p('shL', 'elL', R.ua, 'lh', 'left arm'), p('elL', 'hdL', R.fa, 'lh', 'left arm'),
    p('hipR', 'knR', R.th, 'rf', 'right leg'), p('knR', 'anR', R.sh, 'rf', 'right leg'), p('anR', 'toR', R.ft, 'rf', 'right foot'), p('hipL', 'knL', R.th, 'lf', 'left leg'), p('knL', 'anL', R.sh, 'lf', 'left leg'), p('anL', 'toL', R.ft, 'lf', 'left foot')].map(q => Object.assign(q, { who }));
}
// distance along the ray (camera to point) where it enters the part, or null
function hit(C, E, q) {
  const D = sub(E, C), L = len(D), d = norm(D);
  for (let s = 20; s < L - 7; s += 1.5) { const x = C.map((v, i) => v + d[i] * s), ab = sub(q.b, q.a), t = Math.max(0, Math.min(1, dot(sub(x, q.a), ab) / (dot(ab, ab) || 1))); if (len(sub(x, q.a.map((v, i) => v + ab[i] * t))) < q.r * 0.92) return s; }
  return null;
}
let bad = 0;
for (const id of Object.keys(TECH).filter(k => re.test(k))) {
  let views; try { views = P3.stepViews(P3.build(TECH[id])); } catch (e) { console.log(id, 'does not build:', e.message); continue; }
  views.forEach((v, i) => {
    if (v.textOnly || !v.fd.Y) return;
    const cam = v.cam, C = P3.camPos(cam), at = cam.at || [0, 30, 0], f = norm(sub(at, C)), rt = norm(cross(f, [0, 1, 0])), up = cross(rt, f), tan = Math.tan(18 * Math.PI / 180);
    const ndc = (p, asp) => { const d = sub(p, C), z = dot(d, f); return [dot(d, rt) / (z * tan * asp), dot(d, up) / (z * tan)]; };
    const all = parts(v.fd.Y, 'Y').concat(v.fd.P ? parts(v.fd.P, 'P') : []), out = [];
    const boxed = p => v.cam.inset && ASPECTS.some(asp => { const [x, y] = ndc(p, asp); return y > 1 - 2 * 0.56 && (v.cam.insetLeft ? x < -1 + 2 * 0.41 : x > 1 - 2 * 0.41); });
    (v.fd.hl || []).forEach(l => {
      const E = v.fd.Y.K[END[l]]; if (!E) return;
      if (ASPECTS.some(asp => ndc(E, asp).some(q => Math.abs(q) > 0.98))) out.push(BADGE[l] + ' out of the frame');
      if (boxed(E)) out.push(BADGE[l] + ' is under the close-up box');
      const front = all.filter(q => !(q.who === 'Y' && q.limb === l)).map(q => ({ q, s: hit(C, E, q) })).filter(h => h.s != null).sort((a, b) => a.s - b.s)[0];
      if (!front || !P3.limbHidden(v.fd, C, l, END[l])) return; // partly visible is visible
      out.push(front.q.who === 'Y' && front.q.limb && front.q.limb[1] === l[1] ? `${BADGE[l]} badge is dashed: your ${NAME[l]} is hidden behind ${front.q.n}` : `your ${NAME[l]} is hidden behind ${front.q.n}`);
    });
    ['Y', 'P'].forEach(w => v.fd[w] && ['head', 'anR', 'anL', 'hdR', 'hdL'].forEach(n => { const p = v.fd[w].K[n]; if (ASPECTS.some(asp => ndc(p, asp).some(q => Math.abs(q) > 1.02))) out.push((w === 'Y' ? 'your ' : 'their ') + n + ' is outside the picture'); }));
    if (v.fd.Y && boxed(v.fd.Y.K.head)) out.push('your head is under the close-up box');
    if (v.fd.P && boxed(v.fd.P.K.head)) out.push('their head is under the close-up box');
    if (out.length) { bad++; console.log(id, 'step', i + 1 + (v.cam.inset ? ' (close-up: ' + (v.fd.focus && v.fd.focus.say || '') + ')' : ''), '|', out.join(' | ')); }
  });
}
console.log(bad ? bad + ' steps to look at' : 'nothing hidden');
