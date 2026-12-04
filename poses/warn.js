global.window=undefined; const P3=require('./pose3d.js'); const fs=require('fs');
let src=['lib.js','data.js'].concat(process.argv.slice(3)).map(f=>fs.readFileSync(f,'utf8')).join('\n').replace('var TECH','global.TECH').replace('var LIB','global.LIB');
src=src.replace(/function as\(/,'global.as=function as(').replace('var SECS = [];','global.SECS=[];').replace('function SEC(o)','global.SEC=function SEC(o)');
eval(src);
const ids=(process.argv[2]||'').split(',').filter(Boolean);
for (const id of (ids.length?ids:Object.keys(TECH))) { const t=TECH[id]; if(!t) {console.log('missing',id);continue;} const st=P3.build(t); st.forEach((s,i)=>{const w=P3.check(s.sol).filter(x=>!/(forearm|upper arm) \/ their . (forearm|upper arm)/.test(x)); if(w.length) console.log(id,i+1,w.join(' | '));}); }
