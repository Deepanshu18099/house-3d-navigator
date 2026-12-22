(async function(){const N=__nav,L=window.__log=[];const S=45.5,X=p=>(p-608)/S,Z=p=>(p-192)/S;
 const go=async(tx,tz,n)=>{for(let i=0;i<n;i++){const P=N.P;const dx=tx-P.x,dz=tz-P.z,d=Math.hypot(dx,dz);if(d<.4)break;P.yaw=Math.atan2(-dx,-dz);N.keys.KeyW=1;N.step(1/30);}N.keys.KeyW=0;};
 N.place(X(1400),Z(1110),12,X(1800),Z(1110));await go(X(1800),Z(1110),300);L.push('walked across the grille: x '+N.P.x.toFixed(1)+' feet '+N.P.feet.toFixed(2));
 N.place(X(1370),Z(620),12,X(1370),Z(850));await go(X(1370),Z(850),200);await go(X(1940),Z(1000),300);await go(X(2050),Z(1000),200);L.push('to lobby '+N.P.x.toFixed(1)+' feet '+N.P.feet.toFixed(1));
})()
