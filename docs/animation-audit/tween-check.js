// Tween check: bone length, extra floor penetration, end-point jumps and the bodies passing through each other or themselves, for every transition.
// usage (from poses/): node ../docs/animation-audit/tween-check.js "$(pwd)" ['^1\.']   # second arg = id regex (default: every card)
// endpoint exactness + per-transition bone/floor stats for all TECH ids matching argv[3]
const path=require('path'); const D=process.argv[2]; process.chdir(D);
global.window=undefined; const P3=require(path.join(D,'pose3d.js')); const fs=require('fs');
let src=['lib.js','data.js','s1.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace('var TECH','global.TECH').replace('var LIB','global.LIB');
src=src.replace(/function as\(/,'global.as=function as(').replace('var SECS = [];','global.SECS=[];').replace('function SEC(o)','global.SEC=function SEC(o)');
eval(src);
const re=new RegExp(process.argv[3]||'.');
const bones=[['shR','elR'],['elR','hdR'],['shL','elL'],['elL','hdL'],['hipR','knR'],['knR','anR'],['hipL','knL'],['knL','anL'],['anR','toR'],['anL','toL'],['pelvis','mid'],['mid','nb'],['nb','head']];
const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const FL={pelvis:8,head:9,knR:5,knL:5,anR:3.5,anL:3.5,hdR:4,hdL:4,elR:4,elL:4,toR:2,toL:2};
const pen=K=>Math.max(0,...Object.keys(FL).filter(n=>K[n]).map(n=>FL[n]-2.5-K[n][1]));
// how much further the face turns on the chest than the straight way from one step to the other (degrees)
const face=g=>{const v=g.K.fc.map((x,i)=>x-g.K.head[i]),l=Math.hypot(...v),F=g.frames.chest;return [F.right,F.up,F.fwd].map(u=>(v[0]*u[0]+v[1]*u[1]+v[2]*u[2])/l);};
const cut0=(b,i)=>b[i+1].cut||b[i].textOnly||b[i+1].textOnly;
const ang=(a,b)=>Math.acos(Math.max(-1,Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2])))*57.3;
const spin=(a,b,w)=>{let sum=0,pr=face(a[w]);for(let i=1;i<=60;i++){const f=face(P3.mix(a,b,i/60)[w]);sum+=ang(pr,f);pr=f;}return sum-ang(face(a[w]),face(b[w]));};
let bad=0, held=0;
for (const id of Object.keys(TECH).filter(k=>re.test(k))) {
  const built=P3.build(TECH[id]), st=built.map(s=>P3.frameOf(s)), tag=TECH[id].hold?' (held)':'';
  for (let i=0;i<st.length-1;i++){ let worst=0,wb='',extra=0,endErr=0;
    for (const w of ['Y','P']) { if(!st[i][w]||!st[i+1][w]) continue;
      const K0=st[i][w].K;
      for (const t of [0,1e-6,0.1,0.25,0.4,0.5,0.6,0.75,0.9,1-1e-6,1]) { const m=P3.mix(st[i],st[i+1],t)[w].K;
        for (const [a,b] of bones){ if(!m[a]||!m[b]) continue; const r=d(m[a],m[b])/d(K0[a],K0[b]); if(Math.abs(1-r)>worst){worst=Math.abs(1-r);wb=`${w}.${a}-${b}@${t.toFixed(2)}`;} }
        extra=Math.max(extra, pen(m)-((1-t)*pen(st[i][w].K)+t*pen(st[i+1][w].K)));
        if (t<1e-3) for (const n in m) endErr=Math.max(endErr,d(m[n],st[i][w].K[n]));
        if (t>1-1e-3) for (const n in m) endErr=Math.max(endErr,d(m[n],st[i+1][w].K[n]));
      } }
    const turn=cut0(built,i)?0:Math.max(0,...['Y','P'].filter(w=>st[i][w]&&st[i+1][w]).map(w=>spin(st[i],st[i+1],w)));
    const thru=P3.blendCheck(built[i],built[i+1]).concat(P3.ownCheck(built[i],built[i+1])), cut=cut0(built,i);
    const ok = worst<0.03 && extra<0.5 && endErr<0.5 && !thru.length && turn<60; if(!ok) { if(tag) held++; else bad++; }
    console.log(`${ok?'ok ':'BAD'} ${id} ${i+1}->${i+2}: bone ${(worst*100).toFixed(1)}% (${wb}) extraFloor ${extra.toFixed(1)} endJump ${endErr.toFixed(2)}${turn>=60?' HEAD SPINS '+turn.toFixed(0)+' deg':''}${cut?' cut':''}${tag}${thru.map(o=>`\n      through: ${o.n}, ${o.over.toFixed(1)} cm too deep at ${o.t.toFixed(2)}`).join('')}`); } }
console.log('transitions failing:', bad, '(held cards: ' + held + ')');
process.exitCode = bad ? 1 : 0;
