// Finds in-between (via) poses for one transition with several seeds at once, screens each with tween-check, and stores the one you pick.
//   node tools/search.js <id> <step> <stages> [seeds=6] [evals=16000] [start.json] [goals]
//     start.json: first guesses per stage, limbs or at/up/fwd, partner under "P" (see docs/animation-audit/via-search.js)
//   node tools/search.js use <id> <step> <seed> "what the body does on the way"     writes the via into the card's source file
// Results stay in poses/out/. Look at the blend (tools/render.js blends) before trusting a clean result.
const fs = require('fs'), path = require('path'), cp = require('child_process'), os = require('os');
const root = path.join(__dirname, '..'), out = path.join(root, 'out'); fs.mkdirSync(out, { recursive: true });
const audit = path.join(root, '..', 'docs', 'animation-audit');
const list = require('../load.js').list;
const res = (id, k, s) => path.join(out, `via_${id}_${k}_${s}.txt`);
function owner(dir, id) { return list(dir).find(f => new RegExp(`TECH\\['${id}'\\]\\s*=`).test(fs.readFileSync(path.join(dir, f), 'utf8'))) || 's1.js'; }
function store(dir, id, k, value, note) {
  const f = path.join(dir, owner(dir, id)), raw = fs.readFileSync(f, 'utf8'), crlf = raw.includes('\r\n'), head = `TECH['${id}'].steps[${k - 1}].via = `;
  let s = raw.replace(/\r\n/g, '\n').split('\n').filter(l => !l.startsWith(head)).join('\n');
  if (value) { const line = head + value.replace(/,(?=\S)/g, ', ') + '; // ' + note, j = s.lastIndexOf('\n})();'); s = j >= 0 ? s.slice(0, j) + '\n' + line + s.slice(j) : s.replace(/\n*$/, '\n' + line + '\n'); }
  fs.writeFileSync(f, crlf ? s.replace(/\n/g, '\r\n') : s);
}
process.env.POSE_CACHE = process.env.POSE_CACHE || path.join(out, 'cache'); // the working copies below share solver results
const a = process.argv.slice(2);
if (a[0] === 'use') { store(root, a[1], +a[2], fs.readFileSync(res(a[1], a[2], a[3]), 'utf8').split('\n')[1].trim(), a[4] || ''); console.log('stored in', owner(root, a[1])); process.exit(0); }
const [id, k, stages] = a, seeds = +(a[3] || 6), evals = a[4] || '16000', start = a[5] && a[5] !== '-' ? fs.readFileSync(a[5], 'utf8') : '[]', goals = a[6] || '{}';
// One search per transition at a time: two would write the same out/via_<id>_<step>_<seed>.txt files and `use` could store the wrong one.
const lock = path.join(out, `search_${id}_${k}.lock`);
try { const o = JSON.parse(fs.readFileSync(lock, 'utf8')); let alive = false; try { process.kill(o.pid, 0); alive = true; } catch (e) {}
  if (alive) { console.error(`another search of ${id} step ${k} is running (pid ${o.pid}); wait for it or stop it first`); process.exit(1); } } catch (e) {}
fs.writeFileSync(lock, JSON.stringify({ pid: process.pid, t: Date.now() }));
const TMP = []; // this search's working copies in the temp folder, removed even when the search is stopped
process.on('exit', () => { try { fs.unlinkSync(lock); } catch (e) {} TMP.forEach(d => { try { fs.rmSync(d, { recursive: true, force: true }); } catch (e) {} }); });
process.on('SIGINT', () => process.exit(130)); process.on('SIGTERM', () => process.exit(143));
const run = (file, args) => new Promise(r => { let o = ''; const c = cp.spawn(process.execPath, [file].concat(args)); try { os.setPriority(c.pid, os.constants.priority.PRIORITY_LOW); } catch (e) {} c.stdout.on('data', d => o += d); c.stderr.on('data', d => o += d); c.on('close', () => r(o)); });
const copy = (from, to) => { fs.mkdirSync(to, { recursive: true }); for (const f of fs.readdirSync(from)) if (/\.js$/.test(f)) fs.copyFileSync(path.join(from, f), path.join(to, f)); };
// Several searches may run side by side (one per person or worker): together they use at most two thirds of the processor.
const SLOTS = Math.max(2, Math.floor(os.cpus().length * 0.66)), slotDir = path.join(out, 'slots');
async function slot() {
  fs.mkdirSync(slotDir, { recursive: true });
  for (;;) {
    for (let i = 0; i < SLOTS; i++) { const f = path.join(slotDir, 's' + i);
      try { if (Date.now() - fs.statSync(f).mtimeMs > 20 * 60e3) fs.unlinkSync(f); } catch (e) {} // left by a search that was stopped
      try { fs.closeSync(fs.openSync(f, 'wx')); return () => { try { fs.unlinkSync(f); } catch (e) {} }; } catch (e) {} }
    await new Promise(r => setTimeout(r, 500 + Math.random() * 700));
  }
}
async function one(s) { const free = await slot(); try { return await search(s); } finally { free(); } }
async function search(s) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'via-')); TMP.push(dir); copy(root, dir); copy(path.join(root, 'cards'), path.join(dir, 'cards'));
  store(dir, id, k, null); // start from the plain blend, not from an old via
  const o = await run(path.join(audit, 'via-search.js'), [dir, id, k, stages, evals, '[]', String(s), start, goals]); fs.writeFileSync(res(id, k, s), o);
  let t = ''; if (o.split('\n')[1]) { store(dir, id, k, o.split('\n')[1].trim(), 'x'); t = (await run(path.join(audit, 'tween-check.js'), [dir, '^' + id.replace('.', '\\.') + '$'])).split('\n').find(l => l.includes(` ${k - 1}->${k}:`)) || ''; }
  fs.rmSync(dir, { recursive: true, force: true });
  return { s, cost: +((/-> ([\d.]+)/.exec(o) || [])[1] || 1e9), line: (o.split('\n')[0] || '').replace(/^.*?-> /, '').slice(0, 210), ok: t.slice(0, 3), spin: (/HEAD SPINS \d+/.exec(t) || [''])[0] };
}
(async () => {
  const todo = Array.from({ length: seeds }, (_, i) => i + 1), done = [], n = Math.max(1, Math.min(+process.env.JOBS || 4, seeds));
  await Promise.all(Array.from({ length: n }, async () => { while (todo.length) done.push(await one(todo.shift())); }));
  done.sort((x, y) => (x.ok === 'ok ' ? 0 : 1) - (y.ok === 'ok ' ? 0 : 1) || x.cost - y.cost).forEach(d => console.log((d.ok || '?').padEnd(3), 'seed', d.s, '| cost', d.line, d.spin));
})();
