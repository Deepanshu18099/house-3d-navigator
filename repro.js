(function(){document.getElementById('lab').hidden=false;document.getElementById('labOn').click();
const h=document.getElementById('tHour');h.value=13.25;h.dispatchEvent(new Event('input'));
const w=document.getElementById('pW');w.value='12';w.dispatchEvent(new Event('change'));
[...document.querySelectorAll('.swb')].find(b=>b.textContent.startsWith('Lounge')).click();
__nav.place(17.2,24.5,1.5,25,8,0.3);})()
