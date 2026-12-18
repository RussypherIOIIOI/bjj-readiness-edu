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
  const src = files.map(f => {
    const t = fs.readFileSync(path.join(dir, f), 'utf8');
    if (!f.startsWith('cards/')) return t;
    try { new Function(t); } catch (e) { console.error('skipped ' + f + ': ' + e.message); return ''; } // one broken card file must not stop the others
    // ...nor one that fails while it runs; and a card file that replaces a shared CG position another file made is reported
    return `;(function () { var __cg = {}; Object.keys(CG).forEach(function (k) { __cg[k] = CG[k]; });
try {\n${t}\n} catch (e) { console.error('card file ${f} failed while loading: ' + e.message); }
Object.keys(__cg).forEach(function (k) { if (CG[k] !== __cg[k]) console.error('card file ${f} replaces CG.' + k + ', which another file made'); }); })();`;
  }).join('\n');
  const out = new Function('Pose3D', 'window', src + '\n;return { TECH: TECH, LIB: LIB, SECS: typeof SECS === "undefined" ? [] : SECS };')(P3, undefined);
  return Object.assign({ P3, files, dir }, out);
};
module.exports.list = list;
