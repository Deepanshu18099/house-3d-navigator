// ---------- rooms (plan pixel rects) — smallest first for lookup
const ROOMS=[
 {id:'puja',lv:0,r:[[828,1011,1033,1193]],n:'Puja',sz:`4'-0" × 4'-6"`,d:[`Open to the passage along its full 4'-0" side (no wall stub)`,'Marble mandir with a lit niche','A 5\'-6" (168 cm) woman sits cross-legged on a mat facing the mandir, for scale']},
 {id:'wash1',lv:0,r:[[1289,1456,1608,1819]],n:'Common washroom',sz:`7'-0" × 8'-0"`,fl:'tileF',wm:'tileW',d:[`3'-0" door from the lounge, 9" off the TV wall`,`2'-0" ventilator (north)`,'WC, vanity basin, open shower (no glass screen)','Now a plain rectangle: it takes in the old almirah alcove of the drawing room']},
 {id:'wash2',lv:0,r:[[1629,1456,1944,1819]],n:'Washroom (bedroom)',sz:`7'-0" × 8'-0"`,fl:'tileF',wm:'tileW',d:[`2'-6" door from the bedroom`,`2'-0" ventilator (north)`,'WC, vanity basin, shower']},
 {id:'mwash',lv:0,r:[[2370,895,2644,1274],[2160,1113,2370,1274]],n:'Master washroom',sz:`8'-4½" × 6'-0" + 4'-7½" × 3'-6"`,fl:'tileF',wm:'tileW',d:[`2'-6" door from the dress`,`3'-0" ventilator (west)`,'Shower with glass screen; WC and basin in the alcove']},
 {id:'dress',lv:0,r:[[2160,784,2353,1096]],n:'Dress',sz:`4'-3" × 6'-10½"`,fl:'woodF',d:['Open to the master bedroom','Dressing table with lit mirror, drawers and stool on the north wall, in place of the wardrobe',`2'-6" door to the washroom, right beside the dressing table`]},
 {id:'lobby',lv:0,r:[[1961,812,2140,1274]],n:'Lobby',sz:`4'-0" wide`,d:[`5'-0" opening from the lounge`,`3'-6" doors to the master bedroom and bedroom`]},
 {id:'passage',lv:0,r:[[1050,994,1255,1193]],n:'Passage',sz:`4'-6" wide`,d:['From the foyer to the drawing room','Open to the lounge behind the wooden TV partition',`3'-6" door to the drawing room, puja on the side`]},
 {id:'foyer',lv:0,r:[[845,812,1255,994]],n:'Foyer',sz:`9'-0" × 4'-0"`,d:[`4'-0" main double door from the verandah`,'Opens straight into the lounge: full height, no chaukhat','Leads to the puja and drawing room','Kept clear (no console)']},
 {id:'kitchen',lv:0,r:[[845,225,1255,796]],n:'Kitchen',sz:`12'-6" × 9'-0"`,fl:'tileK',d:[`U-shaped 2'-0" counter: along the east and south walls and on along the stair-hall wall up to the opening`,'Double-door fridge (2\'-0" × 2\'-4", 5\'-9" tall) in the north-east corner with 3" clear on each side, sink beside it under the 4\'-2" east window','Hob and chimney on the south wall beside the 2\'-6" window','Upper cabinets on the rest of the walls, and a loft cabinet over the fridge','A 5\'-6" (168 cm) woman stands at the hob for scale',`6'-1½" open link to the stair hall`]},
 {id:'drawing',lv:0,r:[[641,1228,1255,1819]],n:'Drawing / guest room',sz:`13'-0" × 13'-6"`,curt:1,d:[`Single guest bed 3'-0" × 6'-3" against the west wall, side table (no lamp)`,`5'-6" window (east), 5'-6" window (north)`,`3'-6" doors from the verandah and passage`,`Wardrobe 2'-0" × 5'-1½" in the north-east corner`,'Straight west wall (the old alcove now belongs to the washroom)','Sofa under the north window facing the TV unit, centre table, armchair by the verandah door']},
 {id:'atrium',lv:0,r:[[1289,225,1927,780]],n:'Stair hall (double height)',sz:`14'-0" × 12'-1½"`,d:['Branch mirror-stairs: the U-stair is reversed','Starts at the lounge line on the west side with the long flight (21 risers of 6")','Arrives over the short flight on the kitchen (east) side, onto a first-floor gallery that opens into the first-floor hall','Kitchen opening stays fully open','Solid roof (no skylight); the two tall south windows have roller curtains that come down from the top','Under-stair unit: tall louvered wardrobe, drawers, washer bay, open shelves, sloped cupboards']},
 {id:'lounge',lv:0,r:[[1289,780,1927,1439]],n:'Lounge',sz:`14'-6" × 14'-0"`,d:[`Jangla in the middle of the ceiling: a 5'-0" × 5'-0" opening with iron rods, to the first-floor hall`,'Marked Dining/Lounge on the drawing','TV wall in wood from the display column to the washroom-door corner; the TV sits towards the washroom with a small part on the shorter wooden extension, with a floating shelf and low console','L-shaped sofa, coffee table','Open to the foyer and passage up to the ceiling (wall removed, no chaukhat)',`5'-0" arch to the lobby`,`3'-0" door to the common washroom, 9" off the TV wall`,'A 5\'-6" (168 cm) woman sits on the sofa, for scale']},
 {id:'master',lv:0,r:[[1961,225,2644,784]],n:'Master bedroom',sz:`12'-3" × 15'-0"`,fl:'woodF',curt:1,d:['Bed faces east: head on the west wall, TV on the east wall in front of it',`3'-0" window (west) beside the wardrobe, 3'-10" window (south)`,`Wardrobe 6'-0" × 2'-0"`,'Open to the dress and washroom']},
 {id:'bed2',lv:0,r:[[1961,1308,2644,1819]],n:'Bedroom',sz:`11'-3" × 15'-0"`,fl:'woodF',curt:1,d:[`5'-9" window (west), 4'-0" window (north, over the desk)`,`Wardrobe 2'-0" × 5'-1½" (3 doors)`,'Attached washroom, study desk']},
 {id:'verandah',lv:0,r:[[452,379,811,1193],[452,1193,608,1223]],n:'Verandah',sz:`18'-0" × 8'-0"`,fl:'granG',wm:'clad',out:1,d:['Entry steps on the east side, from the main entry way','Porch roof on three columns',`4'-0" main double door, 3'-6" door to the drawing room`]},
 // first floor
 {id:'balcony',lv:1,r:[[1961,30,2644,192]],n:'Balcony',sz:`15'-0" × 3'-6"`,fl:'oak',wm:'clad',out:1,d:['Cantilever off the master bedroom','Grey frame and black railing, as in the exterior render']},
 {id:'void',lv:1,r:[[1289,225,1927,780]],n:'Stairwell',sz:'',d:['Opens straight into the first-floor hall (no cabin wall, no door)','Glass balustrade along the edge of the well','Solid roof above (no skylight)']},
 {id:'ffhall',lv:1,r:[[1289,780,1927,1439],[1927,812,1961,1274]],n:'First-floor hall',sz:`14'-6" × 14'-0"`,d:['Closed hall over the lounge, the same size','The stairs arrive straight into it',`Jangla in the centre of the floor: 5'-0" × 5'-0" opening with 5 iron rods (one direction), for light and air to the lounge below`,'No wall to the bedroom lobby: hall and lobby are one space',`3'-6" door out to the open terrace (east)`,`6'-0" window to the pergola (east), 5'-0" window (north)`]},
 {id:'terrace',lv:1,r:[[1255,1439,1608,1853],[811,50,1255,1193],[608,1193,1255,1853],[440,365,811,1235]],n:'Open terrace',sz:'',fl:'terr',wm:'clad',out:1,d:['Open over the hall washroom, kitchen, foyer, puja, drawing room and verandah',`Reached through the 3'-6" door in the east wall of the first-floor hall`,'Joins the roof terrace over the kitchen, foyer, puja, drawing room and verandah','Doors from the stair cabin and to the bedroom lobby','Parapet with black railing, pergola sit-out']},
];
for(const id of ['wash2','mwash','dress','lobby','bed2','master']){const r=ROOMS.find(q=>q.id===id);ROOMS.splice(ROOMS.findIndex(q=>q.id==='terrace'),0,{...r,id:'ff_'+id,lv:1,d:['Same layout as the ground floor',...r.d]});}
{const r=ROOMS.find(q=>q.id==='ff_lobby');if(r)r.d=['Open to the first-floor hall: no wall between them',`3'-6" doors to the master bedroom and bedroom`];}   // glass-doors
ROOMS.forEach(r=>{r.R=r.r.map(FR);r.area=Math.round(r.R.reduce((a,q)=>a+(q[2]-q[0])*(q[3]-q[1]),0));r.wm=r.wm||'paint';});
function roomAt(lv,x,z){for(const r of ROOMS){if(r.lv!==lv)continue;for(const q of r.R)if(x>=q[0]&&x<=q[2]&&z>=q[1]&&z<=q[3])return r;}return null;}
const SITE=[
 {n:'Road (south side)',r:[-300,-90,300,-42.25],d:['Road runs east–west along the south boundary',`Entry-02: 7'-6" double gate from the road`]},
 {n:'Helper lane (east side)',r:[-46,-42.25,-30.25,90],d:['Side lane along the east boundary',`Main entry: 12'-6" double gate`]},
 {n:'Entry-02 way',r:[-11.4,-41.5,-4,-6.3],d:[`7'-6" paved way from the road gate to the house`,'Flowering plants and shrubs along both edges']},
 {n:'Main entry way',r:[-29.5,9.5,-6.04,22.1],d:[`12'-6" paved way from the east gate to the verandah steps`]},
 {n:'Front lawn (south)',r:[-4,-41.5,50.5,-6.3],d:['Grass lawn with trees, facing the road']},
 {n:'East lawns',r:[-29.5,-41.5,-11.4,48.5],d:['Grass lawns either side of the main entry way','Trees on the boundary, stone-edged flower bed to the north']},
 {n:'North side space',r:[-11.4,36.5,50.5,48.5],d:[`12'-0" open space along the north wall`]},
 {n:'Back side space (west)',r:[45.5,-6.3,50.5,36.5],d:[`5'-0" open space along the west wall`]},
 {n:'Paved apron',r:[-11.4,-6.3,50.5,48.5],d:['Paving around the house']},
];

// ---------- walls
const OPEN=[];
// feature walls (darker shade in a colour theme): behind the lounge sofa, the beds, the drawing-room bed wall, the first-floor hall's north wall
const ACCENT=[[0,[1880,780,1927,1439],'lounge'],[0,[641,1780,1345,1819],'drawing'],[0,[1961,225,2644,265],'master'],[1,[1961,225,2644,265],'master'],
 [0,[1961,1308,2644,1348],'bed2'],[1,[1961,1308,2644,1348],'bed2'],[1,[1289,1400,1927,1439],'ffhall']].map(([lv,r,s])=>[lv,FR(r),s]);
function faceMat(lv,x,z){const r=roomAt(lv,x,z);if(!r)return 'clad';
 if(r.wm==='paint'){for(const a of ACCENT)if(a[0]===lv&&x>=a[1][0]&&x<=a[1][2]&&z>=a[1][1]&&z<=a[1][3])return slotKey('acc:'+a[2]);return slotKey(r.id.replace('ff_',''));}
 return r.wm;}
function wallBox(g,lv,x1,y1,z1,x2,y2,z2,end){ // vertical faces get the finish of the room they face
 const cx=(x1+x2)/2,cz=(z1+z2)/2,e=.6;
 const fk={X:faceMat(lv,x2+e,cz),x:faceMat(lv,x1-e,cz),Z:faceMat(lv,cx,z2+e),z:faceMat(lv,cx,z1-e),Y:'paint',y:'paint'};
 if(end==='x'){fk.X=fk.x='paint';}else if(end==='z'){fk.Z=fk.z='paint';}
 if(Math.abs(y2-(lv?ROOF:F1))<.01)y2-=.02;   // stop a hair under the slab above, so the wall top does not flicker through the terrace floor
 box(g,'paint',x1,y1,z1,x2,y2,z2,{fk,solid:1});}
function wall(lv,r,ops=[]){const [a1,b1,a2,b2]=r,x1=X(a1),x2=X(a2),z1=Z(b1),z2=Z(b2),y0=LVY[lv],y1=y0+FH,g=gOf(lv),hz=(a2-a1)>=(b2-b1);
 const segs=[];let cur=hz?a1:b1;const end=hz?a2:b2;
 for(const op of ops.slice().sort((p,q)=>p.a-q.a)){if(op.a>cur)segs.push({a:cur,b:op.a});segs.push(op);cur=op.b;}if(cur<end)segs.push({a:cur,b:end});
 for(const s of segs){const A=hz?X(s.a):Z(s.a),B=hz?X(s.b):Z(s.b);
  const mk=(ya,yb)=>{if(yb-ya<.01)return;hz?wallBox(g,lv,A,ya,z1,B,yb,z2,'x'):wallBox(g,lv,x1,ya,A,x2,yb,B,'z');};
  const r2=hz?[A,z1,B,z2]:[x1,A,x2,B];
  if(!s.t){mk(y0,y1);WALL2D[lv].push({r:r2,k:'w'});continue;}
  const sill=s.t==='w'?3:s.t==='v'?5:(s.sill||0),head=s.t==='o'?(s.head||8):s.t==='md'||s.t==='fd'?7.5:(s.head||7);
  if(sill>0){mk(y0,y0+sill);WALL2D[lv].push({r:r2,k:'s'});}
  if(y0+head<y1)mk(y0+head,y1);
  OPEN.push({lv,hz,s,A,B,c:hz?(z1+z2)/2:(x1+x2)/2,t1:hz?z1:x1,t2:hz?z2:x2,y0,sill,head});}}
const W0=[
 [[811,192,1255,225],[{a:1105,b:1219,t:'w'}]],   // glass-doors: 2'-6" kitchen window beside the hob
 [[1255,192,1961,225],[{a:1462,b:1573,t:'tall',sill:7.5,head:99},{a:1642,b:1756,t:'tall',sill:7.5,head:99}]],
 [[1961,192,2678,225],[{a:1965,b:2140,t:'w'}]],
 [[2644,225,2678,1819],[{a:645,b:780,t:'w'},   // glass-doors: master west window 3'-0", moved beside the wardrobe so the bed can sit head-to-west
  {a:1110,b:1245,t:'v'},{a:1310,b:1572,t:'w'}]],   // glass-doors: bedroom west window 5'-9" (3-door wardrobe)
 [[608,1819,2678,1853],[{a:750,b:1000,t:'w'},{a:1397,b:1486,t:'v'},{a:1768,b:1858,t:'v'},{a:1980,b:2162,t:'w'}]],   // bedroom north window 4'-0" over the desk
 [[608,1228,641,1819],[{a:1320,b:1570,t:'w'}]],   // shortened for the wardrobe in the north-east corner
 [[608,1193,1097,1228],[{a:641,b:800,t:'d',h:'a',sw:1}]],
 [[805,994,828,1193]],
 [[811,780,845,994],[{a:812,b:994,t:'md'}]],
 [[811,225,845,780],[{a:490,b:680,t:'w'}]],   // glass-doors: east kitchen window over the sink, right beside the fridge in the north-east corner
 [[845,796,1255,812]],
 [[1255,225,1289,812],[{a:499,b:780,t:'o'}]],
 [[1255,812,1289,1193],[{a:812,b:994,t:'o',head:10,np:1},{a:994,b:1193,t:'o',head:10,np:1}]],   // glass-doors: foyer and passage open straight into the lounge, no chaukhat, up to the ceiling
 [[1255,1193,1289,1439]],   // glass-doors: only the drawing-room part of the lounge's west wall stays; the TV partition extends from its end
 [[828,994,1050,1011]],   // glass-doors: puja shortened to 4'-6", passage 1 ft wider
 [[1097,1193,1255,1228],[{a:1097,b:1255,t:'d',h:'b',sw:1,pa:1}]],
 [[1255,1439,1289,1819]],   // glass-doors: straight drawing-room wall (no alcove); the washroom becomes a plain rectangle
 [[1289,1439,1927,1456],[{a:1323,b:1460,t:'d',h:'a',sw:1}]],   // washroom-from-hall: door from the lounge (glass-doors: 3'-0", opening 9" off the TV wall)
 [[1608,1456,1629,1819]],
 [[1944,1456,1961,1819],[{a:1456,b:1569,t:'d',h:'a',sw:-1}]],
 [[1927,225,1961,812]],
 [[1927,812,1961,1045],[{a:812,b:1045,t:'o',arch:1}]],
 [[1927,1045,1961,1456]],
 [[1961,784,2160,812],[{a:1961,b:2121,t:'d',h:'a',sw:-1}]],
 [[2140,812,2160,1274]],
 [[2353,784,2370,1113],[{a:895,b:1000,t:'d',h:'a',sw:1}]],
 [[2370,879,2644,895]],
 [[2160,1096,2353,1113]],
 [[1961,1274,2644,1308],[{a:1961,b:2121,t:'d',h:'a',sw:1}]],
];
const SHARED=W0.slice(-10); // lobby/bedroom wing internal walls repeat upstairs
// glass-doors: no wall between the first-floor hall and the bedroom lobby (kept only beside the bedroom, from 1274 down)
const SHARED1=SHARED.filter(w=>!(w[0][0]===1927&&w[0][1]===812)).map(w=>w[0][0]===1927&&w[0][1]===1045?[[1927,1274,1961,1456]]:w);
const W1=[
 [[1255,192,1961,225],[{a:1462,b:1573,t:'tall',sill:0,head:9},{a:1642,b:1756,t:'tall',sill:0,head:9}]],
 [[1961,192,2678,225],[{a:1961,b:2140,t:'fd'}]],
 W0[3],
 [[1608,1819,2678,1853],[{a:1768,b:1858,t:'v'},{a:1980,b:2162,t:'w'}]],
 [[1255,225,1289,780]],
 // glass-doors: no stair-cabin wall; the hall over the lounge is closed, with a door and windows to the terrace
 [[1255,780,1289,1456],[{a:860,b:1130,t:'w'},{a:1250,b:1409,t:'d',h:'b',sw:1}]],
 [[1255,1439,1608,1456],[{a:1330,b:1560,t:'w'}]],
 [[1608,1439,1927,1456]],
 [[1608,1456,1629,1819]],
 ...SHARED1,
];
W0.forEach(w=>wall(0,w[0],w[1]));W1.forEach(w=>wall(1,w[0],w[1]));
