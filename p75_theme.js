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
 oak:{n:'Light oak',sw:'#c29a6b',map:()=>tOak,r:.42},
 white:{n:'White marble',sw:'#ebe7de',map:()=>graniteTex('#ebe7de',['#d6d0c4','#f8f6f1','#c7bfb0','#e1dbd0']),r:.2},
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
  +'#chkRow .ws{display:grid;grid-template-columns:repeat(8,1fr);gap:5px;margin-top:4px}#chkRow button{height:22px;border-radius:7px;border:1px solid var(--ln);cursor:pointer;padding:0;background:var(--a)}'
  +'#chkRow button[data-c="black"],#chkRow button[data-c="offblack"],#chkRow button[data-c="brown"],#chkRow button[data-c="cream"],#chkRow button[data-c="white"]{background:radial-gradient(circle at 30% 40%,rgba(255,255,255,.35) 0 1.5px,transparent 2px),radial-gradient(circle at 70% 65%,rgba(0,0,0,.35) 0 1.5px,transparent 2px),var(--a)}'
  +'#chkRow button[data-c="wood"]{background:repeating-linear-gradient(100deg,#8a5a38 0 4px,#7a4c2e 4px 7px)}#chkRow button[data-c="oak"]{background:repeating-linear-gradient(100deg,#c29a6b 0 4px,#ad855a 4px 7px)}#chkRow button[data-c="metal"]{background:linear-gradient(160deg,#4a4c50,#1f2023)}'
  +'#chkRow button[aria-pressed="true"]{outline:2px solid var(--ac,#8a5532);outline-offset:1px}';document.head.appendChild(css);
 row.querySelectorAll('button').forEach(b=>b.onclick=()=>applyChk(b.dataset.c));
 let saved='black';try{saved=localStorage.getItem('house-chaukhat')||'black';}catch(e){}applyChk(saved);}
window.__chk=applyChk;

// ---------- door, window-frame and window-type switches (same look as the chaukhat row), on every branch
const SWCSS=document.createElement('style');SWCSS.textContent='.swr{margin-top:6px}.swr .wl{display:flex;justify-content:space-between;font-size:12.5px;font-weight:600}.swr output{font-weight:500;opacity:.8}'
 +'.swr .ws{display:grid;grid-template-columns:repeat(6,1fr);gap:5px;margin-top:4px}.swr .ws button{height:22px;border-radius:7px;border:1px solid var(--ln);cursor:pointer;padding:0;background:var(--a)}'
 +'.swr .ws button[aria-pressed="true"],.swr .wt button[aria-pressed="true"]{outline:2px solid var(--ac,#8a5532);outline-offset:1px}'
 +'.swr .wt{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:4px}.swr .wt button{height:26px;border-radius:7px;border:1px solid var(--ln);cursor:pointer;background:transparent;color:inherit;font:inherit;font-size:12px}'
 +'.swr .wh{font-size:11.5px;opacity:.75;margin-top:3px}';document.head.appendChild(SWCSS);
const woodSw=(a,b)=>`repeating-linear-gradient(100deg,${a} 0 4px,${b} 4px 7px)`;
function swRow(id,label,opts,pick,after){const row=document.createElement('div');row.id=id;row.className='swr';
 row.innerHTML=`<div class="wl"><span>${label}</span><output></output></div><div class="ws">`+Object.entries(opts).map(([k,c])=>
  `<button data-c="${k}" aria-label="${c.n}" title="${c.n}" style="--a:${c.bg||c.sw}"></button>`).join('')+'</div>';
 after.after(row);row.querySelectorAll('button').forEach(b=>b.onclick=()=>pick(b.dataset.c));return row;}
function swMark(row,opts,id){row.querySelectorAll('.ws button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.c===id)));row.querySelector('output').textContent=opts[id].n;}
const swGet=(k,d,opts)=>{try{const v=localStorage.getItem(k);return opts[v]?v:d;}catch(e){return d;}},swSet=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
// doors: every door shutter (the main door too)
const DCOL={walnut:{n:'Walnut',map:()=>tWoodP,r:.55,bg:woodSw('#6a3e26','#55301c')},teak:{n:'Teak',map:()=>tWood,r:.5,bg:woodSw('#8a5a38','#7a4c2e')},
 oak:{n:'Light oak',map:()=>tOak,r:.5,bg:woodSw('#c29a6b','#ad855a')},white:{n:'White',sw:'#f2efe8',r:.35},grey:{n:'Grey',sw:'#7c7f83',r:.45},black:{n:'Black',sw:'#1f2023',r:.4}};
const doorRow=swRow('doorRow','Doors',DCOL,applyDoor,$('chkRow'));
function applyDoor(id){if(!DCOL[id])id='walnut';const d=DCOL[id];doorMat.map=d.map?d.map():null;doorMat.color.set(d.map?0xffffff:d.sw);doorMat.roughness=d.r;doorMat.needsUpdate=true;
 swSet('house-doors',id);if(typeof PRB!=='undefined')PRB.dirty=true;swMark(doorRow,DCOL,id);}
applyDoor(swGet('house-doors','walnut',DCOL));
// window frames: windows, ventilators, the tall stair windows and glass-door frames
const WCOL={black:{n:'Black',sw:'#1d1e20',r:.4,m:.6},white:{n:'White',sw:'#f3f2ee',r:.35,m:0},grey:{n:'Grey',sw:'#6e7175',r:.4,m:.45},
 bronze:{n:'Bronze',sw:'#4a3628',r:.38,m:.55},silver:{n:'Silver',sw:'#b9bcbf',r:.28,m:.85},wood:{n:'Wood',map:()=>tWood,r:.45,m:0,bg:woodSw('#8a5a38','#7a4c2e')}};
const winRow=swRow('winRow','Window frames',WCOL,applyWin,doorRow);
function applyWin(id){if(!WCOL[id])id='black';const c=WCOL[id];
 for(const M of [MAT.winf,winFrameMat]){M.map=c.map?c.map():null;M.color.set(c.map?0xffffff:c.sw);M.roughness=c.r;M.metalness=c.m;M.needsUpdate=true;}
 swSet('house-winframe',id);if(typeof PRB!=='undefined')PRB.dirty=true;swMark(winRow,WCOL,id);}
applyWin(swGet('house-winframe','black',WCOL));
// window type: classic (opening) or sliding for all windows, and per window with T (the window you look at) or a tap on it
let WT={all:'classic',over:{}};try{const v=JSON.parse(localStorage.getItem('house-wintype')||'null');if(v&&v.all)WT={all:v.all==='slide'?'slide':'classic',over:v.over||{}};}catch(e){}
const wtRow=document.createElement('div');wtRow.id='wtRow';wtRow.className='swr';
wtRow.innerHTML='<div class="wl"><span>Window type</span><output id="wtVal"></output></div><div class="wt"><button data-t="classic">Classic (opening)</button><button data-t="slide">Sliding</button></div><div class="wh">Sets every window. To change one, look at it and press T, or tap it.</div>';
winRow.after(wtRow);wtRow.querySelectorAll('button').forEach(b=>b.onclick=()=>{WT={all:b.dataset.t,over:{}};WINS.forEach(showWin);saveWT();});
const winType=w=>WT.over[w.id]||WT.all;
function showWin(w){const sl=winType(w)==='slide';w.classic.visible=!sl;w.slide.visible=sl;}
function saveWT(){try{localStorage.setItem('house-wintype',JSON.stringify(WT));}catch(e){}if(typeof PRB!=='undefined')PRB.dirty=true;
 const n=WINS.filter(w=>winType(w)==='slide').length,mixed=Object.keys(WT.over).length>0;
 $('wtVal').textContent=n===0?'All classic':n===WINS.length?'All sliding':`${n} sliding, ${WINS.length-n} classic`;
 wtRow.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(!mixed&&b.dataset.t===WT.all)));}
for(const id of Object.keys(WT.over))if(!WINS.some(w=>w.id===id))delete WT.over[id];
WINS.forEach(showWin);saveWT();
const wRay=new THREE.Raycaster(),wHit=new THREE.Vector3();
function pickWin(ndc){camera.updateMatrixWorld();wRay.setFromCamera(ndc,camera);
 const h=wRay.intersectObjects(Object.values(GROUPS).filter(g=>g.visible),true).find(h=>h.object.visible&&!h.object.material?.transparent&&!(h.object.material?.alphaTest>0));
 const lim=Math.min(30,h?h.distance+.3:30);let best=null,bd=lim;
 for(const w of WINS){if(!w.classic.parent.visible)continue;const p=wRay.ray.intersectBox(w.box,wHit);if(p){const d=p.distanceTo(wRay.ray.origin);if(d<=bd){bd=d;best=w;}}}
 return best;}
function flipWin(w){const t=winType(w)==='slide'?'classic':'slide';if(t===WT.all)delete WT.over[w.id];else WT.over[w.id]=t;showWin(w);saveWT();
 toast(t==='slide'?'This window: sliding':'This window: classic (opening)');}
addEventListener('keydown',e=>{if(e.code!=='KeyT'||e.repeat||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
 const w=pickWin(new THREE.Vector2(0,0));if(w)flipWin(w);else toast('Look at a window to switch its type');});
{let td=null;canvas.addEventListener('pointerdown',e=>{td={x:e.clientX,y:e.clientY,t:performance.now()};});
 canvas.addEventListener('pointerup',e=>{if(!td)return;const moved=Math.hypot(e.clientX-td.x,e.clientY-td.y),dt=performance.now()-td.t;td=null;if(moved>6||dt>400)return;
  const r=canvas.getBoundingClientRect(),w=pickWin(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1));if(w)flipWin(w);});}
window.__win={WINS,flipWin,pickWin,setAll:t=>{WT={all:t,over:{}};WINS.forEach(showWin);saveWT();},applyWin,applyDoor};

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
 for(const id of ['wallRow','chkRow','doorRow','winRow','wtRow','curRow']){const el=$(id);if(el)det.appendChild(el);}
 $('map').after(det);det.open=!smallScreen();det.addEventListener('toggle',placeLab);}
{const c=$('card');if(smallScreen())c.classList.add('mini');c.addEventListener('click',()=>{if(smallScreen())c.classList.toggle('mini');});}
if(matchMedia('(pointer:coarse)').matches){const tb=document.createElement('div');tb.id='tbar';
 const key=(code,type)=>dispatchEvent(new KeyboardEvent(type,{code,key:code.slice(3).toLowerCase(),bubbles:true}));
 const add=(label,code)=>{const b=document.createElement('button');b.textContent=label;b.setAttribute('aria-label',label);
  b.addEventListener('pointerdown',e=>{e.preventDefault();key(code,'keydown');setTimeout(()=>key(code,'keyup'),80);});tb.appendChild(b);};
 add('Lights','KeyE');add('Window','KeyT');if(DOORS.some(d=>d.manual))add('Door','KeyF');document.body.appendChild(tb);
 setInterval(()=>{tb.style.display=$('jump').style.display==='none'?'none':'flex';},400);}

// ---------- hide / show the toolbar (button on the control box, or H)
{const mb=$('mapbox'),inner=document.createElement('div');inner.className='inner';while(mb.firstChild)inner.appendChild(mb.firstChild);mb.appendChild(inner);
 const hide=document.createElement('button');hide.id='hudHide';hide.textContent='–';hide.title='Hide the toolbar (H)';hide.setAttribute('aria-label','Hide the toolbar');mb.appendChild(hide);
 const show=document.createElement('button');show.id='hudShow';show.className='pn';show.textContent='☰ Show toolbar';show.setAttribute('aria-label','Show the toolbar');document.body.appendChild(show);
 const set=off=>{document.body.classList.toggle('nohud',off);if(!off)placeLab();};
 hide.onclick=()=>set(true);show.onclick=()=>set(false);
 addEventListener('keydown',e=>{if(e.code==='KeyH'&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))set(!document.body.classList.contains('nohud'));});
 window.__hud=set;}
