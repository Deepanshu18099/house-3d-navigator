(function(){const N=__nav,$=id=>document.getElementById(id);$('lab').hidden=false;if(!$('labOn').checked)$('labOn').click();
const set=(id,v,ev)=>{const e=$(id);e.value=v;e.dispatchEvent(new Event(ev||'change'));};set('tHour',10,'input');set('tMon',11);set('tSky','clear');
__curtains(.85);const S=45.5,X=p=>(p-608)/S,Z=p=>(p-192)/S;N.place(X(1370),Z(620),12,X(1600),Z(225),.15);})()
