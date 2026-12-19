// Loads the engine and every pose source in Node. One list for all scripts:
//   lib.js, data.js, s1.js, then every file in cards/ (one file per checklist line, so cards can be worked on side by side).
// const { P3, TECH, files } = require('./load.js')(dir)   // dir defaults to this folder
// Two-body solver results are kept in out/cache/, keyed by the engine and the card's poses, so no tool solves the same card twice.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const list = d => ['lib.js', 'data.js', 's1.js'].concat(fs.existsSync(path.join(d, 'cards')) ? fs.readdirSync(path.join(d, 'cards')).filter(f => /\.js$/.test(f)).sort().map(f => 'cards/' + f) : []);
function cached(P3, engine) {
  const dir = process.env.POSE_CACHE || path.join(__dirname, 'out', 'cache'), relax = P3.relax, build = P3.build;
  P3.relax = function (T, opt) {
    if (opt) return relax(T, opt);
    const pose = T.steps.map(s => [s.Y, s.P, s.touch, s.relax, s.lift, s.first]);
    const f = path.join(dir, crypto.createHash('sha1').update(engine).update(JSON.stringify(pose)).digest('hex') + '.json');
    try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) {}
    const r = relax(T);
    try { fs.mkdirSync(dir, { recursive: true }); const t = f + '.' + process.pid; fs.writeFileSync(t, JSON.stringify(r)); fs.renameSync(t, f); } catch (e) {}
    return r;
  };
  P3.build = function (T) {
    if (!T.relax || T.steps.some(s => s.adj)) return build(T);
    const rx = P3.relax(T);
    return build(Object.assign({}, T, { steps: T.steps.map((s, i) => rx[i] ? Object.assign({}, s, { adj: rx[i].adj }) : s) }));
  };
}
module.exports = function (dir) {
  dir = dir ? path.resolve(dir) : __dirname;
  global.window = undefined;
  const P3 = require(path.join(dir, 'pose3d.js')), files = list(dir);
  if (!P3.cached) { P3.cached = true; cached(P3, fs.readFileSync(path.join(dir, 'pose3d.js'))); }
  // Card files run after the shared files, each in its own function. One that fails because a shared position from a later
  // file does not exist yet is retried once the others have run; one that still fails is reported and skipped.
  const shared = [], cards = [];
  files.forEach(f => {
    const t = fs.readFileSync(path.join(dir, f), 'utf8');
    if (!f.startsWith('cards/')) { shared.push(t); return; }
    try { new Function(t); } catch (e) { console.error('skipped ' + f + ': ' + e.message); return; } // one broken card file must not stop the others
    cards.push(`[${JSON.stringify(f)}, function () {\n${t}\n}]`);
  });
  const src = shared.join('\n') + `
;(function () {
  var todo = [${cards.join(',\n')}], err = {};
  for (var pass = 0; pass < 4 && todo.length; pass++) {
    todo = todo.filter(function (c) {
      var before = {}; Object.keys(CG).forEach(function (k) { before[k] = CG[k]; });
      try { c[1](); } catch (e) { err[c[0]] = e.message; return true; }
      Object.keys(before).forEach(function (k) { if (CG[k] !== before[k]) console.error('card file ' + c[0] + ' replaces CG.' + k + ', which another file made'); });
      return false;
    });
  }
  todo.forEach(function (c) { console.error('card file ' + c[0] + ' failed while loading: ' + err[c[0]]); });
})();`;
  const out = new Function('Pose3D', 'window', src + '\n;return { TECH: TECH, LIB: LIB, SECS: typeof SECS === "undefined" ? [] : SECS };')(P3, undefined);
  return Object.assign({ P3, files, dir }, out);
};
module.exports.list = list;
