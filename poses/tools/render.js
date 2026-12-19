// Review sheets in headless Chrome. Everything goes to poses/out/ (not committed).
//   node tools/render.js stills <id> [name]                      every step with its text, close-ups included
//   node tools/render.js cams <id> <step> "az,el az,el ..." [name]   one step from several cameras
//   node tools/render.js views <id> <step> "az,el,dist az,el ..." [name]   the step's close-up from several directions
//   node tools/render.js blends <id>[:step,step] [name]           Play between steps, 7 moments per row
// CHROME=path overrides the browser. Cards solve in Node first, so what you see is what the checks measured.
const fs = require('fs'), path = require('path'), cp = require('child_process');
const root = path.join(__dirname, '..'), out = path.join(root, 'out'); fs.mkdirSync(out, { recursive: true });
const { P3, TECH, files } = require('../load.js')();
const [mode, a1, a2, a3, a4] = process.argv.slice(2), id = (a1 || '').split(':')[0], T = TECH[id];
if (!T) { console.error('no poses for', id); process.exit(1); }
let text = T.text && T.text.s;
if (!text) JSON.parse(fs.readFileSync(path.join(root, 'G.gb.json'), 'utf8')).forEach(s => s.items.forEach(it => it.t.forEach((t, i) => { if (it.code + '-' + i === id) text = t.s; })));
text = text || T.s || [];
const rx = T.relax ? P3.relax(T) : [], tech = Object.assign({}, T, { steps: T.steps.map((d, i) => rx[i] ? Object.assign({}, d, { adj: rx[i].adj }) : d) });
const u = p => 'file:///' + path.join(root, p).replace(/\\/g, '/');
const head = '<meta charset=utf-8><body style="margin:0;background:#fff;font:20px sans-serif"><div id=o></div>' + ['node_modules/three/build/three.min.js', 'pose3d.js'].map(f => `<script src="${u(f)}"></script>`).join('')
  + `<script>var T=${JSON.stringify(tech)},X=${JSON.stringify(text)},id=${JSON.stringify(id)},R=Pose3D.Renderer(THREE),o=document.getElementById('o'),st=Pose3D.build(T),v=Pose3D.stepViews(st);
function cell(p,w,h,css){var c=document.createElement('canvas');c.width=w;c.height=h;c.style.width=css+'px';c.style.display='block';p.appendChild(c);return c.getContext('2d');}`;
let body, W, H, name;
if (mode === 'stills') {
  name = a2 || id + '-stills'; W = 2290; H = Math.ceil(T.steps.length / 3) * 556 + 8;
  body = `o.style.cssText='display:grid;grid-template-columns:repeat(3,760px);gap:4px';v.forEach(function(q,i){var f=document.createElement('div');o.appendChild(f);R.render(cell(f,1140,750,760),1140,750,q.fd,q.cam,{scale:3,inset:!!q.cam.inset,insetLeft:!!q.cam.insetLeft});
var t=document.createElement('div');t.style.cssText='height:50px;padding:0 6px';t.textContent=id+' step '+(i+1)+(q.textOnly?' [WORDS ONLY ON THE PAGE]':'')+': '+X[i];f.appendChild(t);});`;
} else if (mode === 'cams') {
  const cams = a3.trim().split(/\s+/).map(c => c.split(',').map(Number)); name = a4 || id + '-cams' + a2; W = 2290; H = Math.ceil(cams.length / 3) * 504;
  body = `o.style.cssText='display:grid;grid-template-columns:repeat(3,760px);gap:4px';var q=v[${a2 - 1}];${JSON.stringify(cams)}.forEach(function(c){var f=document.createElement('div');f.style.position='relative';f.innerHTML='<b style="position:absolute;color:red">'+c+'</b>';o.appendChild(f);
var cm=Pose3D.autoCam(q.fd,Object.assign({},q.cam,{az:c[0],el:c[1],auto:false,norot:true,fixed:false}));R.render(cell(f,1140,750,760),1140,750,q.fd,cm,{scale:3,inset:!!q.cam.inset,insetLeft:!!q.cam.insetLeft});});`;
} else if (mode === 'views') {
  const vs = a3.trim().split(/\s+/).map(c => c.split(',').map(Number)); name = a4 || id + '-views' + a2; W = 2290; H = Math.ceil(vs.length / 3) * 504;
  body = `o.style.cssText='display:grid;grid-template-columns:repeat(3,760px);gap:4px';var q=v[${a2 - 1}];${JSON.stringify(vs)}.forEach(function(c){var f=document.createElement('div');f.style.position='relative';o.appendChild(f);
var b=document.createElement('canvas');b.width=1140;b.height=750;var fd=Object.assign({},q.fd,{focus:Object.assign({},q.fd.focus,{view:[c[0],c[1]],dist:c[2]||q.fd.focus.dist})});R.render(b.getContext('2d'),1140,750,fd,q.cam,{scale:3,inset:true,insetLeft:true});
var x=cell(f,1140,750,760);x.drawImage(b,18,18,456,330,0,0,1036,750);f.insertAdjacentHTML('beforeend','<b style="position:absolute;top:0;left:0;color:red">'+c+'</b>');});`;
} else if (mode === 'blends') {
  const ks = (a1.split(':')[1] || '').split(',').filter(Boolean).map(Number), rows = ks.length ? ks : T.steps.map((_, i) => i + 1).slice(1); name = a2 || id + '-blends'; W = 2390; H = rows.length * 240 + 8;
  body = `${JSON.stringify(rows)}.forEach(function(k){var A=v[k-2],B=v[k-1],d=document.createElement('div');d.style.cssText='display:grid;grid-template-columns:repeat(7,340px);font-size:12px';o.appendChild(d);
[0,.2,.35,.5,.65,.8,1].forEach(function(t,n){var f=document.createElement('div');d.appendChild(f);var l=document.createElement('div');l.textContent=n?t:id+' '+(k-1)+'->'+k+(B.cut?' CUT on the page':'')+((A.textOnly||B.textOnly)?' WORDS ONLY, no blend':'');f.appendChild(l);
var L=function(x,y){return x+(y-x)*t},p=A.cam,q=B.cam,cm={az:L(p.az,p.az+((q.az-p.az)%360+540)%360-180),el:L(p.el,q.el),dist:L(p.dist,q.dist),at:[0,1,2].map(function(i){return L(p.at[i],q.at[i])})};
R.render(cell(f,760,500,340),760,500,Pose3D.mix(A.fd,B.fd,t),cm,{scale:2,inset:false});});});`;
} else { console.error('stills | cams | views | blends'); process.exit(1); }
const html = path.join(out, name + '.html'), png = path.join(out, name + '.png');
fs.writeFileSync(html, head + body + '</script>'); try { fs.unlinkSync(png); } catch (e) {}
const chrome = process.env.CHROME || ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(f => fs.existsSync(f)) || 'google-chrome';
cp.spawnSync(chrome, ['--headless=new', '--no-sandbox', '--allow-file-access-from-files', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--hide-scrollbars', '--user-data-dir=' + path.join(out, 'prof-' + process.pid), `--window-size=${W},${H}`, '--virtual-time-budget=8000', '--screenshot=' + png, 'file:///' + html.replace(/\\/g, '/')], { timeout: 150000, stdio: 'ignore' });
try { fs.rmSync(path.join(out, 'prof-' + process.pid), { recursive: true, force: true, maxRetries: 10, retryDelay: 300 }); } catch (e) { /* Chrome still holds it; harmless */ }
fs.unlinkSync(html);
if (!fs.existsSync(png)) { console.error('no image written'); process.exit(1); }
console.log(png.replace(/\\/g, '/'));
