// Ekran kartı programları oyun durmadan, arka planda hazırlanır. Hazır olmayan program ilk çizimde
// sayfayı saniyelerce kilitler (Erasmus partisi 9 sn, kalite düşüşü 7 sn sürüyordu).
const DER={on:0,is:[],hz:{},kos:0,rt:null,bek:[]};
const derBekle=ms=>new Promise(r=>setTimeout(r,ms));
// L'deki nesnelerin programlarını 'lv' kalitesindeymiş gibi ister, sonra her şeyi eski hâline koyar; yeni istenenleri döndürür
function derIstek(L,hedef,lv){const eski=new Set(ren.info.programs),o=Q.lv,rt=ren.getRenderTarget(),env=MATS.map(M=>M.envMap),n=MATS.length;
  try{Q.lv=lv;for(const M of MATS)M.envMap=M.env_<=lv?U.env:null;ren.setRenderTarget(LV[lv].on?DER.rt||(DER.rt=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType})):null);
    ren.compile({traverse:f=>L.forEach(f),traverseVisible(){}},cam,hedef)}
  finally{Q.lv=o;for(let i=0;i<n;i++){const M=MATS[i];M.envMap=env[i];if(M.haf&&lv<2!=o<2)M.needsUpdate=true}ren.setRenderTarget(rt)}
  return ren.info.programs.filter(p=>!eski.has(p))}
async function derle(L,hedef,lv){const G_=new Set(),T=[];for(const m of L){if(!m.material)continue;const g=m.geometry,k=[].concat(m.material).map(a=>a.uuid).join()+!!m.isInstancedMesh+!!m.instanceColor+!!m.receiveShadow+(g?Object.keys(g.attributes).sort().join():'');if(!G_.has(k)){G_.add(k);T.push(m)}}
  for(let i=0;i<T.length;){if(KOPUK)return false;const t=performance.now(),Y=[];do{Y.push(...derIstek(T.slice(i,i+3),hedef,lv));i+=3}while(i<T.length&&Y.length<2&&performance.now()-t<5);
    for(const p of Y){for(let k=0;k<1500&&!p.isReady();k++)await derBekle(20);if(KOPUK)return false;p.getUniforms();p.getAttributes();await derBekle(12)}
    await derBekle(16)}
  return true}
// mekânın boş bir kopyası: yalnız malzemeleri gerekir, zemin ve tabela resmi çizilmez
function derOda(k){const as=canvasTex,n=MATS.length;SOFT();canvasTex=(w,h,f,...a)=>w>=256?as(4,4,()=>{},...a):as(w,h,f,...a);try{const r=ROOMS[k]();r.mt=MATS.slice(n);return r}finally{canvasTex=as}}
const derCikar=L=>{const S_=new Set(L);for(let i=MATS.length-1;i>=0;i--)if(S_.has(MATS[i]))MATS.splice(i,1)};
async function derIs(id){const[t,a,b]=id.split(':'),L=[];
  if(t=='sehir'){scene.traverse(o=>L.push(o));return derle(L,scene,+a)}
  const r=derOda(a);try{r.s.traverse(o=>L.push(o));guys.forEach(g=>g.g.traverse(o=>L.push(o)));return await derle(L,r.s,+b)}finally{derCikar(r.mt);odaSil(r)}}
// odanın ekran kartında tuttuğu gölge haritası ve resimler de bırakılır
function odaSil(r){r.s.traverse(o=>{if(o.isLight)o.shadow?.dispose();else if(o.geometry){if(!NPCV.includes(o.geometry)&&o.geometry!==S)o.geometry.dispose();const m=o.material?.map;if(m?.isCanvasTexture&&m!==SOFT())m.dispose()}})}
const derHazir=id=>!DER.on||!!DER.hz[id];
function derOne(id){if(!DER.on||DER.hz[id]||DER.simdi==id)return;DER.is=[id,...DER.is.filter(x=>x!=id)];derCalis()}
function derPlan(){if(!DER.on)return;const O=Object.keys(ROOMS).sort((a,b)=>(b=='erasmus')-(a=='erasmus')).map(k=>'oda:'+k+':'+Q.lv);DER.is=[...DER.is.filter(x=>x.startsWith('sehir')&&x!='sehir:'+Q.lv),...O].filter(x=>!DER.hz[x]);derCalis()}
async function derCalis(){if(DER.kos)return;DER.kos=1;while(DER.is.length&&!KOPUK){const id=DER.simdi=DER.is.shift();try{await derle0(id)}catch(e){console.warn('hazırlık',id,e);DER.hz[id]=1}}DER.simdi=null;DER.kos=0}
async function derle0(id){if(DER.hz[id])return;if(await derIs(id)!==false){DER.hz[id]=1;if(id=='sehir:'+DER.ist?.lv){const f=DER.ist.f;DER.ist=null;f()}}}
function derBasla(){DER.on=1;DER.hz['sehir:'+Q.lv]=1;derPlan()}
