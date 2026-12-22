(async function(){const N=__nav,L=window.__log=[];const S=45.5,X=p=>(p-608)/S,Z=p=>(p-192)/S;
 const go=async(tx,tz,n)=>{for(let i=0;i<n;i++){const P=N.P;const dx=tx-P.x,dz=tz-P.z,d=Math.hypot(dx,dz);if(d<.4)break;P.yaw=Math.atan2(-dx,-dz);N.keys.KeyW=1;N.step(1/30);}N.keys.KeyW=0;};
 N.place(X(1363),Z(1300),1.5,X(1363),Z(1600));await go(X(1363),Z(1380),100);for(let i=0;i<40;i++)N.step(1/30);await go(X(1363),Z(1650),200);L.push('into washroom z '+N.P.z.toFixed(1)+' (washroom from '+Z(1456).toFixed(1)+')');})()
