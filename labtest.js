(function(){const N=__nav;document.getElementById('lab').hidden=false;document.getElementById('labOn').click();
const h=document.getElementById('tHour');h.value=11;h.dispatchEvent(new Event('input'));
const S=45.5,X=p=>(p-608)/S,Z=p=>(p-192)/S;N.place(X(2050),Z(700),1.5,X(2400),Z(300));})()
