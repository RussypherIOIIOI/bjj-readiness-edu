// Loads the engine and every pose source in Node. One list for all scripts:
//   lib.js, data.js, s1.js, then every file in cards/ (one file per checklist line, so cards can be worked on side by side).
// const { P3, TECH, files } = require('./load.js')(dir)   // dir defaults to this folder
const fs = require('fs'), path = require('path');
const list = d => ['lib.js', 'data.js', 's1.js'].concat(fs.existsSync(path.join(d, 'cards')) ? fs.readdirSync(path.join(d, 'cards')).filter(f => /\.js$/.test(f)).sort().map(f => 'cards/' + f) : []);
module.exports = function (dir) {
  dir = dir ? path.resolve(dir) : __dirname;
  global.window = undefined;
  const P3 = require(path.join(dir, 'pose3d.js')), files = list(dir);
  const src = files.map(f => {
    const t = fs.readFileSync(path.join(dir, f), 'utf8');
    if (f.startsWith('cards/')) try { new Function(t); } catch (e) { console.error('skipped ' + f + ': ' + e.message); return ''; } // one broken card file must not stop the others
    return t;
  }).join('\n');
  const out = new Function('Pose3D', 'window', src + '\n;return { TECH: TECH, LIB: LIB, SECS: typeof SECS === "undefined" ? [] : SECS };')(P3, undefined);
  return Object.assign({ P3, files, dir }, out);
};
module.exports.list = list;
