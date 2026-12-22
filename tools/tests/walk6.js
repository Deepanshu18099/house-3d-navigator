(function(){const N=__nav,P=N.P,k=N.keys;const S=45.5,X=p=>(p-608)/S,Z=p=>(p-192)/S;const log=[];
function go(tx,tz,max){for(let i=0;i<max;i++){const d=Math.hypot(tx-P.x,tz-P.z);if(d<0.6)return true;P.yaw=Math.atan2(-(tx-P.x),-(tz-P.z));k.KeyW=1;N.step(0.033);}k.KeyW=0;return false;}
N.place(X(1560),Z(1250),1.5);for(const w of [[X(1350),Z(1350)],[X(1350),Z(1500)],[X(1450),Z(1520)],[X(1500),Z(1650)]]){const ok=go(w[0],w[1],900);log.push('WC '+ok+' '+P.x.toFixed(1)+','+P.z.toFixed(1));}
N.place(X(1150),Z(1500),1.5);const ok=go(X(1320),Z(1510),300);log.push('from guest room blocked: '+(!ok)+' x='+P.x.toFixed(2));
window.__log=log;})()
