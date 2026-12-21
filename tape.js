(function(){const N=__nav,P=N.P;const S=45.5,X=p=>(p-608)/S,Z=p=>(p-192)/S;
N.place(X(1600),Z(1150),1.5,X(1289),Z(1150),0);N.step(0.016);
const fire=()=>window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyM'}));
fire();P.yaw=Math.atan2(-1,0);P.pitch=0;N.step(0.016);fire();const a=document.getElementById('tape').textContent;fire();
// stair width: stand on the hall floor looking across the first flight's treads is hard to aim; measure the lounge depth instead (north beam line to south wall)
N.place(X(1700),Z(1300),1.5,X(1700),Z(1439),0);N.step(0.016);fire();P.yaw=0;N.step(0.016);fire();
window.__log=['lounge west->east wall at eye height: '+a,'lounge south wall -> north: '+document.getElementById('tape').textContent];})()
