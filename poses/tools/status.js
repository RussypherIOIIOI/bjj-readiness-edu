// One line per card in cards/: engine warnings, blend faults, words-only steps, cuts, hold. usage: node tools/status.js [id regex]
const { P3, TECH } = require('../load.js')(); const re = new RegExp(process.argv[2] || '.');
for (const id of Object.keys(TECH).filter(k => re.test(k))) {
  const T = TECH[id]; let out;
  try {
    const b = P3.build(T); let w = 0; const bad = [];
    b.forEach((s, i) => {
      [[s.sol, s.touch]].concat((s.via || []).map(v => [v.sol, null])).forEach(([q, t]) => { w += P3.check(q, t).filter(x => !/(forearm|upper arm) \/ their . (forearm|upper arm)/.test(x)).length; });
      if (i && P3.blendCheck(b[i - 1], s).length + P3.gripCheck(b[i - 1], s).length + P3.ownCheck(b[i - 1], s).length) bad.push(i + '->' + (i + 1));
    });
    out = `${b.length} steps | warnings ${w} | blends ${bad.length ? 'BAD ' + bad.join(' ') : 'ok'}`;
  } catch (e) { out = 'does not build: ' + e.message; }
  const words = T.steps.map((s, i) => s.textOnly ? i + 1 : 0).filter(Boolean), cuts = T.steps.map((s, i) => s.cut ? i + 1 : 0).filter(Boolean);
  console.log(id.padEnd(7), out, words.length ? '| words only: ' + words : '', cuts.length ? '| cut into: ' + cuts : '', T.publish ? '| published' : '', T.hold ? '| ' + T.hold : '');
}
