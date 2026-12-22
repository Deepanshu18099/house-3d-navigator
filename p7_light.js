// ---------- lighting lab: room switches, LED panels (~1 per 36 sq ft), sun by time and month, daylight, eye-like exposure
// Units: three.js intensity = lux * LUX. Lux figures are design estimates (lumen method + daylight factor), not a GI simulation.
const LUX=1/300, LAT=29*Math.PI/180, LON=76.5, TAU=.75;   // Haryana (about 29°N, 76.5°E), clock in IST; clear window glass passes about 75% of the light
// eye-like highlight roll-off for the lab: the room keeps the filmic (ACES) look, sun patches are compressed instead of clipped to white
THREE.ShaderChunk.tonemapping_pars_fragment=THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',
 'vec3 CustomToneMapping( vec3 color ) { vec3 c=color*toneMappingExposure; float L=dot(c,vec3(.2126,.7152,.0722)); if(L>.5){ c*=(.5*(1.+.4*log(L/.5)))/L; } return ACESFilmicToneMapping(c/max(toneMappingExposure,1e-6)); }');
const LT={lab:false,hour:10,month:11,sky:'clear',watt:15,ev:0,auto:true,exp:1};
const LM={12:1200,15:1500,18:1800,36:3600};
const PRB={on:true,rt:null,last:new THREE.Vector3(1e9,0,0),dirty:true,t:0};

const TARGET={kitchen:[300,500],wash1:[150,300],wash2:[150,300],mwash:[150,300],ffwash:[150,300],vest:[100,150],dress:[200,300],master:[100,200],bed2:[100,200],drawing:[150,300],lounge:[150,300],atrium:[150,300],lobby:[100,150],passage:[100,150],foyer:[100,150],puja:[150,300],verandah:[30,75],terrace:[20,50]};
const LR=ROOMS.filter(r=>!['void','balcony'].includes(r.id));
const tgt=r=>TARGET[r.id.replace('ff_','')]||[100,200];
// panel grid per room (the lounge uses the recess of its false ceiling)
const panelMat=()=>new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xfff3e3,emissiveIntensity:2.2,roughness:.4});
for(const r of LR){r.on=true;const g=GROUPS[r.id==='terrace'?'gfc':r.out?'gfc':r.lv?'ff':'gf'];
 r.kind=r.id==='atrium'?'pend':r.id==='verandah'||r.id==='terrace'?'down':'panel';
 const q=r.id==='lounge'?FR([1370,820,1846,1400]):r.id==='terrace'?FR([890,850,1220,1170]):r.R[0];   // glass-doors: terrace lights hang under the pergola
 r.np=r.kind==='pend'?0:r.kind==='down'?(r.id==='verandah'?4:4):Math.max(1,Math.round(r.area/36));
 r.ceil=r.id==='terrace'?F1+9.2:r.id==='verandah'?F1-.5:LVY[r.lv]+10;
 r.lpos=new THREE.Vector3((q[0]+q[2])/2,r.kind==='pend'?F0+11:r.ceil-.6,(q[1]+q[3])/2);
 if(r.np){const w=q[2]-q[0],d=q[3]-q[1],cols=Math.max(1,Math.round(Math.sqrt(r.np*w/d))),rows=Math.ceil(r.np/cols),geos=[],sz=r.kind==='down'?.7:1.2;
  for(let i=0;i<r.np;i++){const cx=i%cols,cz=Math.floor(i/cols),inRow=cz===rows-1?r.np-cols*(rows-1):cols;
   const x=q[0]+w*((cx+.5)/inRow),z=q[1]+d*((cz+.5)/rows),b=new THREE.BoxGeometry(sz,.04,sz);b.translate(x,r.ceil-.03,z);geos.push(b);}
  r.pm=panelMat();const m=new THREE.Mesh(mergeGeometries(geos),r.pm);g.add(m);}}
// light switch plates by each room's entrance
for(const r of LR){if(r.out)continue;const o=OPEN.find(o=>['d','md','o','fd'].includes(o.s.t)&&!o.s.np&&sideRooms(o).includes(r));if(!o)continue;
 const [ra]=sideRooms(o),side=ra===r?-1:1,t=side<0?o.t1-.04:o.t2+.04,a=o.s.pa?o.A-.75:o.B+.75,y=LVY[r.lv]+4.2;
 const plate=new THREE.Mesh(new THREE.BoxGeometry(o.hz?.3:.06,.45,o.hz?.06:.3),new THREE.MeshStandardMaterial({color:0xf4f2ee,roughness:.5}));
 const dot=new THREE.Mesh(new THREE.BoxGeometry(o.hz?.08:.08,.08,o.hz?.08:.08),new THREE.MeshStandardMaterial({color:0x222222,emissive:0x77ff99,emissiveIntensity:1.5}));
 o.hz?(plate.position.set(a,y,t),dot.position.set(a,y+.1,t+side*.03)):(plate.position.set(t,y,a),dot.position.set(t+side*.03,y+.1,a));
 r.dot=dot.material;GROUPS[gOf(r.lv)].add(plate,dot);}
// windows of each room (for the daylight factor) and open links (borrowed daylight)
for(const r of LR){r.win=[];r.link=[];const q=r.R[0],h=r.id==='atrium'?20.5:10;r.Atot=2*r.area+2*((q[2]-q[0])+(q[3]-q[1]))*h;}
for(const o of OPEN){const [a,b]=sideRooms(o);
 if((o.s.t==='o'||o.wood)&&a&&b&&!a.out&&!b.out){a.link.push({q:b,d:o.wood});b.link.push({q:a,d:o.wood});continue;}
 if(!['w','v','fd'].includes(o.s.t)&&!o.wood)continue;const negOut=!a||a.out,posOut=!b||b.out;if(negOut===posOut)continue;
 const r=negOut?b:a,cover=(negOut?a:b)?.id==='verandah'?.5:1,s=negOut?-1:1;if(!r||!LR.includes(r))continue;
 r.win.push({A:(o.B-o.A)*(o.head-o.sill)*cover*(o.wood?.75:1),nx:o.hz?0:s,nz:o.hz?s:0,d:o.wood});}
{const at=LR.find(r=>r.id==='atrium');for(const [a,b] of [[1462,1573],[1642,1756]])at.win.push({A:(X(b)-X(a))*13.5,nx:0,nz:-1});}
// sun position for Haryana (29°N). Compass: north = +Z (bottom of the drawing), east = -X
let SUN=null;
function sunCalc(){const N=LT.month*30.44+15,dec=23.44*Math.PI/180*Math.sin(2*Math.PI*(284+N)/365),B=2*Math.PI*(N-81)/364,eot=9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B),
 solar=LT.hour+(4*(LON-82.5)+eot)/60,H=(solar-12)*15*Math.PI/180;
 const sinEl=Math.sin(LAT)*Math.sin(dec)+Math.cos(LAT)*Math.cos(dec)*Math.cos(H),el=Math.asin(sinEl);
 let A=Math.acos(Math.max(-1,Math.min(1,(Math.sin(dec)-sinEl*Math.sin(LAT))/(Math.cos(el)*Math.cos(LAT)))));if(H>0)A=2*Math.PI-A;
 const dir=new THREE.Vector3(-Math.sin(A)*Math.cos(el),Math.sin(el),Math.cos(A)*Math.cos(el));
 const k={clear:[1,1],hazy:[.5,1.15],overcast:[.03,.65]}[LT.sky],s=Math.max(0,sinEl);
 const Esun=el>0?100000*k[0]*Math.pow(s,.35):0,Esky=el>0?(2000+18000*s)*k[1]:el>-.1?2000*k[1]*(1+el/.1):.5;
 SUN={el,A,dir,Esun,Esky:Math.max(.5,Esky),noon:12-(4*(LON-82.5)+eot)/60};}
const lampLux=r=>!r.on?0:r.kind==='pend'?7*600*.4/(r.area/10.764):r.np*(r.kind==='down'?900:LM[LT.watt])*.4/(r.area/10.764);
function ownDay(r){if(r.out)return 0;let sky=0,sunIn=0;for(const w of r.win){if(w.d&&w.d.t<.5)continue;sky+=w.A;const c=w.nx*SUN.dir.x+w.nz*SUN.dir.z;if(SUN.el>0&&c>0)sunIn+=w.A*c;}
 return (sky*.7*65*SUN.Esky/100+sunIn*.7*SUN.Esun*.45)/(r.Atot*.75);}
{const a=LR.find(q=>q.id==='atrium'),b=LR.find(q=>q.id==='lounge');if(a&&b&&!a.link.some(l=>l.q===b)){a.link.push({q:b});b.link.push({q:a});}}   // stair hall and lounge are one open space
{const a=LR.find(q=>q.id==='ffhall'),b=LR.find(q=>q.id==='ff_lobby');if(a&&b){a.link.push({q:b});b.link.push({q:a});}}   // glass-doors: first-floor hall and lobby are one space
{const a=LR.find(q=>q.id==='ffhall'),b=LR.find(q=>q.id==='lounge');if(a&&b){a.link.push({q:b});b.link.push({q:a});}}   // glass-doors: the jangla joins the hall and the lounge
const dayLux=r=>ownDay(r)+.3*r.link.reduce((a,l)=>a+(l.d&&l.d.t<.5?0:ownDay(l.q)),0);
const roomLux=r=>lampLux(r)+dayLux(r);
const sunWins=r=>r.win.filter(w=>!(w.d&&w.d.t<.5)&&SUN.el>0&&w.nx*SUN.dir.x+w.nz*SUN.dir.z>0).length;
const sunFlux=r=>r.win.reduce((a,w)=>{if(w.d&&w.d.t<.5)return a;const c=w.nx*SUN.dir.x+w.nz*SUN.dir.z;return a+(SUN.el>0&&c>0?w.A*.7*SUN.Esun*c:0);},0)/Math.max(10,r.area);
// shadow-casting room lights near you (others still glow but do not light surfaces)
const LABN=6,LABL=[...Array(LABN)].map(()=>{const l=new THREE.PointLight(0xfff0dc,0,70,2);l.castShadow=true;l.shadow.mapSize.set(512,512);
 l.shadow.camera.near=.3;l.shadow.camera.far=70;l.shadow.bias=-.004;l.shadow.normalBias=.06;l.visible=false;scene.add(l);return l;});
for(const k of ['mirror','chrome','steel']){MAT[k].envMap=scene.environment;MAT[k].envMapIntensity=.55;}
const baseFog=scene.fog.color.clone(),WARM=C('#ffe7c9'),COOL=C('#dfe9ff');
let assigned='',lastShadow=0,dirty=true;
function curRoom(){const l=lvOf(P.feet);if(mode!=='walk')return null;if(l==='st')return LR.find(r=>r.id==='atrium');return l===0||l===1?LR.find(r=>r===roomAt(l,P.x,P.z))||null:null;}
function applyNormal(){for(const r of LR){if(r.pm)r.pm.emissiveIntensity=r.on?2.2:0;if(r.dot)r.dot.emissiveIntensity=r.on?1.5:0;}
 const at=LR.find(r=>r.id==='atrium');PEND.emissiveIntensity=at.on?2:0;atL.intensity=at.on?90:0;}
function setLab(on){LT.lab=on;$('labOn').checked=on;renderer.toneMapping=on?THREE.CustomToneMapping:THREE.ACESFilmicToneMapping;LABL.forEach(l=>l.visible=on);HEMI.intensity=on?0:.55;
 if(!on){renderer.toneMappingExposure=1;scene.environmentIntensity=PRB.on&&PRB.rt?.8:.55;for(const k of ['mirror','chrome','steel'])MAT[k].envMapIntensity=.55;sun.intensity=2.9;sun.position.set(CTR.x-62,90,CTR.z-48);SKY.material.color.setScalar(1);scene.fog.color.copy(baseFog);applyNormal();}
 dirty=true;PRB.dirty=true;renderer.shadowMap.needsUpdate=true;updUI();}
function labTick(dt,slow){
 if(slow)probeTick();
 if(slow){const l=lvOf(P.feet);if(l!==lastLv){lastLv=l;updUI();}if(!LT.lab&&!$('lab').hidden)updReadout(curRoom());}
 if(!LT.lab){return;}
 if(!SUN)sunCalc();
 const r=curRoom(),inside=r&&!r.out;
 if(slow){// lights: nearest rooms (same floor first) carrying lamps and/or daylight
  const cp=camera.position,lvC=lvOf(P.feet);
  const cand=LR.map(q=>({q,lx:PRB.on?lampLux(q):roomLux(q),d:q.lpos.distanceToSquared(cp)+((lvC===q.lv||lvC==='st')?0:900)})).filter(c=>c.lx>3).sort((a,b)=>a.d-b.d).slice(0,LABN);
  const key=cand.map(c=>c.q.id).join(',');
  LABL.forEach((l,i)=>{const c=cand[i];if(!c){l.intensity=0;return;}const h=c.q.lpos.y-LVY[c.q.lv];l.position.copy(c.q.lpos);
   const lx=PRB.on?lampLux(c.q):c.lx;l.intensity=1.3*lx*LUX*h*h;const share=lampLux(c.q)/Math.max(1,c.lx);l.color.copy(COOL).lerp(WARM,share);});
  if(key!==assigned){assigned=key;dirty=true;}
  for(const q of LR){const L=q.np?(q.kind==='down'?900:LM[LT.watt])/(Math.PI*(q.kind==='down'?.045:.134))*LUX:0;if(q.pm)q.pm.emissiveIntensity=q.on?Math.min(60,L):0;if(q.dot)q.dot.emissiveIntensity=q.on?1.5:0;}
  PEND.emissiveIntensity=LR.find(q=>q.id==='atrium').on?6:0;atL.intensity=0;
  const tau=inside?TAU:1;   // seen from indoors, everything outside comes through glass
  sun.intensity=SUN.Esun*LUX*tau;sun.position.copy(CTR).addScaledVector(SUN.dir,150);
  const skyL=Math.max(.0004,SUN.Esky*LUX/Math.PI*2*tau);SKY.material.color.setScalar(skyL);scene.fog.color.copy(baseFog).multiplyScalar(Math.min(1,skyL*.4));
  if(dirty&&performance.now()-lastShadow>450){renderer.shadowMap.needsUpdate=true;lastShadow=performance.now();dirty=false;}
  updReadout(r);}
 // eye adaptation: metered from the rendered frame (log-average luminance)
 if(slow)LT.meter=meter();
 const target=(LT.auto?.16/Math.max(1e-5,LT.meter||.2):1)*2**LT.ev;LT.exp=Math.exp(Math.log(LT.exp)+(Math.log(Math.min(80,Math.max(.0004,target)))-Math.log(LT.exp))*Math.min(1,dt*2));
 renderer.toneMappingExposure=LT.exp;
 if(PRB.on&&PRB.rt){scene.environmentIntensity=1;}else{scene.environmentIntensity=inside?roomLux(r)*LUX*.18:SUN.Esky*LUX*.55;
 for(const k of ['mirror','chrome','steel'])MAT[k].envMapIntensity=inside?Math.max(.05,roomLux(r)*LUX*.8):SUN.Esky*LUX*.55;}}
// ---------- lab panel UI
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
$('tMon').innerHTML=MON.map((m,i)=>`<option value="${i}"${i===LT.month?' selected':''}>${m}</option>`).join('');
const fmtT=h=>`${String(Math.floor(h)).padStart(2,'0')}:${String(Math.round((h%1)*60)).padStart(2,'0')}`;
const comp=a=>['N','NE','E','SE','S','SW','W','NW'][Math.round(a/(Math.PI/4))%8];
const nf=v=>Math.round(v).toLocaleString('en-IN');
function updSun(){sunCalc();dirty=true;PRB.dirty=true;$('tVal').textContent=fmtT(LT.hour);
 const nn=fmtT(SUN.noon);$('sunTxt').textContent=(SUN.el>0?`Sun ${Math.round(SUN.el*180/Math.PI)}° up, from ${comp(SUN.A)} · direct ${nf(SUN.Esun)} lx · sky ${nf(SUN.Esky)} lx`:`Sun below the horizon · sky ${nf(SUN.Esky)} lx`)+` · Haryana 29°N, solar noon ${nn} IST`;}
function updReadout(r){const el=$('roomLx');el.replaceChildren();
 if(!r){el.textContent='Outdoors: the exposure adapts to the daylight.';return;}
 const lamp=lampLux(r),day=dayLux(r),t=tgt(r),tot=lamp+day,sw=sunWins(r);
 const b=document.createElement('b');b.textContent=`${r.n}: ${r.np?`${r.np} × ${r.kind==='down'?'downlights':LT.watt+' W panels'}`:'pendant cluster'} · ${r.on?'on':'off'}`;
 const p=document.createElement('span');p.textContent=`Lamps ≈ ${nf(lamp)} lx, daylight ≈ ${nf(day)} lx, total ≈ ${nf(tot)} lx. Typical target ${t[0]}–${t[1]} lx: ${tot<t[0]?'below':tot>t[1]*1.6?'well above':'met'}.${sw?` Direct sun enters through ${sw} window${sw>1?'s':''}.`:''}`;
 el.append(b,p);}
let lastLv=null;
function updUI(){const list=$('swList'),lv=lvOf(P.feet),order=lv===1?[1,0]:[0,1];list.replaceChildren();
 for(const L of order){const h=document.createElement('h4');h.textContent=L?'First floor':'Ground floor';list.appendChild(h);
  for(const r of LR.filter(q=>q.lv===L)){const b=document.createElement('button');b.className='swb'+(r.on?' on':'');b.type='button';
   const n=document.createElement('span');n.textContent=r.n;const a=document.createElement('span');a.textContent=r.np?`${r.np} ${r.kind==='down'?'downlights':'panels'}`:'pendants';
   b.append(n,a);b.onclick=()=>toggle(r);list.appendChild(b);}}}
function toggle(r,force){r.on=force??!r.on;PRB.dirty=true;if(!LT.lab)applyNormal();dirty=true;updUI();toast(`${r.n}: lights ${r.on?'on':'off'}`);}
addEventListener('keydown',e=>{if(e.code!=='KeyE'||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;const r=curRoom();if(r)toggle(r);else toast('No room lights here');});
$('labOn').onchange=e=>setLab(e.target.checked);
$('tHour').oninput=e=>{LT.hour=+e.target.value;updSun();};
$('tMon').onchange=e=>{LT.month=+e.target.value;updSun();};
$('tSky').onchange=e=>{LT.sky=e.target.value;updSun();};
$('pW').onchange=e=>{LT.watt=+e.target.value;dirty=true;PRB.dirty=true;};
$('exMode').onchange=e=>{LT.auto=e.target.value==='auto';};
$('ev').oninput=e=>{LT.ev=+e.target.value;$('evVal').textContent=(LT.ev>0?'+':'')+LT.ev;};
$('allOn').onclick=()=>{LR.forEach(r=>r.on=true);PRB.dirty=true;if(!LT.lab)applyNormal();dirty=true;updUI();};
$('allOff').onclick=()=>{LR.forEach(r=>r.on=false);PRB.dirty=true;if(!LT.lab)applyNormal();dirty=true;updUI();};
updSun();updUI();

// ---------- tape measure (M): mark a point under the crosshair, then a second one; a third press clears
const ray=new THREE.Raycaster(),TM={a:null,b:null,g:new THREE.Group()};scene.add(TM.g);
const ftin=d=>{const i=Math.round(Math.abs(d)*12);return `${Math.floor(i/12)}'-${i%12}"`;};
function aim(){camera.updateMatrixWorld();ray.setFromCamera(new THREE.Vector2(0,0),camera);const objs=Object.values(GROUPS).filter(g=>g.visible);
 const h=ray.intersectObjects(objs,true).find(h=>h.object.visible&&!h.object.material?.transparent&&!(h.object.material?.alphaTest>0));return h?h.point.clone():null;}
function tapeShow(a,b,fixed){const d=a.distanceTo(b),plan=Math.hypot(b.x-a.x,b.z-a.z),up=b.y-a.y;const t=$('tape');t.hidden=false;
 t.textContent=`${fixed?'Measured':'Tape'} ${ftin(d)} (${(d*.3048).toFixed(2)} m) · plan ${ftin(plan)} · height ${up<0?'−':''}${ftin(up)}${fixed?' · M to clear':' · M to fix'}`;}
function tapeDraw(){TM.g.clear();const m=new THREE.MeshBasicMaterial({color:0xd7372f,depthTest:false});
 for(const p of [TM.a,TM.b].filter(Boolean)){const s=new THREE.Mesh(new THREE.SphereGeometry(.12,12,8),m);s.position.copy(p);s.renderOrder=9;TM.g.add(s);}
 if(TM.a&&TM.b){const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints([TM.a,TM.b]),new THREE.LineBasicMaterial({color:0xd7372f,depthTest:false}));l.renderOrder=9;TM.g.add(l);}}
addEventListener('keydown',e=>{if(e.code!=='KeyM'||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||mode!=='walk')return;
 if(TM.a&&TM.b){TM.a=TM.b=null;$('tape').hidden=true;tapeDraw();return;}
 const p=aim();if(!p){toast('Aim at a surface');return;}
 if(!TM.a){TM.a=p;tapeDraw();toast('First point marked: aim at the second and press M');}else{TM.b=p;tapeDraw();tapeShow(TM.a,TM.b,true);}});
setInterval(()=>{if(TM.a&&!TM.b&&mode==='walk'){const p=aim();if(p)tapeShow(TM.a,p,false);}},200);

// ---------- reflection + bounce probe: a small 360° capture of the real surroundings becomes the environment,
// so glossy floors, tiles, lacquer and wood reflect the room, and every surface gets light bounced off the others.
const ROOMENV=scene.environment,cubeRT=new THREE.WebGLCubeRenderTarget(128,{type:THREE.HalfFloatType}),cubeCam=new THREE.CubeCamera(.3,3000,cubeRT),pmP=new THREE.PMREMGenerator(renderer);
function probePos(){const r=curRoom();if(r&&!r.out)return new THREE.Vector3(r.lpos.x,LVY[r.lv]+5,r.lpos.z);return camera.position.clone();}
function capture(){const pos=probePos();cubeCam.position.copy(pos);TM.g.visible=false;
 const keep=LR.filter(q=>q.pm).map(q=>[q.pm,q.pm.emissiveIntensity]);keep.push([PEND,PEND.emissiveIntensity],[MAT.emit,MAT.emit.emissiveIntensity]);keep.forEach(([m])=>m.emissiveIntensity=0);
 const sk=SKY.material.color.r;if(LT.lab)SKY.material.color.setScalar(sk/2);
 for(let i=0;i<2;i++){cubeCam.update(renderer,scene);const rt=pmP.fromCubemap(cubeRT.texture);if(PRB.rt)PRB.rt.dispose();PRB.rt=rt;scene.environment=rt.texture;}  // two passes = two bounces
 keep.forEach(([m,v])=>m.emissiveIntensity=v);SKY.material.color.setScalar(sk);
 TM.g.visible=true;PRB.last.copy(pos);PRB.t=performance.now();PRB.dirty=false;
 for(const k of ['mirror','chrome','steel'])MAT[k].envMap=null;if(!LT.lab)scene.environmentIntensity=.8;}
function probeTick(){if(!PRB.on)return;const pos=probePos(),moved=pos.distanceTo(PRB.last)>(curRoom()?.5:6);
 if((moved||PRB.dirty)&&performance.now()-PRB.t>600)capture();}
function setProbe(on){PRB.on=on;$('prbOn').checked=on;if(on){PRB.dirty=true;return;}
 scene.environment=ROOMENV;for(const k of ['mirror','chrome','steel']){MAT[k].envMap=ROOMENV;MAT[k].envMapIntensity=.55;}if(!LT.lab)scene.environmentIntensity=.55;}
$('prbOn').onchange=e=>setProbe(e.target.checked);

// light meter: a tiny linear render from the camera
const meterRT=new THREE.WebGLRenderTarget(48,27,{type:THREE.FloatType}),meterBuf=new Float32Array(48*27*4);
function meter(){try{renderer.setRenderTarget(meterRT);renderer.render(scene,camera);renderer.setRenderTarget(null);renderer.readRenderTargetPixels(meterRT,0,0,48,27,meterBuf);}catch(e){renderer.setRenderTarget(null);return LT.meter||.2;}
 let s=0;for(let i=0;i<meterBuf.length;i+=4)s+=Math.log(.2126*meterBuf[i]+.7152*meterBuf[i+1]+.0722*meterBuf[i+2]+1e-4);return Math.exp(s/(meterBuf.length/4));}
// ---------- glass-doors: roller curtains on the two tall stair windows (front), lowered from the top
{const CM=new THREE.MeshStandardMaterial({color:0xe6dccb,roughness:.92,side:THREE.DoubleSide,transparent:true,opacity:.9,emissive:0xfff1de,emissiveIntensity:.3}),RM=new THREE.MeshStandardMaterial({color:0x2a2b2e,metalness:.5,roughness:.4});
 const zc=Z(208)+.22,head=F1+9,low=F0+7.52,top=head-.42,CUR=[];   // inside the window reveal, between the glass and the inner face of the wall
 for(const [a,b] of [[1462,1573],[1642,1756]]){const x1=X(a)+.03,x2=X(b)-.03,cx=(x1+x2)/2;
  const cas=new THREE.Mesh(new THREE.BoxGeometry(x2-x1,.42,.26),RM);cas.position.set(cx,head-.21,zc);cas.castShadow=true;GROUPS.ff.add(cas);
  const g=new THREE.BoxGeometry(x2-x1,1,.03);g.translate(0,-.5,0);const m=new THREE.Mesh(g,CM);m.position.set(cx,top,zc);m.castShadow=true;m.receiveShadow=true;GROUPS.ff.add(m);
  const bar=new THREE.Mesh(new THREE.BoxGeometry(x2-x1,.1,.07),RM);bar.castShadow=true;GROUPS.ff.add(bar);CUR.push({m,bar,cx});}
 const atW=LR.find(r=>r.id==='atrium').win.slice(-2);atW.forEach(w=>w.A0=w.A);
 const setCur=v=>{const h=Math.max(.02,(top-low)*v);for(const c of CUR){c.m.scale.y=h;c.m.visible=v>0;c.bar.position.set(c.cx,top-h-.05,zc);c.bar.visible=v>0;}
  atW.forEach(w=>w.A=w.A0*(1-.9*v));renderer.shadowMap.needsUpdate=true;PRB.dirty=true;dirty=true;};
 const row=document.createElement('label');row.id='curRow';
 row.innerHTML='Stair-window curtains <output id="curVal">Open</output><input type="range" id="curIn" min="0" max="100" step="5" value="0">';$('map').after(row);
 const css=document.createElement('style');css.textContent='#curRow{display:grid;grid-template-columns:1fr auto;gap:2px 6px;margin-top:6px;font-size:12.5px;font-weight:600}#curRow input{grid-column:1/3;width:100%}';document.head.appendChild(css);
 $('curIn').oninput=e=>{const v=+e.target.value/100;$('curVal').textContent=v?Math.round(v*100)+'% down':'Open';setCur(v);};setCur(0);
 // the fabric passes about 10% of the light: it blocks the sun's sharp patches but glows with what comes through
 const glow=()=>{if(!LT.lab||!SUN){CM.emissiveIntensity=.3;return;}const c=Math.max(0,-SUN.dir.z),up=Math.max(0,SUN.dir.y);
  const E=SUN.el>0?SUN.Esky*.5+SUN.Esun*c+(SUN.Esun*up+SUN.Esky)*.1:SUN.Esky*.5;CM.emissiveIntensity=E*TAU*.1/Math.PI*LUX;};setInterval(glow,500);
 window.__curtains=v=>{$('curIn').value=v*100;$('curIn').oninput({target:$('curIn')});};}
