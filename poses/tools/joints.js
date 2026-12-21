// Solved joint positions per step, for posing the next one. usage: node tools/joints.js <id> [step]
const { P3, TECH } = require('../load.js')();
P3.build(TECH[process.argv[2]]).forEach((s, i) => { if (process.argv[3] && +process.argv[3] !== i + 1) return;
  ['Y', 'P'].forEach(w => s.sol[w] && console.log(i + 1, w, ['pelvis', 'nb', 'head', 'shR', 'shL', 'elR', 'hdR', 'elL', 'hdL', 'hipR', 'knR', 'anR', 'hipL', 'knL', 'anL'].map(n => n + '(' + s.sol[w].K[n].map(v => v.toFixed(0)) + ')').join(' '))); });
