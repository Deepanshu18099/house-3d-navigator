(function(){const N=__nav,P=N.P,k=N.keys;const S=45.5,X=p=>(p-608)/S,Z=p=>(p-192)/S;N.place(X(1370),Z(640),1.5,X(1370),Z(300));
const log=[];function go(tx,tz,max){for(let i=0;i<max;i++){const d=Math.hypot(tx-P.x,tz-P.z);if(d<0.6)return true;P.yaw=Math.atan2(-(tx-P.x),-(tz-P.z));k.KeyW=1;N.step(0.033);}k.KeyW=0;return false;}
const way=[[X(1370),Z(560)],[X(1370),Z(300)],[X(1600),Z(300)],[X(1846),Z(300)],[X(1846),Z(600)],[X(1846),Z(830)],[X(1700),Z(950)],[X(1880),Z(930)],[X(2050),Z(930)],[X(2050),Z(700)]];
for(const w of way){const ok=go(w[0],w[1],900);log.push([w.map(v=>v.toFixed(1)).join(','),ok,P.x.toFixed(1),P.z.toFixed(1),P.feet.toFixed(2)].join(' '));}
k.KeyW=0;window.__log=log;})()
