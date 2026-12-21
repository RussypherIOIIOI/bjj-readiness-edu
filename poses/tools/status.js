// One line per card in cards/: engine warnings, blend faults, words-only steps, cuts, hold.
// LOOSE lists named contacts that allow more than 6 cm and are more than 5 cm apart as solved: if the text says they touch, close the gap; if it only means near, mark the contact near: true. usage: node tools/status.js [id regex]
const { P3, TECH } = require('../load.js')(); const re = new RegExp(process.argv[2] || '.');
// The same head-spin rule as tween-check.js: the face may not turn 60 degrees further than the straight way from one step to the next.
const face = g => { const v = g.K.fc.map((x, i) => x - g.K.head[i]), l = Math.hypot(...v), F = g.frames.chest; return [F.right, F.up, F.fwd].map(u => (v[0] * u[0] + v[1] * u[1] + v[2] * u[2]) / l); };
const ang = (a, b) => Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))) * 57.3;
const spin = (a, b, w) => { let sum = 0, pr = face(a[w]); for (let i = 1; i <= 60; i++) { const f = face(P3.mix(a, b, i / 60)[w]); sum += ang(pr, f); pr = f; } return sum - ang(face(a[w]), face(b[w])); };
for (const id of Object.keys(TECH).filter(k => re.test(k))) {
  const T = TECH[id]; let out;
  try {
    const b = P3.build(T); let w = 0; const bad = [], loose = [];
    b.forEach((s, i) => {
      P3.contacts(s.sol, s.touch).forEach(r => { if (r.c.gap > 6 && r.c.gap < 100 && !r.c.near && r.gap > 5) loose.push((i + 1) + ': ' + (r.c.say || r.c.a) + ' ' + r.gap.toFixed(0) + ' cm'); });
      [[s.sol, s.touch]].concat((s.via || []).map(v => [v.sol, null])).forEach(([q, t]) => { w += P3.check(q, t).filter(x => !/(forearm|upper arm) \/ their . (forearm|upper arm)/.test(x)).length; });
      if (i && P3.blendCheck(b[i - 1], s).length + P3.gripCheck(b[i - 1], s).length + P3.ownCheck(b[i - 1], s).length) bad.push(i + '->' + (i + 1));
      else if (i && !(s.cut || s.textOnly || b[i - 1].textOnly)) { const A = P3.frameOf(b[i - 1]), B = P3.frameOf(s); if (['Y', 'P'].some(w => A[w] && B[w] && A[w].K.fc && B[w].K.fc && spin(A, B, w) >= 60)) bad.push(i + '->' + (i + 1) + ' (head spins)'); }
    });
    out = `${b.length} steps | warnings ${w} | blends ${bad.length ? 'BAD ' + bad.join(' ') : 'ok'}` + (loose.length ? ' | LOOSE ' + loose.join('; ') : '');
  } catch (e) { out = 'does not build: ' + e.message; }
  const words = T.steps.map((s, i) => s.textOnly ? i + 1 : 0).filter(Boolean), cuts = T.steps.map((s, i) => s.cut ? i + 1 : 0).filter(Boolean);
  console.log(id.padEnd(7), out, words.length ? '| words only: ' + words : '', cuts.length ? '| cut into: ' + cuts : '', T.publish ? '| published' : '', T.hold ? '| ' + T.hold : '');
}
