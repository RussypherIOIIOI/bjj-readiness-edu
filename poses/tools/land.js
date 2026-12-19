// Heights of head, neck, shoulders and pelvis along Play (vias included) for a roll or throw; flags the head below the shoulders.
// usage (from poses/): node tools/land.js "$(pwd)" <id> <step, 1-based: the blend into it> [who=P]
const path = require('path');
const { P3, TECH } = require(path.join(process.argv[2], 'load.js'))(process.argv[2]);
const id = process.argv[3], k = +process.argv[4], who = process.argv[5] || 'P';
const b = P3.build(TECH[id]);
const A = P3.frameOf(b[k - 2]), B = P3.frameOf(b[k - 1]);
let minHead = 1e9, below = 0;
for (let i = 0; i <= 40; i++) {
  const f = P3.mix(A, B, i / 40)[who].K;
  const sh = Math.min(f.shR[1], f.shL[1]);
  minHead = Math.min(minHead, f.head[1]);
  const bad = f.head[1] < sh;
  if (bad) below++;
  if (i % 4 === 0 || bad) console.log(`t ${(i / 40).toFixed(3)} head y ${f.head[1].toFixed(0)} nb y ${f.nb[1].toFixed(0)} min shoulder y ${sh.toFixed(0)} pelvis y ${f.pelvis[1].toFixed(0)}${bad ? '  HEAD BELOW SHOULDERS' : ''}`);
}
console.log('min head y', minHead.toFixed(1), '| samples with head below shoulders:', below, '/ 41 (head radius 10.5: centre below ~14 = on the mat)');
