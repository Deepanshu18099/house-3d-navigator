// ---------- furniture (simple, to scale)
const PEND=new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xffdcaa,emissiveIntensity:2});
const PLANTS=[];const ANCH=[];
const DARK=C('#3a3430'),WD=C('#ffffff');
function sofa(g,y,r,face,col,a0=1,a1=1){FURN.push({lv:FL(y),r:FR(r),k:'sofa',face,a0,a1});const f=LF(FR(r),face),L=f.L,D=f.D,A0=a0?.45:0,A1=a1?.45:0;
 lb(g,'wood',f,.15,L-.15,.15,D-.15,y,y+.3,{col:DARK});lb(g,'fabric',f,0,L,0,D,y+.3,y+1.1,{col:col.clone().multiplyScalar(.85),solid:1});
 lb(g,'fabric',f,A0,L-A1,0,.75,y+1.1,y+2.75,{col});if(A0)lb(g,'fabric',f,0,A0,0,D,y+1.1,y+2.05,{col});if(A1)lb(g,'fabric',f,L-A1,L,0,D,y+1.1,y+2.05,{col});
 const n=Math.max(1,Math.round((L-A0-A1)/2.4)),w=(L-A0-A1)/n;
 for(let i=0;i<n;i++){lb(g,'fabric',f,A0+i*w+.03,A0+(i+1)*w-.03,.75,D-.04,y+1.1,y+1.5,{col:col.clone().lerp(WHITE,.15)});lb(g,'fabric',f,A0+i*w+.05,A0+(i+1)*w-.05,.7,1.2,y+1.5,y+2.6,{col:col.clone().lerp(WHITE,.08)});}}
function table(g,y,r,h,top='wood'){const q=FR(r);FURN.push({lv:FL(y),r:q,k:'table'});box(g,top,q[0],y+h-.12,q[1],q[2],y+h,q[3],{solid:1});
 for(const [a,b] of [[q[0],q[1]],[q[2]-.15,q[1]],[q[0],q[3]-.15],[q[2]-.15,q[3]-.15]])box(g,'metal',a,y,b,a+.15,y+h-.12,b+.15);}
function bed(g,y,r,face,duvet,head){FURN.push({lv:FL(y),r:FR(r),k:'bed',face});const f=LF(FR(r),face),L=f.L,D=f.D;
 lb(g,'wood',f,0,L,.3,D,y+.25,y+1.15,{solid:1});lb(g,'fabric',f,.08,L-.08,.4,D-.08,y+1.15,y+1.85,{col:C('#f4f1ec')});
 lb(g,'fabric',f,-.02,L+.02,2.1,D+.03,y+1.6,y+1.98,{col:duvet});
 const pw=Math.min(2.4,(L-.6)/2);lb(g,'fabric',f,.25,.25+pw,.5,1.7,y+1.85,y+2.35,{col:C('#fbfaf7')});lb(g,'fabric',f,L-.25-pw,L-.25,.5,1.7,y+1.85,y+2.35,{col:C('#fbfaf7')});
 lb(g,'fabric',f,-.03,L+.03,D-1.6,D-.7,y+1.98,y+2.03,{col:C('#8a5a3c')});lb(g,'fabric',f,-.3,L+.3,0,.3,y,y+4.3,{col:head,solid:1});}
function side(g,y,r,lamp=1){const q=FR(r);FURN.push({lv:FL(y),r:q,k:'side'});box(g,'wood',q[0],y,q[1],q[2],y+1.8,q[3],{solid:1});const cx=(q[0]+q[2])/2,cz=(q[1]+q[3])/2;
 if(lamp){box(g,'metal',cx-.06,y+1.8,cz-.06,cx+.06,y+2.6,cz+.06);box(g,'emit',cx-.32,y+2.6,cz-.32,cx+.32,y+3.2,cz+.32,{col:C('#fff4e0')});}}
function wardrobe(g,y,r,face,col,h=9){FURN.push({lv:FL(y),r:FR(r),k:'wr',face});const f=LF(FR(r),face),L=f.L,D=f.D;lb(g,'lac',f,0,L,0,D-.06,y,y+h,{col:C('#e9e3d8'),solid:1});
 const n=Math.max(1,Math.round(L/1.6)),w=L/n;for(let i=0;i<n;i++){lb(g,'lac',f,i*w+.02,(i+1)*w-.02,D-.06,D,y+.3,y+7.4,{col});lb(g,'lac',f,i*w+.02,(i+1)*w-.02,D-.06,D,y+7.45,y+h-.05,{col});
  const hu=i%2?i*w+.22:(i+1)*w-.22;lb(g,'metal',f,hu-.03,hu+.03,D,D+.07,y+3.2,y+5);}}
function tv(g,y,r,face,w=4.4){const f=LF(FR(r),face);const m=f.L/2;lb(g,'screen',f,m-w/2,m+w/2,0,.18,y+3.1,y+3.1+w*.5625);}
function art(lv,x,z,face,w,h,yc,i){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:ARTS[i%3],roughness:.8}));
 m.position.set(x,LVY[lv]+yc,z);m.rotation.y={S:0,N:Math.PI,E:Math.PI/2,W:-Math.PI/2}[face];GROUPS[gOf(lv)].add(m);}
function rug(g,y,r,col){const q=FR(r);box(g,'rug',q[0],y,q[1],q[2],y+.04,q[3],{col,f:'xXzZY'});}
function wc(g,y,r,face){FURN.push({lv:FL(y),r:FR(r),k:'wc',face});const f=LF(FR(r),face),L=f.L,D=f.D;lb(g,'ceramic',f,0,L,0,.45,y,y+3.4,{solid:1});lb(g,'ceramic',f,.15,L-.15,.45,D,y+.9,y+1.45,{solid:1});lb(g,'chrome',f,L/2-.2,L/2+.2,.45,.48,y+3,y+3.25);}
function vanity(g,y,r,face){FURN.push({lv:FL(y),r:FR(r),k:'basin',face});const f=LF(FR(r),face),L=f.L,D=f.D;lb(g,'wood',f,0,L,0,D,y+1.2,y+2.7,{solid:1});lb(g,'ceramic',f,0,L,0,D+.05,y+2.7,y+2.85);
 lb(g,'chrome',f,L/2-.05,L/2+.05,.1,.5,y+2.85,y+3.4);lb(g,'mirror',f,.1,L-.1,0,.04,y+3.6,y+5);}
function screenG(g,y,x1,z1,x2,z2){FURN.push({lv:FL(y),r:[x1,z1,x2,z2],k:'glass'});box(g,'glass',x1,y,z1,x2,y+6.6,z2);box(g,'chrome',x1,y+6.6,z1,x2,y+6.7,z2);SOLIDS.push({x1:Math.min(x1,x2)-.05,x2:Math.max(x1,x2)+.05,z1:Math.min(z1,z2)-.05,z2:Math.max(z1,z2)+.05,y1:y,y2:y+6.6});}
function head(g,y,x,z){box(g,'chrome',x-.3,y+6.8,z-.3,x+.3,y+6.86,z+.3);}
function chair(g,y,r,face,col){FURN.push({lv:FL(y),r:FR(r),k:'chair',face});const f=LF(FR(r),face),L=f.L,D=f.D;lb(g,'wood',f,.1,L-.1,.1,D-.1,y,y+1.2,{col:DARK,solid:1});lb(g,'fabric',f,0,L,0,D,y+1.2,y+1.6,{col});lb(g,'fabric',f,0,L,0,.4,y+1.6,y+3,{col});}
function plant(g,x,y,z,s=1){FURN.push({lv:FL(y),c:[x,z],s,k:'plant'});box(g,'grey',x-.5*s,y,z-.5*s,x+.5*s,y+1.2*s,z+.5*s,{solid:1});for(let i=0;i<6;i++){const a=R()*6.3,rr=R()*.55*s;PLANTS.push([g,x+Math.cos(a)*rr,y+(1.6+R()*2.4)*s,z+Math.sin(a)*rr,(.45+R()*.35)*s,0]);}}
function shelfUnit(g,y,r,face,h){FURN.push({lv:FL(y),r:FR(r),k:'shelf',face});const f=LF(FR(r),face),L=f.L,D=f.D,wh=C('#ece7de');lb(g,'lac',f,0,L,0,.06,y,y+h,{col:wh,solid:1});lb(g,'lac',f,0,.06,0,D,y,y+h,{col:wh});lb(g,'lac',f,L-.06,L,0,D,y,y+h,{col:wh});
 for(let yy=y;yy<y+h-.5;yy+=1.2){lb(g,'oak',f,0,L,0,D,yy,yy+.06);let u=.15;while(u<L-.2){const bw=.07+R()*.1;if(R()<.12){u+=.3;continue;}lb(g,'books',f,u,u+bw,.2,.85,yy+.06,yy+.6+R()*.4,{col:BOOKC[(R()*BOOKC.length)|0]});u+=bw+.01;}}}

// ---------- glass-doors: wooden TV partition in the lounge
function ball(g,k,cx,cy,cz,r,col=WHITE,n=10,m=6){const P=(i,j)=>{const f=-Math.PI/2+Math.PI*i/m,t=2*Math.PI*j/n;return [cx+r*Math.cos(f)*Math.cos(t),cy+r*Math.sin(f),cz+r*Math.cos(f)*Math.sin(t)];};
 for(let i=0;i<m;i++)for(let j=0;j<n;j++){const p0=P(i,j),p1=P(i,j+1),p2=P(i+1,j+1),p3=P(i+1,j);if(i===m-1)quad(g,k,p1,p0,p3,p2,col);else quad(g,k,p3,p2,p1,p0,col);}}
// solid round arch across a niche (faces at xf and xb, opening centred on zc, w wide, springing at ys, radius w/2, flat top at yt)
function archX(g,k,xf,xb,zc,w,ys,yt,col=WHITE,N=12){const r=w/2,b=u=>ys+Math.sqrt(Math.max(0,r*r-u*u));
 for(let i=0;i<N;i++){const u0=-r+w*i/N,u1=-r+w*(i+1)/N,za=zc+u0,zb=zc+u1,b0=b(u0),b1=b(u1);
  quad(g,k,[xf,b1,zb],[xf,b0,za],[xf,yt,za],[xf,yt,zb],col);quad(g,k,[xb,b0,za],[xb,b1,zb],[xb,yt,zb],[xb,yt,za],col);
  quad(g,k,[xb,b0,za],[xf,b0,za],[xf,b1,zb],[xb,b1,zb],col);}}
function tvWall(g,y){const F=SX0+.06,lightOak=C('#ffffff'),darkW=C('#5a3d2a');
 // backing panel: the same dark wood planks as the old TV wall, in a wood frame, running to the washroom-door corner; the part beyond the wall end stands free (wood back towards the passage)
 box(g,'wood',SX0-.42,y,Z(1060),F,y+8,Z(1433),{fk:{X:'woodP'},col:lightOak,solid:1});
 box(g,'wood',F,y+7.84,Z(1060),F+.04,y+8,Z(1433),{col:lightOak});box(g,'wood',F,y,Z(1060),F+.04,y+7.84,Z(1060)+.14,{col:lightOak});box(g,'wood',F,y,Z(1433)-.14,F+.04,y+7.84,Z(1433),{col:lightOak});
 for(const p of [1072,1086,1353.5,1367.5])box(g,'wood',F,y,Z(p),F+.05,y+7.84,Z(p)+.1,{col:lightOak});   // pairs of slim battens either side of the TV, mirrored
 tv(g,y,[1289,1122,1335,1322],'E');   // 55" TV centred on the whole wooden run (display column to the washroom corner): about a third on the extension, the rest on the wall
 // floating shelf with a warm LED strip under it
 box(g,'wood',F,y+6.45,Z(1147),F+.75,y+6.57,Z(1297),{col:lightOak});box(g,'emit',F+.08,y+6.43,Z(1152),F+.65,y+6.45,Z(1292),{col:C('#ffd9a0')});
 // low console on tapered legs: drawers either side, slatted centre door
 const cx1=F,cx2=F+1.3,z1=Z(1132),z2=Z(1312),L=z2-z1,y1=y+.5,y2=y+1.85;
 box(g,'wood',cx1,y1,z1,cx2,y2,z2,{col:lightOak,solid:1});
 const a=z1+L*.33,b=z2-L*.33;box(g,'wood',cx2,y1+.12,a+.03,cx2+.01,y2-.12,b-.03,{col:darkW});
 for(let zz=a+.08;zz<b-.06;zz+=.13)box(g,'wood',cx2,y1+.12,zz,cx2+.03,y2-.12,zz+.06,{col:lightOak});
 for(const [p,q] of [[z1,a],[b,z2]]){box(g,'wood',cx2,(y1+y2)/2-.01,p+.04,cx2+.008,(y1+y2)/2+.01,q-.04,{col:darkW});
  for(const yy of [y1+(y2-y1)*.25,y1+(y2-y1)*.75])box(g,'chrome',cx2,yy-.04,(p+q)/2-.04,cx2+.06,yy+.04,(p+q)/2+.04);}
 for(const [lx,lz] of [[cx1+.2,z1+.25],[cx2-.2,z1+.25],[cx1+.2,z2-.25],[cx2-.2,z2-.25]])
  hexa(g,'wood',[[lx-.035,y,lz-.035],[lx+.035,y,lz-.035],[lx+.035,y,lz+.035],[lx-.035,y,lz+.035],[lx-.06,y1,lz-.06],[lx+.06,y1,lz-.06],[lx+.06,y1,lz+.06],[lx-.06,y1,lz+.06]],darkW);
 // open display column at the free end (see-through): arched niche, spindles with wooden balls, a shelf for décor, closed base
 const xb=SX0-.7,xf=SX0+.3,za=Z(1012),zb=Z(1060),t=.07,zc=(za+zb)/2,w=zb-za-2*t,xm=(xf+xb)/2;
 box(g,'wood',xb,y,za,xf,y+8,za+t,{col:lightOak});box(g,'wood',xb,y,zb-t,xf,y+8,zb,{col:lightOak});
 box(g,'wood',xb,y,za+t,xf,y+1.3,zb-t,{col:lightOak});SOLIDS.push({x1:xb,x2:xf,z1:za,z2:zb,y1:y,y2:y+8});
 box(g,'wood',xf,y+.15,za+t+.06,xf+.01,y+1.15,zb-t-.06,{col:darkW,f:'X'});
 for(const sy of [1.3,3.2,4.6,6.2,7.92])box(g,'wood',xb,y+sy,za+t,xf,y+sy+.08,zb-t,{col:lightOak});
 archX(g,'wood',xf,xb,zc,w,y+7.92-w/2-.06,y+7.92,lightOak);
 for(const [y0,y3] of [[1.38,3.2],[4.68,6.2]]){const hh=y3-y0;[-1,0,1].forEach((k,i)=>{const zz=zc+k*w/4;box(g,'wood',xm-.025,y+y0,zz-.025,xm+.025,y+y3,zz+.025,{col:lightOak});
  for(const f of (i===1?[.5]:[.3,.72]))ball(g,'wood',xm,y+y0+hh*f,zz,.085,C('#c89a68'));});}
 box(g,'lac',xm-.1,y+3.28,zc+.08,xm+.1,y+3.8,zc+.28,{col:C('#c9b28f')});ball(g,'wood',xm,y+3.48,zc-.17,.13,C('#c99a6a'),12,6);   // vase and a round wooden ornament
 box(g,'lac',xm-.16,y+6.28,zc-.16,xm+.16,y+6.62,zc+.16,{col:C('#8a5a3c')});   // small potted plant in the arched niche
 for(let i=0;i<6;i++){const an=i*1.05,rr=.06+R()*.08;PLANTS.push([g,xm+Math.cos(an)*rr,y+6.75+R()*.35,zc+Math.sin(an)*rr,.12+R()*.08,0]);}
 FURN.push({lv:0,k:'box',r:[SX0-.42,Z(1060),F,Z(1193)]},{lv:0,k:'box',r:[xb,za,xf,zb]},{lv:0,k:'box',r:[cx1,z1,cx2,z2],t:'T.V. UNIT'});}

// glass-doors: 5'-6" (168 cm) women figures for judging real sizes: smooth rounded body parts (head, hair, torso, dress, arms, legs) in natural poses.
// Local frame: origin (hx,hz) on the floor plan, F = facing ('-x','+x','-z','+z'); u = to the side, v = forward, y = height.
function LP(hx,hz,F,u,v){return F==='-x'?[hx-v,hz+u]:F==='+x'?[hx+v,hz-u]:F==='-z'?[hx-u,hz-v]:[hx+u,hz+v];}
function LB(g,k,hx,hz,F,u1,u2,v1,v2,y1,y2,o){const p=LP(hx,hz,F,u1,v1),q=LP(hx,hz,F,u2,v2);box(g,k,Math.min(p[0],q[0]),y1,Math.min(p[1],q[1]),Math.max(p[0],q[0]),y2,Math.max(p[1],q[1]),o);}
// smooth-shaded quad straight into the batch (per-vertex normals), wound to face its normals
function qs(g,k,P,N,col){const d=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],A=d(P[2],P[0]),B=d(P[3],P[1]),n=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]];
 const m=[0,1,2].map(i=>N[0][i]+N[1][i]+N[2][i]+N[3][i]);if(n[0]*m[0]+n[1]*m[1]+n[2]*m[2]<0){P=[P[0],P[3],P[2],P[1]];N=[N[0],N[3],N[2],N[1]];}
 const id=g+'|'+k;let b=BUF.get(id);if(!b){b={g,k,p:[],n:[],u:[],c:[],i:[]};BUF.set(id,b);}const o=b.p.length/3;
 for(let i=0;i<4;i++){b.p.push(P[i][0],P[i][1],P[i][2]);b.n.push(N[i][0],N[i][1],N[i][2]);b.u.push(P[i][0]*.7+P[i][2]*.3,P[i][1]*.7);b.c.push(col.r,col.g,col.b);}b.i.push(o,o+1,o+2,o,o+2,o+3);}
function figKit(g,hx,hz,F){const W=(u,y,v)=>{const p=LP(hx,hz,F,u,v);return [p[0],y,p[1]];},D=(u,y,v)=>{const p=LP(0,0,F,u,v),l=Math.hypot(p[0],y,p[1])||1;return [p[0]/l,y/l,p[1]/l];};
 const grid=(k,col,nu,nv,f,wrap=1)=>{for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const c=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>f(wrap?a%nu:a,b));qs(g,k,c.map(q=>q[0]),c.map(q=>q[1]),col);}};
 const ell=(k,col,cu,cy,cv,ru,ry,rv,nu=14,nv=10)=>grid(k,col,nu,nv,(i,j)=>{const t=2*Math.PI*i/nu,f=-Math.PI/2+Math.PI*j/nv,cu2=Math.cos(f)*Math.cos(t),cv2=Math.cos(f)*Math.sin(t),sy=Math.sin(f);
  return [W(cu+ru*cu2,cy+ry*sy,cv+rv*cv2),D(cu2/ru,sy/ry,cv2/rv)];});
 // capsule from A to B (local [u,y,v]) with end radii rA, rB
 const cap=(k,col,A,B,rA,rB,nu=12,m=4)=>{const ax=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],L=Math.hypot(...ax)||1,dd=ax.map(x=>x/L);
  let e1=Math.abs(dd[1])<.9?[dd[2],0,-dd[0]]:[1,0,0];const l1=Math.hypot(...e1);e1=e1.map(x=>x/l1);const e2=[dd[1]*e1[2]-dd[2]*e1[1],dd[2]*e1[0]-dd[0]*e1[2],dd[0]*e1[1]-dd[1]*e1[0]];
  grid(k,col,nu,2*m+1,(i,j)=>{const t=2*Math.PI*i/nu,top=j>m,c=top?B:A,r=top?rB:rA,f=top?Math.PI/2*(j-m-1)/m:-Math.PI/2+Math.PI/2*j/m;
   const n=[0,1,2].map(a=>Math.cos(f)*(Math.cos(t)*e1[a]+Math.sin(t)*e2[a])+Math.sin(f)*dd[a]);return [W(c[0]+r*n[0],c[1]+r*n[1],c[2]+r*n[2]),D(n[0],n[1],n[2])];});};
 // upright tube through rings [y, ru, rv, cv], closed at both ends
 const tube=(k,col,R,nu=18)=>{grid(k,col,nu,R.length-1,(i,j)=>{const t=2*Math.PI*i/nu,[y,ru,rv,cv=0]=R[j];return [W(ru*Math.cos(t),y,cv+rv*Math.sin(t)),D(Math.cos(t)/ru,0,Math.sin(t)/rv)];});
  for(const [e,s] of [[R[0],-1],[R[R.length-1],1]])grid(k,col,nu,1,(i,j)=>{const t=2*Math.PI*i/nu,[y,ru,rv,cv=0]=e,f=j?0:1;return [W(f*ru*Math.cos(t),y,cv+f*rv*Math.sin(t)),D(0,s,0)];});};
 return {ell,cap,tube};}
const SKIN=C('#c69c7e'),HAIR=C('#231b17');
function figHead(K,y0,cv){   // y0 = shoulder height; neck, head, nose, hair with a bun
 K.cap('white',SKIN,[0,y0-.05,cv],[0,y0+.33,cv+.02],.09,.085);K.ell('white',SKIN,0,y0+.63,cv+.02,.26,.36,.3);K.ell('white',SKIN,0,y0+.6,cv+.31,.04,.06,.05,8,6);
 K.ell('white',HAIR,0,y0+.68,cv-.07,.285,.36,.3);K.ell('white',HAIR,0,y0+.52,cv-.38,.15,.14,.13,10,8);}
function figTorso(K,col,yb,cv){   // yb = hip base; returns shoulder height
 K.tube('fabric',col,[[yb,.5,.38,cv],[yb+.6,.43,.3,cv],[yb+1.15,.52,.35,cv],[yb+1.52,.56,.32,cv],[yb+1.66,.42,.24,cv]]);
 for(const s of [-1,1])K.ell('fabric',col,s*.5,yb+1.55,cv,.17,.14,.17,10,8);return yb+1.6;}
function womanStand(g,hx,y,hz,F,col){const K=figKit(g,hx,hz,F);   // at a counter, hands over it
 K.tube('fabric',col,[[y+.15,.7,.5,.05],[y+1.4,.58,.42,.02],[y+2.6,.5,.36],[y+3.35,.43,.3]]);for(const s of [-1,1])K.ell('white',SKIN,s*.18,y+.08,.42,.11,.08,.2,10,6);
 const sh=figTorso(K,col,y+2.9,0);figHead(K,sh,0);
 for(const s of [-1,1]){K.cap('fabric',col,[s*.55,sh-.08,0],[s*.6,sh-.9,.22],.13,.11);K.cap('white',SKIN,[s*.6,sh-.9,.22],[s*.42,sh-1.05,1.1],.09,.07);K.ell('white',SKIN,s*.4,sh-1.07,1.25,.07,.04,.13,10,6);}
 const p=LP(hx,hz,F,0,0);SOLIDS.push({x1:p[0]-.7,x2:p[0]+.7,z1:p[1]-.7,z2:p[1]+.7,y1:y,y2:y+5.5});}
function womanSofa(g,hx,seat,hz,F,floor,knee,col){const K=figKit(g,hx,hz,F);   // knee = distance from the hip to the seat's front edge
 K.ell('fabric',col,0,seat+.25,.15,.56,.28,.45);
 for(const s of [-1,1]){K.cap('fabric',col,[s*.24,seat+.28,.1],[s*.26,seat+.32,knee],.24,.19);K.cap('fabric',col,[s*.26,seat+.3,knee],[s*.24,floor+.3,knee+.15],.16,.12);K.ell('white',SKIN,s*.24,floor+.08,knee+.35,.11,.08,.22,10,6);}
 const sh=figTorso(K,col,seat+.12,-.05);figHead(K,sh,-.05);
 for(const s of [-1,1]){K.cap('fabric',col,[s*.55,sh-.08,-.05],[s*.6,sh-.85,.2],.13,.11);K.cap('white',SKIN,[s*.6,sh-.85,.2],[s*.35,seat+.6,1.0],.09,.07);K.ell('white',SKIN,s*.32,seat+.58,1.14,.07,.04,.13,10,6);}}
function womanFloor(g,hx,floor,hz,F,col){const K=figKit(g,hx,hz,F),seat=floor+.05;   // cross-legged on a mat, hands joined
 LB(g,'rug',hx,hz,F,-1.15,1.15,-.7,1.35,floor,floor+.05,{col:C('#7c2a2a')});
 K.ell('fabric',col,0,seat+.28,0,.55,.28,.42);
 for(const s of [-1,1]){K.cap('fabric',col,[s*.25,seat+.22,.05],[s*.9,seat+.3,.7],.22,.18);K.cap('fabric',col,[s*.9,seat+.25,.7],[-s*.2,seat+.15,.95],.15,.12);K.ell('white',SKIN,-s*.38,seat+.1,.95,.2,.07,.1,10,6);}
 const sh=figTorso(K,col,seat+.15,0);figHead(K,sh,0);
 for(const s of [-1,1]){K.cap('fabric',col,[s*.55,sh-.08,0],[s*.58,sh-.75,.18],.13,.11);K.cap('white',SKIN,[s*.58,sh-.75,.18],[s*.06,sh-.42,.5],.09,.07);}
 K.ell('white',SKIN,0,sh-.27,.54,.08,.2,.06,10,8);
 const p=LP(hx,hz,F,0,.3);SOLIDS.push({x1:p[0]-1,x2:p[0]+1,z1:p[1]-1,z2:p[1]+1,y1:floor,y2:floor+3});}
// ---------- ground floor
{const g='gf',y=F0;
 // lounge
 // glass-doors: the passage part of this wall is gone; the TV sits on a wooden partition that runs on from the end of the drawing-room wall
 // (half the TV on the wall, half on the wooden extension), with an open display column at its free end, a floating shelf and a low console
 tvWall(g,y);
 sofa(g,y,[1790,1045,1927,1439],'W',C('#cbbfae'),1,0);womanSofa(g,X(1927)-1.1,y+1.5,Z(1165),'-x',y,(1927-1790)/S-1.1,C('#a8616c'));sofa(g,y,[1500,1310,1790,1439],'N',C('#cbbfae'),1,0);   // glass-doors: 5'-6" woman sitting on the sofa, facing the TV
 box(g,'fabric',X(1790),y+1.1,Z(1439)-.75,SX3-.75,y+2.75,Z(1439),{col:C('#cbbfae')});
 table(g,y,[1630,1080,1720,1250],1.35);rug(g,y,[1420,1030,1780,1330],C('#e2d8c8'));
art(0,SX3-.04,Z(1235),'W',4.6,2.8,5.5,0);
 // atrium: pendant cluster under the skylight
 {const pm2=PEND;
  for(let i=0;i<7;i++){const a=i*0.9,x=X(1607)+Math.cos(a)*1.4*(i%3?1:.3),z=Z(565)+Math.sin(a)*1.4*(i%3?1:.3),yy=F0+9.5+i*1.25;
   const s=new THREE.Mesh(new THREE.SphereGeometry(.42,20,14),pm2);s.position.set(x,yy,z);GROUPS.ff.add(s);
   const cord=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,ROOF-.5-yy),hMat);cord.position.set(x,(ROOF-.5+yy)/2,z);GROUPS.ff.add(cord);}}
 // kitchen: L counter, uppers, hob, chimney, sink, fridge
 const KX=X(845),KZ=Z(225),cab=C('#4f5759'),up=C('#e8e2d6');
 box(g,'lac',KX,y,KZ,X(1255),y+2.75,KZ+2,{col:cab,solid:1});box(g,'lac',KX,y,KZ+2,KX+2,y+2.75,Z(682),{col:cab,solid:1});
 box(g,'counter',KX,y+2.75,KZ,X(1255),y+2.92,KZ+2.05);box(g,'counter',KX,y+2.75,KZ+2,KX+2.05,y+2.92,Z(682));
 box(g,'lac',X(1255)-2,y,KZ+2,X(1255),y+2.75,Z(490),{col:cab,solid:1});box(g,'counter',X(1255)-2.05,y+2.75,KZ+2,X(1255),y+2.92,Z(490));   // glass-doors: U-shaped: counter along the stair-hall wall up to the opening
 box(g,'tileW',X(1255)-.04,y+2.92,KZ,X(1255),y+4.6,Z(490),{col:C('#c9d3c6')});box(g,'lac',X(1255)-1.15,y+4.6,KZ+1.3,X(1255),y+7.2,Z(490),{col:up});
 // glass-doors: fridge in the north-east corner, sink beside it under the east window, hob + chimney on the south wall beside the small window, cabinets everywhere else
 box(g,'tileW',KX,y+2.92,KZ,X(1100),y+4.6,KZ+.04,{col:C('#c9d3c6')});box(g,'tileW',X(1224),y+2.92,KZ,X(1255),y+4.6,KZ+.04,{col:C('#c9d3c6')});box(g,'tileW',KX,y+2.92,KZ,KX+.04,y+4.6,Z(485),{col:C('#c9d3c6')});
 box(g,'lac',KX,y+4.6,KZ,X(978),y+7.2,KZ+1.15,{col:up});box(g,'lac',KX,y+4.6,KZ+2,KX+1.15,y+7.2,Z(485),{col:up});box(g,'lac',KX,y+6.1,Z(682),KX+2.35,y+7.2,Z(796),{col:up});
 box(g,'screen',X(990),y+2.92,KZ+.3,X(1080),y+2.96,KZ+1.75);womanStand(g,X(1035),y,KZ+2.6,'-z',C('#5f8a87'));box(g,'steel',X(985),y+5.7,KZ,X(1085),y+6.3,KZ+1.7);box(g,'steel',X(1011),y+6.3,KZ,X(1059),y+10,KZ+.9);   // glass-doors: 5'-6" woman at the hob, for scale
 box(g,'steel',KX+.35,y+2.6,Z(533),KX+1.7,y+2.94,Z(638));box(g,'chrome',KX+.22,y+2.92,Z(582),KX+.34,y+3.9,Z(588));box(g,'chrome',KX+.22,y+3.78,Z(582),KX+.8,y+3.88,Z(588));
 {const fx=X(854),fX=X(960),z1=Z(796)-2.25,z2=Z(796)-.25;   // glass-doors: double-door fridge (~340 L): 2'-0" wide, 2'-4" deep, 5'-9" tall, freezer on top; 3" clear on each side, air gap at the back
  box(g,'steel',fx,y,z1,fX,y+5.75,z2,{solid:1});box(g,'metal',fX,y+3.86,z1+.03,fX+.01,y+3.92,z2-.03);box(g,'metal',fX,y,z1+.05,fX+.01,y+.25,z2-.05);
  box(g,'chrome',fX,y+4.1,z1+.1,fX+.07,y+5.25,z1+.16);box(g,'chrome',fX,y+2.1,z1+.1,fX+.07,y+3.6,z1+.16);}
 // foyer & passage
 // puja
 womanFloor(g,X(868)+2.1,y,Z(1102),'-x',C('#d08a3a'));   // glass-doors: 5'-6" woman sitting cross-legged facing the mandir
 bp(g,'white',[828,1040,868,1165],y,y+2.6,{solid:1});box(g,'wood',X(828),y+2.6,Z(1035),X(828)+.15,y+7,Z(1170));box(g,'emit',X(828)+.15,y+3.4,Z(1085),X(828)+.25,y+4.6,Z(1120),{col:C('#ffcf8a')});
 // drawing room
 // glass-doors: sofa under the north window facing the TV, armchair by the verandah door, bed against the west wall, side table without a lamp
 sofa(g,y,[755,1700,995,1815],'N',C('#8e9a8a'));table(g,y,[815,1560,940,1650],1.3);chair(g,y,[648,1400,748,1500],'E',C('#8e9a8a'));
 bed(g,y,[1100,1530,1240,1815],'N',C('#c9b79c'),C('#7a5a42'));side(g,y,[1025,1755,1083,1815],0);
 bp(g,'wood',[830,1228,1060,1262],y+.8,y+1.8,{solid:1});tv(g,y,[830,1228,1060,1236],'S');
 wardrobe(g,y,[641,1586,732,1819],'E',C('#b79a7c'));rug(g,y,[740,1480,1010,1790],C('#d8c6ae'));art(0,X(1255)-.04,Z(1330),'W',3,2.2,5.6,1);
 // washrooms
 wc(g,y,[1505,1715,1565,1819],'N');vanity(g,y,[1375,1770,1470,1819],'N');screenG(g,y,X(1480),Z(1456),X(1480)+.04,Z(1600));head(g,y,X(1544),Z(1500));
 wc(g,y,[1865,1715,1925,1819],'N');vanity(g,y,[1745,1770,1840,1819],'N');screenG(g,y,X(1780),Z(1456),X(1780)+.04,Z(1600));head(g,y,X(1700),Z(1520));
}
// lobby + bedroom wing (identical on both floors)
function wing(lv){const g=gOf(lv),y=LVY[lv];
 // glass-doors: master bed head-to-west, TV on the east wall in front of it
 bed(g,y,[2328,300,2644,576],'W',C('#d9d2c5'),C('#8a6e58'));side(g,y,[2582,228,2640,282]);side(g,y,[2582,594,2640,640]);
 wardrobe(g,y,[2370,784,2644,879],'N',C('#cdb79c'));bp(g,'wood',[1961,330,2026,560],y+.6,y+1.7,{solid:1});tv(g,y,[1961,330,2007,560],'E');FURN.push({lv,k:'box',r:FR([1961,330,2026,560]),t:'T.V. UNIT'});
 rug(g,y,[2180,300,2560,580],C('#cfc3b1'));
 // dressing area on the north wall of the dress (in place of its wardrobe), beside the washroom door
 {const zw=Z(1096),xa=X(2185),xb=X(2330);box(g,'wood',xa,y+2.3,zw-1.5,xb,y+2.45,zw,{solid:1});
  box(g,'wood',xa,y+.35,zw-1.5,xa+.95,y+2.3,zw,{solid:1});box(g,'wood',xb-.95,y+.35,zw-1.5,xb,y+2.3,zw,{solid:1});
  for(const xx of [xa+.95,xb])for(const yy of [y+1,y+1.65])box(g,'metal',xx-.6,yy,zw-1.55,xx-.35,yy+.05,zw-1.5);
  box(g,'mirror',xa+.35,y+3,zw-.05,xb-.35,y+6.6,zw);box(g,'emit',xa+.25,y+2.9,zw-.07,xb-.25,y+3,zw);box(g,'emit',xa+.25,y+6.6,zw-.07,xb-.25,y+6.7,zw);
  const xc=(xa+xb)/2;box(g,'fabric',xc-.55,y+1.35,zw-2.25,xc+.55,y+1.6,zw-1.25,{col:C('#b8a48c'),solid:1});box(g,'metal',xc-.08,y,zw-1.86,xc+.08,y+1.35,zw-1.7);}
 wc(g,y,[2205,1170,2255,1274],'N');vanity(g,y,[2290,1215,2368,1274],'N');screenG(g,y,X(2470),Z(1100),X(2470)+.04,Z(1274));head(g,y,X(2580),Z(1190));
 bed(g,y,[2200,1312,2476,1620],'S',C('#a9b5a0'),C('#6d7b72'));side(g,y,[2130,1312,2195,1375]);side(g,y,[2480,1312,2545,1375]);
 wardrobe(g,y,[2552,1585,2644,1819],'W',C('#cdb79c'));   // glass-doors: 3 doors
 table(g,y,[1975,1745,2160,1819],2.5);chair(g,y,[2030,1680,2100,1740],'S',C('#6d7b72'));rug(g,y,[2150,1450,2520,1760],C('#d6d0c2'));
 art(lv,X(2140)-.04,Z(1040),'W',2,2.6,5,lv+1);}
wing(0);wing(1);
// first floor: bedroom washroom, open terrace, balcony
{const g='ff',y=F1;
 wc(g,y,[1865,1715,1925,1819],'N');vanity(g,y,[1745,1770,1840,1819],'N');screenG(g,y,X(1780),Z(1456),X(1780)+.04,Z(1600));head(g,y,X(1700),Z(1520));
 // terrace pergola sit-out
 const gc='gfc';for(const [a,b] of [[880,840],[1220,840],[880,1170],[1220,1170]])bp(gc,'grey',[a,b,a+18,b+18],F1,F1+8.6,{solid:1});
 bp(gc,'grey',[870,830,1240,850],F1+8.6,F1+9.2);bp(gc,'grey',[870,1170,1240,1190],F1+8.6,F1+9.2);for(let a=880;a<1240;a+=30)bp(gc,'wood',[a,830,a+10,1190],F1+9.2,F1+9.6);
 sofa(gc,F1,[900,880,1000,1130],'E',C('#e2dccf'));table(gc,F1,[1060,950,1140,1060],1.4);chair(gc,F1,[1170,950,1230,1060],'W',C('#e2dccf'));
 for(const [x,z] of [[700,1300],[700,1500],[700,1700],[1100,1780],[900,1780],[500,500],[500,800],[960,90],[1150,90],[1300,1800],[1580,1800],[1885,1395]])plant(gc,X(x),F1,Z(z),1);
 chair(g,F1,[2200,70,2280,150],'S',C('#3f6f6a'));chair(g,F1,[2360,70,2440,150],'S',C('#3f6f6a'));
}
// ceiling light panels + room light anchors
for(const r of ROOMS){const q=r.R[0],cx=(q[0]+q[2])/2,cz=(q[1]+q[3])/2;
 if(r.id==='void')continue;
 ANCH.push([cx,LVY[r.lv]+(r.out?8:8.2),cz,r]);}
// lounge cove (simple false-ceiling band)
for(const [a,b,c,d] of [[1289,780,1927,860],[1289,1360,1927,1439],[1289,860,1370,1360],[1846,860,1927,1360]])bp('gf','ceil',[a,b,c,d],F0+9.4,F0+10,{f:'xXzZy'});
box('gf','emit',X(1372),F0+9.45,Z(862),X(1844),F0+9.5,Z(866));box('gf','emit',X(1372),F0+9.45,Z(1354),X(1844),F0+9.5,Z(1358));
