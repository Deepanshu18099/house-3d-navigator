(function(){const N=__nav,P=N.P,k=N.keys;const S=45.5,X=p=>(p-608)/S,Z=p=>(p-192)/S;const log=[];
function go(tx,tz,max){for(let i=0;i<max;i++){const d=Math.hypot(tx-P.x,tz-P.z);if(d<0.6)return true;P.yaw=Math.atan2(-(tx-P.x),-(tz-P.z));k.KeyW=1;N.step(0.033);}k.KeyW=0;return false;}
N.place(X(1846),Z(830),1.5,X(1846),Z(300));
for(const w of [[X(1846),Z(760)],[X(1846),Z(300)],[X(1600),Z(300)],[X(1370),Z(300)],[X(1370),Z(560)],[X(1370),Z(700)],[X(1370),Z(820)],[X(1600),Z(1000)]]){const ok=go(w[0],w[1],900);log.push('UP '+ok+' '+P.x.toFixed(1)+','+P.z.toFixed(1)+' f'+P.feet.toFixed(2));}
N.place(X(1600),Z(650),1.5);for(const w of [[X(1370),Z(650)],[X(1150),Z(650)],[X(1000),Z(500)]]){const ok=go(w[0],w[1],900);log.push('KIT '+ok+' '+P.x.toFixed(1)+','+P.z.toFixed(1)+' f'+P.feet.toFixed(2));}
window.__log=log;})()
