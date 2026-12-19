// Search in-between ("via") poses so that Play moves neither body through the other, or a limb through its own body.
// usage (from poses/): node ../docs/animation-audit/via-search.js "$(pwd)" <id> <step, 1-based> [stages=1] [evals=14000] [keep] [seed=1] [start] [goals]
//   keep:  hands and feet that stay on the partner, e.g. '[["Y","lf","P.hipFrontR"]]'
//   If the step already has a via, the search starts from the path it gives.
//   start: a first guess for your limbs (or at / up / fwd) per stage, e.g. '[{"lf":{"knee":[-14,62,-22],"to":[-18,95,-35]}},{}]'
//   goals: for your body through the whole blend, in cm, e.g. '{"head":9,"feet":6,"ground":3}': head at least 9 clear of the mat,
//          right foot at least 6 to the right of the left (not crossed), and some part never more than 3 above the mat (no floating).
//          '"front":8,"side":24': right hand and elbow at least 8 in front of the shoulder plane and at most 24 out to the side.
//          '"sink":2': torso no more than 2 into the mat.
//          '"hold":[["Y:forearmR","P:upperarmL",3]]': these two parts stay within that gap all the way (a clamp or grip that must not come off).
//          An entry can also be a full contact as in `touch`, e.g. with side: ['PL','left'] to keep a hand on the outside of their arm, until: 0.5 to let go half way, and from: 0.4 for a grip or hook that only has to hold from 40% of the blend on.
//          '"diag":14': a shoulder roll, right shoulder to left hip, the higher shoulder at least 14 above the lower one.
// The score includes grips letting go, head spins (as tween-check measures them) and blends into a step that has a `cut`.
// Prints the result and the `via` value to paste into the step. Try several seeds, then LOOK at the blend: clean numbers can still be an unnatural move.
const path=require('path');process.chdir(process.argv[2]);const {P3,TECH}=require(path.join(process.cwd(),'load.js'))(process.cwd());
const id=process.argv[3],k=+process.argv[4]-1,stages=+(process.argv[5]||1),N=+(process.argv[6]||14000),keep=JSON.parse(process.argv[7]||'[]');
let seed=+(process.argv[8]||1);const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};const g=()=>{let s=0;for(let i=0;i<6;i++)s+=rnd();return (s-3)/0.7};
const b=P3.build(TECH[id]),a=b[k-1],c=Object.assign({},b[k],{via:null});
// head spin as tween-check measures it: how much further the face turns on the chest than the straight way
const face=g=>{const v=g.K.fc.map((x,i)=>x-g.K.head[i]),l=Math.hypot(...v),F=g.frames.chest;return [F.right,F.up,F.fwd].map(u=>(v[0]*u[0]+v[1]*u[1]+v[2]*u[2])/l);};
const ang=(p,q)=>Math.acos(Math.max(-1,Math.min(1,p[0]*q[0]+p[1]*q[1]+p[2]*q[2])))*57.3;
const FA=P3.frameOf(a),FB=P3.frameOf(c);
if(b[k].cut)console.error('note: step '+(k+1)+' has a cut; the search scores the blend that would replace it, so remove the cut when you use the via');
const sub=(x,y)=>x.map((v,i)=>v-y[i]),len=x=>Math.hypot(...x),nrm=x=>{const l=len(x)||1;return x.map(v=>v/l)};

const WHO=['Y','P'].filter(w=>a.sol[w]&&c.sol[w]);
// where the neck and face point part-way: straight from one step's direction to the other's, measured on the chest
const dirOf=(g,p,q)=>{const v=nrm(sub(g.K[q],g.K[p])),F=g.frames.chest;return [F.right,F.up,F.fwd].map(u=>v.reduce((z,q,i)=>z+q*u[i],0));};
const mid=(p,q,w,t,F)=>{const x=dirOf(a.sol[w],p,q),y=dirOf(c.sol[w],p,q),l=x.map((v,i)=>v*(1-t)+y[i]*t);return nrm([0,1,2].map(i=>l[0]*F.right[i]+l[1]*F.up[i]+l[2]*F.fwd[i]));};
const fig=(M)=>{const base={};for(const w of WHO){const K=M[w].K,F=M[w].frames;base[w]={reset:1,at:K.pelvis,up:F.pelvis.up,fwd:F.pelvis.fwd,chest:{up:F.chest.up,fwd:F.chest.fwd},head:mid('nb','head',w,M._t,F.chest),face:mid('head','fc',w,M._t,F.chest)};
 for(const s of ['R','L']){const q=s.toLowerCase();base[w][q+'h']={to:K['hd'+s],elbow:K['el'+s]};base[w][q+'f']={to:K['an'+s],knee:K['kn'+s],toe:nrm(sub(K['to'+s],K['an'+s]))};}}return base;};
const T=Array.from({length:stages},(_,i)=>(i+1)/(stages+1)),base=T.map(t=>fig(Object.assign(P3.mix(P3.frameOf(a),P3.frameOf(b[k]),t),{_t:t})));
const SEED=JSON.parse(process.argv[9]||'[]'); // [{limb:{knee,to}},{...}] for Y
// a key P holds the same for the partner: '[{"rf":{...},"P":{"lh":{...}}}]'. up and fwd turn the chest too.
const put=(f,o)=>{for(const l in o)if(l!=='P'){if(!f[l])f[l]={};Object.assign(f[l],o[l]);if(l==='up'||l==='fwd')f.chest[l]=o[l].slice();}};
const crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt=(a,b)=>a.reduce((z,v,i)=>z+v*b[i],0);
const frm=(u,f)=>{const U=nrm(u),F=nrm(f.map((v,i)=>v-dt(f,U)*U[i]));return{up:U,fwd:F,right:crs(F,U)};};
const seedFig=(i,w,o)=>{put(base[i][w],o);if(!o.up&&!o.fwd)return;const F=frm(base[i][w].chest.up,base[i][w].chest.fwd); // a seeded torso takes the head and face with it
 if(!o.head)base[i][w].head=mid('nb','head',w,T[i],F);if(!o.face)base[i][w].face=mid('head','fc',w,T[i],F);};
if(SEED.length>T.length){console.error('the start file has '+SEED.length+' stages but the search was asked for '+T.length+': pass '+SEED.length+' as the stages argument');process.exit(1);}
SEED.forEach((o,i)=>{seedFig(i,'Y',o);if(o.P)seedFig(i,'P',o.P);});
const GOAL=JSON.parse(process.argv[10]||'{}');
const vars=[];T.forEach((_,q)=>{for(const w of WHO){for(const p of ['at','up','fwd'].concat(GOAL.head?['head','face']:[]))for(let i=0;i<3;i++)vars.push([w,p,null,i,q]);for(const l of ['rh','lh','rf','lf'])for(const p of ['to',l[1]=='h'?'elbow':'knee'])for(let i=0;i<3;i++)vars.push([w,l,p,i,q]);for(const l of ['rf','lf'])for(let i=0;i<3;i++)vars.push([w,l,'toe',i,q]);}});
const rd=v=>JSON.parse(JSON.stringify(v,function(kk,y){if(typeof y!=='number')return y;const m=Math.abs(y)<=1.6?100:10;return Math.round(y*m)/m;}));
const mk=x=>{const v=JSON.parse(JSON.stringify(base));vars.forEach(([w,p,q,i,n],j)=>{const d=x[j],f=v[n];if(q==='toe')f[w][p].toe[i]+=d/15;else if(q)f[w][p][q][i]+=d;else if(p==='at')f[w].at[i]+=d;else if(p==='head'||p==='face')f[w][p][i]+=d/15;else{f[w][p][i]+=d/40;f[w].chest[p][i]+=d/40;}});return rd(v);};
const pl=[],mat=[];for(const w of WHO)for(const n of ['hdR','hdL','anR','anL','knR','knL']){const p=a.sol[w].K[n],q=c.sol[w].K[n];if(len(sub(p,q))<3)pl.push({w,n,p});else if(p[1]<12&&q[1]<12)mat.push({w,n,y:(p[1]+q[1])/2});}
// a hip may extend no further back than in either real step
const hip=(g,s)=>{const K=g.K,F=g.frames.pelvis,th=nrm(sub(K['kn'+s],K['hip'+s]));return th.reduce((z,u,i)=>z+u*F.fwd[i],0);};
const HIP={};for(const w of WHO){HIP[w]={};for(const s of ['R','L'])HIP[w][s]=Math.min(-0.05,hip(a.sol[w],s),hip(c.sol[w],s));}
const FL={pelvis:9,head:10,knR:8,knL:8,anR:6,anL:6,hdR:5,hdL:5,elR:5,elL:5};
const LOW={pelvis:13,mid:13,nb:14,shR:8,shL:8,hipR:11.5,hipL:11.5,head:10.5,knR:8,knL:8,anR:5,anL:5,toR:4.6,toL:4.6,hdR:5.8,hdL:5.8,elR:6,elL:6};
function goals(a,st){const out={head:0,feet:0,ground:0,front:0,side:0,sink:0,diag:0,hold:0},KA=a.sol.Y.K,side0=sub(KA.hdR,KA.nb).reduce((z,v,n)=>z+v*a.sol.Y.frames.chest.right[n],0);if(!Object.keys(GOAL).length)return[];const A=P3.frameOf(a),B=P3.frameOf(st);
 for(let i=1;i<40;i++){const both=P3.mix(A,B,i/40),m=both.Y,K=m.K;if(GOAL.hold)for(const r of P3.contacts(both,GOAL.hold.filter(q=>!(i/40>q.until)&&!(i/40<q.from)).map(q=>Array.isArray(q)?{a:q[0],b:q[1],gap:q[2],pen:99}:q)))out.hold=Math.max(out.hold,r.err);if(GOAL.head)out.head=Math.max(out.head,GOAL.head-(K.head[1]-10.5));
  if(GOAL.feet)out.feet=Math.max(out.feet,Math.min(1,i/8)*GOAL.feet-sub(K.anR,K.anL).reduce((z,v,j)=>z+v*m.frames.pelvis.right[j],0));
  const F=m.frames.chest,dot3=(u,j,o)=>sub(K[j],K[o]).reduce((z,v,n)=>z+v*u[n],0),late=Math.max(0,(i/40-0.6)/0.4); // the last part eases into the step itself
  if(GOAL.front!=null&&late===0)for(const j of ['hdR','elR'])out.front=Math.max(out.front,GOAL.front-dot3(F.fwd,j,'shR'));
  if(GOAL.side!=null&&late===0)out.side=Math.max(out.side,dot3(F.right,'hdR','nb')-GOAL.side-Math.max(0,1-i/18)*Math.max(0,side0-GOAL.side));
  if(GOAL.diag){const u=i/40; // contact runs right shoulder -> left hip: first the right shoulder lowest and the neck base off the mat, later the left hip lowest
   if(u<=0.4)out.diag=Math.max(out.diag,GOAL.diag-(K.shL[1]-K.shR[1]),(K.shR[1]-LOW.shR)+2-(K.nb[1]-LOW.nb));
   out.diag=Math.max(out.diag,(Math.min(...['pelvis','mid','nb','shR','shL','hipR','hipL'].map(n=>K[n][1]-LOW[n]))-1)*2); // the torso stays on the mat
   if(u>=0.55)out.diag=Math.max(out.diag,GOAL.diag*Math.min(1,(u-0.55)/0.2)*0.6-(K.hipR[1]-K.hipL[1]));}
  if(GOAL.sink!=null&&late<0.5)out.sink=Math.max(out.sink,-GOAL.sink-Math.min(...['pelvis','mid','nb','shR','shL','hipR','hipL'].map(n=>K[n][1]-LOW[n])));
  if(GOAL.ground)out.ground=Math.max(out.ground,Math.min(...Object.keys(LOW).map(n=>K[n][1]-LOW[n]))-GOAL.ground);}
 return Object.keys(out).map(n=>({n,short:Math.max(0,out[n])}));}
// Every term only adds cost, so a guess that is already worse than the best so far is dropped before the dearer checks:
// first the poses themselves, then the blend at 20 moments (a subset of the full 60), then all 60.
function evalx(x,full,limit){if(limit==null)limit=Infinity;const v=mk(x);let sols;try{sols=v.map(u=>P3.solveStep({Y:u.Y,P:u.P,lift:{Y:'all',P:'all'}}));}catch(e){return 1e9}
 let f=0,w=[],bl=[],se=[];
 sols.forEach((sol,i)=>{for(const q of P3.check(sol).filter(q=>!/(forearm|upper arm) \/ their . (forearm|upper arm)/.test(q))){w.push((i+1)+' '+q);f+=6;const m=/\((-?\d+) < (\d+)\)/.exec(q);if(m)f+=(m[2]-m[1])**2*0.5;}
  for(const k of WHO){const K=sol[k].K;for(const n in FL)f+=Math.max(0,FL[n]-K[n][1])**2*0.5;for(const s of ['R','L'])f+=Math.max(0,HIP[k][s]-hip(sol[k],s))**2*400;}
  for(const [who,l,lm] of keep){const K=sol[who].K[(l[1]=='h'?'hd':'an')+l[0].toUpperCase()],o=lm.split('.');f+=0.15*Math.max(0,len(sub(K,sol.lm[o[0]][o[1]]))-3)**2;}
  for(const q of pl)f+=0.3*len(sub(sol[q.w].K[q.n],q.p))**2;for(const q of mat)f+=0.3*(sol[q.w].K[q.n][1]-q.y)**2;});
 const st=Object.assign({},c,{via:sols.map(sol=>({sol})),cut:null}); // scored as Play runs it, against the two real steps (a step's `cut` is ignored here: the search is for the blend that replaces it)
 f+=x.reduce((s,d,j)=>s+d*d*(vars[j][0]==='P'?0.06:0.005),0);if(f>=limit)return f;
 const f1=f;for(const n of full?[60]:[20,60]){f=f1;const fr=P3.blendFrames(a,st,n);
  for(const o of P3.blendCheck(a,st,n,fr)){if(n===60)bl.push(o);f+=4+o.over**2;}for(const o of P3.gripCheck(a,st,n,fr)){if(n===60)bl.push(o);f+=4+o.over**2;}for(const o of P3.ownCheck(a,st,n,fr)){if(n===60)se.push(o);f+=4+o.over**2;}
  for(const w of ['Y','P']){if(!FA[w]||!FB[w])continue;let s=0,pr=face(FA[w]);for(const q of fr){const g=face(q.m[w]);s+=ang(pr,g);pr=g;}s+=ang(pr,face(FB[w]))-ang(face(FA[w]),face(FB[w]));if(s>55){if(n===60)se.push({n:(w==='Y'?'your':'their')+' head spins (degrees past the straight turn)',over:s});f+=4+(s-55)**2*0.02;}}
  if(f>=limit)return f;}
 for(const g of goals(a,st)){f+=g.short**2*0.4;if(full&&g.short>0.5)w.push(g.n+' short by '+g.short.toFixed(1));}
 return full?{f,w,bl,se,v}:f;}
let x=vars.map(()=>0),best=evalx(x);const f0=best;let step=10;
for(let n=0;n<N;n++){const y=x.slice();const m=1+Math.floor(rnd()*5);for(let i=0;i<m;i++){const j=Math.floor(rnd()*vars.length);if(rnd()<0.4){const j0=j-vars[j][3];for(let h=0;h<3;h++)y[j0+h]+=g()*step;}else y[j]+=g()*step*1.5;}
 const f=evalx(y,false,best);if(f<best){best=f;x=y;step=Math.min(16,step*1.15);}else step=Math.max(0.6,step*0.998);}
const r=evalx(x,true);console.log(id,k+1,'cost',f0.toFixed(0),'->',r.f.toFixed(1),'| via:',r.w.join('; ')||'clean','| blend:',r.bl.map(o=>o.n+' '+o.over.toFixed(1)).join('; ')||'clean','| self:',r.se.map(o=>o.n+' '+o.over.toFixed(1)).join('; ')||'clean');
console.log(JSON.stringify(stages===1?r.v[0]:r.v).replace(/"([A-Za-z]+)":/g,'$1: '));
