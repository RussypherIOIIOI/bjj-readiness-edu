const path=require('path'); const D=process.argv[2]; process.chdir(D);
global.window=undefined; const P3=require(path.join(D,'pose3d.js')); const fs=require('fs');
let src=['lib.js','data.js','s1.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace('var TECH','global.TECH').replace('var LIB','global.LIB');
src=src.replace(/function as\(/,'global.as=function as(').replace('var SECS = [];','global.SECS=[];').replace('function SEC(o)','global.SEC=function SEC(o)');
eval(src);
const bones=[['shR','elR'],['elR','hdR'],['shL','elL'],['elL','hdL'],['hpR','knR'],['knR','anR'],['hpL','knL'],['knL','anL']];
const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
for (const id of Object.keys(TECH).filter(k=>/^1\./.test(k))) {
  const st=P3.build(TECH[id]).map(s=>P3.frameOf(s)); const K0=st[0].Y.K;
  const keys=Object.keys(K0); let rep=[];
  for (let i=0;i<st.length-1;i++){ let worst=0,wb='',minY=1e9,mk='';
    for (const t of [0.25,0.5,0.75]) { const m=P3.mix(st[i],st[i+1],t).Y.K;
      for (const [a,b] of bones){ if(!m[a]||!m[b]) continue; const L0=d(K0[a],K0[b]); const r=d(m[a],m[b])/L0; if(Math.abs(1-r)>worst){worst=Math.abs(1-r);wb=a+'-'+b+'@'+t;} }
      for (const n of Object.keys(m)) if(m[n][1]<minY){minY=m[n][1];mk=n+'@'+t;} }
    rep.push(`${i+1}->${i+2}: max bone length change ${(worst*100).toFixed(0)}% (${wb}), lowest joint y=${minY.toFixed(0)} (${mk})`); }
  console.log(id, TECH[id].n); rep.forEach(r=>console.log('  '+r));
}
