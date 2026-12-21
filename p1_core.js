import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
{
const $=id=>document.getElementById(id);
$('loadtxt').textContent='Building the house…';
let seed=12345;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const C=h=>new THREE.Color(h), WHITE=C('#ffffff');
// plan pixels -> feet (45.5 px = 1 ft). Origin: drawing-room outer west face, outer north face.
const S=45.5, X=p=>(p-608)/S, Z=p=>(p-192)/S;
const F0=1.5, FH=10.5, F1=F0+FH, ROOF=F1+FH, LVY=[F0,F1];

const canvas=$('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
const ANISO=Math.min(8,renderer.capabilities.getMaxAnisotropy());
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(68,1,0.1,3000);camera.rotation.order='YXZ';
const pm=new THREE.PMREMGenerator(renderer);
scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.55;
scene.fog=new THREE.Fog(0xd5e2ec,260,1100);

// ---------- textures
function tex(w,h,draw,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;return t;}
function noise(g,w,h,n,cols,a0,a1,s0,s1){for(let i=0;i<n;i++){g.globalAlpha=a0+R()*(a1-a0);g.fillStyle=cols[(R()*cols.length)|0];const s=s0+R()*(s1-s0);g.fillRect(R()*w,R()*h,s,s*(.5+R()));}g.globalAlpha=1;}
const tClad=tex(512,384,(g,w,h)=>{g.fillStyle='#e2d7c3';g.fillRect(0,0,w,h);
 for(let i=0;i<240;i++){g.globalAlpha=.07+R()*.12;g.fillStyle=R()<.5?'#cbbca2':'#f3ecdd';g.fillRect(R()*w,R()*h,20+R()*120,1+R()*2);}
 noise(g,w,h,2500,['#b7a78d','#f7f0e2','#a59680'],.08,.3,1,2.5);
 for(let r=0;r<4;r++){const y=r*96;g.globalAlpha=1;g.fillStyle='#968a78';g.fillRect(0,y,w,3);g.fillStyle='#f4eee3';g.fillRect(0,y+3,w,1);const off=(r%2)*128;g.fillStyle='#b8ac96';for(let x=off;x<w;x+=256)g.fillRect(x,y,2,96);}});
const tGrey=tex(256,256,(g,w,h)=>{g.fillStyle='#5c5f62';g.fillRect(0,0,w,h);noise(g,w,h,5000,['#4a4c4f','#707376','#3f4143','#7c7f82'],.15,.5,1,2);});
function woodTex(base,dark,light,joint){return tex(512,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
 for(let i=0;i<200;i++){let y=R()*h;g.globalAlpha=.12+R()*.25;g.strokeStyle=R()<.6?dark:light;g.lineWidth=.5+R()*2;g.beginPath();g.moveTo(0,y);for(let x=0;x<=w;x+=32){y+=(R()-.5)*3;g.lineTo(x,y);}g.stroke();}
 g.globalAlpha=1;if(joint)for(let y=0;y<h;y+=joint){g.fillStyle='rgba(30,15,8,.8)';g.fillRect(0,y,w,3);}});}
const tWood=woodTex('#6e4128','#4a2716','#8d5a37',0),tWoodP=woodTex('#6a3e26','#46250f','#8a5634',128),tOak=woodTex('#c29a6b','#a07a4f','#d8b88c',0);
const tGran=tex(256,256,(g,w,h)=>{g.fillStyle='#2e2522';g.fillRect(0,0,w,h);noise(g,w,h,4500,['#6d5b4f','#14100f','#8b7868','#a38f7c','#40322b'],.3,.8,1,3);});
const tGranG=tex(256,256,(g,w,h)=>{g.fillStyle='#86837e';g.fillRect(0,0,w,h);noise(g,w,h,4500,['#5f5c58','#a9a6a0','#706c67','#c4c1bb'],.2,.6,1,2.5);g.fillStyle='#5a5753';g.fillRect(0,0,w,2);g.fillRect(0,0,2,h);});
const tMarble=tex(512,512,(g,w,h)=>{g.fillStyle='#ece6db';g.fillRect(0,0,w,h);
 for(let i=0;i<22;i++){g.globalAlpha=.1+R()*.16;g.strokeStyle=R()<.7?'#b8ae9f':'#d3c8b6';g.lineWidth=.6+R()*2;g.beginPath();let x=R()*w,y=R()*h;g.moveTo(x,y);for(let k=0;k<6;k++){x+=(R()-.3)*110;y+=(R()-.5)*80;g.quadraticCurveTo(x+(R()-.5)*50,y+(R()-.5)*50,x,y);}g.stroke();}
 g.globalAlpha=1;g.fillStyle='#cdc3b3';for(let k=0;k<2;k++){g.fillRect(k*256,0,2,h);g.fillRect(0,k*256,w,2);}});
tMarble.offset.set(-X(1289)/4,-Z(225)/4);  // 2'-0" tiles start at the hall's walls
const tWoodF=tex(512,512,(g,w,h)=>{const cs=['#b98c5f','#c49869','#ad8054','#bf915f'];for(let r=0;r<8;r++){const off=(r*173)%512;g.fillStyle=cs[r%4];g.fillRect(0,r*64,w,64);g.fillStyle=cs[(r+2)%4];g.fillRect(off,r*64,w-off,64);
 for(let i=0;i<18;i++){g.globalAlpha=.15;g.fillStyle='#8a6038';g.fillRect(0,r*64+R()*64,w,1);}g.globalAlpha=1;g.fillStyle='#6d4a2c';g.fillRect(0,r*64,w,2);g.fillRect(off,r*64,2,64);}});
const tile=(base,line,n,cols,tw,th)=>tex(256,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);noise(g,w,h,2500,cols,.15,.45,1,2.5);g.fillStyle=line;for(let y=0;y<h;y+=th){g.fillRect(0,y,w,2);for(let x=0;x<w;x+=tw)g.fillRect(x,y,2,th);}});
const tTileF=tile('#8f8d89','#6b6965',0,['#7a7874','#a3a19c'],128,128),tTileW=tile('#e7e1d6','#c7bead',0,['#d6cec0','#f5f1ea'],128,64),tTileK=tile('#d6ccbc','#b5aa98',0,['#c8bdab','#e4dbcd'],128,128),tTerr=tile('#b9b1a4','#938a7c',0,['#a69d90','#cbc4b8'],128,128);
const tPaver=tex(512,512,(g,w,h)=>{for(let y=0;y<h;y+=32){const off=((y/32)%2)*32;for(let x=-64+off;x<w;x+=64){const s=148+R()*40|0;g.fillStyle=`rgb(${s},${s+2},${s+5})`;g.fillRect(x,y,64,32);g.fillStyle='rgba(60,60,60,.55)';g.fillRect(x,y,64,2);g.fillRect(x,y,2,32);}}});
const tGrass=tex(256,256,(g,w,h)=>{g.fillStyle='#6b8a42';g.fillRect(0,0,w,h);noise(g,w,h,9000,['#58753a','#7f9c4f','#4b6431','#8fa85c'],.3,.7,1,3);});
const tRoad=tex(256,256,(g,w,h)=>{g.fillStyle='#3e4043';g.fillRect(0,0,w,h);noise(g,w,h,7000,['#2e3033','#55575a','#676a6d'],.3,.7,1,2);});
const tStone=tex(512,512,(g,w,h)=>{g.fillStyle='#8d8273';g.fillRect(0,0,w,h);let y=0;while(y<h){const rh=10+R()*22;let x=-R()*80;while(x<w){const rw=40+R()*140,s=R();g.fillStyle=s<.33?'#a99c88':s<.66?'#8a7f70':'#bcb09c';g.fillRect(x+1,y+1,rw-2,rh-2);x+=rw;}y+=rh;}noise(g,w,h,3000,['#6f6559','#d2c6b2'],.1,.3,1,2);});
const tFab=tex(128,128,(g,w,h)=>{g.fillStyle='#f2efe9';g.fillRect(0,0,w,h);for(let i=0;i<w;i+=2){g.fillStyle='rgba(0,0,0,.04)';g.fillRect(i,0,1,h);g.fillRect(0,i,w,1);}noise(g,w,h,800,['#d9d4cb','#ffffff'],.2,.5,1,2);});
const tCurt=tex(256,16,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,0);for(let i=0;i<=8;i++)gr.addColorStop(i/8,i%2?'#d8d3cb':'#fbf9f5');g.fillStyle=gr;g.fillRect(0,0,w,h);});
const tJaali=tex(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=9;for(let k=-2;k<4;k++){g.beginPath();g.moveTo(k*64,0);g.lineTo(k*64+128,128);g.stroke();g.beginPath();g.moveTo(k*64+128,0);g.lineTo(k*64,128);g.stroke();}});
const tRug=tex(512,512,(g,w,h)=>{g.fillStyle='#cdbda6';g.fillRect(0,0,w,h);noise(g,w,h,6000,['#bfae95','#ddd0bd'],.2,.5,1,2);g.strokeStyle='rgba(120,80,55,.45)';g.lineWidth=6;for(let i=0;i<5;i++){g.beginPath();g.arc(R()*w,R()*h,40+R()*120,0,6.3);g.stroke();}});
function artTex(i){return tex(512,384,(g,w,h)=>{const P=[['#e8dccb','#b85c38','#6f8a74','#2a2522'],['#ece4d6','#c4923a','#3f6f6a','#7a4a2c'],['#efe8dc','#2f4858','#d08c60','#9a8f80']][i];g.fillStyle=P[0];g.fillRect(0,0,w,h);
 if(i===0){g.fillStyle=P[1];g.beginPath();g.moveTo(120,h);g.lineTo(120,170);g.arc(220,170,100,Math.PI,0);g.lineTo(320,h);g.fill();g.fillStyle=P[2];g.beginPath();g.arc(370,120,60,0,6.3);g.fill();g.fillStyle=P[3];g.fillRect(60,300,400,4);}
 else if(i===1){for(let k=0;k<4;k++){g.fillStyle=P[1+k%3];g.fillRect(0,h*(.3+k*.17),w,h*.14);}g.fillStyle=P[0];g.beginPath();g.arc(380,90,44,0,6.3);g.fill();}
 else{g.fillStyle=P[1];g.beginPath();g.arc(190,200,110,0,6.3);g.fill();g.fillStyle=P[2];g.beginPath();g.arc(310,170,80,0,6.3);g.fill();g.fillStyle=P[3];g.fillRect(80,320,350,6);}},true);}
const ARTS=[0,1,2].map(artTex);ARTS.forEach(t=>{t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;});

// ---------- materials (all batched geometry uses vertex colours)
const MAT={},MS={},NOSH=new Set(['glass','emit','jaali']);
function mat(k,p,s=[4,4]){MAT[k]=new THREE.MeshStandardMaterial({vertexColors:true,...p});MS[k]=s;}
mat('clad',{map:tClad,roughness:.85},[8,6]);mat('paint',{color:0xeee8de,roughness:.93});mat('ceil',{color:0xf7f4ef,roughness:.95});
mat('grey',{map:tGrey,roughness:.9});mat('white',{color:0xf1efea,roughness:.8});
mat('wood',{map:tWood,roughness:.42});mat('woodP',{map:tWoodP,roughness:.46});mat('oak',{map:tOak,roughness:.38});
mat('gran',{map:tGran,roughness:.35},[3,3]);mat('granG',{map:tGranG,roughness:.6},[2,2]);mat('marble',{map:tMarble,roughness:.13});
mat('woodF',{map:tWoodF,roughness:.34});mat('tileF',{map:tTileF,roughness:.7},[2,2]);mat('tileW',{map:tTileW,roughness:.2});mat('tileK',{map:tTileK,roughness:.24});mat('terr',{map:tTerr,roughness:.8});
mat('paver',{map:tPaver,roughness:.9},[6,6]);mat('grass',{map:tGrass,roughness:1},[10,10]);mat('road',{map:tRoad,roughness:.95},[12,12]);
mat('stone',{map:tStone,roughness:.9},[6,6]);mat('fabric',{map:tFab,roughness:.95},[2,2]);mat('rug',{map:tRug,roughness:1},[8,8]);mat('curtain',{map:tCurt,roughness:.95},[1.4,9]);
mat('books',{color:0xffffff,roughness:.8});mat('lac',{color:0xffffff,roughness:.24});
mat('metal',{color:0x1d1e20,roughness:.45,metalness:.6});mat('chrome',{color:0xdddddd,roughness:.15,metalness:1});mat('steel',{color:0xbfc2c4,roughness:.35,metalness:.85});
mat('mirror',{color:0xffffff,roughness:.03,metalness:1});mat('ceramic',{color:0xfbfbf9,roughness:.15});mat('screen',{color:0x0b0c0e,roughness:.12,metalness:.3});
mat('counter',{map:tGran,roughness:.15},[3,3]);mat('emit',{color:0xffffff,emissive:0xffe2b8,emissiveIntensity:2.2});
mat('glass',{color:0xb7d0da,roughness:.05,metalness:.1,transparent:true,opacity:.28,depthWrite:false});
mat('jaali',{map:tJaali,alphaTest:.5,side:THREE.DoubleSide,roughness:.8,color:0x55585b},[2,2]);
// wall colour theme: null keeps the plain paint; a branch can set {rooms:{id:'hex',base:'hex'},accent:[[level,[plan rect],'hex'],...]}
const THEME={"rooms":{"base":"efe4d2","lounge":"e6d3b6","foyer":"eadbc2","passage":"eadbc2","puja":"efc36a","drawing":"e8cdb4","kitchen":"f1e3c6","master":"e2bfa3","bed2":"ead2a2","lobby":"eadbc2","dress":"e6d3b6","atrium":"e6d3b6","ffhall":"e9d8bd","void":"e9d8bd"},"accent":[[0,[1880,780,1927,1439],"c26b4a"],[0,[641,1780,1345,1819],"a85a3c"],[0,[1961,225,2644,265],"9c4f36"],[1,[1961,225,2644,265],"9c4f36"],[0,[1961,1308,2644,1348],"c4913b"],[1,[1961,1308,2644,1348],"c4913b"],[1,[1289,1400,1927,1439],"b8613f"]]};   // branch colours-terracotta
function paintKey(hex){const k='pt'+hex;if(!MAT[k])mat(k,{color:parseInt(hex,16),roughness:.93});return k;}
for(const k of ['marble','tileF','tileK','woodF','granG','terr','oak','rug','stone','paver','road','grass']){MAT[k+'_o']=MAT[k].clone();Object.assign(MAT[k+'_o'],{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});MS[k+'_o']=MS[k];}

// ---------- batched geometry: everything static is merged per (group, material)
const GROUPS={};for(const n of ['site','gf','gfc','ff','roof']){const g=new THREE.Group();g.name=n;scene.add(g);GROUPS[n]=g;}
const BUF=new Map(),SOLIDS=[],WALK=[],WALL2D={0:[],1:[],s:[]};
function quad(g,k,p0,p1,p2,p3,col){const id=g+'|'+k;let b=BUF.get(id);if(!b){b={g,k,p:[],n:[],u:[],c:[],i:[]};BUF.set(id,b);}
 const base=b.p.length/3,ux=p1[0]-p0[0],uy=p1[1]-p0[1],uz=p1[2]-p0[2],vx=p3[0]-p0[0],vy=p3[1]-p0[1],vz=p3[2]-p0[2];
 let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
 const sc=MS[k]||[4,4],ax=Math.abs(nx),ay=Math.abs(ny),az=Math.abs(nz);
 for(const p of [p0,p1,p2,p3]){b.p.push(p[0],p[1],p[2]);b.n.push(nx,ny,nz);let u,v;
  if(ay>=ax&&ay>=az){u=p[0];v=p[2];}else if(ax>=az){u=nx>0?-p[2]:p[2];v=p[1];}else{u=nz>0?p[0]:-p[0];v=p[1];}
  b.u.push(u/sc[0],v/sc[1]);b.c.push(col.r,col.g,col.b);}
 b.i.push(base,base+1,base+2,base,base+2,base+3);}
// box in feet. o:{col,f:'xXyYzZ' faces,fk:{face:key},solid,walk}
function box(g,k,x1,y1,z1,x2,y2,z2,o={}){if(x1>x2)[x1,x2]=[x2,x1];if(y1>y2)[y1,y2]=[y2,y1];if(z1>z2)[z1,z2]=[z2,z1];
 const col=o.col||WHITE,f=o.f||'xXyYzZ',fk=o.fk||{},K=c=>fk[c]||k;
 if(f.includes('X'))quad(g,K('X'),[x2,y1,z2],[x2,y1,z1],[x2,y2,z1],[x2,y2,z2],col);
 if(f.includes('x'))quad(g,K('x'),[x1,y1,z1],[x1,y1,z2],[x1,y2,z2],[x1,y2,z1],col);
 if(f.includes('Z'))quad(g,K('Z'),[x1,y1,z2],[x2,y1,z2],[x2,y2,z2],[x1,y2,z2],col);
 if(f.includes('z'))quad(g,K('z'),[x2,y1,z1],[x1,y1,z1],[x1,y2,z1],[x2,y2,z1],col);
 if(f.includes('Y'))quad(g,K('Y'),[x1,y2,z2],[x2,y2,z2],[x2,y2,z1],[x1,y2,z1],col);
 if(f.includes('y'))quad(g,K('y'),[x1,y1,z1],[x2,y1,z1],[x2,y1,z2],[x1,y1,z2],col);
 if(o.solid||o.walk)SOLIDS.push({x1,x2,z1,z2,y1,y2});if(o.walk)WALK.push({x1,x2,z1,z2,y:y2});}
// box from plan pixel rect
const bp=(g,k,r,y1,y2,o)=>box(g,k,X(r[0]),y1,Z(r[1]),X(r[2]),y2,Z(r[3]),o);
// 8-corner prism (0-3 bottom loop, 4-7 top loop)
function hexa(g,k,c,col=WHITE){const ctr=[0,0,0];c.forEach(p=>{ctr[0]+=p[0]/8;ctr[1]+=p[1]/8;ctr[2]+=p[2]/8;});
 for(const f of [[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]){let q=f.map(i=>c[i]);
  const u=[q[1][0]-q[0][0],q[1][1]-q[0][1],q[1][2]-q[0][2]],v=[q[3][0]-q[0][0],q[3][1]-q[0][1],q[3][2]-q[0][2]];
  const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const fc=[0,1,2].map(a=>(q[0][a]+q[1][a]+q[2][a]+q[3][a])/4);
  if(n[0]*(fc[0]-ctr[0])+n[1]*(fc[1]-ctr[1])+n[2]*(fc[2]-ctr[2])<0)q=[q[0],q[3],q[2],q[1]];quad(g,k,q[0],q[1],q[2],q[3],col);}}
// sloped bar between two points (A,B on a vertical plane along x or z), w wide, h tall
function bar(g,k,A,B,w,h,col){const dx=B[0]-A[0],dz=B[2]-A[2],l=Math.hypot(dx,dz)||1,px=-dz/l*w/2,pz=dx/l*w/2;
 hexa(g,k,[[A[0]+px,A[1],A[2]+pz],[B[0]+px,B[1],B[2]+pz],[B[0]-px,B[1],B[2]-pz],[A[0]-px,A[1],A[2]-pz],[A[0]+px,A[1]+h,A[2]+pz],[B[0]+px,B[1]+h,B[2]+pz],[B[0]-px,B[1]+h,B[2]-pz],[A[0]-px,A[1]+h,A[2]-pz]],col);}
// local frame on a rect (ft) so furniture can face N/S/E/W. u = along length, v = depth from back(0) to front(D)
function LF(r,face){const [x1,z1,x2,z2]=r,ew=face==='W'||face==='E',L=ew?z2-z1:x2-x1,D=ew?x2-x1:z2-z1;
 const m=(u1,u2,v1,v2)=>face==='W'?[x2-v2,z1+u1,x2-v1,z1+u2]:face==='E'?[x1+v1,z1+u1,x1+v2,z1+u2]:face==='N'?[x1+u1,z2-v2,x1+u2,z2-v1]:[x1+u1,z1+v1,x1+u2,z1+v2];
 const p=(u,v)=>face==='W'?[x2-v,z1+u]:face==='E'?[x1+v,z1+u]:face==='N'?[x1+u,z2-v]:[x1+u,z1+v];return {L,D,m,p};}
// local box whose top slopes along u: top yt1 at u1, yt2 at u2
function lbs(g,k,f,u1,u2,v1,v2,y1,yt1,yt2,col,y1b){const P=(u,v,y)=>{const q=f.p(u,v);return [q[0],y,q[1]];};const yb=y1b??y1;
 hexa(g,k,[P(u1,v1,y1),P(u2,v1,yb),P(u2,v2,yb),P(u1,v2,y1),P(u1,v1,yt1),P(u2,v1,yt2),P(u2,v2,yt2),P(u1,v2,yt1)],col);}
function lb(g,k,f,u1,u2,v1,v2,y1,y2,o){const r=f.m(u1,u2,v1,v2);box(g,k,r[0],y1,r[1],r[2],y2,r[3],o);}
const FR=r=>[X(r[0]),Z(r[1]),X(r[2]),Z(r[3])];
const gOf=lv=>lv?'ff':'gf';
const FURN=[],FL=y=>y>F0+5?1:0;   // furniture footprints for the 2D plans
