// ---------- 2D plans (P): drawn from the same data that builds the 3D model, in the style of the original drawing
const PLAN=(()=>{
const C2={wall:'#3044e2',hatch:'#16208f',col:'#dc9a62',colE:'#c8321f',win:'#e0302a',door:'#b4532a',glass:'#0e9fc4',stair:'#6f7ddb',
 furn:'#0f9a45',wood:'#a8552a',bedH:'#e0302a',dim:'#e0302a',dimT:'#1f3fd6',txt:'#1f3fd6',open:'#c94ac9',proj:'#13aac0',ink:'#26262a',mut:'#5c5a57',par:'#cdd2df',parH:'#8f97ad'};
const FONT='"Arial Narrow","Avenir Next Condensed","Roboto Condensed","DejaVu Sans Condensed",Arial,Helvetica,sans-serif';
const HB=[-11.6,-9.6,51.6,48.8],SB=[-54,-68,60,68];
const bounds=s=>s==='s'?SB:HB;
const TITLE={0:'GROUND FLOOR PLAN',1:'FIRST FLOOR PLAN',s:'SITE PLAN'};
const BR=typeof BRANCH==='object'&&BRANCH?BRANCH:{name:'',title:''};
let g,k,ox,oy,pr;
const lw=(ft,min=.75)=>Math.max(ft*k,min)/k;
const D=p=>[X(p[0]),Z(p[1])];
function path(f,fill,stroke,w=.03,dash){g.beginPath();f();if(fill){g.fillStyle=fill;g.fill();}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw(w);g.setLineDash(dash||[]);g.stroke();g.setLineDash([]);}}
const rect=(r,fill,stroke,w,dash)=>path(()=>g.rect(r[0],r[1],r[2]-r[0],r[3]-r[1]),fill,stroke,w,dash);
const line=(a,b,col,w=.03,dash)=>path(()=>{g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);},null,col,w,dash);
const pline=(pts,col,w=.03,dash,close,fill)=>path(()=>{pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));if(close)g.closePath();},fill,col,w,dash);
const circ=(c,r,fill,stroke,w,dash)=>path(()=>g.arc(c[0],c[1],r,0,Math.PI*2),fill,stroke,w,dash);
const ell=(c,rx,rz,fill,stroke,w)=>path(()=>g.ellipse(c[0],c[1],Math.max(.01,rx),Math.max(.01,rz),0,0,Math.PI*2),fill,stroke,w);
const rr=r=>[Math.min(r[0],r[2]),Math.min(r[1],r[3]),Math.max(r[0],r[2]),Math.max(r[1],r[3])];
function font(px,wt){g.font=`${wt} ${px}px ${FONT}`;if('fontStretch' in g)g.fontStretch='condensed';}
function text(s,x,z,fs,col,o={}){g.save();g.setTransform(pr,0,0,pr,0,0);g.translate(ox+x*k,oy+z*k);if(o.rot)g.rotate(o.rot);font(fs*k,o.wt||700);
 g.textAlign=o.al||'center';g.textBaseline=o.bl||'middle';if(o.halo!==false){g.strokeStyle='#fff';g.lineWidth=fs*k*.3;g.lineJoin='round';g.strokeText(s,0,0);}
 g.fillStyle=col;g.fillText(s,0,0);g.restore();}
function tw(s,fs,wt=700){g.save();g.setTransform(1,0,0,1,0,0);font(100,wt);const w=g.measureText(s).width/100*fs;g.restore();return w;}
function fi(ft){const n=Math.abs(ft)*12,w=Math.floor(n),fr=n-w,t=fr<.3?w:fr>.7?w+1:w+.5;let f=Math.floor(t/12+1e-9),i=t-f*12;if(i>=12-1e-9){f++;i=0;}
 const is=Number.isInteger(i)?String(i):(Math.floor(i)||'')+'½';return f?`${f}'-${is}"`:`${is}"`;}
// fill + 45° hatch over a set of rectangles
function hatch(rs,fill,hc,sp=.42,w=.035,clipOnly){if(!rs.length)return;g.save();g.beginPath();let b=[1e9,1e9,-1e9,-1e9];
 for(const r of rs){g.rect(r[0],r[1],r[2]-r[0],r[3]-r[1]);b=[Math.min(b[0],r[0]),Math.min(b[1],r[1]),Math.max(b[2],r[2]),Math.max(b[3],r[3])];}
 if(fill){g.fillStyle=fill;g.fill();}g.clip();g.beginPath();for(let c=b[0]+b[1];c<=b[2]+b[3];c+=sp){g.moveTo(c-b[1],b[1]);g.lineTo(c-b[3],b[3]);}
 g.strokeStyle=hc;g.lineWidth=lw(w,.5);g.stroke();g.restore();}
function arrow(a,b,s,col){const d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,ux=(b[0]-a[0])/d,uz=(b[1]-a[1])/d;
 pline([[b[0]-ux*s-uz*s*.45,b[1]-uz*s+ux*s*.45],b,[b[0]-ux*s+uz*s*.45,b[1]-uz*s-ux*s*.45]],col,.03,null,true,col);}
// dimension line a→b with slash ticks and the length (or given text) above it
function dim(a,b,o={}){let [p,q]=[a,b];if(q[0]<p[0]-1e-6||(Math.abs(q[0]-p[0])<1e-6&&q[1]>p[1]))[p,q]=[q,p];
 const L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(L<.05)return;const ux=(q[0]-p[0])/L,uz=(q[1]-p[1])/L,nx=uz,nz=-ux,col=o.col||C2.dim;
 line(p,q,col,.02);for(const c of [p,q]){const tx=(ux+nx)*.17,tz=(uz+nz)*.17;line([c[0]-tx,c[1]-tz],[c[0]+tx,c[1]+tz],col,.035);}
 const s=o.txt||fi(L);let fs=o.fs||.6;const w=tw(s,fs);if(w>L*.92)fs=Math.max(.3,fs*L*.92/w);
 const m=[(p[0]+q[0])/2+nx*fs*.62,(p[1]+q[1])/2+nz*fs*.62];text(s,m[0],m[1],fs,o.tc||C2.dimT,{rot:Math.atan2(uz,ux),wt:700});}
// a label fitted inside a box (wraps to two lines, shrinks if needed)
function label(lines,cx,cz,maxW,fs0,col,rot,sub){let L=lines;const width=(ls,fs)=>Math.max(...ls.map(t=>tw(t,fs,800)));
 if(L.length===1&&width(L,fs0)>maxW&&L[0].includes(' ')){const ws=L[0].split(' ');let best=null;for(let i=1;i<ws.length;i++){const c=[ws.slice(0,i).join(' '),ws.slice(i).join(' ')];if(!best||width(c,fs0)<width(best,fs0))best=c;}L=best;}
 let fs=fs0;const w=width(L,fs);if(w>maxW)fs=Math.max(.32,fs*maxW/w);
 let sfs=sub?Math.min(fs*.74,.66):0;if(sub){const sw=tw(sub,sfs,700);if(sw>maxW)sfs=Math.max(.28,sfs*maxW/sw);}
 const H=L.length*fs*1.08+(sub?sfs*1.25:0);let y=-H/2+fs*.54;const c=Math.cos(rot||0),s=Math.sin(rot||0);
 const at=(dy)=>[cx-s*dy,cz+c*dy];
 for(const t of L){const p=at(y);text(t,p[0],p[1],fs,col,{rot,wt:800});y+=fs*1.08;}
 if(sub){y+=sfs*.2;const p=at(y);text(sub,p[0],p[1],sfs,col,{rot,wt:700});}}

// ---------- fixed fixtures that are not built through the furniture helpers
const fr=(lv,k,r,o={})=>({lv,k,r:FR(r),...o});
const EXTRA=[fr(0,'counter',[845,225,1255,316]),fr(0,'counter',[845,316,936,682]),fr(0,'counter',[1164,316,1255,490]),fr(0,'hob',[990,239,1080,305]),fr(0,'sink',[861,533,922,638]),
 fr(0,'box',[854,694,960,785],{t:'FRIDGE'}),fr(0,'box',[830,1228,1060,1262],{t:'T.V. UNIT'}),fr(0,'box',[828,1040,868,1165],{t:'MANDIR'}),
 fr(0,'planter',[452,560,500,845]),fr(0,'planter',[520,379,800,410]),
 ...[0,1].map(lv=>({lv,k:'dtable',r:[X(2185),Z(1096)-1.5,X(2330),Z(1096)]})),
 ...[[880,840],[1220,840],[880,1170],[1220,1170]].map(([a,b])=>fr(1,'pcol',[a,b,a+18,b+18])),fr(1,'pergola',[870,830,1240,1190])];
const PORCH=[[448,375,515,408],[448,520,481,554],[448,1194,515,1227]].map(FR);
function local(f){const F=LF(f.r,f.face||'S');return {F,L:F.L,Dp:F.D,R:(u1,u2,v1,v2)=>rr(F.m(u1,u2,v1,v2)),P:(u,v)=>F.p(u,v),ew:f.face==='E'||f.face==='W'};}
function furn(f,lv){const t=f.k;
 if(t==='rail'){if(f.y0-LVY[lv]>.5)return;const a=f.hz?[f.a1,f.c]:[f.c,f.a1],b=f.hz?[f.a2,f.c]:[f.c,f.a2];line(a,b,C2.ink,.1);line(a,b,'#fff',.03);return;}
 if(t==='parapet')return;
 if(t==='box'){extra(f);return;}
 if(t==='void'||t==='above'){const r=rr(f.r),c=[(r[0]+r[2])/2,(r[1]+r[3])/2];rect(r,null,C2.open,.03,[.4,.22]);
  if(t==='void'){line([r[0],r[1]],[r[2],r[3]],C2.open,.02,[.4,.22]);line([r[0],r[3]],[r[2],r[1]],C2.open,.02,[.4,.22]);}
  label([f.t||(t==='void'?'OPEN TO BELOW':'DOUBLE HEIGHT ABOVE')],c[0],c[1],(r[2]-r[0])*.9,.5,C2.open,0);return;}
 if(t==='plant'){const s=f.s||1;circ(f.c,.85*s,'#f1f8ec',C2.furn,.025,[.14,.1]);circ(f.c,.5*s,'#fff',C2.furn,.03);return;}
 if(t==='glass'){const r=rr(f.r),hz=r[2]-r[0]>r[3]-r[1];line(hz?[r[0],(r[1]+r[3])/2]:[(r[0]+r[2])/2,r[1]],hz?[r[2],(r[1]+r[3])/2]:[(r[0]+r[2])/2,r[3]],C2.glass,.07);return;}
 const {L,Dp,R,P,ew}=local(f),G=C2.furn,W=C2.wood;const LL=(u1,v1,u2,v2,c,w=.02)=>line(P(u1,v1),P(u2,v2),c,w);
 if(t==='bed'){rect(R(-.3,L+.3,0,.3),G,G,.02);rect(R(0,L,.3,Dp),'#fff',G,.035);const pw=Math.min(2.4,(L-.6)/2);
  rect(R(.25,.25+pw,.5,1.7),'#fff',G,.025);rect(R(L-.25-pw,L-.25,.5,1.7),'#fff',G,.025);
  hatch([R(0,L,2.1,Dp)],'#fff',C2.bedH,.36,.09);rect(R(0,L,2.1,Dp),null,G,.035);LL(0,Dp-1.6,L,Dp-1.6,G);}
 else if(t==='sofa'){const A0=f.a0===0?0:.45,A1=f.a1===0?0:.45;rect(R(0,L,0,Dp),'#fff',G,.035);LL(A0,.75,L-A1,.75,G);
  if(A0)rect(R(0,A0,0,Dp),null,G,.025);if(A1)rect(R(L-A1,L,0,Dp),null,G,.025);const n=Math.max(1,Math.round((L-A0-A1)/2.4)),w=(L-A0-A1)/n;
  for(let i=1;i<n;i++)LL(A0+i*w,.75,A0+i*w,Dp,G);}
 else if(t==='table'){const r=rr(f.r);rect(r,'#fff',W,.035);rect([r[0]+.15,r[1]+.15,r[2]-.15,r[3]-.15],null,W,.015);}
 else if(t==='side'){const r=rr(f.r),c=[(r[0]+r[2])/2,(r[1]+r[3])/2];rect(r,'#fff',W,.03);circ(c,.3,null,W,.02);line([c[0]-.21,c[1]-.21],[c[0]+.21,c[1]+.21],W,.015);line([c[0]-.21,c[1]+.21],[c[0]+.21,c[1]-.21],W,.015);}
 else if(t==='wr'){rect(R(0,L,0,Dp),'#fff',W,.035);for(let u=.3;u<L-.1;u+=.3)LL(u,.12,u,Dp-.16,W,.015);LL(0,Dp-.08,L,Dp-.08,W,.025);
  const c=P(L/2,Dp/2);text('W.R.',c[0],c[1],Math.min(.6,Dp*.42),W,{rot:ew?-Math.PI/2:0});}
 else if(t==='wc'){rect(R(0,L,0,.45),'#fff',G,.03);const c=P(L/2,.45+(Dp-.45)/2),ru=L/2-.08,rv=(Dp-.45)/2-.02;ew?ell(c,rv,ru,'#fff',G,.03):ell(c,ru,rv,'#fff',G,.03);
  ew?ell(c,rv*.6,ru*.6,null,G,.015):ell(c,ru*.6,rv*.6,null,G,.015);}
 else if(t==='basin'){rect(R(0,L,0,Dp),'#fff',G,.03);const c=P(L/2,Dp/2+.05),ru=L/2-.3,rv=Dp/2-.2;ew?ell(c,rv,ru,null,G,.025):ell(c,ru,rv,null,G,.025);circ(P(L/2,.22),.06,G);}
 else if(t==='chair'){rect(R(0,L,0,Dp),'#fff',G,.03);rect(R(0,L,0,.4),G);}
 else if(t==='shelf'){rect(R(0,L,0,Dp),'#fff',W,.03);for(let u=.2;u<L;u+=.45)LL(u,.08,u,Dp-.05,W,.012);}
 else if(t==='unit'){rect(R(0,L,0,Dp),null,W,.03,[.22,.14]);}}
function extra(f){const r=f.r,c=[(r[0]+r[2])/2,(r[1]+r[3])/2],w=r[2]-r[0],h=r[3]-r[1];
 if(f.k==='counter'){hatch([r],'#fff','#38c0dc',.24,.025);rect(r,null,'#169cba',.03);}
 else if(f.k==='hob'){rect(r,'#fff',C2.ink,.03);for(const a of [.27,.73])for(const b of [.27,.73])circ([r[0]+w*a,r[1]+h*b],Math.min(w,h)*.19,null,C2.ink,.025);}
 else if(f.k==='sink'){rect(r,'#fff',C2.furn,.03);const m=w<h;for(const i of [0,1]){const q=m?[r[0]+.12,r[1]+.12+i*h/2,r[2]-.12,r[1]+(i+1)*h/2-.12]:[r[0]+.12+i*w/2,r[1]+.12,r[0]+(i+1)*w/2-.12,r[3]-.12];rect(q,null,C2.furn,.025);}}
 else if(f.k==='box'){rect(r,'#fff',C2.wood,.03);if(f.t){const v=h>w*1.6;label([f.t],c[0],c[1],(v?h:w)*.9,.5,C2.wood,v?-Math.PI/2:0);}}
 else if(f.k==='planter'){rect(r,'#f1f8ec',C2.furn,.03);const n=Math.max(2,Math.round(Math.max(w,h)/1.6));for(let i=0;i<n;i++){const t=(i+.5)/n;circ(w>h?[r[0]+w*t,c[1]]:[c[0],r[1]+h*t],Math.min(w,h)*.32,null,C2.furn,.02);}}
 else if(f.k==='dtable'){rect(r,'#fff',C2.wood,.035);line([r[0]+.95,r[1]],[r[0]+.95,r[3]],C2.wood,.015);line([r[2]-.95,r[1]],[r[2]-.95,r[3]],C2.wood,.015);line([r[0]+.35,r[3]-.08],[r[2]-.35,r[3]-.08],C2.glass,.05);circ([c[0],r[1]-.25],.5,'#fff',C2.furn,.03);}
 else if(f.k==='pcol'){rect(r,C2.col,C2.colE,.03);}
 else if(f.k==='pergola'){rect(r,null,C2.ink,.025,[.4,.2]);text('PERGOLA',c[0],r[1]+.55,.48,C2.mut);}}

// ---------- house drawing (one level)
function walls(lv){
 const ws=WALL2D[lv]||[];hatch(ws.map(w=>w.r),C2.wall,C2.hatch);
 const par=FURN.filter(f=>f.k==='parapet'&&f.lv===lv).map(f=>rr(f.r));hatch(par,C2.par,C2.parH,.32,.025);
 // columns at the main wall junctions (where a wall exists on this level)
 const inW=(x,z)=>ws.some(w=>x>w.r[0]&&x<w.r[2]&&z>w.r[1]&&z<w.r[3]);
 for(const [a,b] of [[811,192],[1255,192],[1927,192],[2644,192],[811,780],[1255,780],[1927,780],[2644,780],[608,1819],[1255,1819],[1927,1819],[2644,1819]]){
  const r=FR([a,b,a+34,b+33]);if(inW((r[0]+r[2])/2,(r[1]+r[3])/2))rect(r,C2.col,C2.colE,.035);}}
const alongP=(o,a,t)=>o.hz?[a,t]:[t,a];
function leafArc(o,h,dir,len,sw,col,dash){const face=sw>0?o.t2:o.t1,c0=alongP(o,h,face),e1=alongP(o,h,face+sw*len),e2=alongP(o,h+dir*len,face);
 line(c0,e1,col,.1,dash&&[.18,.1]);const a1=Math.atan2(e1[1]-c0[1],e1[0]-c0[0]),a2=Math.atan2(e2[1]-c0[1],e2[0]-c0[0]);let d=a2-a1;while(d>Math.PI)d-=2*Math.PI;while(d<=-Math.PI)d+=2*Math.PI;
 path(()=>g.arc(c0[0],c0[1],len,a1,a2,d<0),null,col,.025,dash);}
function openings(lv){
 for(const o of OPEN){if(o.lv!==lv)continue;const t=o.s.t,G=o.hz?[o.A,o.t1,o.B,o.t2]:[o.t1,o.A,o.t2,o.B];
  if(t==='w'||t==='v'||(t==='tall'&&o.sill<4)){rect(G,'#fff',C2.win,.025);for(const d of [-.07,.07])line(alongP(o,o.A,o.c+d),alongP(o,o.B,o.c+d),C2.win,.025);
   if(t==='tall')for(let a=o.A+(o.B-o.A)/2;a<o.B;a+=99)line(alongP(o,a,o.t1),alongP(o,a,o.t2),C2.win,.02);}
  else if(t==='tall'){for(const d of [-.07,.07])line(alongP(o,o.A,o.c+d),alongP(o,o.B,o.c+d),'#ffffff',.04,[.3,.18]);}
  else if(t==='d'){const ha=o.s.h==='a',h=ha?o.A:o.B,dir=ha?1:-1,len=o.B-o.A,sw=o.s.sw||1;rect(G,'#fff');leafArc(o,h,dir,len,sw,C2.door);if(o.wood)leafArc(o,h,dir,len,-sw,C2.glass,[.22,.12]);}
  else if(t==='md'||t==='fd'){const half=(o.B-o.A)/2,glass=t==='fd';rect(G,'#fff');
   leafArc(o,o.A,1,half,1,glass?C2.glass:C2.door);leafArc(o,o.B,-1,half,1,glass?C2.glass:C2.door);
   if(o.wood){leafArc(o,o.A,1,half,-1,C2.glass,[.22,.12]);leafArc(o,o.B,-1,half,-1,C2.glass,[.22,.12]);
    const p=alongP(o,(o.A+o.B)/2,o.t1-.45);text('GLASS DOORS (AUTO)',p[0],p[1],.4,C2.glass,{rot:o.hz?0:-Math.PI/2});
    const q=alongP(o,(o.A+o.B)/2,o.t2+.45);text('WOODEN DOORS (F)',q[0],q[1],.4,C2.door,{rot:o.hz?0:-Math.PI/2});}}
  else if(t==='o'){for(const tt of [o.t1,o.t2])line(alongP(o,o.A,tt),alongP(o,o.B,tt),C2.open,.025,[.3,.18]);}}}
function stairs(lv){if(typeof ST==='undefined'||!ST.length)return;
 for(const s of ST)rect([s.x1,s.z1,s.x2,s.z2],'#fff',C2.stair,.03);
 const pts=ST.map(s=>[(s.x1+s.x2)/2,(s.z1+s.z2)/2]),P=lv?pts.slice().reverse():pts;
 pline(P,C2.stair,.03);arrow(P[P.length-2],P[P.length-1],.5,C2.stair);circ(P[0],.13,C2.stair);
 const d=Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1])||1,ux=(P[1][0]-P[0][0])/d,uz=(P[1][1]-P[0][1])/d,q=lv?[P[0][0]+ux*.2,P[0][1]+uz*.2]:[P[0][0]-ux*1.15,P[0][1]-uz*1.15];
 text(lv?'DN':'UP',q[0],q[1],.85,C2.txt,{wt:800});}
function roomLabels(lv,small){
 for(const r of ROOMS){if(r.lv!==lv)continue;const many=r.out&&r.R.length>1;
  r.R.forEach((q,i)=>{const w=q[2]-q[0],h=q[3]-q[1];if(i&&!many)return;if(many&&w*h<100)return;
   const rot=h>w*1.5&&w<7?-Math.PI/2:0,maxW=(rot?h:w)*.84;const nm=r.n.toUpperCase();
   let cx=(q[0]+q[2])/2,cz=(q[1]+q[3])/2;const v=FURN.find(f=>f.lv===lv&&(f.k==='void'||f.k==='above')&&(()=>{const b=rr(f.r);return cx>=b[0]-1&&cx<=b[2]+1&&cz>=b[1]-1.5&&cz<=b[3]+1.5;})());
   if(v){const b=rr(v.r);cz=q[3]-b[3]>b[1]-q[1]?(b[3]+q[3])/2:(q[1]+b[1])/2;}
   label([nm],cx,cz,maxW,small?.8:.95,C2.txt,rot,!small&&r.sz&&!i?r.sz.replace(' × ',' X '):'');});}}
function roomDims(lv){for(const r of ROOMS){if(r.lv!==lv||r.out||r.id==='void')continue;const q=r.R[0],w=q[2]-q[0],h=q[3]-q[1];
 if(w>=6.5&&h>=6.5){const zz=q[1]+Math.min(1.25,h*.2),xx=q[0]+Math.min(1.25,w*.2);dim([q[0],zz],[q[2],zz],{fs:.5});dim([xx,q[1]],[xx,q[3]],{fs:.5});}}}
function chains(lv){const ws=(WALL2D[lv]||[]).map(w=>w.r);if(!ws.length)return;
 const minX=Math.min(...ws.map(r=>r[0])),maxX=Math.max(...ws.map(r=>r[2])),minZ=Math.min(...ws.map(r=>r[1])),maxZ=Math.max(...ws.map(r=>r[3]));
 const ext=OPEN.filter(o=>{if(o.lv!==lv||o.s.t==='o')return false;const [a,b]=sideRooms(o);return !a||a.out||!b||b.out;});
 for(const sd of [{hz:1,cp:-5.1,dir:1,pick:o=>o.hz&&o.t1<minZ+1.5,wall:r=>r[1]<minZ+1.5},{hz:1,cp:38.6,dir:-1,pick:o=>o.hz&&o.t2>maxZ-1.5,wall:r=>r[3]>maxZ-1.5},
  {hz:0,cp:-7.6,dir:1,pick:o=>!o.hz&&o.t1<minX+5,wall:r=>r[0]<minX+5},{hz:0,cp:47.8,dir:-1,pick:o=>!o.hz&&o.t2>maxX-1.5,wall:r=>r[2]>maxX-1.5}]){
  const os=ext.filter(sd.pick);if(!os.length)continue;const wr=ws.filter(sd.wall);
  const pts=[Math.min(...wr.map(r=>sd.hz?r[0]:r[1])),Math.max(...wr.map(r=>sd.hz?r[2]:r[3]))];for(const o of os)pts.push(o.A,o.B);
  pts.sort((a,b)=>a-b);const P=pts.filter((p,i)=>!i||p-pts[i-1]>.04),at=a=>sd.hz?[a,sd.cp]:[sd.cp,a];
  for(let i=0;i+1<P.length;i++)dim(at(P[i]),at(P[i+1]),{fs:.55});
  for(const p of P){const a=at(p),b=sd.hz?[p,sd.cp+sd.dir*1.1]:[sd.cp+sd.dir*1.1,p];line(a,b,C2.dim,.018);}}
 const x0=X(608),x1=X(2678),z0=Z(192),z1=Z(1853);
 dim([x0,-7],[x1,-7],{fs:.8});dim([x0,40.4],[x1,40.4],{fs:.8});dim([-9.6,z0],[-9.6,z1],{fs:.8});dim([49.7,z0],[49.7,z1],{fs:.8});}
function levelExtras(lv){
 if(lv===0){// projections above (dashed), verandah edge, entrance steps, porch columns
  rect(FR([440,365,811,1235]),null,C2.open,.025,[.45,.25]);rect(FR([811,50,1255,192]),null,C2.open,.025,[.45,.25]);
  rect(FR([1961,30,2644,192]),null,C2.proj,.025,[.45,.25]);const b=FR([1961,30,2644,192]);text('BALCONY ABOVE',(b[0]+b[2])/2,(b[1]+b[3])/2,.6,C2.proj);
  pline([[811,379],[452,379],[452,1223],[608,1223]].map(D),C2.ink,.04);
  for(const r of [[333,851,367,1196],[367,851,405,1196],[405,851,452,1196]])rect(FR(r),'#fff',C2.ink,.03);
  arrow(D([312,1023]),D([448,1023]),.5,C2.ink);line(D([312,1023]),D([440,1023]),C2.ink,.03);
  for(const r of PORCH)rect(r,C2.col,C2.colE,.035);}
 else{const c=FR([1255,780,1927,1439]),cr=roomAt(1,(c[0]+c[2])/2,(c[1]+c[3])/2);if(cr&&cr.out){rect(c,null,C2.open,.03,[.45,.25]);text(`CHAJJA ABOVE (${fi(c[2]-c[0])} X ${fi(c[3]-c[1])})`,(c[0]+c[2])/2,c[1]+.7,.55,C2.open);}
  if(typeof NO_SKYLIGHT==='undefined'){const s=FR([1450,385,1765,745]);rect(s,null,C2.proj,.025,[.45,.25]);text('SKYLIGHT ABOVE',(s[0]+s[2])/2,s[3]-.6,.48,C2.proj);}}}
function house(lv,o){levelExtras(lv);
 for(const f of FURN)if(f.lv===lv&&(o.furn||f.arch||['rail','void','above'].includes(f.k)))furn(f,lv);if(o.furn)for(const f of EXTRA)if(f.lv===lv)extra(f);
 stairs(lv);walls(lv);openings(lv);roomLabels(lv,o.small);if(o.dims){roomDims(lv);chains(lv);}}

// ---------- site
function site(o){const B=SB;
 rect([B[0],-76,B[2],-46],'#d9d9d5');rect([B[0],-80,B[2],-76],'#ece7dc',C2.mut,.02);rect([B[0],-46,B[2],-42.25],'#ece7dc',C2.mut,.02);
 line([B[0],-61],[B[2],-61],'#ffffff',.25,[2.4,1.8]);rect([-44,-46,-30.25,B[3]],'#d9d9d5');rect([-45,-42,-44,B[3]],'#c9c3b6',C2.mut,.02);
 rect([PX0,PZ0,PX1,PZ1],'#e3efd3');
 for(const r of [[E2[0],PZ0,E2[1],ME[0]],[PX0,ME[0],-6.04,ME[1]],[E2[0],-6.3,PX1,0],[E2[0],0,0,PZ1],[0,36.5,PX1,PZ1],[45.5,0,PX1,36.5]])rect(rr(r),'#efe9dd');
 rect([-27.3,34.7,-20.2,46.2],'#dcebc9',C2.mut,.03);
 for(const r of [[811,192,2678,1853],[608,1193,811,1853],[452,379,811,1193],[452,1193,608,1223],[333,851,452,1196]])rect(FR(r),'#fff');
 for(const p of PLANTS)if(p[0]==='site'&&p[5]!==3)circ([p[1],p[3]],Math.max(.35,p[4]*.55),'#c9e2b0',C2.furn,.02);
 for(const [x,z,s] of TRUNKS){circ([x,z],3.6*s,'rgba(120,185,95,.28)',C2.furn,.03,[.5,.3]);circ([x,z],.45*s,C2.furn);}
 hatch(WALL2D.s.map(w=>w.r),C2.wall,C2.hatch,.5);
 const pil=(x,z)=>rect([x-.95,z-.95,x+.95,z+.95],C2.col,C2.colE,.04);pil(PX0-.4,ME[0]-.95);pil(PX0-.4,ME[1]+.95);pil(E2[0]-.95,PZ0-.4);pil(E2[1]+.95,PZ0-.4);
 // gates: two leaves each, swinging into the plot
 const gate=(axis,a,b,c)=>{const w=(b-a)/2,P=(u,v)=>axis==='z'?[c+v,u]:[u,c+v];
  for(const [h,dir] of [[a,1],[b,-1]]){const c0=P(h,0),e1=P(h,w),e2=P(h+dir*w,0);line(c0,e1,C2.ink,.18);const a1=Math.atan2(e1[1]-c0[1],e1[0]-c0[0]),a2=Math.atan2(e2[1]-c0[1],e2[0]-c0[0]);let d=a2-a1;while(d>Math.PI)d-=2*Math.PI;while(d<=-Math.PI)d+=2*Math.PI;path(()=>g.arc(c0[0],c0[1],w,a1,a2,d<0),null,C2.door,.04,[.4,.25]);}};
 gate('z',ME[0],ME[1],PX0-.35);gate('x',E2[0],E2[1],PZ0-.35);
 house(0,{furn:false,dims:false,small:true});
 // labels
 text('ROAD (SOUTH SIDE)',8,-55.5,2.4,C2.mut,{wt:800});text('HELPER LANE (EAST SIDE)',-37.1,-16,1.6,C2.mut,{wt:800,rot:-Math.PI/2});
 text(`MAIN ENTRY · ${fi(ME[1]-ME[0])} MS GATE`,PX0-4.8,(ME[0]+ME[1])/2,.95,C2.txt,{rot:-Math.PI/2,wt:800});
 text(`ENTRY-02 · ${fi(E2[1]-E2[0])} MS GATE`,(E2[0]+E2[1])/2,PZ0-5.2,.95,C2.txt,{wt:800});
 text('FRONT LAWN',22,-24,1.6,'#3d7a2a',{wt:800});text('LAWN',-20.5,-20,1.3,'#3d7a2a',{wt:800});text('LAWN',-15.5,33,1.3,'#3d7a2a',{wt:800});
 text(`NORTH SIDE SPACE ${fi(PZ1-36.5)}`,14,42.6,1.05,C2.mut,{wt:800});text(`BACK SIDE SPACE ${fi(PX1-45.5)}`,48,18,.95,C2.mut,{wt:800,rot:-Math.PI/2});
 text('PAVED WAY',(E2[0]+E2[1])/2,-24,.8,C2.mut,{rot:-Math.PI/2});text('PAVED WAY',-18,(ME[0]+ME[1])/2,.8,C2.mut);
 if(o.dims){dim([PX0,PZ1+3.2],[PX1,PZ1+3.2],{fs:1.3});dim([PX1+3.2,PZ0],[PX1+3.2,PZ1],{fs:1.3});
  dim([PX0,27],[X(608),27],{fs:1});dim([30,PZ0],[30,Z(192)],{fs:1});dim([30,Z(1853)],[30,PZ1],{fs:1});dim([X(2678),10],[PX1,10],{fs:.8});
  dim([PX0-2.2,ME[0]],[PX0-2.2,ME[1]],{fs:.9});dim([E2[0],PZ0-2.2],[E2[1],PZ0-2.2],{fs:.9});
  text(`PLOT ${fi(PX1-PX0)} X ${fi(PZ1-PZ0)} (INSIDE THE COMPOUND WALL)`,(PX0+PX1)/2,PZ1+5.6,1.1,C2.txt,{wt:800});}}

// ---------- sheet: paper, drawing, title block
function north(c,r){circ(c,r,'#fff',C2.ink,.04);pline([[c[0],c[1]+r*.95],[c[0]-r*.42,c[1]-r*.55],[c[0],c[1]-r*.25],[c[0]+r*.42,c[1]-r*.55]],C2.ink,.03,null,true,C2.ink);
 text('N',c[0],c[1]+r*1.45,r*.75,C2.ink,{wt:800});}
function scaleBar(x,z,len,step,h){for(let i=0;i*step<len;i++)rect([x+i*step,z,x+Math.min(len,(i+1)*step),z+h],i%2?'#fff':C2.ink,C2.ink,.025);
 for(const v of [0,len/2,len])text(`${v} FT`,x+v,z+h+h*1.4,h*1.3,C2.ink);}
function titleBlock(s){const site=s==='s',B=bounds(s),sf=site?1.75:1,tb=site?[B[0]+.8,55.2,B[2]-.8,B[3]-.8]:[B[0]+.8,42.4,B[2]-.8,B[3]-.8];
 rect(tb,'#fff',C2.ink,.05);const x=tb[0]+.9*sf,h=tb[3]-tb[1];
 text(TITLE[s],x,tb[1]+h*.27,1.55*sf,C2.ink,{al:'left',wt:800,halo:false});
 text(`${BR.title||''}${BR.name?`  ·  branch: ${BR.name}`:''}`,x,tb[1]+h*.56,.72*sf,C2.mut,{al:'left',halo:false});
 text(site?'Plot, gates and planting as built in the 3D model · north at the bottom, road on the south (top)':'Drawn from the 3D model · feet-inches · north at the bottom, road on the south (top)',x,tb[1]+h*.8,.56*sf,C2.mut,{al:'left',wt:600,halo:false});
 // legend
 const TW=tb[2]-tb[0],lx=tb[0]+TW*.435,ly=tb[1]+h*.3,dx=TW*.108;let i=0;const item=(draw,t)=>{const cx=lx+(i%3)*dx,cz=ly+Math.floor(i/3)*h*.4;draw(cx,cz);text(t,cx+1.5*sf,cz,.5*sf,C2.ink,{al:'left',halo:false,wt:600});i++;};
 item((cx,cz)=>hatch([[cx-.6*sf,cz-.3*sf,cx+1.1*sf,cz+.3*sf]],C2.wall,C2.hatch),'WALL');
 item((cx,cz)=>{rect([cx-.6*sf,cz-.3*sf,cx+1.1*sf,cz+.3*sf],'#fff',C2.win,.025);line([cx-.6*sf,cz],[cx+1.1*sf,cz],C2.win,.025);},'WINDOW');
 item((cx,cz)=>{line([cx-.5*sf,cz+.35*sf],[cx-.5*sf,cz-.55*sf],C2.door,.08);path(()=>g.arc(cx-.5*sf,cz+.35*sf,.9*sf,-Math.PI/2,0),null,C2.door,.025);},'DOOR');
 item((cx,cz)=>{line([cx-.5*sf,cz+.35*sf],[cx-.5*sf,cz-.55*sf],C2.glass,.08,[.18,.1]);path(()=>g.arc(cx-.5*sf,cz+.35*sf,.9*sf,-Math.PI/2,0),null,C2.glass,.025,[.22,.12]);},'GLASS DOOR');
 item((cx,cz)=>line([cx-.6*sf,cz],[cx+1.1*sf,cz],C2.open,.03,[.3,.18]),'OPENING / ABOVE');
 item((cx,cz)=>rect([cx-.5*sf,cz-.4*sf,cx+.3*sf,cz+.4*sf],C2.col,C2.colE,.03),'COLUMN');
 const len=site?20:10,sx=tb[2]-TW*.075-len-2*sf;scaleBar(sx,tb[1]+h*.36,len,site?5:1,.42*sf);north([tb[2]-TW*.045,tb[1]+h*.42],1.35*sf);}
function sheet(s,o){const B=bounds(s);g.setTransform(pr*k,0,0,pr*k,pr*ox,pr*oy);
 rect(B,'#fff',null);g.save();g.beginPath();g.rect(B[0],B[1],B[2]-B[0],B[3]-B[1]);g.clip();
 if(s==='s')site(o);else house(s,o);titleBlock(s);g.restore();rect([B[0]+.35,B[1]+.35,B[2]-.35,B[3]-.35],null,C2.ink,.06);}
function render(cv,s,view,dpr,o){g=cv.getContext('2d');pr=dpr;({k,ox,oy}=view);g.setTransform(1,0,0,1,0,0);g.fillStyle='#e7e3da';g.fillRect(0,0,cv.width,cv.height);sheet(s,o);}
function toCanvas(s,kpx=70,o={furn:true,dims:true}){const B=bounds(s),cv=document.createElement('canvas');cv.width=Math.round((B[2]-B[0])*kpx);cv.height=Math.round((B[3]-B[1])*kpx);
 render(cv,s,{k:kpx,ox:-B[0]*kpx,oy:-B[1]*kpx},1,o);return cv;}

// ---------- viewer UI
const css=document.createElement('style');css.textContent=`
#planBtn{width:100%;margin-top:6px}
#plan2d{position:fixed;inset:0;z-index:40;display:flex;flex-direction:column;background:#e7e3da;color:var(--ink)}
#plan2d[hidden]{display:none}
#plan2d header{display:flex;align-items:center;gap:8px;padding:8px 12px;background:var(--pn);border-bottom:1px solid var(--ln);flex-wrap:wrap}
#plan2d header b{font-size:15px;margin-right:6px}
#plan2d header .seg{margin:0}#plan2d header .seg button{flex:none;padding:5px 12px}
#plan2d header label{display:flex;align-items:center;gap:5px;font-weight:600;font-size:13.5px}
#plan2d .sp{flex:1}
#plC{flex:1;width:100%;min-height:0;display:block;cursor:grab;touch-action:none}
#plC.drag{cursor:grabbing}
#plHelp{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);font-size:12.5px;padding:4px 12px;border-radius:20px;pointer-events:none;max-width:calc(100vw - 24px);text-align:center}
@media (max-width:700px),(max-height:500px){#plan2d header{gap:6px;padding:6px 8px}#plan2d header>b{display:none}#plan2d header .lb{padding:5px 9px;font-size:13px}#plan2d header .seg button{padding:4px 8px;font-size:12.5px}#plan2d header label{font-size:12.5px}}
#plPrint{display:none}
@media print{body>*{display:none!important}body>#plPrint{display:block!important}#plPrint img{width:100%;height:auto}@page{margin:8mm}}`;
document.head.appendChild(css);
const ov=document.createElement('div');ov.id='plan2d';ov.hidden=true;ov.setAttribute('role','dialog');ov.setAttribute('aria-label','2D plans');
ov.innerHTML=`<header><b>2D plans</b><div class="seg" id="plTabs"><button data-s="0">Ground floor</button><button data-s="1">First floor</button><button data-s="s">Site</button></div>
<label><input type="checkbox" id="plF" checked> Furniture</label><label><input type="checkbox" id="plD" checked> Dimensions</label><span class="sp"></span>
<button class="lb" id="plFit">Fit</button><button class="lb" id="plPng">Download PNG</button><button class="lb" id="plPrintB">Print / PDF</button><button class="lb" id="plX">Close</button></header>
<canvas id="plC" aria-label="2D plan drawing"></canvas><div id="plHelp" class="pn">${matchMedia('(pointer:coarse)').matches?'Pinch to zoom · drag to move · double-tap to fit':'Scroll to zoom · drag to move · double-click to fit · P or Esc to close'}</div>`;
document.body.appendChild(ov);
const pp=document.createElement('div');pp.id='plPrint';document.body.appendChild(pp);
const btn=document.createElement('button');btn.id='planBtn';btn.className='lb';btn.textContent='2D plans (P)';$('map').after(btn);
const cv=ov.querySelector('#plC');let cur=0,view=null,raf=0;const opt={furn:true,dims:true};
function fit(){const B=bounds(cur),W=cv.clientWidth,H=cv.clientHeight,kk=Math.min(W/(B[2]-B[0]),H/(B[3]-B[1]))*.97;view={k:kk,ox:(W-(B[2]-B[0])*kk)/2-B[0]*kk,oy:(H-(B[3]-B[1])*kk)/2-B[1]*kk};}
function draw(){raf=0;if(ov.hidden)return;const dpr=Math.min(2,devicePixelRatio||1),W=Math.round(cv.clientWidth*dpr),H=Math.round(cv.clientHeight*dpr);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;}
 if(!view)fit();render(cv,cur,view,dpr,opt);ov.querySelectorAll('#plTabs button').forEach(b=>b.classList.toggle('on',b.dataset.s===String(cur)));}
const req=()=>{if(!raf)raf=requestAnimationFrame(draw);};
function show(s){cur=s;view=null;req();}
function open(s){if(s===undefined){const l=lvOf(P.feet);s=l==='s'?(mode==='walk'?'s':0):l==='st'?(P.feet>F0+5?1:0):l;}ov.hidden=false;for(const c in keys)keys[c]=0;cur=s;view=null;draw();}
function close(){ov.hidden=true;canvas.focus();}
btn.onclick=()=>open();ov.querySelectorAll('#plTabs button').forEach(b=>b.onclick=()=>show(b.dataset.s==='s'?'s':+b.dataset.s));
$('plF').onchange=e=>{opt.furn=e.target.checked;req();};$('plD').onchange=e=>{opt.dims=e.target.checked;req();};
$('plFit').onclick=()=>{view=null;req();};$('plX').onclick=close;
$('plPng').onclick=()=>{const c=toCanvas(cur,80,opt);c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`plan-${BR.name||'house'}-${cur==='s'?'site':cur?'first-floor':'ground-floor'}.png`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);});};
$('plPrintB').onclick=()=>{pp.innerHTML='';const im=new Image();im.alt=TITLE[cur];im.src=toCanvas(cur,42,opt).toDataURL('image/png');pp.appendChild(im);im.onload=()=>{try{print();}catch(e){toast('Printing is blocked here: use Download PNG');}};};
addEventListener('resize',()=>{if(!ov.hidden){view=null;req();}});
cv.addEventListener('wheel',e=>{e.preventDefault();if(!view)return;const r=cv.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top,f=Math.exp(-e.deltaY*.0015);
 const nk=Math.min(400,Math.max(2,view.k*f)),q=nk/view.k;view={k:nk,ox:mx-(mx-view.ox)*q,oy:my-(my-view.oy)*q};req();},{passive:false});
// drag to move with one finger or the mouse; pinch with two fingers to zoom
let pd=null;const pts=new Map();let pinch=null;
const mid=()=>{const p=[...pts.values()],r=cv.getBoundingClientRect();return {x:(p[0].x+p[1].x)/2-r.left,y:(p[0].y+p[1].y)/2-r.top,d:Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)};};
cv.addEventListener('pointerdown',e=>{pts.set(e.pointerId,{x:e.clientX,y:e.clientY});cv.setPointerCapture(e.pointerId);cv.classList.add('drag');
 if(pts.size===2){pd=null;pinch={...mid(),k:view.k,ox:view.ox,oy:view.oy};}else if(pts.size===1)pd={x:e.clientX,y:e.clientY,ox:view.ox,oy:view.oy};});
cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(pinch&&pts.size===2){const m=mid(),nk=Math.min(400,Math.max(2,pinch.k*m.d/pinch.d)),q=nk/pinch.k;view={k:nk,ox:m.x-(pinch.x-pinch.ox)*q,oy:m.y-(pinch.y-pinch.oy)*q};req();}
 else if(pd){view={...view,ox:pd.ox+e.clientX-pd.x,oy:pd.oy+e.clientY-pd.y};req();}});
const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch=null;if(!pts.size){pd=null;cv.classList.remove('drag');}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('dblclick',()=>{view=null;req();});
addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
 if(!ov.hidden){if(e.code==='Escape'||e.code==='KeyP')close();else if(e.code==='Digit1')show(0);else if(e.code==='Digit2')show(1);else if(e.code==='Digit3')show('s');e.stopPropagation();return;}
 if(e.code==='KeyP'){open();e.stopPropagation();}},true);
return {open,close,show,toCanvas,png:(s,kpx,o)=>toCanvas(s,kpx,o||{furn:true,dims:true}).toDataURL('image/png')};})();
window.__plan=PLAN;
