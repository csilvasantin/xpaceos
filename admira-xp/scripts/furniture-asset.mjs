import {GLTFLoader} from './vendor/GLTFLoader.mjs';
import {cloneCounter,counterURL} from './counter-asset.mjs?v=hiperreal-r23-20261008-1';
import {assetForInstance} from '../../inventario/model.mjs?v=ipad-20261005-1';
import {supportsQuality,twinQualityChain,hiperrealBatch,HIPERREAL_REVISION} from '../../inventario/quality-model.mjs?v=hiperreal-r23-20261008-1';
const cache=new Map();let registryPromise;
export const inventoryIdFor=assetForInstance;
export function furnitureURL(number,tier='best',extension='glb'){
 if(!Number.isSafeInteger(number)||number<1||number>55||!supportsQuality(number,tier)||!['glb','blend'].includes(extension))throw Error('Pieza o perfil no válido');
 if(number===1)return counterURL(tier,extension);
 const url=new URL(`../../inventario/assets/catalog/${String(number).padStart(2,'0')}/${tier}.${extension}`,import.meta.url);
 if(number===2&&tier==='best')url.searchParams.set('v','shelves-parts-20261002-3');
 if(number===47&&tier==='best')url.searchParams.set('v','coffee47-photo-20261008-1');
 if(number===47&&tier==='matrix')url.searchParams.set('v','coffee47-matrix-20261008-1');
 if(number===47&&tier==='hiperreal')url.searchParams.set('v','coffee47-hiperreal-20261008-1');
 else if(tier==='hiperreal')url.searchParams.set('v','hiperreal-tanda'+hiperrealBatch(number)+'-20261008-'+(HIPERREAL_REVISION[number]||1));
 return url.href;
}
export async function cloneFurniture(number,tier='best'){
 const url=furnitureURL(number,tier);if(number===1)return cloneCounter(tier);
 const key=number+':'+tier;
 if(!cache.has(key))cache.set(key,(async()=>{const r=await fetch(url,{signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error('Modelo 3D no disponible');return(await new GLTFLoader().parseAsync(await r.arrayBuffer(),url)).scene;})().catch(e=>{cache.delete(key);throw e;}));
 const root=(await cache.get(key)).clone(true);root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});return root;
}
// Twin Best: Hiperreal -> Matrix -> Best. A missing or failed download falls through to the next finish.
export async function cloneTwinFurniture(number,tier='best',clone=cloneFurniture){
 const chain=twinQualityChain(number,tier);let failure;
 for(const quality of chain){try{const root=await clone(number,quality);root.userData.assetQuality=quality;return root;}catch(error){failure=error;}}
 throw failure||Error('Modelo 3D no disponible');
}
async function cloneCustomGLB(url){
 if(!cache.has(url))cache.set(url,(async()=>{const r=await fetch(url,{signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error('Modelo 3D no disponible');return(await new GLTFLoader().parseAsync(await r.arrayBuffer(),url)).scene;})().catch(e=>{cache.delete(url);throw e;}));
 const root=(await cache.get(url)).clone(true);root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});root.userData.assetQuality='best';return root;
}
export async function loadFurniture(item,tier='best'){
 if(item.source==='PixerIA')return import('./pixeria-furniture.mjs?v=distribuir-3').then(m=>m.loadPixeriaFurniture(item));
 if(item.id==='sb-mugs'&&tier==='best')return cloneCustomGLB(new URL('../previews/estanteria-starbucks/sb-mugs-best.glb?v=20261220-4',import.meta.url).href);
 if(item.id==='sb-pastry'&&tier==='best')return cloneCustomGLB(new URL('../previews/vitrina-starbucks/sb-pastry-best.glb?v=20261220-1',import.meta.url).href);
 if(item.id==='sb-backbar'&&tier==='best')return cloneCustomGLB(new URL('../previews/barra-starbucks/sb-backbar-best.glb?v=20261220-1',import.meta.url).href);
 if((item.id==='sb-pos'||item.id==='sb-register')&&tier==='best')return cloneCustomGLB(new URL('../previews/caja-starbucks/sb-register-best.glb?v=20261220-1',import.meta.url).href);
 if(item.id==='sb-sala'&&tier==='best')return cloneCustomGLB(new URL('../previews/cafeteria-starbucks/sb-sala-best.glb?v=20261220-1',import.meta.url).href);
 if(item.id==='sb-fachada'&&tier==='best')return cloneCustomGLB(new URL('../previews/cafeteria-starbucks/sb-fachada-best.glb?v=20261220-1',import.meta.url).href);
 registryPromise ||= fetch(new URL('../../inventario/registry.json',import.meta.url),{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Catálogo no disponible');return r.json();}).catch(e=>{registryPromise=null;throw e;});
 const registry=await registryPromise,number=registry.numbers[assetForInstance(item)];
 if(!number)return null;
 const root=await cloneTwinFurniture(number,tier);if(number===51){const {hydrateLibrary}=await import('../../inventario/cafebreria/library-runtime.mjs?v=windows-menu-1');hydrateLibrary(root);}return root;
}
