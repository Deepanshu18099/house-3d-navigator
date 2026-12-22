(function(){const N=__nav,$=id=>document.getElementById(id);$('lab').hidden=false;if(!$('labOn').checked)$('labOn').click();
const set=(id,v,ev)=>{const e=$(id);e.value=v;e.dispatchEvent(new Event(ev||'change'));};
set('tHour',12,'input');set('tMon',11);set('tSky','clear');set('pW','36');
const S=45.5,X=p=>(p-608)/S,Z=p=>(p-192)/S;N.place(X(1560),Z(1330),1.5,X(1640),Z(560),-.28);
window.__log=[document.getElementById('sunTxt').textContent];})()
