(async function(){const N=__nav,L=window.__log=[];const S=45.5,X=p=>(p-608)/S,Z=p=>(p-192)/S;
 const go=async(tx,tz,n)=>{for(let i=0;i<n;i++){const P=N.P;const dx=tx-P.x,dz=tz-P.z,d=Math.hypot(dx,dz);if(d<.4)break;P.yaw=Math.atan2(-dx,-dz);N.keys.KeyW=1;N.step(1/30);}N.keys.KeyW=0;};
 // stairs top -> along the south walkway to the lobby
 N.place(X(1370),Z(620),12,X(1370),Z(850));await go(X(1370),Z(850),200);await go(X(1940),Z(850),300);await go(X(2050),Z(1000),200);L.push('to lobby: '+N.P.x.toFixed(1)+','+N.P.z.toFixed(1)+' feet '+N.P.feet.toFixed(1)+' (lobby x>'+X(1961).toFixed(1)+')');
 // east walkway to the terrace door
 N.place(X(1370),Z(850),12,X(1370),Z(1330));await go(X(1370),Z(1330),300);await go(X(1100),Z(1330),300);L.push('to terrace: '+N.P.x.toFixed(1)+','+N.P.z.toFixed(1)+' feet '+N.P.feet.toFixed(1));
 // rail stops you at the opening
 N.place(X(1700),Z(850),12,X(1700),Z(1200));await go(X(1700),Z(1200),200);L.push('south rail: z '+N.P.z.toFixed(2)+' edge '+Z(920).toFixed(2)+' feet '+N.P.feet.toFixed(1));
 N.place(X(2050),Z(1100),12,X(1700),Z(1100));await go(X(1700),Z(1100),200);L.push('lobby rail: x '+N.P.x.toFixed(2)+' edge '+X(1927).toFixed(2)+' feet '+N.P.feet.toFixed(1));
})()
