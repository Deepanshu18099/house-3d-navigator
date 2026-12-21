// ---------- start
const hot=window.claude?.hot;hot?.snapshot?.(()=>({x:P.x,z:P.z,feet:P.feet,yaw:P.yaw,pitch:P.pitch,mode,started:startedFlag}));
let startedFlag=false;
function boot(d){d=d||{};if(d.started){Object.assign(P,{x:d.x,z:d.z,feet:d.feet,yaw:d.yaw,pitch:d.pitch,camY:d.feet+EYE});startedFlag=true;if(d.mode==='drone')setMode('drone');}
 else{place(-14,-57,0,14,4);$('start').style.display='grid';}
 $('jump').onpointerdown=e=>{e.preventDefault();jumpReq=true;};
 $('go').onclick=()=>{$('start').style.display='none';startedFlag=true;canvas.focus();};
 $('load').style.display='none';updCard();loop();window.__ready=true;}
window.__nav={P,keys,DOORS,place,setMode,setCut,PRESETS,step,camera,renderer,scene,floorAt,canBe};
hot?.ready?hot.ready(boot):boot(hot?.data);
}
