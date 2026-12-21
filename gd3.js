(function(){const N=__nav,P=N.P,k=N.keys;const S=45.5,X=p=>(p-608)/S,Z=p=>(p-192)/S;const log=[];
N.place(X(2050),Z(880),1.5,X(2050),Z(700));N.step(.03);
window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyF'}));for(let i=0;i<60;i++)N.step(.033);
for(let i=0;i<300;i++){P.yaw=Math.atan2(0,1);k.KeyW=1;N.step(.033);if(i%60===0)log.push('z '+P.z.toFixed(2)+' x '+P.x.toFixed(2));}k.KeyW=0;
log.push('final z '+P.z.toFixed(2)+' (door line at '+Z(798).toFixed(2)+')');window.__log=log;})()
