const TRUNKS=[];
// ---------- site (from the site plan): plot 80'-0" x 90'-0"; road on the south (top of the drawing),
// helper lane on the east (left of the drawing). Main entry from the lane, Entry-02 from the road.
const PX0=-29.5,PX1=50.5,PZ0=-41.5,PZ1=48.5;            // plot inside faces of the compound wall
const ME=[9.5,22.1], E2=[-11.4,-4.0];                    // main entry (east wall, along Z), entry-02 (south wall, along X)
{const g='site';
 quad(g,'grass',[-400,0,400],[400,0,400],[400,0,-400],[-400,0,-400],WHITE);WALK.push({x1:-1e4,x2:1e4,z1:-1e4,z2:1e4,y:0});
 const pv=(x1,z1,x2,z2,k='paver_o')=>quad(g,k,[x1,0.01,z2],[x2,0.01,z2],[x2,0.01,z1],[x1,0.01,z1],WHITE);
 // road (south, east-west) with footpaths, and the helper lane on the east
 pv(-300,-76,300,-46,'road_o');for(let x=-200;x<200;x+=14)box(g,'white',x,.012,-61.3,x+7,.03,-60.7,{f:'Y'});
 box(g,'paver',-300,0,-46,300,.2,-42.25,{walk:1,f:'zZY'});box(g,'paver',-300,0,-80,300,.2,-76,{walk:1,f:'zZY'});
 pv(-44,-46,-30.25,70,'road_o');box(g,'clad',-45,0,-42,-44,5,70,{solid:1});box(g,'grey',-45.1,5,-42,-43.9,5.25,70);
 // paved ways and aprons (white on the site plan)
 pv(E2[0],PZ0,E2[1],ME[0]);pv(PX0,ME[0],-6.04,ME[1]);pv(E2[0],-6.3,PX1,0);pv(E2[0],0,0,PZ1);pv(0,36.5,PX1,PZ1);pv(45.5,0,PX1,36.5);
 // compound wall with pillars every ~10 ft, openings for the two entries
 const cw=(x1,z1,x2,z2,h)=>{box(g,'clad',x1,0,z1,x2,h,z2,{solid:1});box(g,'grey',x1-.08,h,z1-.08,x2+.08,h+.25,z2+.08);box(g,'granG',x1-.05,0,z1-.05,x2+.05,.8,z2+.05);WALL2D.s.push({r:[x1,z1,x2,z2],k:'w'});};
 const W=.75,H=4.75;
 cw(PX0-W,PZ0-W,E2[0]-.9,PZ0,H);cw(E2[1]+.9,PZ0-W,PX1+W,PZ0,H);        // south (road) wall
 cw(PX0-W,PZ0,PX0,ME[0]-.9,H);cw(PX0-W,ME[1]+.9,PX0,PZ1+W,H);          // east (lane) wall
 cw(PX1,PZ0,PX1+W,PZ1+W,5.5);cw(PX0-W,PZ1,PX1+W,PZ1+W,5.5);            // west and north walls
 for(let x=PX0+8;x<PX1-3;x+=10)if(x<E2[0]-3||x>E2[1]+3)box(g,'grey',x-.5,0,PZ0-W-.1,x+.5,H+.6,PZ0+.1);
 for(let z=PZ0+8;z<PZ1-3;z+=10)if(z<ME[0]-3||z>ME[1]+3)box(g,'grey',PX0-W-.1,0,z-.5,PX0+.1,H+.6,z+.5);
 // gate pillars (stone base, cream shaft, white cap, lamp)
 const pillar=(x,z)=>{box(g,'granG',x-.95,0,z-.95,x+.95,1.2,z+.95,{solid:1});box(g,'clad',x-.85,1.2,z-.85,x+.85,7,z+.85,{solid:1});box(g,'white',x-1,7,z-1,x+1,7.35,z+1);
  box(g,'metal',x-.35,7.35,z-.35,x+.35,7.5,z+.35);box(g,'emit',x-.28,7.5,z-.28,x+.28,8.2,z+.28,{col:C('#fff1d6')});box(g,'metal',x-.33,8.2,z-.33,x+.33,8.35,z+.33);};
 pillar(PX0-.4,ME[0]-.95);pillar(PX0-.4,ME[1]+.95);pillar(E2[0]-.95,PZ0-.4);pillar(E2[1]+.95,PZ0-.4);
 // standard Indian MS gates: double swing leaves, sheet panel below, vertical bars with gold spear tips, arched top, ring band
 const gBlack=new THREE.MeshStandardMaterial({color:0x202124,metalness:.55,roughness:.45}),gSheet=new THREE.MeshStandardMaterial({color:0x34363a,metalness:.5,roughness:.5}),gGold=new THREE.MeshStandardMaterial({color:0xc49a45,metalness:.85,roughness:.3});
 function gateLeaf(w,hs,hc){const parts={b:[],s:[],o:[]};const add=(k,geo,x,y,z,rz=0)=>{geo.rotateZ(rz);geo.translate(x,y,z);parts[k].push(geo);};const tp=x=>hs+(hc-hs)*x/w;
  add('b',new THREE.BoxGeometry(.18,hs,.18),.09,hs/2,0);add('b',new THREE.BoxGeometry(.18,hc,.18),w-.09,hc/2,0);
  add('b',new THREE.BoxGeometry(w,.16,.14),w/2,.35,0);add('b',new THREE.BoxGeometry(w,.12,.12),w/2,2.05,0);add('b',new THREE.BoxGeometry(w,.1,.12),w/2,3.55,0);add('b',new THREE.BoxGeometry(w,.1,.12),w/2,4.05,0);
  const L=Math.hypot(w,hc-hs);add('b',new THREE.BoxGeometry(L,.16,.14),w/2,(hs+hc)/2,0,Math.atan2(hc-hs,w));
  add('s',new THREE.BoxGeometry(w-.3,1.55,.05),w/2,1.22,0);add('b',new THREE.BoxGeometry(w-.3,.06,.08),w/2,1.22,0);
  for(let x=.42;x<w-.25;x+=.34){const t=tp(x);add('b',new THREE.BoxGeometry(.07,t-2.05,.07),x,(t+2.05)/2,0);add('o',new THREE.ConeGeometry(.09,.32,4),x,t+.24,0);}
  for(let x=.59;x<w-.4;x+=.68)add('o',new THREE.TorusGeometry(.16,.03,6,16),x,3.8,0);
  const grp=new THREE.Group();for(const [k,m] of [['b',gBlack],['s',gSheet],['o',gGold]]){const mesh=new THREE.Mesh(mergeGeometries(parts[k]),m);mesh.castShadow=true;grp.add(mesh);}return grp;}
 // place a double gate: axis 'z' (east wall) or 'x' (south wall); a,b = opening ends; c = wall line; leaves swing into the plot
 function gate(axis,a,b,c,r){const w=(b-a)/2-.05,hs=5.6,hc=6.4;
  for(const [hinge,base,open] of axis==='z'?[[a,-Math.PI/2,Math.PI/2*.92],[b,Math.PI/2,-Math.PI/2*.92]]:[[a,0,-Math.PI/2*.92],[b,Math.PI,Math.PI/2*.92]]){
   const p=new THREE.Group();axis==='z'?p.position.set(c,0,hinge):p.position.set(hinge,0,c);p.rotation.y=base;p.add(gateLeaf(w,hs,hc));GROUPS.site.add(p);
   DOORS.push({p,base,open,t:0,x:axis==='z'?c:(a+b)/2,z:axis==='z'?(a+b)/2:c,y:0,r});}}
 gate('z',ME[0]+.05,ME[1]-.05,PX0-.35,11);gate('x',E2[0]+.05,E2[1]-.05,PZ0-.35,9);
 // planting from the site plan: trees, flowering plants, shrubs; stone-edged bed in the north-east lawn
 const shrub=(x,z,s=1,k=2)=>{for(let i=0;i<3;i++)PLANTS.push([g,x+(R()-.5)*1.3*s,(.7+R()*.4)*s,z+(R()-.5)*1.3*s,(.6+R()*.4)*s,k]);};
 const tree=(x,z,s=1)=>{TRUNKS.push([x,z,s]);for(let i=0;i<12;i++){const a=R()*6.3,rr=R()*3*s;PLANTS.push([g,x+Math.cos(a)*rr,(9+R()*6)*s,z+Math.sin(a)*rr,(2.2+R()*1.6)*s,3]);}};
 for(const [x,z] of [[-25.6,-37.9],[-25.9,-22.6],[-26.2,-5.3],[-26.2,4.3],[7.5,-38.2],[27.5,-38.2],[46.7,-37.9],[47.2,-11.1]])tree(x,z,.9);
 for(const [x,z] of [[-12.5,-38.2],[-12.5,-25],[-12.5,-11.6],[-2.9,-38.2],[-2.9,-25],[-2.9,-11.6],[-25.6,24.8]])shrub(x,z,.8,5);
 for(const [x,z] of [[-12.8,-31.9],[-12.8,-17.9],[-12.8,-3.9],[-12.8,5.6],[-2.6,-31.9],[-2.6,-17.9],[-18.5,24.3]])shrub(x,z,.7,2);
 box(g,'granG',-27.3,0,34.7,-20.2,.6,46.2,{f:'xXzZY',fk:{Y:'grass'}});box(g,'grass',-26.8,.6,35.2,-20.7,.62,45.7,{f:'Y'});
 for(let z=36;z<45;z+=1.8)for(const x of [-25.6,-21.9])shrub(x,z,.5,R()<.5?4:5);
 for(const [x1,z1,x2,z2] of [[-6.04,10.5,-4.2,14.3],[-6.04,22.2,-4.2,26]])box(g,'granG',x1,0,z1,x2,1,z2,{solid:1});
 for(let z=11;z<14.2;z+=1)shrub(-5.1,z,.7,4);for(let z=22.6;z<26;z+=1)shrub(-5.1,z,.7,4);
 for(let x=-200;x<200;x+=26)tree(x+R()*6,-84,1.1);for(let z=-30;z<70;z+=18)tree(-50+R()*2,z,1);
 for(let i=0;i<22;i++){const a=i/22*6.28,rr=130+R()*50;tree(15+Math.cos(a)*rr,15+Math.sin(a)*rr,1.2+R()*.6);}
}
// ---------- facade details (from the exterior render)
{const g='ff',gc='gfc';
 for(const [a,b] of [[1440,1595],[1620,1778]]){const x1=X(a),x2=X(b),wa=X(a+22),wb=X(b-22);
  box(g,'woodP',x1,0,-.3,wa,ROOF+2.5,0);box(g,'woodP',wb,0,-.3,x2,ROOF+2.5,0);box(g,'woodP',wa,0,-.3,wb,F0+7.3,0);box(g,'woodP',wa,F1+9.2,-.3,wb,ROOF+2.5,0);}
 box(g,'grey',X(1236),0,-.18,X(1300),ROOF+2.6,0);box(g,'grey',X(2600),0,-.18,X(2678)+.18,ROOF+2.6,0);
 for(const a of [1927,2644])box(g,'grey',X(a),F1-1.3,Z(22),X(a+34),ROOF+2.5,0,{solid:1});box(g,'white',X(1927),F1-1.3,Z(22),X(2678),F1,Z(36));
 box(g,'white',X(1255),F1-.7,-.14,X(1440),F1+.3,0);box(g,'white',X(1778),F1-.7,-.14,X(2678)+.14,F1+.3,0);box(g,'white',X(2678),F1-.7,0,X(2678)+.14,F1+.3,Z(1853));box(g,'white',X(1608),F1-.7,Z(1853),X(2678)+.14,F1+.3,Z(1853)+.14);   // floor band stops at the wood-clad stair windows, which run unbroken through both floors
 // verandah fascia, columns, planters, porch lights
 for(const r of [[436,361,811,370],[436,361,445,1239],[436,1230,608,1239]]){bp(gc,'grey',r,F1-1.6,F1+1,{});bp(gc,'white',r,F1-1.9,F1-1.6);}
 bp(gc,'white',[811,46,1255,54],F1-1.1,F1+.2);bp(gc,'white',[807,46,815,192],F1-1.1,F1+.2);
 for(const r of [[452,379,511,404],[452,524,477,550],[452,1198,511,1223]])bp('gf','grey',[r[0]-4,r[1]-4,r[2]+4,r[3]+4],F0,F1-.5,{solid:1});
 for(const r of [[452,560,500,845],[520,379,800,410]]){bp('gf','grey',r,F0,F0+1.8,{solid:1});const q=FR(r);for(let i=0;i<5;i++)PLANTS.push(['gf',q[0]+R()*(q[2]-q[0]),F0+2,q[1]+R()*(q[3]-q[1]),.6+R()*.3,R()<.4?4:2]);}
 for(const z of [790,1016])box('gf','emit',X(811)-.2,F0+6.3,Z(z)-.15,X(811),F0+7,Z(z)+.15);
 box('gf','grey',X(845),F0,-.12,X(995),F1-1.2,0);box('gf','jaali',X(860),F0+1,-.22,X(982),F1-1.6,-.14);   // glass-doors: narrower to clear the wider kitchen window
}
// ---------- instanced plants and trees
{const geo=new THREE.IcosahedronGeometry(1,1),mt=new THREE.MeshStandardMaterial({roughness:.85,flatShading:true});
 const PC=[C('#4f7a3a'),C('#5d8a3c'),C('#56783a'),C('#4b6b34'),C('#c06a86'),C('#6a5fc0')];
 for(const gname of Object.keys(GROUPS)){const list=PLANTS.filter(p=>p[0]===gname);if(!list.length)continue;
  const im=new THREE.InstancedMesh(geo,mt,list.length);const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();
  list.forEach((p,i)=>{e.set(R()*3,R()*3,R()*3);q.setFromEuler(e);m4.compose(new THREE.Vector3(p[1],p[2],p[3]),q,new THREE.Vector3(p[4],p[4]*(p[5]===3?.8:1),p[4]));im.setMatrixAt(i,m4);im.setColorAt(i,PC[p[5]].clone().multiplyScalar(.8+R()*.4));});
  im.castShadow=true;im.receiveShadow=true;GROUPS[gname].add(im);}
 const tg=new THREE.CylinderGeometry(.25,.45,1,7);tg.translate(0,.5,0);const tm=new THREE.InstancedMesh(tg,new THREE.MeshStandardMaterial({color:0x5a4434,roughness:.9}),TRUNKS.length);
 TRUNKS.forEach((t,i)=>{const m4=new THREE.Matrix4().compose(new THREE.Vector3(t[0],0,t[1]),new THREE.Quaternion(),new THREE.Vector3(t[2],10*t[2],t[2]));tm.setMatrixAt(i,m4);});tm.castShadow=true;GROUPS.site.add(tm);}

// ---------- merge batches into meshes
for(const b of BUF.values()){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));
 geo.setAttribute('uv',new THREE.Float32BufferAttribute(b.u,2));geo.setAttribute('color',new THREE.Float32BufferAttribute(b.c,3));geo.setIndex(b.i);geo.computeBoundingSphere();
 const m=new THREE.Mesh(geo,MAT[b.k]);m.castShadow=!NOSH.has(b.k.replace('_o',''))&&!b.k.endsWith('_o');m.receiveShadow=true;if(b.k==='glass')m.renderOrder=2;GROUPS[b.g].add(m);}
