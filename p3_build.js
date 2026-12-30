// ---------- doors, windows, openings
const DOORS=[];
const doorMat=new THREE.MeshStandardMaterial({map:tWoodP,roughness:.55}),winFrameMat=new THREE.MeshStandardMaterial({color:0x1d1e20,metalness:.6,roughness:.4}),hMat=new THREE.MeshStandardMaterial({color:0xcccccc,metalness:1,roughness:.2});
const glassLeafMat=MAT.glass.clone();glassLeafMat.vertexColors=false;
function leaf(len,ht,hz,dir,glass){const geo=hz?new THREE.BoxGeometry(len,ht,.14):new THREE.BoxGeometry(.14,ht,len);
 hz?geo.translate(dir*len/2,ht/2,0):geo.translate(0,ht/2,dir*len/2);
 const m=new THREE.Mesh(geo,glass?glassLeafMat:doorMat);m.castShadow=!glass;
 const hg=hz?new THREE.BoxGeometry(.06,.5,.3):new THREE.BoxGeometry(.3,.5,.06);const hp=len-.3;hz?hg.translate(dir*hp,3.4,0):hg.translate(0,3.4,dir*hp);
 const grp=new THREE.Group();grp.add(m,new THREE.Mesh(hg,hMat));
 if(glass){const fm=winFrameMat;   // glass-door frames follow the window-frame colour
  for(const [u1,u2,v1,v2] of [[0,len,0,.25],[0,len,ht-.25,ht],[0,.2,0,ht],[len-.2,len,0,ht],[0,len,2.9,3.05]]){
   const bg=hz?new THREE.BoxGeometry(u2-u1,v2-v1,.16):new THREE.BoxGeometry(.16,v2-v1,u2-u1);const mu=dir*(u1+u2)/2,mv=(v1+v2)/2;
   hz?bg.translate(mu,mv,0):bg.translate(0,mv,mu);const e=new THREE.Mesh(bg,fm);e.castShadow=true;grp.add(e);}}
 return grp;}
// branch glass-doors: the main entrance = glass doors (open as you approach) + wooden second doors (F to open/close)
const GLASSDOORS=true;
function addDoor(o,hinge,len,dir,sw,glass,opt={}){const g=GROUPS[gOf(o.lv)],ht=o.head;const p=new THREE.Group(),off=opt.off||0;
 if(o.hz)p.position.set(hinge,o.y0,o.c+off);else p.position.set(o.c+off,o.y0,hinge);
 p.add(leaf(len,ht,o.hz,dir,glass));g.add(p);
 const open=(o.hz?-sw*dir:sw*dir)*Math.PI/2*.95,d={p,open,t:0,x:o.hz?(o.A+o.B)/2:o.c,z:o.hz?o.c:(o.A+o.B)/2,y:o.y0};
 if(opt.manual){d.manual=true;d.state=1;d.t=1;p.rotation.y=open;}
 DOORS.push(d);return d;}
// wooden leaf on the face it swings to, glass leaf on the other face; a closed wooden door blocks the way
function doorPair(o,pairs){const half=(o.t2-o.t1)/2-.08,woods=[];
 for(const [hinge,len,dir,sw] of pairs){woods.push(addDoor(o,hinge,len,dir,sw,false,{off:sw*half,manual:true}));addDoor(o,hinge,len,dir,-sw,true,{off:-sw*half});}
 const w=woods[0];if(woods[1]){const w2=woods[1];w2.twin=w;w.twin=w2;}o.wood=w;
 SOLIDS.push(o.hz?{x1:o.A,x2:o.B,z1:o.t1,z2:o.t2,y1:o.y0,y2:o.y0+o.head,door:w}:{x1:o.t1,x2:o.t2,z1:o.A,z2:o.B,y1:o.y0,y2:o.y0+o.head,door:w});}
function sideRooms(o){const e=(o.t2-o.t1)/2+.7,m=(o.A+o.B)/2;const pt=s=>o.hz?[m,o.c+s*e]:[o.c+s*e,m];
 const a=roomAt(o.lv,...pt(-1)),b=roomAt(o.lv,...pt(1));return [a,b];}
function along(o,a1,a2,t1,t2,y1,y2,k,col,g){g=g||gOf(o.lv);o.hz?box(g,k,a1,y1,t1,a2,y2,t2,{col}):box(g,k,t1,y1,a1,t2,y2,a2,{col});}
function frameRing(o,t1,t2,w,k,g){const y1=o.y0+o.sill,y2=o.y0+o.head;
 along(o,o.A-w,o.A,t1,t2,o.sill?y1-w:y1,y2+w,k,0,g);along(o,o.B,o.B+w,t1,t2,o.sill?y1-w:y1,y2+w,k,0,g);along(o,o.A,o.B,t1,t2,y2,y2+w,k,0,g);if(o.sill)along(o,o.A,o.B,t1,t2,y1-w,y1,k,0,g);}
const BLK=C('#1d1e20');
// ---------- windows: each is its own object, built in both types - classic (side-hung shutters meeting at the middle)
// and sliding (twin-track frame, two panels overlapping at the middle); the window-type switch shows one per window
const WINS=[];
function wGeo(L){const P=[],N=[],U=[],I=[];
 for(const [x1,y1,z1,x2,y2,z2] of L)for(const [q,n] of [[[[x2,y1,z2],[x2,y1,z1],[x2,y2,z1],[x2,y2,z2]],[1,0,0]],[[[x1,y1,z1],[x1,y1,z2],[x1,y2,z2],[x1,y2,z1]],[-1,0,0]],
   [[[x1,y1,z2],[x2,y1,z2],[x2,y2,z2],[x1,y2,z2]],[0,0,1]],[[[x2,y1,z1],[x1,y1,z1],[x1,y2,z1],[x2,y2,z1]],[0,0,-1]],
   [[[x1,y2,z2],[x2,y2,z2],[x2,y2,z1],[x1,y2,z1]],[0,1,0]],[[[x1,y1,z1],[x2,y1,z1],[x2,y1,z2],[x1,y1,z2]],[0,-1,0]]]){
  const b=P.length/3;for(const p of q){P.push(...p);N.push(...n);U.push((n[0]?p[2]:p[0])/2,(n[1]?p[2]:p[1])/2);}I.push(b,b+1,b+2,b,b+2,b+3);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));
 g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);return g;}
function addWindow(o,y1,y2){const c=o.c,A=o.A,B=o.B,W=B-A,f=.12,s=.09,q1=y1+f,q2=y2-f,ym=(q1+q2)/2;
 const bx=(L,a1,a2,t1,t2,b1,b2)=>L.push(o.hz?[a1,b1,t1,a2,b2,t2]:[t1,b1,a1,t2,b2,a2]);
 const sash=(L,a,b,t1,t2)=>{bx(L,a,b,t1,t2,q1,q1+s);bx(L,a,b,t1,t2,q2-s,q2);bx(L,a,a+s,t1,t2,q1,q2);bx(L,b-s,b,t1,t2,q1,q2);};
 // classic: outer frame, one shutter (narrow windows) or two meeting at the middle, lever handles by the meeting stiles
 const K=[];bx(K,A,B,c-.08,c+.08,y1,q1);bx(K,A,B,c-.08,c+.08,q2,y2);bx(K,A,A+f,c-.08,c+.08,y1,y2);bx(K,B-f,B,c-.08,c+.08,y1,y2);
 const n=W>2.6?2:1,sw=(W-2*f)/n;
 for(let i=0;i<n;i++){const a=A+f+i*sw,b=a+sw;sash(K,a,b,c-.06,c+.06);const hx=n===2&&i?a+s+.05:b-s-.05;
  for(const d of [-1,1]){bx(K,hx-.025,hx+.025,c+d*.06,c+d*.1,ym-.12,ym+.12);bx(K,hx-.025,hx+.025,c+d*.08,c+d*.1,ym+.08,ym+.12);}}
 // sliding: deep twin-track frame, two panels on separate tracks overlapping 3" at the middle, pull bars on the leading edges
 const S=[],m=(A+B)/2,ov=.125;bx(S,A,B,c-.1,c+.1,y1,q1);bx(S,A,B,c-.1,c+.1,q2,y2);bx(S,A,A+f,c-.1,c+.1,y1,y2);bx(S,B-f,B,c-.1,c+.1,y1,y2);
 bx(S,A+f,B-f,c-.005,c+.005,y1,q1+.04);bx(S,A+f,B-f,c-.005,c+.005,q2-.04,y2);   // the rail between the two tracks
 for(const [a,b,t1,t2,lead] of [[A+f,m+ov,c-.085,c-.015,1],[m-ov,B-f,c+.015,c+.085,0]]){sash(S,a,b,t1,t2);
  const hx=lead?b-s-.04:a+s+.04,t=lead?t1:t2,d=lead?-1:1;bx(S,hx-.02,hx+.02,Math.min(t,t+d*.05),Math.max(t,t+d*.05),ym-.4,ym+.4);}
 const grp=GROUPS[gOf(o.lv)],classic=new THREE.Mesh(wGeo(K),winFrameMat),slide=new THREE.Mesh(wGeo(S),winFrameMat);
 const w={id:`${o.lv}:${Math.round(A*12)}:${Math.round(c*12)}:${o.hz?'h':'v'}`,classic,slide};classic.userData.win=slide.userData.win=w;
 const p=[[A,y1,c-.12],[B,y2,c+.12]].map(([a,y,t])=>o.hz?new THREE.Vector3(a,y,t):new THREE.Vector3(t,y,a));
 w.box=new THREE.Box3().setFromPoints(p);slide.visible=false;grp.add(classic,slide);WINS.push(w);}
// chaukhat: the same door frame on every door and arched opening - lining through the wall plus a 4" face frame on both sides
function chaukhat(o,w=.33){const y0=o.y0,y2=o.y0+o.head;for(const [p,q] of [[o.t1-.07,o.t1],[o.t2,o.t2+.07]]){along(o,o.A-w,o.A,p,q,y0,y2+w,'chk');along(o,o.B,o.B+w,p,q,y0,y2+w,'chk');along(o,o.A-w,o.B+w,p,q,y2,y2+w,'chk');}
 along(o,o.A,o.A+.045,o.t1,o.t2,y0,y2,'chk');along(o,o.B-.045,o.B,o.t1,o.t2,y0,y2,'chk');along(o,o.A,o.B,o.t1,o.t2,y2-.045,y2,'chk');}
for(const o of OPEN){const t=o.s.t,[ra,rb]=sideRooms(o);const extNeg=!ra||ra.out,extPos=!rb||rb.out;
 const fT1=o.t1,fT2=o.t2,c=o.c;
 if(t==='w'||t==='v'){const y1=o.y0+o.sill,y2=o.y0+o.head;
  // frame: windows get their own object in both types (classic or sliding, chosen per window); ventilators keep a plain frame
  if(t==='w')addWindow(o,y1,y2);
  else{along(o,o.A,o.B,c-.08,c+.08,y1,y1+.12,'winf');along(o,o.A,o.B,c-.08,c+.08,y2-.12,y2,'winf');
   along(o,o.A,o.A+.12,c-.08,c+.08,y1,y2,'winf');along(o,o.B-.12,o.B,c-.08,c+.08,y1,y2,'winf');}
  along(o,o.A,o.B,c-.015,c+.015,y1,y2,'glass');
  if(extNeg)frameRing(o,fT1-.12,fT1,.42,'gran');if(extPos)frameRing(o,fT2,fT2+.12,.42,'gran');
  const inside=extNeg?rb:ra,iT=extNeg?fT2:fT1,s=extNeg?1:-1;
  if(inside){along(o,o.A-.1,o.B+.1,iT,iT+s*.18,y1-.08,y1,'white');
   if(inside.curt){const cy=o.y0;for(const [p,q] of [[o.A-1.3,o.A+.2],[o.B-.2,o.B+1.3]])along(o,p,q,iT+s*.25,iT+s*.45,cy+.15,cy+9.3,'curtain',C('#d9cdb8'));
    along(o,o.A-1.5,o.B+1.5,iT+s*.3,iT+s*.36,cy+9.35,cy+9.45,'metal');}}}
 else if(t==='d'){const len=o.B-o.A-.1,dir=o.s.h==='a'?1:-1,hinge=o.s.h==='a'?o.A+.05:o.B-.05;addDoor(o,hinge,len,dir,o.s.sw);
  chaukhat(o);}
 else if(t==='md'||t==='fd'){const half=(o.B-o.A)/2-.05,glass=t==='fd',sw=1;if(glass){addDoor(o,o.A+.05,half,1,sw,true);addDoor(o,o.B-.05,half,-1,sw,true);}else doorPair(o,[[o.A+.05,half,1,sw],[o.B-.05,half,-1,sw]]);
  chaukhat(o,.42);}
 else if(t==='o'&&o.s.arch){chaukhat(o,.35);}}
// tall stair windows (span both floors)
for(const [a,b] of [[1462,1573],[1642,1756]]){const x1=X(a),x2=X(b),z=Z(208),y1=F0+7.5,y2=F1+9;
 box('ff','glass',x1,y1,z-.015,x2,y2,z+.015);
 for(const yy of [y1,F1-.6,F1+3,F1+6,y2-.12])box('ff','winf',x1,yy,z-.08,x2,yy+.12,z+.08);
 box('ff','winf',x1,y1,z-.08,x1+.12,y2,z+.08);box('ff','winf',x2-.12,y1,z-.08,x2,y2,z+.08);}

// ---------- plinth, floors, slabs, roofs
for(const r of [[811,192,2678,1853],[608,1193,811,1853],[452,379,811,1193],[452,1193,608,1223]])bp('gf','granG',r,0,F0,{walk:1,f:'xXzZY',fk:{Y:'marble'}});
[[333,.375],[367,.75],[405,1.125]].forEach(([a,h],i)=>bp('gf','granG',[a,851,[367,405,452][i],1196],0,h,{walk:1,f:'xXzZY'}));
for(const r of ROOMS){if(!r.fl||r.fl==='terr')continue;const y=LVY[r.lv]+(r.id==='balcony'?0:0);
 for(const q of r.R)quad(gOf(r.lv),r.fl+'_o',[q[0],y,q[3]],[q[2],y,q[3]],[q[2],y,q[1]],[q[0],y,q[1]],WHITE);}
const SL={f:'xXzZYy',fk:{Y:'marble',y:'ceil'}};
const TS={f:'xXzZYy',fk:{Y:'terr',y:'ceil'},walk:1};
bp('gfc','white',[1927,745,2678,1853],F1-.5,F1,{...SL,walk:1});bp('gfc','white',[1608,1439,1927,1853],F1-.5,F1,{...SL,walk:1});bp('gfc','white',[1927,192,2678,745],F1-.5,F1,{...SL,walk:1});
// glass-doors: jangla - a 5'-0" square opening in the centre of the first-floor hall floor, covered by a walk-on iron grille (light and air to the lounge below)
const JG=[1494,996,1722,1224];   // 5'-0" square, centred in the hall
for(const r of [[1255,745,1927,JG[1]],[1255,JG[3],1927,1439],[1255,JG[1],JG[0],JG[3]],[JG[2],JG[1],1927,JG[3]]])bp('gfc','white',r,F1-.5,F1,{...SL,walk:1});
{const [x1,z1,x2,z2]=FR(JG),y=F1,fw=.22;WALK.push({x1,x2,z1,z2,y});
 box('ff','metal',x1,y-.16,z1,x2,y+.01,z1+fw);box('ff','metal',x1,y-.16,z2-fw,x2,y+.01,z2);box('ff','metal',x1,y-.16,z1,x1+fw,y+.01,z2);box('ff','metal',x2-fw,y-.16,z1,x2,y+.01,z2);
 const n=6,sx=(x2-x1-2*fw)/n;   // 5 rods, one direction only (about 9" apart)
 for(let i=1;i<n;i++){const xx=x1+fw+i*sx;box('ff','metal',xx-.05,y-.16,z1+fw,xx+.05,y,z2-fw);}
 FURN.push({lv:1,k:'void',r:[x1,z1,x2,z2],t:'JANGLA',arch:true},{lv:0,k:'above',r:[x1,z1,x2,z2],t:'JANGLA ABOVE'});}bp('gfc','white',[1255,1439,1608,1853],F1-.5,F1,TS);
bp('gfc','white',[811,192,1255,812],F1-.5,F1,TS);bp('gfc','white',[805,812,1255,1193],F1-.5,F1,TS);bp('gfc','white',[608,1193,1255,1853],F1-.5,F1,TS);
bp('gfc','white',[811,50,1255,192],F1-.5,F1,{...TS,fk:{Y:'terr',y:'woodP'}});bp('gfc','white',[440,365,811,1235],F1-.5,F1,{...TS,fk:{Y:'terr',y:'woodP'}});
bp('gfc','white',[1927,30,2678,192],F1-.5,F1,{f:'xXzZYy',fk:{Y:'oak',y:'woodP'},walk:1});
for(const r of [[1255,192,2678,385],[1255,385,1450,780],[1450,745,1927,780],[1765,385,2678,745],[1927,745,2678,1853],[1608,1439,1927,1853]])bp('roof','white',r,ROOF-.5,ROOF,{f:'xXzZYy',fk:{Y:'terr',y:'ceil'}});
// glass-doors: no skylight - the roof over the stairwell is solid
const NO_SKYLIGHT=true;bp('roof','white',[1450,385,1765,745],ROOF-.5,ROOF,{f:'xXzZYy',fk:{Y:'terr',y:'ceil'}});
// railing: axis-aligned line, black bars
function rail(g,hz,a1,a2,c,y0,h,solid=1){const a0=Math.min(a1,a2),L=Math.abs(a2-a1);FURN.push({lv:FL(y0),k:'rail',hz,a1:a0,a2:a0+L,c,y0});
 const B=(a,b,y1,y2,w)=>hz?box(g,'metal',a,y1,c-w,b,y2,c+w):box(g,'metal',c-w,y1,a,c+w,y2,b);
 B(a0,a0+L,y0+h-.12,y0+h,.08);B(a0,a0+L,y0+.25,y0+.33,.04);for(let s=0;s<=L;s+=.42)B(a0+s-.03,a0+s+.03,y0,y0+h,.03);
 if(solid)hz?SOLIDS.push({x1:a0,x2:a0+L,z1:c-.25,z2:c+.25,y1:y0,y2:y0+h}):SOLIDS.push({x1:c-.25,x2:c+.25,z1:a0,z2:a0+L,y1:y0,y2:y0+h});}
// parapets (grey with white coping) + railing
function parapet(g,r,y0,h,rh){FURN.push({lv:y0>=ROOF-1?2:FL(y0),r:FR(r),k:'parapet'});bp(g,'grey',r,y0,y0+h,{solid:1});bp(g,'white',[r[0]-4,r[1]-4,r[2]+4,r[3]+4],y0+h,y0+h+.2);
 const hz=r[2]-r[0]>r[3]-r[1];if(rh)hz?rail(g,1,X(r[0]),X(r[2]),Z((r[1]+r[3])/2),y0+h+.2,rh):rail(g,0,Z(r[1]),Z(r[3]),X((r[0]+r[2])/2),y0+h+.2,rh);}
// glass-doors: solid wall at the corners of the terrace railings (as in the design image): at each corner, and where a railing meets a wall,
// the parapet rises to the railing's height for 3'-0" along each side (grey in two bands, white coping); the railing only runs between these blocks
const CB=3*S;   // corner block length (px)
function cornerBlock(g,r,y0,top){bp(g,'grey',r,y0,top-.2,{solid:1});bp(g,'white',[r[0]-4,r[1]-4,r[2]+4,r[3]+4],top-.2,top);}
function parapetC(g,r,y0,h,rh,c0,c1){FURN.push({lv:FL(y0),r:FR(r),k:'parapet'});const hz=r[2]-r[0]>r[3]-r[1],A=hz?r[0]:r[1],B=hz?r[2]:r[3],top=y0+h+.2+rh;
 let a=c0?A+CB:A,b=c1?B-CB:B;if(b-a<CB){a=B;b=B;}   // too short for a useful run of railing: all solid
 const seg=(p,q)=>hz?[p,r[1],q,r[3]]:[r[0],p,r[2],q];
 bp(g,'grey',r,y0,y0+h,{solid:1});bp(g,'white',[r[0]-4,r[1]-4,r[2]+4,r[3]+4],y0+h,y0+h+.2);
 if(a>A)cornerBlock(g,seg(A,a),y0+h+.2,top);if(b<B)cornerBlock(g,seg(b,B),y0+h+.2,top);
 if(b>a)hz?rail(g,1,X(a),X(b),Z((r[1]+r[3])/2),y0+h+.2,rh):rail(g,0,Z(a),Z(b),X((r[0]+r[2])/2),y0+h+.2,rh);}
// [rect, block at start, block at end]
[[[811,50,1255,72],1,1],[[811,50,833,365],1,1],[[440,365,811,387],1,1],[[440,365,462,1235],1,1],[[440,1213,608,1235],1,1],[[608,1235,630,1853],1,1],[[608,1831,1255,1853],1,0],[[1255,1831,1608,1853],0,1]].forEach(([r,c0,c1])=>parapetC('gfc',r,F1,1,2.3,c0,c1));
[[1255,192,2678,215],[2655,192,2678,1853],[1608,1830,2678,1853],[1608,1439,1631,1853],[1255,192,1278,780]].forEach(r=>parapet('roof',r,ROOF,2.3,0));
// chajja: roof canopy over the open first-floor area, same footprint as the hall below
bp('roof','white',[1255,780,1927,1439],ROOF-.5,ROOF,{f:'xXzZYy',fk:{Y:'terr',y:'woodP'}});
for(const r of [[1245,770,1255,1449],[1245,1439,1608,1449]]){bp('roof','grey',r,ROOF-1.3,ROOF+.9);bp('roof','white',r,ROOF-1.6,ROOF-1.3);}
bp('roof','grey',[1255,1404,1290,1439],F1,ROOF-.5,{solid:1});

// glass-doors: master balcony: solid side walls and 3'-0" solid corners on the front, railing between (as in the design image)
cornerBlock('ff',[1961,30,1961+CB,54],F1,F1+3.5);cornerBlock('ff',[2644-CB,30,2644,54],F1,F1+3.5);
cornerBlock('ff',[1964,54,1987,192],F1,F1+3.5);cornerBlock('ff',[2619,54,2642,192],F1,F1+3.5);
rail('ff',1,X(1961+CB),X(2644-CB),Z(42),F1,3.5);

// ---------- staircase (U-shape, 21 risers of 6") with storage + bookshelves underneath
const SX0=X(1289),SX1=X(1450),SX2=X(1765),SX3=X(1927),SZ0=Z(225),SZ1=Z(385),SZ2=Z(500),SZE=Z(745);
const t1=(SZ2-SZ1)/3,t2=(SX2-SX1)/7,t3=(SZE-SZ1)/8,ST=[];
// branch mirror-stairs: the U is reversed. It starts at the lounge line on the west side (right of the drawing),
// climbs the long flight north, crosses, and arrives over the short flight on the kitchen side onto a first-floor gallery.
// n = side of the riser (front) of each tread
for(let k=1;k<=8;k++)ST.push({x1:SX2,x2:SX3,z1:SZE-t3*k,z2:SZE-t3*(k-1),top:F0+.5*k,n:'Z',f1:1});
ST.push({x1:SX2,x2:SX3,z1:SZ0,z2:SZ1,top:F0+4.5,land:1});
for(let k=10;k<=16;k++)ST.push({x1:SX2-t2*(k-9),x2:SX2-t2*(k-10),z1:SZ0,z2:SZ1,top:F0+.5*k,n:'X',f2:1});
ST.push({x1:SX0,x2:SX1,z1:SZ0,z2:SZ1,top:F0+8.5,land:1});
for(let k=18;k<=20;k++)ST.push({x1:SX0,x2:SX1,z1:SZ1+t1*(k-18),z2:SZ1+t1*(k-17),top:F0+.5*k,n:'z',f3:1});
const BOOKC=['#7a3b2e','#2f4858','#c4923a','#3f6f6a','#d9cbb4','#5b4a6b','#a65a3a','#1f2a33','#8a9a5b','#e6dfd2','#9c2f2f','#476a8a'].map(C);
const D0=2.6;  // depth of the under-stair unit
for(const s of ST){const low=s.top-F0<=2.05,yb=low?F0:s.top-1.1,yt=s.top-.12,{x1,x2,z1,z2}=s;
 if(low||s.land)box('gf','paint',x1,yb,z1,x2,yt,z2);
 else{const fb=(x,z)=>(s.n==='x'&&x===x1)||(s.n==='X'&&x===x2)||(s.n==='z'&&z===z1)||(s.n==='Z'&&z===z2)?yb:yb+.5;  // bottom slopes up away from the riser
  hexa('gf','paint',[[x1,fb(x1,z1),z1],[x2,fb(x2,z1),z1],[x2,fb(x2,z2),z2],[x1,fb(x1,z2),z2],[x1,yt,z1],[x2,yt,z1],[x2,yt,z2],[x1,yt,z2]]);}
 let [a,b,c,d]=[x1,z1,x2,z2];if(s.n==='Z')d+=.08;if(s.n==='X')c+=.08;if(s.n==='z')b-=.08;
 box('gf','oak',a,s.top-.12,b,c,s.top,d);
 SOLIDS.push({x1,x2,z1,z2,y1:low?F0:yb,y2:s.top});WALK.push({x1,x2,z1,z2,y:s.top});
 if(low)continue;
 if(s.land)box('gf','paint',x1,F0,z1,x2,yb,z2,{solid:1});                                    // landings: enclosed corners
 if(s.f2){box('gf','paint',x1,F0,SZ0,x2,yb,SZ1-D0);box('gf','emit',(x1+x2)/2-.2,s.top+.5,SZ0,(x1+x2)/2+.2,s.top+.58,SZ0+.04);}
 if(s.f1){box('gf','paint',SX2+D0,F0,z1,SX3,yb,z2);box('gf','emit',SX3-.04,s.top+.5,(z1+z2)/2-.2,SX3,s.top+.58,(z1+z2)/2+.2);}
 if(s.f3){box('gf','paint',SX0,F0,z1,SX1-D0,yb,z2);box('gf','emit',SX0,s.top+.5,(z1+z2)/2-.2,SX0+.04,s.top+.58,(z1+z2)/2+.2);}}
for(const s of ST)if(s.f1&&s.top-F0<=2.05)box('gf','emit',SX3-.04,s.top+.5,(s.z1+s.z2)/2-.2,SX3,s.top+.58,(s.z1+s.z2)/2+.2);
// under-stair built-in: one continuous walnut unit whose top follows the stair slope
{const g='gf',y0=F0,D=D0,WAL=C('#ffffff'),DK=C('#4a2c1c'),KICK=C('#2f2a26');
 const run=(r,face,H,secs)=>{FURN.push({lv:0,r,k:'unit',face});const f=LF(r,face),L=f.L,top=u=>y0+H(u)-.02;
  for(let u=0;u<L;u+=1){const q=f.m(u,Math.min(L,u+1),0,D);SOLIDS.push({x1:q[0],x2:q[2],z1:q[1],z2:q[3],y1:y0,y2:y0+Math.min(H(u),H(Math.min(L,u+1)))});}
  lbs(g,'lac',f,0,L,.05,D-.06,y0,top(0),top(L),DK);
  lb(g,'lac',f,0,L,D-.14,D-.06,y0,y0+.3,{col:KICK});
  lbs(g,'wood',f,0,L,D-.06,D+.02,top(0)-.14,top(0),top(L),WAL,top(L)-.14);
  for(const [a,b,kind] of secs){
   lb(g,'wood',f,a-.03,a+.03,.05,D+.02,y0+.3,top(a));lb(g,'wood',f,b-.03,b+.03,.05,D+.02,y0+.3,top(b));
   if(kind==='louver'){const yt=Math.min(top(a),top(b))-.16,w=(b-a)/2;
    for(let i=0;i<2;i++){const u1=a+i*w+.03,u2=a+(i+1)*w-.03;lb(g,'lac',f,u1,u2,D-.08,D-.05,y0+.32,yt,{col:DK});
     lb(g,'wood',f,u1,u1+.14,D-.06,D,y0+.32,yt);lb(g,'wood',f,u2-.14,u2,D-.06,D,y0+.32,yt);lb(g,'wood',f,u1,u2,D-.06,D,y0+.32,y0+.5);lb(g,'wood',f,u1,u2,D-.06,D,yt-.18,yt);
     for(let yy=y0+.55;yy<yt-.25;yy+=.17)lb(g,'wood',f,u1+.14,u2-.14,D-.07,D-.01,yy,yy+.09);
     const hu=i?u1+.09:u2-.09;lb(g,'metal',f,hu-.025,hu+.025,D,D+.06,y0+2.6,y0+4.6);}
    lbs(g,'wood',f,a+.03,b-.03,D-.06,D,yt+.02,top(a)-.16,top(b)-.16);}
   else if(kind==='drawers'){const yt=y0+2.85,n=3,dh=(yt-y0-.3)/n;for(let i=0;i<n;i++){const y1=y0+.3+i*dh;lb(g,'wood',f,a+.06,b-.06,D-.06,D,y1+.02,y1+dh-.02);lb(g,'metal',f,(a+b)/2-.4,(a+b)/2+.4,D,D+.05,y1+dh-.28,y1+dh-.23);}}
   else if(kind==='washer'){const q=f.m((a+b)/2-.95,(a+b)/2+.95,D-2.1,D-.1);box(g,'steel',q[0],y0+.05,q[1],q[2],y0+2.8,q[3]);
    const c=f.p((a+b)/2,D-.08),ew=face==='W'||face==='E',dm=new THREE.Mesh(new THREE.CylinderGeometry(.62,.62,.06,32),new THREE.MeshStandardMaterial({color:0x1b2430,roughness:.08,metalness:.4}));
    dm.position.set(c[0],y0+1.25,c[1]);dm.rotation.set(ew?0:Math.PI/2,0,ew?Math.PI/2:0);GROUPS.gf.add(dm);
    const rg=new THREE.Mesh(new THREE.TorusGeometry(.66,.06,10,40),hMat);rg.position.copy(dm.position);rg.rotation.set(0,ew?Math.PI/2:0,0);GROUPS.gf.add(rg);
    const pq=f.m((a+b)/2+.2,(a+b)/2+.85,D-.12,D-.09);box(g,'screen',pq[0],y0+2.35,pq[1],pq[2],y0+2.6,pq[3]);}
   else if(kind==='slope'){lbs(g,'wood',f,a+.04,b-.04,D-.06,D,y0+.32,top(a)-.18,top(b)-.18);const hu=H(a)<H(b)?b-.25:a+.25;lb(g,'metal',f,hu-.025,hu+.025,D,D+.06,y0+.6,y0+Math.min(1.6,Math.min(H(a),H(b))-.5));}
   else if(kind==='open'){lb(g,'wood',f,a,b,.05,D,y0+2.85,y0+2.95);
    const sh=y0+4.25,lo=Math.min(top(a),top(b));if(lo>sh+.6)lb(g,'wood',f,a,b,.05,D,sh,sh+.07);
    const it=(u1,u2,v1,v2,ya,yb,k,c)=>lb(g,k,f,u1,u2,v1,v2,ya,yb,{col:c});
    it(a+.3,a+.62,.8,1.1,y0+2.95,y0+3.85,'ceramic',WAL);it(a+.75,a+1.0,.8,1.05,y0+2.95,y0+3.75,'lac',C('#5b7fa6'));it(b-2.3,b-1.2,.6,1.9,y0+2.95,y0+3.5,'oak',C('#d9c39a'));
    if(lo>sh+.6){it(b-.6,b-.35,.9,1.15,sh+.07,sh+.75,'lac',C('#e9e4da'));it(b-1.0,b-.75,.9,1.15,sh+.07,sh+.7,'lac',C('#7b5a3a'));
     let u=a+.2;while(u<b-1.4){const bw=.08+R()*.08;lb(g,'books',f,u,u+bw,.5,1.2,sh+.07,sh+.07+.6+R()*.3,{col:BOOKC[(R()*BOOKC.length)|0]});u+=bw+.012;}}}}
 };
 const L2=SX2-SX1;
 run([SX1-D,SZ1,SX1,SZ2],'E',u=>7.9+u*.5/t1,[[0,SZ2-SZ1,'louver']]);                                     // tall wardrobe under the short flight
 run([SX1,SZ1-D,SX2,SZ1],'S',u=>3.9+(L2-u)*.5/t2,[[0,2.05,'drawers'],[2.05,4.1,'washer'],[0,4.1,'open'],[4.1,5.5,'slope'],[5.5,L2,'slope']]);
 run([SX2,SZ1,SX2+D,SZ1+4*t3],'W',u=>3.4-u*.5/t3,[[0,1.98,'slope'],[1.98,4*t3,'slope']]);}             // low cupboards under the long flight
// glass balustrade with walnut handrail on the open side of each flight
function glassRail(A,B){bar('gf','glass',[A[0],A[1]-.8,A[2]],[B[0],B[1]-.8,B[2]],.04,3.9);bar('gf','wood',[A[0],A[1]+3.1,A[2]],[B[0],B[1]+3.1,B[2]],.22,.14);}
glassRail([SX2-.05,F0+.5,SZE],[SX2-.05,F0+4.5,SZ1]);
glassRail([SX2,F0+5,SZ1+.05],[SX1,F0+8.5,SZ1+.05]);
glassRail([SX1+.05,F0+9,SZ1],[SX1+.05,F1,SZ2]);
for(const s of ST){const R6={y1:s.top,y2:s.top+3.2};if(s.f1)SOLIDS.push({x1:SX2-.15,x2:SX2+.05,z1:s.z1,z2:s.z2,...R6});if(s.f2)SOLIDS.push({x1:s.x1,x2:s.x2,z1:SZ1-.05,z2:SZ1+.15,...R6});if(s.f3)SOLIDS.push({x1:SX1-.05,x2:SX1+.15,z1:s.z1,z2:s.z2,...R6});}
// first-floor gallery from the top of the short flight to the stair-cabin door
bp('gfc','white',[1289,500,1450,745],F1-.5,F1,{f:'xXzZYy',fk:{Y:'marble',y:'ceil'},walk:1});box('gf','paint',SX1-.45,F1-1.25,SZ2,SX1,F1-.5,SZE);
box('ff','glass',SX1-.02,F1,SZ2,SX1+.02,F1+3.3,SZE);box('ff','wood',SX1-.11,F1+3.3,SZ2,SX1+.11,F1+3.45,SZE);SOLIDS.push({x1:SX1-.15,x2:SX1+.1,z1:SZ2,z2:SZE,y1:F1,y2:F1+3.4});
// glass-doors: glass balustrade along the stairwell edge, open to the first-floor hall
box('ff','glass',SX1,F1,SZE-.02,SX3,F1+3.3,SZE+.02);box('ff','wood',SX1,F1+3.3,SZE-.11,SX3,F1+3.45,SZE+.11);SOLIDS.push({x1:SX1,x2:SX3,z1:SZE-.12,z2:SZE+.15,y1:F1,y2:F1+3.4});
FURN.push({lv:1,k:'glass',arch:true,r:[SX1,SZE-.03,SX3,SZE+.03]},{lv:1,k:'glass',arch:true,r:[SX1-.03,SZ2,SX1+.03,SZE]});
// beam at slab edge (walnut clad)
box('gf','wood',SX0,F0+8.75,SZE,SX3,F0+10,Z(780));
// stair-hall interior stone feature on the north wall
for(const [a,b,y1,y2] of [[1289,1462,F0,ROOF-.5],[1573,1642,F0,ROOF-.5],[1756,1927,F0,ROOF-.5],[1462,1573,F0,F0+7.4],[1642,1756,F0,F0+7.4],[1462,1573,F1+9.1,ROOF-.5],[1642,1756,F1+9.1,ROOF-.5]])box(y1<F1?'gf':'ff','stone',X(a),y1,SZ0,X(b),y2,SZ0+.08);
