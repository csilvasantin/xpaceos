import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from './premium-three.mjs';
import './starbucks-room.js';
import {createLifeScene,STARBUCKS_CATALOG_BODY} from './life-scene.mjs';
import {createSceneSnapshot} from './xtanco-scene-snapshot.mjs';
import {cloneTwinFurniture} from './furniture-asset.mjs';
const room=globalThis.XpaceStarbucks,flush=()=>new Promise(r=>setTimeout(r,0));
const snapshot=()=>createSceneSnapshot()({venue:room.id,active:true,iso:{cols:14,rows:8,tileW:80,tileH:28,wallH:165,ox:0,oy:0},game:{staff:[],custs:[]},layout:room.layout()});

test('catalog bodies match the first procedural parts of each Best fixture (44 barra 10, 45 caja 43, 46 vitrina all)',()=>{
 const groups=room.build(room.layout(),{quality:'best'}),byId=Object.fromEntries(groups.map(g=>[g.id,g.parts]));
 assert.equal(byId['sb-pastry'].length,185);
 assert.ok(byId['sb-backbar'].slice(0,STARBUCKS_CATALOG_BODY['sb-backbar']).every(p=>!p.device&&!p.round));
 const pos=byId['sb-pos'],body=pos.slice(0,STARBUCKS_CATALOG_BODY['sb-pos']);
 assert.equal(body.filter(p=>p.color==='#745640').length,40);assert.ok(body.every(p=>!p.device));
 assert.equal(pos.slice(STARBUCKS_CATALOG_BODY['sb-pos']).filter(p=>p.device==='pos').length,1,'TPV screen stays procedural and live');
});

test('Best Starbucks scene swaps procedural bodies for catalog models and keeps the live TPV screen',async()=>{
 const asked=[];const loadFurniture=async item=>{asked.push(item.id);const g=new T.Group();g.name='catalog:'+item.id;g.userData.assetQuality='hiperreal';g.add(new T.Mesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial()));return g;};
 const model=createLifeScene(snapshot(),{assetQuality:'best',canvasFactory:()=>null,loadFurniture});
 await flush();await flush();
 for(const id of ['sb-backbar','sb-pos','sb-pastry','sb-mugs'])assert.ok(asked.includes(id),id+' requested from the catalog');
 for(const id of ['sb-backbar','sb-pos','sb-pastry']){const body=model.scene.getObjectByName('starbucks:'+id);assert.ok(body);assert.equal(body.userData.assetStatus,'ready');assert.ok(body.getObjectByName('catalog:'+id));}
 const equipment=model.scene.getObjectByName('starbucks:sb-pos:equipo');assert.ok(equipment,'POS equipment root');
 let tpv=false;equipment.traverse(o=>{if(o.userData?.surfaceId==='starbucks-tpv-01'||o.userData?.screenTarget==='starbucks-tpv-01')tpv=true;});assert.ok(tpv,'TPV screen kept');
 assert.ok(model.scene.getObjectByName('starbucks:sb-backbar:equipo'),'espresso machines and cups kept');
 assert.equal(model.scene.getObjectByName('starbucks:sb-pastry:equipo'),undefined,'vitrina comes whole from the catalog');
 model.dispose();
});

test('Better keeps the procedural Starbucks fixtures; a failed catalog download keeps the procedural body',async()=>{
 const better=createLifeScene(snapshot(),{assetQuality:'better',canvasFactory:()=>null,loadFurniture:async()=>null});
 assert.equal(better.scene.getObjectByName('starbucks:sb-pos:equipo'),undefined);better.dispose();
 const failing=createLifeScene(snapshot(),{assetQuality:'best',canvasFactory:()=>null,loadFurniture:async()=>{throw Error('offline');}});
 await flush();await flush();const body=failing.scene.getObjectByName('starbucks:sb-backbar');
 assert.equal(body.userData.assetStatus,'fallback');assert.ok(body.children.length>0,'procedural body still visible');failing.dispose();
});

test('twin Best prefers Hiperreal, then Matrix, then Best when a download fails',async()=>{
 const tried=[];const clone=quality=>async(number,tier)=>{tried.push(number+':'+tier);if(tier!==quality)throw Error('404');return new T.Group();};
 let root=await cloneTwinFurniture(44,'best',clone('best'));assert.deepEqual(tried,['44:hiperreal','44:best']);assert.equal(root.userData.assetQuality,'best');
 tried.length=0;root=await cloneTwinFurniture(47,'best',clone('matrix'));assert.deepEqual(tried,['47:hiperreal','47:matrix']);assert.equal(root.userData.assetQuality,'matrix');
 tried.length=0;root=await cloneTwinFurniture(46,'best',clone('hiperreal'));assert.deepEqual(tried,['46:hiperreal']);
 tried.length=0;root=await cloneTwinFurniture(1,'best',clone('best'));assert.deepEqual(tried,['1:hiperreal','1:best']);
 tried.length=0;root=await cloneTwinFurniture(44,'better',clone('better'));assert.deepEqual(tried,['44:better']);
});

test('/inventario añadir in the Starbucks venue places the catalog model through the shared loader',async()=>{
 const raw=snapshot(),asked=[];raw.layout=[...raw.layout,{id:'inv-50-a',type:'starbucksWaterRack',label:'Botellero',fp:[.44,.46],col:12,row:5,sx:1,sy:1,rot:0}];
 const model=createLifeScene(raw,{assetQuality:'best',canvasFactory:()=>null,loadFurniture:async item=>{asked.push(item.id);const g=new T.Group();g.userData.assetQuality='hiperreal';return g;}});
 await flush();await flush();
 assert.ok(asked.includes('inv-50-a'));const root=model.scene.getObjectByName('furniture:inv-50-a');assert.ok(root);assert.equal(root.userData.assetStatus,'ready');
 model.dispose();
});

test('Better in the Starbucks venue behaves as before: no added catalog items or water rack, only PixerIA extras',async()=>{
 const raw=snapshot();raw.layout=[...raw.layout,{id:'inv-50-b',type:'starbucksWaterRack',label:'Botellero',fp:[.44,.46],col:12,row:5,sx:1,sy:1,rot:0}];
 const asked=[];const model=createLifeScene(raw,{assetQuality:'better',canvasFactory:()=>null,loadFurniture:async item=>{asked.push(item.id);return new T.Group();}});
 await flush();await flush();
 assert.equal(model.scene.getObjectByName('furniture:inv-50-b'),undefined,'added catalog item not drawn in Better');
 assert.equal(model.scene.getObjectByName('furniture:sb-water-rack'),undefined,'water rack not drawn in Better');
 assert.deepEqual(asked.filter(id=>id!=='sb-mugs'),[],'only the photographed mug cabinet uses the loader, as before');model.dispose();
});

test('Best Starbucks scene mounts Hiperreal sala and fachada and hides procedural tables to prevent duplicates',async()=>{
 const asked=[];const loadFurniture=async item=>{asked.push(item.id);const g=new T.Group();g.name='catalog:'+item.id;g.userData.assetQuality='best';g.add(new T.Mesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial()));return g;};
 const model=createLifeScene(snapshot(),{assetQuality:'best',canvasFactory:()=>null,loadFurniture});
 await flush();await flush();
 assert.ok(asked.includes('sb-sala'),'sb-sala requested in Best');
 assert.ok(asked.includes('sb-fachada'),'sb-fachada requested in Best');
 const sala=model.scene.getObjectByName('starbucks:sb-sala');
 const fachada=model.scene.getObjectByName('starbucks:sb-fachada');
 assert.ok(sala&&sala.userData.assetStatus==='ready','sb-sala mounted ready');
 assert.ok(fachada&&fachada.userData.assetStatus==='ready','sb-fachada mounted ready');
 assert.equal(model.scene.getObjectByName('starbucks:sb-table-a')?.visible,false,'procedural sb-table-a hidden once sb-sala loads');
 assert.equal(model.scene.getObjectByName('starbucks:sb-table-b')?.visible,false,'procedural sb-table-b hidden once sb-sala loads');
 model.dispose();
});

test('Best Starbucks scene syncs 8 screens and 3D lighting across Mañana, Tarde and Campaña without affecting Better',async()=>{
 const makeEmissiveGroup=(name,emissiveHex,intensity,withMap)=>{
  const g=new T.Group();g.name=name;
  const mat=new T.MeshStandardMaterial({color:'#111111',emissive:emissiveHex,emissiveIntensity:intensity});
  if(withMap)mat.emissiveMap=new T.Texture();
  g.add(new T.Mesh(new T.BoxGeometry(1,1,1),mat));
  return g;
 };
 const loadFurniture=async item=>{
  const g=new T.Group();g.name='catalog:'+item.id;g.userData.assetQuality='hiperreal';
  if(item.id==='sb-sala'){g.add(makeEmissiveGroup('SBX021-SAL-11','#ffaa33',2.6,false));}
  else if(item.id==='sb-fachada'){
   g.add(makeEmissiveGroup('SBX021-FAC-01','#ffffff',1.28,true));
   g.add(makeEmissiveGroup('SBX021-FAC-02','#ffffff',1.18,true));
   g.add(makeEmissiveGroup('SBX021-FAC-03','#ffffff',1.15,true));
   g.add(makeEmissiveGroup('SBX021-FAC-04','#ffaa33',2.5,false));
  }else{g.add(new T.Mesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial()));}
  return g;
 };
 const model=createLifeScene(snapshot(),{assetQuality:'best',canvasFactory:()=>null,loadFurniture});
 await flush();await flush();
 const m0=model.getStarbucksFranjaState();
 assert.equal(m0.active,true);assert.equal(m0.franja,'manana');assert.equal(m0.syncedScreens,8);
 assert.equal(m0.screens.wall.length,6);assert.equal(m0.screens.window,true);assert.equal(m0.screens.totem,true);
 assert.ok(m0.pendantCount>=1);assert.ok(m0.signCount>=1);
 model.setStarbucksFranja('campana');
 model.animate(0);model.animate(100);
 const mid=model.getStarbucksFranjaState();
 assert.ok(mid.lighting.key<m0.lighting.key&&mid.lighting.key>0.8,'lighting interpolates smoothly rather than snapping');
 assert.ok(mid.lighting.pendants>m0.lighting.pendants,'pendant glow increases smoothly toward Campaña');
 assert.ok(mid.lighting.sign>m0.lighting.sign,'exterior sign glow increases smoothly toward Campaña');
 model.setStarbucksFranja('campana',{instant:true});
 const c1=model.getStarbucksFranjaState();
 assert.equal(c1.franja,'campana');assert.ok(c1.lighting.pendants>=4.5);assert.ok(c1.lighting.sign>=1.8);
 model.dispose();
 const better=createLifeScene(snapshot(),{assetQuality:'better',canvasFactory:()=>null,loadFurniture});
 assert.equal(better.getStarbucksFranjaState().active,false,'Better stays unaffected by Best franja controller');
 better.dispose();
});

test('Best Starbucks guided tour covers 3 acts and 7 stops synced with franjas, pauses on user drag and cleans up cleanly',async()=>{
 const {mountStarbucksBestTour,STARBUCKS_BEST_TOUR_STOPS}=await import('./starbucks-best-tour.mjs');
 assert.equal(STARBUCKS_BEST_TOUR_STOPS.length,7);
 assert.deepEqual(STARBUCKS_BEST_TOUR_STOPS.map(s=>s.franja),['manana','manana','manana','tarde','tarde','campana','campana']);
 assert.deepEqual([...new Set(STARBUCKS_BEST_TOUR_STOPS.map(s=>s.act))],['Acto 1 · Intro','Acto 2 · Nudo','Acto 3 · Desenlace']);
 const franjas=[],focuses=[];let canceled=0;
 const listeners=new Map();
 const win={addEventListener:(e,fn)=>listeners.set(e,fn),removeEventListener:(e)=>listeners.delete(e)};
 const tour=mountStarbucksBestTour({stage:null,franjaBar:null,doc:null,win,getViewer:()=>({focusTarget:(c)=>focuses.push(c),cancelCameraTween:()=>{canceled++;}}),applyFranja:(m)=>franjas.push(m)});
 tour.start(0);
 assert.equal(tour.getState().active,true);assert.equal(tour.getState().step,1);assert.equal(franjas.at(-1),'manana');
 tour.goTo(3);assert.equal(tour.getState().act,'Acto 2 · Nudo');assert.equal(franjas.at(-1),'tarde');
 tour.goTo(6);assert.equal(tour.getState().act,'Acto 3 · Desenlace');assert.equal(franjas.at(-1),'campana');
 tour.onUserInteract();assert.equal(tour.getState().paused,true);assert.ok(canceled>=1);
 tour.resume();assert.equal(tour.getState().paused,false);
 listeners.get('keydown')?.({key:'Escape',target:{tagName:'BODY'},preventDefault(){},stopPropagation(){}});
 assert.equal(tour.getState().active,false);
 tour.dispose();assert.equal(listeners.size,0);
});
