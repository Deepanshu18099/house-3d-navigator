(()=>{const S=45.5,X=p=>(p-608)/S,Z=p=>(p-192)/S,L=window.__log=[];const N=__nav;
 for(const z of [12.0,12.3,12.6,12.9,13.2])L.push('z '+z+' canBe '+N.canBe(16.75,z,12)+' floor '+N.floorAt(16.75,z,12.3).toFixed(2));
 const hits=SOLIDS_DBG(16.75,12.6);L.push(JSON.stringify(hits));})()
