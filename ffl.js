(async function(){const N=__nav,L=window.__log=[];const S=45.5,X=p=>(p-608)/S,Z=p=>(p-192)/S;
 const go=async(tx,tz,n)=>{for(let i=0;i<n;i++){const P=N.P;const dx=tx-P.x,dz=tz-P.z,d=Math.hypot(dx,dz);if(d<.4)break;P.yaw=Math.atan2(-dx,-dz);N.keys.KeyW=1;N.step(1/30);}N.keys.KeyW=0;};
 N.place(X(1700),Z(1180),12,X(2100),Z(1180));await go(X(2080),Z(1180),300);L.push('across old wall line at z1180 -> x '+N.P.x.toFixed(1)+' (lobby from '+X(1961).toFixed(1)+')');
 N.place(X(1700),Z(1380),12,X(2100),Z(1380));await go(X(2080),Z(1380),300);L.push('bedroom side still walled -> x '+N.P.x.toFixed(1)+' (wall at '+X(1927).toFixed(1)+')');
})()
