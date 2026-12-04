// Tween check: bone length, extra floor penetration and end-point jumps for every transition.
// usage (from poses/): node ../docs/animation-audit/tween-check.js "$(pwd)" ['^1\.']   # second arg = id regex
// endpoint exactness + per-transition bone/floor stats for all TECH ids matching argv[3]
const path=require('path'); const D=process.argv[2]; process.chdir(D);
global.window=undefined; const P3=require(path.join(D,'pose3d.js')); const fs=require('fs');
let src=['lib.js','data.js','s1.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace('var TECH','global.TECH').replace('var LIB','global.LIB');
src=src.replace(/function as\(/,'global.as=function as(').replace('var SECS = [];','global.SECS=[];').replace('function SEC(o)','global.SEC=function SEC(o)');
eval(src);
const re=new RegExp(process.argv[3]||'^1\.');
const bones=[['shR','elR'],['elR','hdR'],['shL','elL'],['elL','hdL'],['hipR','knR'],['knR','anR'],['hipL','knL'],['knL','anL'],['anR','toR'],['anL','toL'],['pelvis','mid'],['mid','nb'],['nb','head']];
const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const FL={pelvis:8,head:9,knR:5,knL:5,anR:3.5,anL:3.5,hdR:4,hdL:4,elR:4,elL:4,toR:2,toL:2};
const pen=K=>Math.max(0,...Object.keys(FL).filter(n=>K[n]).map(n=>FL[n]-2.5-K[n][1]));
let bad=0;
for (const id of Object.keys(TECH).filter(k=>re.test(k))) {
  const st=P3.build(TECH[id]).map(s=>P3.frameOf(s));
  for (let i=0;i<st.length-1;i++){ let worst=0,wb='',extra=0,endErr=0;
    for (const w of ['Y','P']) { if(!st[i][w]||!st[i+1][w]) continue;
      const K0=st[i][w].K;
      for (const t of [0,1e-6,0.1,0.25,0.4,0.5,0.6,0.75,0.9,1-1e-6,1]) { const m=P3.mix(st[i],st[i+1],t)[w].K;
        for (const [a,b] of bones){ if(!m[a]||!m[b]) continue; const r=d(m[a],m[b])/d(K0[a],K0[b]); if(Math.abs(1-r)>worst){worst=Math.abs(1-r);wb=`${w}.${a}-${b}@${t.toFixed(2)}`;} }
        extra=Math.max(extra, pen(m)-((1-t)*pen(st[i][w].K)+t*pen(st[i+1][w].K)));
        if (t<1e-3) for (const n in m) endErr=Math.max(endErr,d(m[n],st[i][w].K[n]));
        if (t>1-1e-3) for (const n in m) endErr=Math.max(endErr,d(m[n],st[i+1][w].K[n]));
      } }
    const ok = worst<0.03 && extra<0.5 && endErr<0.5; if(!ok) bad++;
    console.log(`${ok?'ok ':'BAD'} ${id} ${i+1}->${i+2}: bone ${(worst*100).toFixed(1)}% (${wb}) extraFloor ${extra.toFixed(1)} endJump ${endErr.toFixed(2)}`); } }
console.log('transitions failing:', bad);
