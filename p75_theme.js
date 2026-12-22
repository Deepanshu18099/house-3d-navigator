// ---------- wall colour switch (controls): recolours every painted wall live, on every branch
const THEMES={
 plain:{n:'Plain',rooms:{base:'eee8de'},acc:{}},
 terracotta:{n:'Terracotta & sand',rooms:{base:'efe4d2',lounge:'e6d3b6',foyer:'eadbc2',passage:'eadbc2',puja:'efc36a',drawing:'e8cdb4',kitchen:'f1e3c6',master:'e2bfa3',bed2:'ead2a2',lobby:'eadbc2',dress:'e6d3b6',atrium:'e6d3b6',ffhall:'e9d8bd',void:'e9d8bd'},
  acc:{lounge:'c26b4a',drawing:'a85a3c',master:'9c4f36',bed2:'c4913b',ffhall:'b8613f'}},
 sage:{n:'Sage & linen',rooms:{base:'ece7dc',lounge:'d5dccb',foyer:'e6e5d8',passage:'e6e5d8',puja:'eedcab',drawing:'cfd8c4',kitchen:'e4ebdc',master:'ccd5c3',bed2:'d8ddcb',lobby:'e6e5d8',dress:'dfe3d4',atrium:'dfe3d4',ffhall:'dfe3d4',void:'dfe3d4'},
  acc:{lounge:'7d9070',drawing:'8a9c7c',master:'66775a',bed2:'9aab8c',ffhall:'8a9c7c'}},
 indigo:{n:'Indigo & ivory',rooms:{base:'f1eee7',lounge:'e2ddd3',foyer:'e9e6de',passage:'e9e6de',puja:'efcf8e',drawing:'c9d6df',kitchen:'dfe8e7',master:'b7c7d4',bed2:'cddcda',lobby:'e9e6de',dress:'e2e4e3',atrium:'e2ddd3',ffhall:'e4e6e6',void:'e4e6e6'},
  acc:{lounge:'4c6a8c',drawing:'3f6f78',master:'34495e',bed2:'5f8a8b',ffhall:'4c6a8c'}}};
let THEME_ID='plain';
function applyTheme(id){const t=THEMES[id]||THEMES.plain;THEME_ID=THEMES[id]?id:'plain';
 for(const [slot,m] of PAINT){const acc=slot.startsWith('acc:'),k=acc?slot.slice(4):slot;m.color.set('#'+((acc&&t.acc[k])||t.rooms[k]||t.rooms.base));}
 try{localStorage.setItem('house-walls',THEME_ID);}catch(e){}
 if(typeof PRB!=='undefined')PRB.dirty=true;
 document.querySelectorAll('#wallRow button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===THEME_ID));const o=$('wallVal');if(o)o.textContent=THEMES[THEME_ID].n;}
{const row=document.createElement('div');row.id='wallRow';
 row.innerHTML='<div class="wl"><span>Wall colours</span><output id="wallVal">Plain</output></div><div class="ws">'+Object.entries(THEMES).map(([id,t])=>{const a='#'+t.rooms.base,b='#'+(t.acc.lounge||t.rooms.base);
  return `<button data-t="${id}" aria-label="${t.n}" title="${t.n}" style="--a:${a};--b:${b}"></button>`;}).join('')+'</div>';
 $('map').after(row);
 const css=document.createElement('style');css.textContent='#wallRow{margin-top:6px}#wallRow .wl{display:flex;justify-content:space-between;font-size:12.5px;font-weight:600}#wallRow output{font-weight:500;opacity:.8}'
  +'#wallRow .ws{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:4px}#wallRow button{height:24px;border-radius:7px;border:1px solid var(--ln);cursor:pointer;padding:0;background:linear-gradient(135deg,var(--a) 0 55%,var(--b) 55% 100%)}'
  +'#wallRow button[aria-pressed="true"]{outline:2px solid var(--ac,#8a5532);outline-offset:1px}';document.head.appendChild(css);
 row.querySelectorAll('button').forEach(b=>b.onclick=()=>applyTheme(b.dataset.t));
 let saved='plain';try{saved=localStorage.getItem('house-walls')||'plain';}catch(e){}applyTheme(saved);}
window.__walls=applyTheme;

// ---------- chaukhat (door frame) switch: one finish for every door frame, on every branch
const graniteTex=(base,sp)=>tex(256,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);noise(g,w,h,5200,sp,.35,.85,1,3);});
const CHK={black:{n:'Black granite',sw:'#18181a',map:()=>graniteTex('#141416',['#2e2e31','#060607','#4a4a4e','#26252a']),r:.22},
 offblack:{n:'Off-black granite',sw:'#3b3936',map:()=>graniteTex('#34322f',['#55504b','#1e1d1b','#6e6760','#46423d']),r:.24},
 brown:{n:'Brown granite',sw:'#4a3329',map:()=>graniteTex('#3e2b23',['#1c1310','#5e4232','#8a6a52','#2a1c16','#6b4b3a']),r:.24},
 cream:{n:'Cream granite',sw:'#e3d5bb',map:()=>graniteTex('#e2d4ba',['#c8b694','#f3eadb','#a8977c','#d8c7a6']),r:.26},
 wood:{n:'Wood',sw:'#8a5a38',map:()=>tWood,r:.42},
 metal:{n:'Metal',sw:'#2b2c2f',map:null,r:.38,m:.65}};
let CHK_ID='black';const CHK_TEX={};
function applyChk(id){const c=CHK[id]||CHK.black;CHK_ID=CHK[id]?id:'black';const M=MAT.chk;
 const t=c.map?(CHK_TEX[CHK_ID]||(CHK_TEX[CHK_ID]=c.map())):null;M.map=t;M.color.set(t?0xffffff:c.sw);M.roughness=c.r;M.metalness=c.m||0;M.needsUpdate=true;
 try{localStorage.setItem('house-chaukhat',CHK_ID);}catch(e){}
 if(typeof PRB!=='undefined')PRB.dirty=true;
 document.querySelectorAll('#chkRow button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===CHK_ID));const o=$('chkVal');if(o)o.textContent=CHK[CHK_ID].n;}
{const row=document.createElement('div');row.id='chkRow';
 row.innerHTML='<div class="wl"><span>Chaukhat (door frames)</span><output id="chkVal">Black granite</output></div><div class="ws">'+Object.entries(CHK).map(([id,c])=>
  `<button data-c="${id}" aria-label="${c.n}" title="${c.n}" style="--a:${c.sw};--b:${c.sw}"></button>`).join('')+'</div>';
 $('wallRow').after(row);
 const css=document.createElement('style');css.textContent='#chkRow{margin-top:6px}#chkRow .wl{display:flex;justify-content:space-between;font-size:12.5px;font-weight:600}#chkRow output{font-weight:500;opacity:.8}'
  +'#chkRow .ws{display:grid;grid-template-columns:repeat(6,1fr);gap:5px;margin-top:4px}#chkRow button{height:22px;border-radius:7px;border:1px solid var(--ln);cursor:pointer;padding:0;background:var(--a)}'
  +'#chkRow button[data-c="black"],#chkRow button[data-c="offblack"],#chkRow button[data-c="brown"],#chkRow button[data-c="cream"]{background:radial-gradient(circle at 30% 40%,rgba(255,255,255,.35) 0 1.5px,transparent 2px),radial-gradient(circle at 70% 65%,rgba(0,0,0,.35) 0 1.5px,transparent 2px),var(--a)}'
  +'#chkRow button[data-c="wood"]{background:repeating-linear-gradient(100deg,#8a5a38 0 4px,#7a4c2e 4px 7px)}#chkRow button[data-c="metal"]{background:linear-gradient(160deg,#4a4c50,#1f2023)}'
  +'#chkRow button[aria-pressed="true"]{outline:2px solid var(--ac,#8a5532);outline-offset:1px}';document.head.appendChild(css);
 row.querySelectorAll('button').forEach(b=>b.onclick=()=>applyChk(b.dataset.c));
 let saved='black';try{saved=localStorage.getItem('house-chaukhat')||'black';}catch(e){}applyChk(saved);}
window.__chk=applyChk;

// ---------- panels for every screen size: the lighting panel can always be closed and never covers the controls;
// small screens get a fold-away options drawer, a compact room card and touch buttons for the keyboard actions
const smallScreen=()=>innerWidth<=700||innerHeight<=500;
function placeLab(){const L=$('lab');if(L.hidden)return;if(smallScreen()){L.style.top=L.style.right=L.style.maxHeight='';return;}
 const mb=$('mapbox').getBoundingClientRect(),room=innerHeight-mb.bottom-80;
 if(room>=360){L.style.top=(mb.bottom+8)+'px';L.style.right='12px';L.style.maxHeight=(room-8)+'px';}
 else{L.style.top='12px';L.style.right=(innerWidth-mb.left+12)+'px';L.style.maxHeight=(innerHeight-100)+'px';}}
function openLab(on){$('lab').hidden=!on;$('mLab').classList.toggle('on',on);$('mLab').setAttribute('aria-expanded',String(on));document.body.classList.toggle('labopen',on);placeLab();}
$('mLab').onclick=()=>openLab($('lab').hidden);$('labX').onclick=()=>openLab(false);
addEventListener('keydown',e=>{if(e.code==='Escape'&&!$('lab').hidden)openLab(false);});
addEventListener('resize',placeLab);if(window.ResizeObserver)new ResizeObserver(placeLab).observe($('mapbox'));
{const det=document.createElement('details');det.id='opts';det.innerHTML='<summary>Colours &amp; options</summary>';
 for(const id of ['wallRow','chkRow','curRow']){const el=$(id);if(el)det.appendChild(el);}
 $('map').after(det);det.open=!smallScreen();det.addEventListener('toggle',placeLab);}
{const c=$('card');if(smallScreen())c.classList.add('mini');c.addEventListener('click',()=>{if(smallScreen())c.classList.toggle('mini');});}
if(matchMedia('(pointer:coarse)').matches){const tb=document.createElement('div');tb.id='tbar';
 const key=(code,type)=>dispatchEvent(new KeyboardEvent(type,{code,key:code.slice(3).toLowerCase(),bubbles:true}));
 const add=(label,code)=>{const b=document.createElement('button');b.textContent=label;b.setAttribute('aria-label',label);
  b.addEventListener('pointerdown',e=>{e.preventDefault();key(code,'keydown');setTimeout(()=>key(code,'keyup'),80);});tb.appendChild(b);};
 add('Lights','KeyE');if(DOORS.some(d=>d.manual))add('Door','KeyF');document.body.appendChild(tb);
 setInterval(()=>{tb.style.display=$('jump').style.display==='none'?'none':'flex';},400);}

// ---------- hide / show the toolbar (button on the control box, or H)
{const mb=$('mapbox'),inner=document.createElement('div');inner.className='inner';while(mb.firstChild)inner.appendChild(mb.firstChild);mb.appendChild(inner);
 const hide=document.createElement('button');hide.id='hudHide';hide.textContent='–';hide.title='Hide the toolbar (H)';hide.setAttribute('aria-label','Hide the toolbar');mb.appendChild(hide);
 const show=document.createElement('button');show.id='hudShow';show.className='pn';show.textContent='☰ Show toolbar';show.setAttribute('aria-label','Show the toolbar');document.body.appendChild(show);
 const set=off=>{document.body.classList.toggle('nohud',off);if(!off)placeLab();};
 hide.onclick=()=>set(true);show.onclick=()=>set(false);
 addEventListener('keydown',e=>{if(e.code==='KeyH'&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))set(!document.body.classList.contains('nohud'));});
 window.__hud=set;}
