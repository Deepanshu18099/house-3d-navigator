(function(){const N=__nav,P=N.P,k=N.keys;const S=45.5,X=p=>(p-608)/S,Z=p=>(p-192)/S;const log=[];
N.place(X(2050),Z(880),1.5);N.step(.03);
const man=N.DOORS.filter(d=>d.manual);log.push('manual doors '+man.length);
const near=man.map(d=>[Math.hypot(P.x-d.x,P.z-d.z).toFixed(1),d.x.toFixed(1),d.z.toFixed(1),d.y]).sort((a,b)=>a[0]-b[0]).slice(0,3);log.push(JSON.stringify(near));
window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyF'}));for(let i=0;i<60;i++)N.step(.033);
const d=man.sort((a,b)=>Math.hypot(P.x-a.x,P.z-a.z)-Math.hypot(P.x-b.x,P.z-b.z))[0];log.push('state '+d.state+' t '+d.t.toFixed(3));
log.push('canBe at doorway: '+N.canBe(X(2041),Z(798),1.5));
window.__log=log;})()
