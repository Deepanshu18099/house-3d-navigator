(function(){const N=__nav,P=N.P,k=N.keys;const S=45.5,X=p=>(p-608)/S,Z=p=>(p-192)/S;const log=[];
function go(tx,tz,max){for(let i=0;i<max;i++){const d=Math.hypot(tx-P.x,tz-P.z);if(d<0.6)return true;P.yaw=Math.atan2(-(tx-P.x),-(tz-P.z));k.KeyW=1;N.step(0.033);}k.KeyW=0;return false;}
// walk from the lobby into the master bedroom with the wooden door open, then close it and try again
N.place(X(2050),Z(1000),1.5);log.push('open: '+go(X(2050),Z(700),400));
N.place(X(2050),Z(1000),1.5);N.step(.03);const f=()=>window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyF'}));
go(X(2050),Z(880),200);f();for(let i=0;i<60;i++)N.step(.033);log.push('closed: '+go(X(2050),Z(700),300)+' z='+P.z.toFixed(2));f();for(let i=0;i<60;i++)N.step(.033);log.push('reopened: '+go(X(2050),Z(700),300));
window.__log=log;})()
