// ---------- sky + lights
let SKY;{const t=tex(4,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#4f86c6');gr.addColorStop(.45,'#9fc1e2');gr.addColorStop(.5,'#dfe9f1');gr.addColorStop(1,'#cfd8dc');g.fillStyle=gr;g.fillRect(0,0,w,h);});
 SKY=new THREE.Mesh(new THREE.SphereGeometry(1500,32,16),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,fog:false,depthWrite:false}));scene.add(SKY);}
const CTR=new THREE.Vector3(18,0,15);
const sun=new THREE.DirectionalLight(0xfff0dc,2.9);sun.position.set(CTR.x-62,90,CTR.z-48);sun.target.position.copy(CTR);scene.add(sun,sun.target);
sun.castShadow=true;const coarse=matchMedia('(pointer:coarse)').matches;sun.shadow.mapSize.set(coarse?2048:4096,coarse?2048:4096);
Object.assign(sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,near:1,far:320});sun.shadow.bias=-.0004;sun.shadow.normalBias=.04;
const HEMI=new THREE.HemisphereLight(0xd3e3f2,0x9a8c76,.55);scene.add(HEMI);
const POOL=[0,1,2,3].map(()=>{const l=new THREE.PointLight(0xffd9a8,40,32,2);scene.add(l);return l;});
const atL=new THREE.PointLight(0xffd6a0,90,40,2);atL.position.set(X(1607),F0+11,Z(565));scene.add(atL);
renderer.shadowMap.needsUpdate=true;

// ---------- player
const EYE=5.4,RAD=.7,STEP=.75,BODY=5.9;
const P={x:-40,z:-20,feet:0,yaw:0,pitch:-.04,vy:0,camY:EYE,ground:true};let jumpReq=false;
function canBe(x,z,f){for(const s of SOLIDS){if(s.y2<=f+STEP||s.y1>=f+BODY)continue;const cx=x<s.x1?s.x1:x>s.x2?s.x2:x,cz=z<s.z1?s.z1:z>s.z2?s.z2:z,dx=x-cx,dz=z-cz;if(dx*dx+dz*dz<RAD*RAD)return false;}return true;}
function floorAt(x,z,f){let b=-1e9;for(const w of WALK)if(x>=w.x1&&x<=w.x2&&z>=w.z1&&z<=w.z2&&w.y<=f+STEP&&w.y>b)b=w.y;
 for(const w of SOLIDS)if(w.y2>b&&w.y2<=f+STEP&&x>=w.x1&&x<=w.x2&&z>=w.z1&&z<=w.z2)b=w.y2;return b;}
const look=(x,z,tx,tz)=>Math.atan2(-(tx-x),-(tz-z));
function place(x,z,lvY,tx,tz,pitch=-.05){const f=floorAt(x,z,lvY+.3);if(f<lvY-.5){toast('No floor there');return false;}P.x=x;P.z=z;P.feet=f;P.vy=0;P.camY=f+EYE;if(tx!==undefined)P.yaw=look(x,z,tx,tz);P.pitch=pitch;return true;}
const lvOf=f=>f<F0-.2?'s':f<F0+.6?0:f<F1-.4?'st':1;
const PRESETS=[
 ['Road (south)',-14,-57,0,14,4],['Entry-02',-7.7,-44.5,0,-7.7,0],['Main entry (east lane)',-37,15.8,0,0,15.8],['Verandah',-1.4,6.5,F0,4.5,17],['Foyer',6.8,14.8,F0,20,15],
 ['Lounge (sofa corner)',X(1765),Z(1285),F0,X(1300),Z(560)],['Under-stair library',X(1480),Z(660),F0,X(1765),Z(520)],['Kitchen',X(1170),Z(600),F0,X(900),Z(300)],
 ['Puja & passage',X(1175),Z(1120),F0,X(850),Z(1100)],['Guest room',X(760),Z(1300),F0,X(1120),Z(1700)],['Master bedroom',X(2050),Z(700),F0,X(2400),Z(300)],
 ['Master washroom',X(2540),Z(960),F0,X(2230),Z(1230)],['Bedroom',X(2060),Z(1420),F0,X(2500),Z(1700)],['Stairs',X(1370),Z(640),F0,X(1370),Z(300)],
 ['First-floor open terrace',X(1520),Z(1250),F1,X(1846),Z(800)],['First-floor master',X(2050),Z(700),F1,X(2400),Z(300)],['First-floor bedroom',X(2060),Z(1420),F1,X(2500),Z(1700)],
 ['Terrace',X(1150),Z(1500),F1,X(700),Z(700)],['Balcony',X(2050),Z(120),F1,X(2500),-12]];
// ---------- input
const keys={};addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;keys[e.code]=1;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();});addEventListener('keyup',e=>{keys[e.code]=0;});
addEventListener('blur',()=>{for(const k in keys)keys[k]=0;});
let drag=null;const joy={x:0,y:0,id:null};
// desktop: the view follows the mouse with no click; resting at the left/right edge keeps turning; a click locks the mouse (Esc releases)
let hov=null;const LOOK=.0036;
canvas.addEventListener('pointermove',e=>{if(mode!=='walk')return;
 if(document.pointerLockElement===canvas){P.yaw-=e.movementX*.0026;P.pitch=Math.max(-1.3,Math.min(1.3,P.pitch-e.movementY*.0026));return;}
 if(e.pointerType==='mouse'){if(hov){P.yaw-=(e.clientX-hov.x)*LOOK;P.pitch=Math.max(-1.3,Math.min(1.3,P.pitch-(e.clientY-hov.y)*LOOK));}hov={x:e.clientX,y:e.clientY};return;}
 if(!drag||drag.id!==e.pointerId)return;P.yaw-=(e.clientX-drag.x)*.006;P.pitch=Math.max(-1.3,Math.min(1.3,P.pitch-(e.clientY-drag.y)*.006));drag.x=e.clientX;drag.y=e.clientY;});
canvas.addEventListener('pointerleave',()=>{hov=null;});
canvas.addEventListener('pointerdown',e=>{if(mode!=='walk')return;canvas.focus();
 if(e.pointerType==='mouse'){try{const p=canvas.requestPointerLock();if(p&&p.catch)p.catch(()=>{});}catch(err){}return;}
 drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);});
const endDrag=e=>{if(drag&&drag.id===e.pointerId)drag=null;};canvas.addEventListener('pointerup',endDrag);canvas.addEventListener('pointercancel',endDrag);
document.addEventListener('pointerlockchange',()=>{hov=null;});
const J=$('joy'),K=$('knob');if(coarse){J.style.display='block';$('jump').style.display='grid';$('hint').style.display='none';}
J.addEventListener('pointerdown',e=>{joy.id=e.pointerId;J.setPointerCapture(e.pointerId);jmove(e);});J.addEventListener('pointermove',e=>{if(joy.id===e.pointerId)jmove(e);});
const jend=()=>{joy.id=null;joy.x=joy.y=0;K.style.transform='';};J.addEventListener('pointerup',jend);J.addEventListener('pointercancel',jend);
function jmove(e){const r=J.getBoundingClientRect();let dx=(e.clientX-r.left-60)/45,dy=(e.clientY-r.top-60)/45;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l;}joy.x=dx;joy.y=dy;K.style.transform=`translate(${dx*38}px,${dy*38}px)`;}
// ---------- drone mode
let mode='walk',cut='all';const orbit=new OrbitControls(camera,canvas);orbit.enabled=false;orbit.enableDamping=true;orbit.target.set(20,6,17);orbit.maxPolarAngle=Math.PI*.49;orbit.minDistance=15;orbit.maxDistance=260;
function setMode(m){mode=m;$('mWalk').classList.toggle('on',m==='walk');$('mDrone').classList.toggle('on',m==='drone');$('cut').style.display=m==='drone'?'flex':'none';$('cross').style.display=m==='walk'?'block':'none';
 orbit.enabled=m==='drone';if(m==='drone'){camera.position.set(-14,44,-16);orbit.target.set(20,6,17);orbit.update();}else{setCut('all');}J.style.display=m==='walk'&&coarse?'block':'none';$('jump').style.display=m==='walk'&&coarse?'grid':'none';}
function setCut(c){cut=c;GROUPS.roof.visible=c==='all';GROUPS.ff.visible=c!=='gf';GROUPS.gfc.visible=c!=='gf';document.querySelectorAll('#cut button').forEach(b=>b.classList.toggle('on',b.dataset.c===c));renderer.shadowMap.needsUpdate=true;}
$('mWalk').onclick=()=>setMode('walk');$('mLab').onclick=()=>{const o=$('lab').hidden;$('lab').hidden=!o;$('mLab').classList.toggle('on',o);$('mLab').setAttribute('aria-expanded',String(o));};$('mDrone').onclick=()=>setMode('drone');document.querySelectorAll('#cut button').forEach(b=>b.onclick=()=>setCut(b.dataset.c));
const LBL=$('labels');const labs=ROOMS.filter(r=>(!r.out||r.id==='verandah')&&!['vest','passage','void','foyer','ff_lobby','lobby'].includes(r.id)).map(r=>{const d=document.createElement('div');d.textContent=r.n;LBL.appendChild(d);const q=r.R[0];return {r,d,v:new THREE.Vector3((q[0]+q[2])/2,LVY[r.lv]+3,(q[1]+q[3])/2)};});
// ---------- go-to chips
{const nav=$('goto');nav.innerHTML='<span class="h">Go to</span>'+PRESETS.map((p,i)=>`<button data-i="${i}">${p[0]}</button>`).join('')+'<button data-i="drone">Drone view</button>';
 nav.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.i==='drone'){setMode('drone');return;}const p=PRESETS[+b.dataset.i];setMode('walk');place(p[1],p[2],p[3],p[4],p[5]);canvas.focus();};}
// ---------- HUD: current room card
let lastRoom='';function toast(t){const e=$('toast');e.textContent=t;e.style.opacity=1;clearTimeout(toast.h);toast.h=setTimeout(()=>e.style.opacity=0,1600);}
function where(){const l=lvOf(P.feet);if(l==='st')return {n:'Staircase',lvT:'Between floors',sz:`3'-6" flights · 21 risers of 6"`,d:['Climb on to reach the first floor','Glass balustrade with walnut handrail','Storage and bookshelves underneath'],area:0};
 if(l==='s'){const s=SITE.find(q=>P.x>=q.r[0]&&P.x<=q.r[2]&&P.z>=q.r[1]&&P.z<=q.r[3])||SITE[0];return {...s,lvT:'Outside',sz:''};}
 const r=roomAt(l,P.x,P.z);if(!r)return {n:l?'First floor':'Ground floor',lvT:l?'First floor':'Ground floor',sz:'',d:[]};return {...r,lvT:r.out&&!l?'Outside':l?'First floor':'Ground floor'};}
function updCard(){const w=where(),key=w.n+w.lvT;if(key===lastRoom)return;lastRoom=key;$('rlv').textContent=w.lvT;$('rname').textContent=w.n;$('rsize').textContent=w.sz?`Size on drawing: ${w.sz}`:'';
 $('rarea').textContent=w.area?`About ${w.area} sq ft floor area`:'';$('rinfo').innerHTML='';for(const t of w.d||[]){const li=document.createElement('li');li.textContent=t;$('rinfo').appendChild(li);}}
$('card').onclick=()=>{if(innerWidth<700)$('card').classList.toggle('min');};if(innerWidth<700)$('card').classList.add('min');
// ---------- minimap
const MC=$('map'),MX=MC.getContext('2d');let mapL='auto';
document.querySelectorAll('#maptabs button').forEach(b=>b.onclick=()=>{mapL=mapL===b.dataset.l?'auto':b.dataset.l;});
function mapView(){const l=mapL==='auto'?(lvOf(P.feet)==='st'?(P.feet>F0+5?1:0):lvOf(P.feet)):(mapL==='s'?'s':+mapL);
 const b=l==='s'?[-47,-50,53,52]:[-6.5,-4.5,47,38];const sc=Math.min(MC.width/(b[2]-b[0]),MC.height/(b[3]-b[1]));return {l,b,sc,ox:(MC.width-(b[2]-b[0])*sc)/2,oy:(MC.height-(b[3]-b[1])*sc)/2};}
const RC={wash:'#cfe0e6',bed:'#efdcc6',out:'#dfe6d0',def:'#f1ebe1'};
function drawMap(){const v=mapView(),{l,b,sc,ox,oy}=v,tx=x=>ox+(x-b[0])*sc,tz=z=>oy+(z-b[1])*sc,dark=matchMedia('(prefers-color-scheme: dark)').matches&&document.documentElement.dataset.theme!=='light'||document.documentElement.dataset.theme==='dark';
 MX.clearRect(0,0,MC.width,MC.height);document.querySelectorAll('#maptabs button').forEach(q=>q.classList.toggle('on',String(l)===q.dataset.l));
 const rooms=l==='s'?ROOMS.filter(r=>r.lv===0):ROOMS.filter(r=>r.lv===l);
 for(const r of rooms){MX.fillStyle=/wash/.test(r.id)?RC.wash:/bed|master|dress/.test(r.id)?RC.bed:r.out?RC.out:RC.def;if(dark)MX.globalAlpha=.25;for(const q of r.R)MX.fillRect(tx(q[0]),tz(q[1]),(q[2]-q[0])*sc,(q[3]-q[1])*sc);MX.globalAlpha=1;}
 if(l!=='s'){MX.fillStyle=dark?'#ccc':'#3a3632';MX.font=`600 ${Math.max(10,sc*.8)}px Manrope,sans-serif`;MX.textAlign='center';
  for(const r of rooms){if(r.id==='vest'||r.id==='void')continue;const q=r.R[0];MX.fillText(r.n.replace(' (bedroom)','').replace('Common ','').replace('Stair hall (double height)','Stairs'),tx((q[0]+q[2])/2),tz((q[1]+q[3])/2)+4);}}
 for(const w of (l==='s'?[...WALL2D.s,...WALL2D[0]]:WALL2D[l])){MX.fillStyle=w.k==='s'?(dark?'#7aa':'#6d98a6'):(dark?'#ddd':'#2b2724');const q=w.r;MX.fillRect(tx(q[0]),tz(q[1]),Math.max(1,(q[2]-q[0])*sc),Math.max(1,(q[3]-q[1])*sc));}
 if(l===0||l==='s'){MX.strokeStyle='#8a5130';MX.lineWidth=1;for(const s of ST){MX.strokeRect(tx(s.x1),tz(s.z1),(s.x2-s.x1)*sc,(s.z2-s.z1)*sc);}}
 MX.save();MX.translate(MC.width-22,MC.height-30);MX.fillStyle=dark?'#ddd':'#2b2724';MX.beginPath();MX.moveTo(0,14);MX.lineTo(-7,-4);MX.lineTo(7,-4);MX.fill();MX.font='800 13px Manrope,sans-serif';MX.textAlign='center';MX.fillText('N',0,-10);MX.restore();
 const pl=lvOf(P.feet),same=l==='s'||pl===l||pl==='st';if(same){const px=tx(P.x),pz=tz(P.z),fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);
  MX.fillStyle='rgba(138,81,48,.25)';MX.beginPath();MX.moveTo(px,pz);const a=Math.atan2(fz,fx);MX.arc(px,pz,34,a-.6,a+.6);MX.fill();
  MX.fillStyle='#8a5130';MX.beginPath();MX.arc(px,pz,6,0,6.3);MX.fill();MX.strokeStyle='#fff';MX.lineWidth=2;MX.stroke();}}
MC.addEventListener('click',e=>{const v=mapView(),r=MC.getBoundingClientRect(),mx=(e.clientX-r.left)*MC.width/r.width,mz=(e.clientY-r.top)*MC.height/r.height;
 const x=v.b[0]+(mx-v.ox)/v.sc,z=v.b[1]+(mz-v.oy)/v.sc,ly=v.l==='s'?(roomAt(0,x,z)?F0:0):LVY[v.l];
 for(const [dx,dz] of [[0,0],[1,0],[-1,0],[0,1],[0,-1],[1.5,1.5],[-1.5,-1.5],[1.5,-1.5],[-1.5,1.5]]){const f=floorAt(x+dx,z+dz,ly+.3);if(f>=ly-.5&&canBe(x+dx,z+dz,f)){setMode('walk');const yw=P.yaw;place(x+dx,z+dz,ly);P.yaw=yw;canvas.focus();return;}}
 toast('That spot is blocked (wall or furniture)');});
// ---------- loop
const clock=new THREE.Clock();let acc=0,lt=0,bob=0;const tmpV=new THREE.Vector3();
function step(dt){if(mode==='walk'){const run=keys.ShiftLeft||keys.ShiftRight,sp=(run?13:6.5)*dt;
  if(keys.ArrowLeft)P.yaw+=1.9*dt;if(keys.ArrowRight)P.yaw-=1.9*dt;
  if(hov&&document.pointerLockElement!==canvas){const fx=hov.x/innerWidth,E=.07;if(fx<E)P.yaw+=1.8*dt*(1-fx/E);else if(fx>1-E)P.yaw-=1.8*dt*(1-(1-fx)/E);}
  let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joy.y,s=(keys.KeyD?1:0)-(keys.KeyA?1:0)+joy.x;const l=Math.hypot(f,s);
  if(l>0){f/=Math.max(1,l);s/=Math.max(1,l);const sy=Math.sin(P.yaw),cy=Math.cos(P.yaw),dx=(-sy*f+cy*s)*sp,dz=(-cy*f-sy*s)*sp;const free=!canBe(P.x,P.z,P.feet);
   const ok=(x,z)=>free||canBe(x,z,Math.max(P.feet,floorAt(x,z,P.feet)));
   for(const fr of [1,.5,.25]){const ax=dx*fr,az=dz*fr;if(ok(P.x+ax,P.z+az)){P.x+=ax;P.z+=az;break;}if(ok(P.x+ax,P.z)){P.x+=ax;break;}if(ok(P.x,P.z+az)){P.z+=az;break;}}bob+=dt*(run?11:8);}
  if((keys.Space||jumpReq)&&P.ground){P.vy=14;P.ground=false;}jumpReq=false;
  const fl=floorAt(P.x,P.z,P.feet);
  if(P.vy>0||fl<P.feet){P.vy-=32*dt;P.feet+=P.vy*dt;if(P.feet<=fl){P.feet=fl;P.vy=0;P.ground=true;}else P.ground=false;}else{P.feet=fl;P.vy=0;P.ground=true;}
  P.camY+=(P.feet+EYE-P.camY)*(P.ground?Math.min(1,dt*12):1);camera.position.set(P.x,P.camY+Math.sin(bob)*.06,P.z);camera.rotation.set(P.pitch,P.yaw,0);}
 else orbit.update();
 labTick(dt,false);
 let moving=false;for(const d of DOORS){const near=Math.hypot(P.x-d.x,P.z-d.z)<(d.r||5.5)&&Math.abs(P.feet-d.y)<3&&mode==='walk';const t=near?1:0;if(Math.abs(d.t-t)>.001){d.t+=(t-d.t)*Math.min(1,dt*3.2);moving=true;
  const e=d.t*d.t*(3-2*d.t);d.p.rotation.y=(d.base||0)+d.open*e;}}
 if(moving&&(acc+=dt)>.15){acc=0;renderer.shadowMap.needsUpdate=true;}
 if((lt+=dt)>.25){lt=0;const cp=camera.position;const best=ANCH.filter(a=>!a[3]||a[3].on!==false).map(a=>[a,(a[0]-cp.x)**2+((a[1]-cp.y)*1.8)**2+(a[2]-cp.z)**2]).sort((a,b)=>a[1]-b[1]).slice(0,4);POOL.forEach((l,i)=>{if(best[i]){l.position.set(best[i][0][0],best[i][0][1],best[i][0][2]);l.intensity=LT.lab?0:40;}else l.intensity=0;});labTick(dt,true);updCard();}
 if(mode==='drone'&&cut!=='all'){const lv=cut==='gf'?0:1;for(const o of labs){const on=o.r.lv===lv;if(!on){o.d.style.display='none';continue;}tmpV.copy(o.v).project(camera);const vis=tmpV.z<1;o.d.style.display=vis?'block':'none';if(vis){o.d.style.left=(tmpV.x*.5+.5)*innerWidth+'px';o.d.style.top=(-tmpV.y*.5+.5)*innerHeight+'px';}}}
 else for(const o of labs)o.d.style.display='none';}
function resize(){renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.fov=camera.aspect<1?78:68;camera.updateProjectionMatrix();}
addEventListener('resize',resize);resize();
let frames=0;function loop(){const dt=Math.min(.05,clock.getDelta());step(dt);renderer.render(scene,camera);if(++frames%6===0)drawMap();requestAnimationFrame(loop);}
