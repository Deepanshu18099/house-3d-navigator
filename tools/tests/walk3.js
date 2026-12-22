(function(){const N=__nav,P=N.P,k=N.keys;const log=[];
function go(tx,tz,max){for(let i=0;i<max;i++){const d=Math.hypot(tx-P.x,tz-P.z);if(d<0.6)return true;P.yaw=Math.atan2(-(tx-P.x),-(tz-P.z));k.KeyW=1;N.step(0.033);}k.KeyW=0;return false;}
N.place(-22,-48,0,14,8);
for(const w of [[-7.7,-45],[-7.7,-30],[-7.7,-8],[-3,-3]]){const ok=go(w[0],w[1],900);log.push('E2 '+w+' '+ok+' '+P.x.toFixed(1)+','+P.z.toFixed(1));}
N.place(-37,15.8,0,0,15.8);
for(const w of [[-36,15.8],[-20,15.8],[-8,18],[-2,18.3]]){const ok=go(w[0],w[1],900);log.push('ME '+w+' '+ok+' '+P.x.toFixed(1)+','+P.z.toFixed(1)+' f'+P.feet.toFixed(2));}
window.__log=log;})()
