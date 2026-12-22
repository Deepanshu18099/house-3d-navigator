(async function(){const N=__nav,L=window.__log=[];const S=45.5,X=p=>(p-608)/S,Z=p=>(p-192)/S;
 const go=async(tx,tz,n)=>{for(let i=0;i<n;i++){const P=N.P;const dx=tx-P.x,dz=tz-P.z,d=Math.hypot(dx,dz);if(d<.4)break;P.yaw=Math.atan2(-dx,-dz);N.keys.KeyW=1;N.step(1/30);}N.keys.KeyW=0;};
 // from the top of the short flight (gallery) into the hall, through the arch to the lobby, then back out the east door to the terrace
 N.place(X(1370),Z(620),12,X(1370),Z(900));await go(X(1370),Z(1000),200);L.push('hall '+N.P.x.toFixed(1)+','+N.P.z.toFixed(1)+' feet '+N.P.feet.toFixed(2));
 await go(X(1880),Z(930),200);await go(X(2050),Z(930),200);L.push('lobby '+N.P.x.toFixed(1)+','+N.P.z.toFixed(1)+' feet '+N.P.feet.toFixed(2));
 await go(X(2050),Z(1500),300);L.push('bedroom '+N.P.x.toFixed(1)+','+N.P.z.toFixed(1));
 N.place(X(1500),Z(1330),12,X(1200),Z(1330));await go(X(1330),Z(1330),200);await go(X(1100),Z(1330),300);L.push('terrace '+N.P.x.toFixed(1)+','+N.P.z.toFixed(1)+' feet '+N.P.feet.toFixed(2));
 // the stairwell edge must stop you
 N.place(X(1600),Z(900),12,X(1600),Z(500));await go(X(1600),Z(600),200);L.push('rail stop at z '+N.P.z.toFixed(2)+' (edge '+Z(745).toFixed(2)+') feet '+N.P.feet.toFixed(2));
})()
