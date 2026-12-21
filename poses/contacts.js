// Every stated contact, as authored and after the solver. usage: node contacts.js <id,id,...>
const { P3, TECH } = require('./load.js')();
for (const id of process.argv[2].split(',')) for (const relax of [false,true]) {
  const t=Object.assign({},TECH[id],{relax}); const st=P3.build(t);
  st.forEach((s,i)=>{ if(!s.touch) return; P3.contacts(s.sol,s.touch).forEach(r=>console.log(id,relax?'solved':'authored',i+1,(r.c.say||'').padEnd(40),'gap',r.gap==null?'-':r.gap.toFixed(1),'err',r.err.toFixed(1),r.msg?'FAIL':'ok')); });
}
