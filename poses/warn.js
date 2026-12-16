// Engine checks on every frame and via pose. usage: node warn.js [id,id,...]   (default: every card)
const { P3, TECH } = require('./load.js')();
const ids = (process.argv[2] || '').split(',').filter(Boolean);
for (const id of (ids.length ? ids : Object.keys(TECH))) {
  if (!TECH[id]) { console.log('missing', id); continue; }
  P3.build(TECH[id]).forEach((s, i) => [[s.sol, '', s.touch]].concat((s.via || []).map(v => [v.sol, ' via'])).forEach(([sol, tag, tc]) => {
    const w = sol ? P3.check(sol, tc).filter(x => !/(forearm|upper arm) \/ their . (forearm|upper arm)/.test(x)) : [];
    if (w.length) console.log(id, (i + 1) + tag, w.join(' | '));
  }));
}
