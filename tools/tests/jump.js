(function(){const N=__nav,P=N.P,k=N.keys;const log=[];
// stand on the north drive facing the verandah planter/plinth edge and jump onto the verandah from the side
N.place(-1.5,1.5,0,-1.5,8);let i;for(i=0;i<60;i++){k.KeyW=1;N.step(0.033);}log.push('walk into plinth: z='+P.z.toFixed(2)+' feet='+P.feet.toFixed(2));
k.Space=1;for(i=0;i<40;i++){N.step(0.033);if(i==2)k.Space=0;}k.KeyW=0;for(i=0;i<30;i++)N.step(0.033);log.push('after jump: z='+P.z.toFixed(2)+' feet='+P.feet.toFixed(2));
// compound wall hop
N.place(-34,-5,0,0,-5);k.KeyW=1;for(i=0;i<30;i++)N.step(0.033);log.push('at wall x='+P.x.toFixed(2));k.Space=1;for(i=0;i<40;i++){N.step(0.033);if(i==2)k.Space=0;}k.KeyW=0;for(i=0;i<30;i++)N.step(0.033);log.push('after hop x='+P.x.toFixed(2)+' feet='+P.feet.toFixed(2));
window.__log=log;})()
