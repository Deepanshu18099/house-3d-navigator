const TRUNKS=[];
// ---------- site: ground, road, compound wall, gates, landscaping
{const g='site';
 quad(g,'grass',[-400,0,400],[400,0,400],[400,0,-400],[-400,0,-400],WHITE);WALK.push({x1:-1e4,x2:1e4,z1:-1e4,z2:1e4,y:0});
 const pv=(x1,z1,x2,z2,k='paver_o')=>quad(g,k,[x1,0.01,z2],[x2,0.01,z2],[x2,0.01,z1],[x1,0.01,z1],WHITE);
 pv(-62,-400,-36,400,'road_o');for(let z=-200;z<200;z+=14)box(g,'white',-49.3,.012,z,-48.7,.03,z+7,{f:'Y'});
 box(g,'paver',-36,0,-400,-30.75,.2,400,{walk:1,f:'xXY'});
 pv(-30,-14,-6.6,14);pv(-30,16.3,-6.04,20.3);pv(-6.6,-14,50.5,-4.2);pv(-6.6,36.6,50.5,41.5);
 // compound wall: low front and sides, taller at the back
 const cw=(x1,z1,x2,z2,h)=>{box(g,'clad',x1,0,z1,x2,h,z2,{solid:1});box(g,'grey',x1-.08,h,z1-.08,x2+.08,h+.25,z2+.08);WALL2D.s.push({r:[x1,z1,x2,z2],k:'w'});};
 cw(-30.75,-14.75,-30,-9,3.5);cw(-30.75,3,-30,16.3,3.5);cw(-30.75,20.3,-30,42.25,3.5);
 cw(-30.75,-14.75,51.25,-14,3.5);cw(-30.75,41.5,51.25,42.25,3.5);cw(50.5,-14,51.25,41.5,5);
 for(const z of [-10.5,3,15.4,20.3])box(g,'grey',-31.2,0,z,-29.6,6,z+1.5-(z===3||z===20.3?0:0),{solid:1});
 for(const z of [-9.75,3.75,16.15,21.05])box(g,'emit',-30.7,6,z-.3,-30.1,6.6,z+.3);
 // sliding car gate
 const gm=new THREE.MeshStandardMaterial({color:0x1d1e20,metalness:.6,roughness:.45}),gw=new THREE.MeshStandardMaterial({map:tWoodP,roughness:.6});
 const cg=new THREE.Group();const add=(w,h,d,x,y,z,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=true;cg.add(b);};
 add(.15,.2,12,0,.4,6,gm);add(.15,.2,12,0,4.9,6,gm);add(.15,4.7,.2,0,2.65,.1,gm);add(.15,4.7,.2,0,2.65,11.9,gm);for(let z=.6;z<11.6;z+=.5)add(.08,4.3,.08,0,2.65,z,gm);add(.1,1,11.6,0,2.2,6,gw);
 cg.position.set(-30.2,0,-9);GROUPS.site.add(cg);DOORS.push({p:cg,slide:12,t:0,x:-30.4,z:-3,y:0,r:9});
 const pg=new THREE.Group(),pl=new THREE.Group();pl.position.set(0,0,0);
 for(const [w,h,d,x,y,z,m] of [[.12,.2,3.9,0,.4,1.95,gm],[.12,.2,3.9,0,4.5,1.95,gm],[.12,4.3,.15,0,2.4,.08,gm],[.12,4.3,.15,0,2.4,3.82,gm],[.08,1,3.8,0,2.3,1.95,gw]]){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=true;pl.add(b);}
 for(let z=.4;z<3.7;z+=.42){const b=new THREE.Mesh(new THREE.BoxGeometry(.06,4,.06),gm);b.position.set(0,2.4,z);pl.add(b);}
 pg.add(pl);pg.position.set(-30.35,0,16.35);GROUPS.site.add(pg);DOORS.push({p:pg,open:Math.PI/2*.95,t:0,x:-30.3,z:18.3,y:0,r:7});
 // landscaping
 for(const [x1,z1,x2,z2] of [[-6.04,10.5,-4.2,14.3],[-6.04,22.2,-4.2,26],[-30,22,-7,24],[-30,12,-7,14.2]])box(g,'granG',x1,0,z1,x2,1,z2,{solid:1});
 const shrub=(x,z,s=1,k=2)=>{for(let i=0;i<3;i++)PLANTS.push([g,x+(R()-.5)*1.3*s,(.7+R()*.4)*s,z+(R()-.5)*1.3*s,(.6+R()*.4)*s,k]);};
 const tree=(x,z,s=1)=>{TRUNKS.push([x,z,s]);for(let i=0;i<12;i++){const a=R()*6.3,rr=R()*3*s;PLANTS.push([g,x+Math.cos(a)*rr,(9+R()*6)*s,z+Math.sin(a)*rr,(2.2+R()*1.6)*s,3]);}};
 for(let z=-12;z<40;z+=2.4){shrub(48.8,z,.9);}for(let x=-28;x<-8;x+=2.4){if(x>-20&&x<-8)shrub(x,40,.9);}
 for(let z=11;z<14.2;z+=1)shrub(-5.1,z,.7,4);for(let z=22.6;z<26;z+=1)shrub(-5.1,z,.7,4);for(let x=-29;x<-8;x+=1.6){shrub(x,23,.6,R()<.5?4:2);shrub(x,13.1,.6,2);}
 for(const [x,z] of [[-26,32],[-18,36],[48,-11],[47,38]])tree(x,z,1);
 for(let i=0;i<26;i++){const a=i/26*6.28,rr=120+R()*60;tree(15+Math.cos(a)*rr,15+Math.sin(a)*rr,1.2+R()*.6);}
 for(let z=-60;z<100;z+=22)tree(-70+R()*4,z,1.1);
}
// ---------- facade details (from the exterior render)
{const g='ff',gc='gfc';
 for(const [a,b] of [[1440,1595],[1620,1778]]){const x1=X(a),x2=X(b),wa=X(a+22),wb=X(b-22);
  box(g,'woodP',x1,0,-.3,wa,ROOF+2.5,0);box(g,'woodP',wb,0,-.3,x2,ROOF+2.5,0);box(g,'woodP',wa,0,-.3,wb,F0+7.3,0);box(g,'woodP',wa,F1+9.2,-.3,wb,ROOF+2.5,0);}
 box(g,'grey',X(1236),0,-.18,X(1300),ROOF+2.6,0);box(g,'grey',X(2600),0,-.18,X(2678)+.18,ROOF+2.6,0);
 for(const a of [1927,2644])box(g,'grey',X(a),F1-1.3,Z(22),X(a+34),ROOF+2.5,0,{solid:1});box(g,'white',X(1927),F1-1.3,Z(22),X(2678),F1,Z(36));
 box(g,'white',X(1255),F1-.7,-.14,X(2678)+.14,F1+.3,0);box(g,'white',X(2678),F1-.7,0,X(2678)+.14,F1+.3,Z(1853));box(g,'white',X(1608),F1-.7,Z(1853),X(2678)+.14,F1+.3,Z(1853)+.14);
 // verandah fascia, columns, planters, porch lights
 for(const r of [[436,361,811,370],[436,361,445,1239],[436,1230,608,1239]]){bp(gc,'grey',r,F1-1.6,F1+1,{});bp(gc,'white',r,F1-1.9,F1-1.6);}
 bp(gc,'white',[811,46,1255,54],F1-1.1,F1+.2);bp(gc,'white',[807,46,815,192],F1-1.1,F1+.2);
 for(const r of [[452,379,511,404],[452,524,477,550],[452,1198,511,1223]])bp('gf','grey',[r[0]-4,r[1]-4,r[2]+4,r[3]+4],F0,F1-.5,{solid:1});
 for(const r of [[452,560,500,845],[520,379,800,410]]){bp('gf','grey',r,F0,F0+1.8,{solid:1});const q=FR(r);for(let i=0;i<5;i++)PLANTS.push(['gf',q[0]+R()*(q[2]-q[0]),F0+2,q[1]+R()*(q[3]-q[1]),.6+R()*.3,R()<.4?4:2]);}
 for(const [x,z] of [[600,600],[600,1000],[700,800],[700,450]])box('gfc','emit',X(x)-.4,F1-.52,Z(z)-.4,X(x)+.4,F1-.5,Z(z)+.4,{f:'y'});
 for(const z of [790,1016])box('gf','emit',X(811)-.2,F0+6.3,Z(z)-.15,X(811),F0+7,Z(z)+.15);
 box('gf','grey',X(845),F0,-.12,X(1095),F1-1.2,0);box('gf','jaali',X(870),F0+1,-.22,X(1070),F1-1.6,-.14);
}
// ---------- instanced plants and trees
{const geo=new THREE.IcosahedronGeometry(1,1),mt=new THREE.MeshStandardMaterial({roughness:.85,flatShading:true});
 const PC=[C('#4f7a3a'),C('#5d8a3c'),C('#56783a'),C('#4b6b34'),C('#c06a86')];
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
