global.window=undefined; const P3=require('./pose3d.js'); const fs=require('fs');
let src=['lib.js','data.js','s1.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace('var TECH','global.TECH').replace('var LIB','global.LIB');
src=src.replace(/function as\(/,'global.as=function as(').replace('var SECS = [];','global.SECS=[];').replace('function SEC(o)','global.SEC=function SEC(o)');
eval(src);
for (const id of process.argv[2].split(',')) for (const relax of [false,true]) {
  const t=Object.assign({},TECH[id],{relax}); const st=P3.build(t);
  st.forEach((s,i)=>{ if(!s.touch) return; P3.contacts(s.sol,s.touch).forEach(r=>console.log(id,relax?'solved':'authored',i+1,(r.c.say||'').padEnd(40),'gap',r.gap==null?'-':r.gap.toFixed(1),'err',r.err.toFixed(1),r.msg?'FAIL':'ok')); });
}
