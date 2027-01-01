// Hisarüstü'nün 3D kurulumu: arazi, sokak, bina, tabela, hisar, köprü
const TAU=Math.PI*2, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t, rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a), pick=a=>a[Math.random()*a.length|0];
const TOUCH=matchMedia('(pointer:coarse)').matches;
// hafif mod: telefonda 1; oyun bu cihazda kapanmışsa bir kademe artar (en çok 2). Dokular küçülür, bellek azalır
const depo=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){return null}};
if(depo('hb_acik')){depo('hb_hafif',Math.min(2,(+depo('hb_hafif')||0)+1));depo('hb_grafik',null)}      // geçen sefer oyun açıkken sekme çökmüş
const EKHF=+depo('hb_hafif')||0,HF=Math.min(2,(TOUCH||navigator.deviceMemory<=4?1:0)+EKHF);
{const im=()=>depo('hb_acik',document.hidden?null:'1');addEventListener('pagehide',()=>depo('hb_acik',null));addEventListener('pageshow',im);document.addEventListener('visibilitychange',im);im()}
// aynı anda az dosya iner, inemeyen yeniden denenir
const INEN={n:0,q:[]};async function indir(f){while(INEN.n>=(HF?5:12))await new Promise(r=>INEN.q.push(r));INEN.n++;try{for(let i=0;;i++)try{return await f()}catch(e){if(i>=3)throw Error('bir dosya inemedi. İnterneti kontrol edip sayfayı yenile');await new Promise(r=>setTimeout(r,500*2**i))}}finally{INEN.n--;INEN.q.shift()?.()}}
const dosya=(u,t)=>indir(()=>fetch(u).then(r=>{if(!r.ok)throw Error(r.status);return r[t]()}));
const birak=(t,c)=>{if(HF)t.onUpdate=()=>{c.width=c.height=1;t.onUpdate=null}};      // ekran kartına giden tuvalin kopyası bellekte kalmaz
const dokuAl=(u,kuc=true)=>indir(()=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>{const t=new THREE.Texture(i),k=!HF||!kuc?1:Math.max(HF==2?.25:.5,Math.min(1,512/i.width));if(k<1){const c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(i,0,0,c.width,c.height);t.image=c;birak(t,c)}t.needsUpdate=true;ok(t)};i.onerror=()=>ko(Error(u));i.src=u}));
let seed=7; const sr=()=>(seed=(seed*16807)%2147483647)/2147483647;
let W;                       // world.json
const col=h=>new THREE.Color(h);

function H(x,z){             // arazi yüksekliği, üçgen ağla birebir aynı
  const u=clamp((x-W.x0)/W.step,0,W.nx-1.001), v=clamp((z-W.z0)/W.step,0,W.nz-1.001), i=u|0, j=v|0, fx=u-i, fz=v-j, k=j*W.nx+i, h=W.h;
  const a=h[k],b=h[k+1],c=h[k+W.nx],d=h[k+W.nx+1];
  return (fx+fz<=1? a+(b-a)*fx+(c-a)*fz : d+(c-d)*(1-fx)+(b-d)*(1-fz))/10;
}

// Parça parça geometri toplayıcı (240 m'lik bölgeler, görünmeyen çizilmez)
class Heap{
  constructor(s=240){this.m=new Map();this.s=s}
  at(x,z){const k=Math.floor(x/this.s)+','+Math.floor(z/this.s);let a=this.m.get(k);if(!a)this.m.set(k,a={n:0,k:0,P:new Float32Array(192),N:new Int8Array(256),U:new Float32Array(128),C:new Uint16Array(256),I:new Uint32Array(96)});return a}
  // köşe ekler; normal 8 bit, renk 16 bit tutulur
  ver(a,q,n,t,k){let i=a.n++;if(i*3>=a.P.length)for(const j of'PNUC'){const o=a[j];(a[j]=new o.constructor(o.length*2)).set(o)}
    a.P[i*3]=q[0];a.P[i*3+1]=q[1];a.P[i*3+2]=q[2];if(t){a.U[i*2]=t[0];a.U[i*2+1]=t[1]}i*=4;const m=127/Math.max(1,Math.abs(n[0]),Math.abs(n[1]),Math.abs(n[2]));a.N[i]=Math.round(n[0]*m);a.N[i+1]=Math.round(n[1]*m);a.N[i+2]=Math.round(n[2]*m);const h=THREE.DataUtils.toHalfFloat;a.C[i]=h(k.r);a.C[i+1]=h(k.g);a.C[i+2]=h(k.b)}
  ind(a,...l){if(a.k+6>a.I.length){const o=a.I;(a.I=new Uint32Array(o.length*2)).set(o)}for(const i of l)a.I[a.k++]=i}
  tri(a,p,n,uv,c){const m=Array.isArray(c),b=a.n;for(let i=0;i<3;i++)this.ver(a,p[i],n,uv&&uv[i],m?c[i]:c);this.ind(a,b,b+1,b+2)}
  quad(a,p,n,uv,c){const m=Array.isArray(c),b=a.n;for(let i=0;i<4;i++)this.ver(a,p[i],n,uv&&uv[i],m?c[i]:c);this.ind(a,b,b+1,b+2,b,b+2,b+3)}
  geo(a){const g=new THREE.BufferGeometry(),B=THREE.BufferAttribute,D=(v,f)=>{const b=new THREE.InterleavedBuffer(v.slice(0,a.n*4),4);if(f)b.isFloat16BufferAttribute=true;return new THREE.InterleavedBufferAttribute(b,3,0,!f)};
    g.setAttribute('position',new B(a.P.slice(0,a.n*3),3));g.setAttribute('normal',D(a.N));g.setAttribute('uv',new B(a.U.slice(0,a.n*2),2));g.setAttribute('color',D(a.C,1));g.setIndex(new B(a.n<65535?Uint16Array.from(a.I.subarray(0,a.k)):a.I.slice(0,a.k),1));a.P=a.N=a.U=a.C=a.I=null;return g}
  build(scene,mat,cast,recv,far,ord=0){for(const a of this.m.values()){const g=this.geo(a);
    const m=new THREE.Mesh(g,mat);m.castShadow=!!cast;m.receiveShadow=!!recv;m.matrixAutoUpdate=false;m.renderOrder=ord;scene.add(m);if(far)uzak(m,far)}this.m.clear()}
}
// uzaktaki ince detay çizilmez
const FAR=[];function uzak(m,d){const s=m.boundingSphere||(m.geometry.computeBoundingSphere(),m.geometry.boundingSphere);if(s.center.x+s.radius<560)FAR.push({m,x:s.center.x,z:s.center.z,d:d+s.radius,b:s.radius})}
// yeni görünen parçalar ekran kartına birkaç karede, sırayla yüklenir
const YUK=[];let _fx=1e9,_fz=0,_fn=0;function farTick(x,z){const at=Math.hypot(x-_fx,z-_fz);if(at<8){for(let k=0;k<2&&YUK.length;k++){const f=YUK.shift();f.sr=0;if(f.v){f.m.visible=true;f.up=1}}return}for(const f of YUK)f.sr=0;YUK.length=0;_fn++;_fx=x;_fz=z;const now=performance.now();for(const f of FAR){const D=Math.hypot(f.x-x,f.z-z)-f.b,v=f.v=D<(f.d-f.b)*GK(),ac=v&&(f.up||at>30);f.m.visible=ac;if(ac)f.up=1;else if(v){f.sr=D;YUK.push(f)}
  // uzakta kalan parça ekran kartından atılır, yaklaşınca yeniden yüklenir
  if(v){f.t=0}else if(D>f.d+90){if(!f.t)f.t=now;else if(f.t>0&&now-f.t>9000){f.m.geometry.dispose();f.t=-1;f.up=0}}}YUK.sort((a,b)=>a.sr-b.sr);for(const f of LODS)f(x,z)}
// yakında ayrıntılı, uzakta sade örnekler: I=[{m,c,x,z}]
const LODS=[];function lod(scene,I,near,far,R,cap,cell,colored,dist){const Z=new THREE.Matrix4().makeScale(0,0,0),by=new Map();I.forEach(q=>{const k=Math.floor(q.x/cell)+','+Math.floor(q.z/cell);by.has(k)?by.get(k).push(q):by.set(k,[q])});
  for(const L of by.values()){const M=far.map(([g,mt])=>new THREE.InstancedMesh(g,mt,L.length));L.forEach((q,i)=>{q.M=M;q.i=i;M.forEach((o,k)=>{o.setMatrixAt(i,q.m);if(colored[k])o.setColorAt(i,q.c)})});M.forEach(o=>{o.computeBoundingSphere();o.castShadow=false;o.receiveShadow=true;scene.add(o);if(dist)uzak(o,dist)})}
  const N=near.map(([g,mt,nc])=>{const o=new THREE.InstancedMesh(g,mt,cap);o.castShadow=!nc;o.receiveShadow=true;o.frustumCulled=false;o.count=0;scene.add(o);return o});let cur=[];
  LODS.push((x,z)=>{for(const q of cur)q.M.forEach(o=>{o.setMatrixAt(q.i,q.m);o.instanceMatrix.needsUpdate=true});cur=I.filter(q=>Math.abs(q.x-x)<R&&Math.abs(q.z-z)<R&&Math.hypot(q.x-x,q.z-z)<R).sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z)).slice(0,cap);
    cur.forEach((q,i)=>{q.M.forEach(o=>{o.setMatrixAt(q.i,Z);o.instanceMatrix.needsUpdate=true});N.forEach((o,k)=>{o.setMatrixAt(i,q.m);if(colored[k])o.setColorAt(i,q.c)})});N.forEach(o=>{o.count=cur.length;o.instanceMatrix.needsUpdate=true;if(o.instanceColor)o.instanceColor.needsUpdate=true})})}
const nrm=(a,b,c)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1;return n.map(q=>q/l)};
function up(h,a,p,c,uv){let n=nrm(p[0],p[1],p[2]);if(n[1]<0){p=[p[0],p[2],p[1]];if(uv)uv=[uv[0],uv[2],uv[1]];n=n.map(q=>-q)}h.tri(a,p,n,uv,c)}
// duvara yaslı dikdörtgen: merkez, dışa bakan yön (nx,nz)
function panel(h,x,y,z,nx,nz,w,ht,c,uv=[0,0,1,1],tilt=0){const rx=nz*w/2,rz=-nx*w/2,b=y-ht/2,t=y+ht/2,ox=nx*tilt,oz=nz*tilt;
  h.quad(h.at(x,z),[[x-rx+ox,b,z-rz+oz],[x+rx+ox,b,z+rz+oz],[x+rx,t,z+rz],[x-rx,t,z-rz]],tilt?[nx*.5,.85,nz*.5]:[nx,0,nz],[[uv[0],uv[1]],[uv[2],uv[1]],[uv[2],uv[3]],[uv[0],uv[3]]],c)}
// yöne göre döndürülmüş kutu: merkez (x,y,z), sağ boyunca w, yukarı ht, dışarı d
function kutu(h,x,y,z,nx,nz,w,ht,d,c){const rx=nz*w/2,rz=-nx*w/2,ox=nx*d/2,oz=nz*d/2,b=y-ht/2,t=y+ht/2,A=h.at(x,z),v=(r,o,y)=>[x+rx*r+ox*o,y,z+rz*r+oz*o],dk=c.clone().multiplyScalar(.8),l=Math.hypot(nz,nx);
  h.quad(A,[v(-1,1,b),v(1,1,b),v(1,1,t),v(-1,1,t)],[nx,0,nz],null,c);h.quad(A,[v(1,-1,b),v(-1,-1,b),v(-1,-1,t),v(1,-1,t)],[-nx,0,-nz],null,c);h.quad(A,[v(1,1,b),v(1,-1,b),v(1,-1,t),v(1,1,t)],[nz,0,-nx],null,c);h.quad(A,[v(-1,-1,b),v(-1,1,b),v(-1,1,t),v(-1,-1,t)],[-nz,0,nx],null,c);h.quad(A,[v(-1,1,t),v(1,1,t),v(1,-1,t),v(-1,-1,t)],[0,1,0],null,c);h.quad(A,[v(-1,-1,b),v(1,-1,b),v(1,1,b),v(-1,1,b)],[0,-1,0],null,dk)}

function canvasTex(w,h,f,rep,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(HF==2&&w>=1024){const k=document.createElement('canvas');k.width=w/2;k.height=Math.ceil(h/2);k.getContext('2d').drawImage(c,0,0,k.width,k.height);c.width=c.height=1;t.image=k}if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=TOUCH?4:8;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;if(w*h>4e5)birak(t,t.image);return t}
// yükseklik tuvalinden normal haritası
function normalFrom(src,k){const w=src.width,h=src.height,d=src.getContext('2d').getImageData(0,0,w,h).data;return canvasTex(w,h,g=>{const o=g.createImageData(w,h),D=o.data,at=(x,y)=>d[(((y+h)%h)*w+(x+w)%w)*4];for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){const dx=(at(x-1,y)-at(x+1,y))*k,dy=(at(x,y+1)-at(x,y-1))*k,l=Math.hypot(dx,dy,255);D[i]=127.5+127.5*dx/l;D[i+1]=127.5+127.5*dy/l;D[i+2]=127.5+127.5*255/l;D[i+3]=255}g.putImageData(o,0,0)},true,false)}


const FACADE=['#ecd0a6','#efe5cd','#d89c80','#c3d2cf','#ead9a0','#d6ab98','#a9c0cd','#e3b487','#f3eee2','#c98a6c','#bccaa6','#dcb6ae','#b4c7bb','#e8c7ad'].map(col);
const ROOF=['#ffffff','#e6d6cc','#f7dccb','#d2c4bc'].map(col), FLAT=['#c9c2b6','#bdb4a8','#d2cabc'].map(col);
const GRID=new Map(), CELL=16, gk=(i,j)=>i*4096+j;
const solids=[],ENGEL=[];   // ENGEL: kameranın giremeyeceği tente ve balkonlar
function addSolid(p,b,t){const xs=p.map(q=>q[0]),zs=p.map(q=>q[1]),s={p,b,t,id:solids.length,x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs)};solids.push(s);
  for(let i=Math.floor((s.x0-1)/CELL);i<=Math.floor((s.x1+1)/CELL);i++)for(let j=Math.floor((s.z0-1)/CELL);j<=Math.floor((s.z1+1)/CELL);j++){const k=gk(i+512,j+512);let a=GRID.get(k);if(!a)GRID.set(k,a=[]);a.push(s)}}
const near=(x,z)=>GRID.get(gk(Math.floor(x/CELL)+512,Math.floor(z/CELL)+512))||[];
function inside(p,x,z){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function blocked(x,y,z){for(const s of near(x,z))if(y<s.t+.3&&x>s.x0&&x<s.x1&&z>s.z0&&z<s.z1&&inside(s.p,x,z))return s;return null}
function collide(o,r,car){for(let it=0;it<3;it++){let hit=false;for(const s of near(o.x,o.z)){if(car&&!s.car)continue;
  if(o.x<s.x0-r||o.x>s.x1+r||o.z<s.z0-r||o.z>s.z1+r)continue;
  let bd=1e9,bx,bz;const p=s.p;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((o.x-a[0])*dx+(o.z-a[1])*dz)/(dx*dx+dz*dz||1),0,1),qx=a[0]+dx*t,qz=a[1]+dz*t,d=Math.hypot(o.x-qx,o.z-qz);if(d<bd){bd=d;bx=qx;bz=qz}}
  const ins=inside(p,o.x,o.z);if(!ins&&bd>=r)continue;const k=(ins?-1:1)/(bd||1e-6),nx=(o.x-bx)*k,nz=(o.z-bz)*k;o.x=bx+nx*(r+.01);o.z=bz+nz*(r+.01);hit=true}if(!hit)break}
  o.x=clamp(o.x,W.x0+30,W.x0+W.step*(W.nx-1)-30);o.z=clamp(o.z,W.z0+30,W.z0+W.step*(W.nz-1)-30)}
function prism(wall,roof,p,b,t,c,rc,us=.25){const a=wall.at(p[0][0],p[0][1]),r=roof.at(p[0][0],p[0][1]);let acc=0;
  for(let i=0;i<p.length;i++){const q=p[i],s=p[(i+1)%p.length],L=Math.hypot(s[0]-q[0],s[1]-q[1])||1,u0=acc*us,u1=(acc+L)*us;acc+=L;const dk=t-b>4?c.clone().multiplyScalar(.7):c;wall.quad(a,[[q[0],b,q[1]],[q[0],t,q[1]],[s[0],t,s[1]],[s[0],b,s[1]]],[(s[1]-q[1])/L,0,-(s[0]-q[0])/L],[[u0,b*us],[u0,t*us],[u1,t*us],[u1,b*us]],[dk,c,c,dk])}
  const v=p.map(q=>new THREE.Vector2(q[0],q[1]));for(const f of THREE.ShapeUtils.triangulateShape(v,[]))up(roof,r,f.map(k=>[p[k][0],t,p[k][1]]),rc||c,f.map(k=>[p[k][0]*us,p[k][1]*us]))}

const signs={};      // görev mekânı tabelaları, sonradan değişebilir
const STY=[['#7d1f1c','#f7ead0'],['#f2e3c0','#4a2412'],['#17453f','#f2e6c8'],['#d9a02c','#2a1a08'],['#23252b','#f4efe4'],['#b04a26','#fff4e0']];
function signCanvas(g,x,y,w,h,name,kind){const S=kind=='pharmacy'?['#f5f3ee','#c9252c']:kind=='bank'?['#0c5a38','#fff']:kind=='bar'?['#1d1826','#ffcf5a']:kind=='kiralik'?['#f2c230','#1d1712']:kind=='bim'?['#d81e27','#fff']:kind=='taksi'?['#f2b50c','#17181a']:kind=='gorev'?[...STY,['#12386b','#fff']][(name.length*5+name.charCodeAt(0))%7]:STY[name.length%6];
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=S[0];g.fillRect(x,y,w,h);let s=g.createLinearGradient(0,y,0,y+h);s.addColorStop(0,'rgba(255,255,255,.22)');s.addColorStop(.12,'rgba(255,255,255,.04)');s.addColorStop(.85,'rgba(0,0,0,.05)');s.addColorStop(1,'rgba(0,0,0,.38)');g.fillStyle=s;g.fillRect(x,y,w,h);
  g.strokeStyle=S[1];g.globalAlpha=.85;g.lineWidth=h*.028;g.strokeRect(x+h*.09,y+h*.09,w-h*.18,h-h*.18);g.globalAlpha=1;let f=h*.66;const font=()=>g.font=`800 ${f}px "Barlow Condensed","Arial Narrow",sans-serif`;font();const m=g.measureText(name).width;if(m>w*.86){f*=w*.86/m;font()}g.textAlign='center';g.textBaseline='middle';g.fillStyle='rgba(0,0,0,.45)';g.fillText(name,x+w/2+h*.02,y+h*.56);g.fillStyle=S[1];g.fillText(name,x+w/2,y+h*.53);
  for(let i=0;i<26;i++){g.fillStyle=`rgba(${Math.random()<.5?'40,28,18':'255,250,240'},${Math.random()*.10})`;g.fillRect(x+rnd(w),y+rnd(h),rnd(w*.05),rnd(3))}for(const a of[.02,.98]){s=g.createLinearGradient(0,y+h*.6,0,y+h);s.addColorStop(0,'rgba(90,50,20,0)');s.addColorStop(1,'rgba(90,50,20,.35)');g.fillStyle=s;g.fillRect(x+w*a-h*.05,y+h*.6,h*.1,h*.4)}g.restore()}
function setSign(id,name,kind='gorev'){const s=signs[id];signCanvas(s.g,0,0,1024,160,name,kind);s.t.needsUpdate=true}

// kavşak olmayan köşeleri yuvarlat (yalnız görüntü)
let NODEC;function curve(P){if(!NODEC){NODEC=new Map();for(const r of W.roads)for(const p of r.p){const k=p[0]+','+p[1];NODEC.set(k,(NODEC.get(k)||0)+1)}}
  let o=P;const fix=new Set(P.filter(b=>NODEC.get(b[0]+','+b[1])>1));for(let it=0;it<2;it++){const n=[o[0]];for(let i=1;i<o.length-1;i++){const a=o[i-1],b=o[i],c=o[i+1];if(fix.has(b)){n.push(b);continue}const la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]),d=Math.min(3.5/(it+1),la/3,lc/3);if(d<.05){n.push(b);continue}n.push([b[0]+(a[0]-b[0])*d/la,b[1]+(a[1]-b[1])*d/la],[b[0]+(c[0]-b[0])*d/lc,b[1]+(c[1]-b[1])*d/lc])}n.push(o[o.length-1]);o=n}return o}

let winMesh,sun,sea;const LIFE=[];
const geoFrom=(ps,ns,cs,us)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(ps,3));if(ns)g.setAttribute('normal',new THREE.Float32BufferAttribute(ns,3));if(cs)g.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));if(us)g.setAttribute('uv',new THREE.Float32BufferAttribute(us,2));if(!ns)g.computeVertexNormals();return g};
// uzun işlerin arasında tarayıcıya nefes aldırır, sayfa donmuş görünmez
let _nf=0;const nefes=()=>performance.now()-_nf<40?null:new Promise(r=>setTimeout(()=>{_nf=performance.now();r()}));
async function buildWorld(scene){
  setupLight(scene);const V3=THREE.Vector3,Y=new V3(0,1,0);
  // arazi
  {const g=new THREE.BufferGeometry(),n=W.nx*W.nz,p=new Float32Array(n*3),c=new Float32Array(n*3),u=new Float32Array(n*2),am=new Float32Array(n),ix=[];
   for(let j=0,k=0;j<W.nz;j++)for(let i=0;i<W.nx;i++,k++){const x=W.x0+i*W.step,z=W.z0+j*W.step,t=W.c[k],f=.94+sr()*.1;p.set([x,W.h[k]/10,z],k*3);c.set(t=='3'?[.35,.45,.45]:t=='2'?[.86*f,.92*f,.78*f]:[f,f,f*.98],k*3);u.set([x/3.2,z/3.2],k*2);am[k]=t=='0'?.52+.34*Math.sin(x/37+Math.sin(z/23)*2)*Math.sin(z/31+x/67):t=='3'?0:1;if(i<W.nx-1&&j<W.nz-1)ix.push(k,k+W.nx,k+1,k+1,k+W.nx,k+W.nx+1)}
   for(const[a,b,s]of[['position',p,3],['color',c,3],['uv',u,2],['aM',am,1]])g.setAttribute(a,new THREE.BufferAttribute(b,s));g.setIndex(ix);g.computeVertexNormals();
   const m=new THREE.Mesh(g,std({map:TEX.toprak_d,normalMap:TEX.toprak_n,normalScale:new THREE.Vector2(.8,.8),splat:1,bake:1,wear:.35,roughness:.96,polygonOffset:true,polygonOffsetFactor:1.5,polygonOffsetUnits:12}));m.receiveShadow=true;m.renderOrder=9;scene.add(m)}
  // sokaklar: hazır yüzey parçaları; merdiven ve köprüler burada örülür
  const RA=new Heap(),RB=new Heap(),deco=new Heap(70);
  const ribbon=(R,r,w,lift,c,us,off=0,a0=0,a1=1)=>{const st=r.k=='steps',step=st?.55:3,P=r.y?r.p:curve(r.p);let prev=null,acc=0;
    for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.02)continue;const n=Math.max(1,Math.round(L/step)),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L;
      const dir=q=>{const m=P[q+1]&&P[q-1]?[P[q+1][0]-P[q-1][0],P[q+1][1]-P[q-1][1]]:[dx,dz],l=Math.hypot(...m)||1,d=(m[0]*dx+m[1]*dz)/l;return d<.55?[dx,dz]:[m[0]/l/d,m[1]/l/d]},d0=dir(i),d1=dir(i+1),es=w>3?[-1,-.33,.33,1]:w>.5?[-1,0,1]:[-1,1];
      for(let s=0;s<=n;s++){const t=s/n,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,ex=s==0?d0:s==n?d1:[dx,dz],px=-ex[1],pz=ex[0],yb=r.y?lerp(r.y[Math.min(i,r.y.length-1)],r.y[Math.min(i+1,r.y.length-1)],t):null,row=es.map(e=>{const X=x+px*(e*w/2+off),Z=z+pz*(e*w/2+off);return[X,yb!==null?yb+lift:(st?H(x,z):H(X,Z))+lift,Z,(e*w/2+w/2)*us,(acc+L*t)*us]});
        if(s>0){const A=R.at(x,z);for(let q=0;q<row.length-1;q++){const o=[prev[q],prev[q+1],row[q+1],row[q]].map(v=>v.slice()),uv=o.map(v=>[v[3],v[4]]);
          if(st){const y=Math.max(o[0][1],o[2][1]);for(const v of o)v[1]=y;const ylo=Math.min(prev[q][1],row[q][1]),he=prev[q][1]<row[q][1]?0:1,e0=he?row:prev,sg=he?1:-1,rz=[[e0[q][0],ylo-.25,e0[q][2]],[e0[q+1][0],ylo-.25,e0[q+1][2]],[e0[q+1][0],y,e0[q+1][2]],[e0[q][0],y,e0[q][2]]],dk=c.clone().multiplyScalar(.55),ru=[[uv[0][0],0],[uv[1][0],0],[uv[1][0],.1],[uv[0][0],.1]];R.quad(A,rz,[dx*sg,0,dz*sg],ru,dk)}
          const v=o.map(k=>[k[0],k[1],k[2]]);up(R,A,[v[0],v[1],v[2]],c,[uv[0],uv[1],uv[2]]);up(R,A,[v[0],v[2],v[3]],c,[uv[0],uv[2],uv[3]])}}
        prev=row}acc+=L}};
  for(const r of W.roads){if(r.k=='steps')ribbon(RB,r,r.w,.03,wt,.4);else if(r.b)ribbon(RA,r,r.w,.1,wt,.3)}
  await nefes();sokaklar(scene);await nefes();RA.build(scene,zeminMat('kopru'),0,1);RB.build(scene,zeminMat('basamak'),0,1);
  for(const p of W.pitch){const v=p.map(q=>new THREE.Vector2(...q)),y=Math.max(...p.map(q=>H(...q)))+.12;for(const f of THREE.ShapeUtils.triangulateShape(v,[]))up(deco,deco.at(...p[0]),f.map(k=>[p[k][0],y,p[k][1]]),col('#3c5f3a'))}
  // binalar
  const tile=new Heap(),flat=new Heap(),plain=new Heap(110),stone=new Heap(),metal=new Heap(150),kaba=new Heap(180),camh=new Heap(150),yap=new Heap(110);
  const solo=(g,c,x,y,z,o={})=>{const m=new THREE.Mesh(g,std({vertexColors:false,color:c,...o}));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;scene.add(m);return m},dome=(x,y,z,r)=>solo(new THREE.SphereGeometry(r,32,14,0,TAU,0,Math.PI/2),'#7f929a',x,y,z,{roughness:.42,metalness:.55}),cone=(x,y,z,r0,r1,h,c,o)=>solo(new THREE.CylinderGeometry(r1,r0,h,20),c,x,y+h/2,z,o);
  const dk=col('#2c2f33');
  const cami=(b,p,cx,cz,w,d)=>{dome(cx,b.t,cz,Math.min(w,d)*.38);cone(cx,b.t+Math.min(w,d)*.38,cz,.12,.02,1.6,'#d8a93c',{metalness:.9,roughness:.3});const[mx,mz]=p[0],y=b.b;cone(mx,y,mz,1.15,.92,26,'#eee7d8');cone(mx,y+17,mz,1.2,1.75,.9,'#e4dcca');cone(mx,y+17.9,mz,1.75,1.75,.9,'#efe9da');cone(mx,y+26,mz,1.2,.02,6.5,'#6f8790',{roughness:.4,metalness:.55})};
  await binalar(scene,{tile,flat,plain,stone,metal,kaba,camh,yap,deco,cami});
  {const[x,z,nx,nz]=W.pois.find(p=>p.id=='aysegul').a;for(const s of[-1.05,1.05]){const X=x+nx*.45+nz*s,Z=z+nz*.45-nx*s,Y=yerY(X,Z);SAKSI2.push({x:X,z:Z,m:yonM(X,Y,Z,nx,nz,.8)});for(const o of[-.16,.16])bitki(yap,X+nz*o,Y+.24,Z-nx*o,.42,s>0?1:2,col('#b7c993'))}}
  await nefes();dukkanlar(scene,{plain,metal,kaba,yap});await nefes();sokakEsya(scene,{metal});await nefes();
  tile.build(scene,std({map:TEX.kiremit_d,normalMap:TEX.kiremit_n,bake:1,wear:.35,roughness:.85,side:THREE.DoubleSide}),1,1);
  // Rumeli Hisarı
  {const st=new THREE.Color(1.5,1.42,1.28),p=W.castle.find(c=>c.r=='outer').p;let far=0;p.forEach((q,i)=>{if(q[0]>p[far][0])far=i});
   const seg=(a,b,g0,g1)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/L*1.4,nz=-(b[0]-a[0])/L*1.4,q=[[a[0]+nx,a[1]+nz],[b[0]+nx,b[1]+nz],[b[0]-nx,b[1]-nz],[a[0]-nx,a[1]-nz]];prism(stone,stone,q,g0,g1,st);addSolid(q,g0,g1);const n=Math.max(1,L/2.4|0);for(let i=0;i<n;i++){const t=(i+.25)/n,u=(i+.75)/n,X=t=>a[0]+(b[0]-a[0])*t,Z=t=>a[1]+(b[1]-a[1])*t;prism(stone,stone,[[X(t)+nx,Z(t)+nz],[X(u)+nx,Z(u)+nz],[X(u)+nx*.4,Z(u)+nz*.4],[X(t)+nx*.4,Z(t)+nz*.4]],g1,g1+1.1,st)}};
   for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/14);for(let k=0;k<n;k++){if(i==far&&k==1)continue;const f=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],q=f(k/n),s=f((k+1)/n),hs=[H(...q),H(...s)];seg(q,s,Math.min(...hs)-3,Math.max(...hs)+8.5)}}
   const ring=(x,z,r,h,cap)=>{const q=[];for(let i=0;i<24;i++)q.push([x+Math.cos(i/24*TAU)*r,z+Math.sin(i/24*TAU)*r]);const g=H(x,z);prism(stone,stone,q,g-6,g+h,st);addSolid(q,g-6,g+h);for(let i=0;i<24;i+=2){const a=q[i],b=q[i+1],k=.86;prism(stone,stone,[a,b,[x+(b[0]-x)*k,z+(b[1]-z)*k],[x+(a[0]-x)*k,z+(a[1]-z)*k]],g+h,g+h+1.4,st)}for(let i=1;i<24;i+=6)for(const y of[.45,.72])kutu(deco,x+Math.cos((i+.5)/24*TAU)*r,g+h*y,z+Math.sin((i+.5)/24*TAU)*r,Math.cos((i+.5)/24*TAU),Math.sin((i+.5)/24*TAU),.5,1.7,.12,col('#1d1916'));if(cap)cone(x,g+h,z,r*.72,.1,r*.85,'#77878d',{roughness:.5,metalness:.4})};
   ring(764,212,11,22,1);ring(684,310,12,24,1);ring(706,106,11.5,26,1);for(const q of[[692,264],[688,224],[697,137],[738,178],[769,300],[733,322],[741,119]])ring(q[0],q[1],4.2,13)}
  // Fatih Sultan Mehmet Köprüsü
  {const x0=566,x1=1728,y=65,zc=x=>-465-(x-568)/1158*70,gr=col('#c3cacd'),dk2=col('#5d6167');for(let x=x0;x<x1;x+=29){const a=zc(x),b=zc(x+29);prism(metal,metal,[[x,a-19],[x+29,b-19],[x+29,b+19],[x,a+19]],y-3,y,gr,dk2)}
   for(const tx of[612,1690])for(const s of[-17,17]){const z=zc(tx)+s;prism(metal,metal,[[tx-2.5,z-2],[tx+2.5,z-2],[tx+2.5,z+2],[tx-2.5,z+2]],10,118,gr);if(s>0)for(const h of[84,112])prism(metal,metal,[[tx-1.5,z-34],[tx+1.5,z-34],[tx+1.5,z],[tx-1.5,z]],h,h+4,gr)}
   const P=[];for(const s of[-17,17]){let pv;for(let i=0;i<=60;i++){const t=i/60,x=612+1078*t,yy=70+48*(2*t-1)**2,q=[x,yy,zc(x)+s];if(pv)for(const o of[0,.35])P.push(pv[0],pv[1]+o,pv[2],q[0],q[1]+o,q[2]);P.push(...q,x,y,zc(x)+s);pv=q}}
   scene.add(new THREE.LineSegments(geoFrom(P,P.map(()=>0)),new THREE.LineBasicMaterial({color:'#6b777e'})))}
  addSolid([[-69.2,154.4],[-66.8,154.4],[-66.8,156.3],[-69.2,156.3]],100,121.5);
  // Taksi durağı kulübesi
  {const[x,z]=W.pois.find(p=>p.id=='taksi').a,cz=z+1,y=H(x,cz)+.1,sari=col('#f2b50c'),siyah=col('#1b1c1f'),cam_=col('#7fa3b3');const gri=col('#8f9498'),ahsap=col('#6b4a2e');
   // beton taban, sac paneller (kaburgalı), alüminyum doğrama, gerçek cam, içeride masa ve sandalye
   kutu(kaba,x,y-.02,cz,0,-1,3.3,.2,2.3,col('#a9a59c'));kutu(plain,x,y+.1,cz,0,-1,2.9,.04,1.9,col('#5b564e'));
   for(const s of[-1,1]){kutu(plain,x,y+.52,cz+s*.97,0,-1,2.94,.86,.05,sari);kutu(plain,x+s*1.47,y+.52,cz,0,-1,.05,.86,1.94,sari);for(let k=-6;k<=6;k++)kutu(plain,x+k*.22,y+.52,cz+s*1,0,-1,.035,.8,.025,col('#d99f0a'));for(let k=-4;k<=4;k++)kutu(plain,x+s*1.5,y+.52,cz+k*.21,0,-1,.025,.8,.035,col('#d99f0a'));
    kutu(metal,x,y+.98,cz+s*.98,0,-1,3.06,.07,.1,siyah);kutu(metal,x+s*1.49,y+.98,cz,0,-1,.1,.07,2.0,siyah);kutu(metal,x,y+2.1,cz+s*.98,0,-1,3.02,.09,.07,siyah);kutu(metal,x+s*1.48,y+2.1,cz,0,-1,.07,.09,1.96,siyah);
    for(const a of[-1.47,-.5,.5,1.47])kutu(metal,x+a,y+1.54,cz+s*.97,0,-1,.06,1.1,.06,siyah);kutu(metal,x+s*1.47,y+1.54,cz,0,-1,.05,1.1,.05,siyah);
    for(const a of[-.985,0,.985])panel(camh,x+a,y+1.54,cz+s*.97,0,s,.9,1.06,wt);for(const b of[-.48,.48])panel(camh,x+s*1.47,y+1.54,cz+b,s,0,.9,1.06,wt)}
   kutu(plain,x-.5,y+.78,cz+.35,0,-1,1.3,.05,.6,ahsap);for(const a of[-1.08,.08])kutu(metal,x+a,y+.44,cz+.35,0,-1,.05,.66,.5,gri);kutu(plain,x-.75,y+.98,cz+.45,0,-1,.42,.3,.04,siyah);kutu(plain,x+.75,y+.5,cz-.25,0,-1,.46,.07,.46,siyah);kutu(plain,x+.75,y+.82,cz-.46,0,-1,.46,.5,.05,siyah);kutu(metal,x+.75,y+.3,cz-.25,0,-1,.06,.38,.06,gri);kutu(plain,x+.2,y+1.65,cz+.93,0,-1,.6,.42,.02,col('#e8e2d2'));
   kutu(metal,x,y+2.2,cz,0,-1,3.7,.1,2.8,siyah);kutu(plain,x,y+2.27,cz,0,-1,3.6,.05,2.7,gri);for(const a of[-1,0,1])kutu(glow,x+a,y+2.135,cz-1.2,0,-1,.5,.03,.08,wt);kutu(metal,x+1.2,y+2.45,cz+.7,0,-1,.7,.36,.5,col('#c9c8c4'));
   for(let i=0;i<14;i++)for(let j=0;j<2;j++)kutu(plain,x-1.4+i*.215,y+.72+j*.13,cz-1.02,0,-1,.215,.13,.012,(i+j)%2?siyah:sari);
   const t=canvasTex(1024,170,g=>signCanvas(g,0,0,1024,170,'TAKSİ DURAĞI','taksi'));for(const s of[1,-1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(3.3,.55),std({vertexColors:false,map:t,emissive:'#fff',emissiveMap:t,emissiveIntensity:.35,roughness:.4}));m.position.set(x,y+2.6,cz-s*1.03);m.rotation.y=s>0?Math.PI:0;scene.add(m)}kutu(plain,x,y+2.6,cz,0,-1,3.36,.6,2,siyah);
   for(const a of[-2.6,2.6]){for(let k=-2;k<=2;k++)kutu(plain,x+a,y+.42,cz-.3+k*.1,0,-1,.46,.035,.08,ahsap);for(const q of[-.18,.18])for(const r of[-.18,.18])kutu(metal,x+a+q,y+.2,cz-.3+r,0,-1,.04,.42,.04,siyah)}
   addSolid([[x-1.5,cz-1],[x+1.5,cz-1],[x+1.5,cz+1],[x-1.5,cz+1]],y-1,y+2.8)}
  // Boğaziçi Üniversitesi, Güney Kampüs girişi: meydandan inen giriş ve çıkış yolunun üstünde
  {const cx=-38.45,cz=212.25,nx=-.696,nz=-.718,rx=nz,rz=-nx,at=(r,o=0)=>[cx+rx*r+nx*o,cz+rz*r+nz*o],W0=8.2,hs=[-W0,0,W0].map(r=>H(...at(r))),top=Math.max(...hs)+4.7,krem=col('#e9dfc8'),koyu=col('#3a4048'),beyaz=col('#f4f1ea'),kir=col('#c8372d');
   const tasK=(r,o,w,d,y0,y1)=>{const[x,z]=at(r,o),h=y1-y0,my=(y0+y1)/2;for(const[ax,az,ww,dd]of[[nx,nz,w,d],[-nx,-nz,w,d],[nz,-nx,d,w],[-nz,nx,d,w]])panel(stone,x+ax*dd/2,my,z+az*dd/2,ax,az,ww,h,wt,[0,0,ww/2.2,h/2.2]);const c=at(r,o);kutu(plain,c[0],y1+.07,c[1],nx,nz,w+.18,.14,d+.18,krem)};
   const kati=(r,o,w,d,t)=>addSolid([[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>at(r+a*w/2,o+b*d/2)),0,t);
   [-W0,0,W0].forEach((r,i)=>{tasK(r,0,1.25,1.25,hs[i]-.8,top);kati(r,0,1.25,1.25,top)});
   {const[x,z]=at(0);kutu(plain,x,top+.75,z,nx,nz,W0*2+1.9,1.22,.95,krem);kutu(plain,x,top+1.42,z,nx,nz,W0*2+2.3,.14,1.3,koyu);kutu(plain,x,top+.17,z,nx,nz,W0*2+2.1,.12,1.12,koyu)}
   for(const s of[1,-1]){const[x,z]=at(0,s*.49),t=canvasTex(2048,150,(g,w,h)=>{g.fillStyle='#17325c';g.textAlign='center';g.textBaseline='middle';g.font='800 100px "Barlow Condensed",sans-serif';g.letterSpacing='10px';g.fillText('BOĞAZİÇİ ÜNİVERSİTESİ',w/2,h/2+4);g.font='700 44px "Barlow Condensed",sans-serif';g.letterSpacing='5px';for(const k of[.12,.88])g.fillText('GÜNEY KAMPÜS',w*k,h/2+3)}),m=new THREE.Mesh(new THREE.PlaneGeometry(14.6,1.07),std({vertexColors:false,map:t,transparent:true,roughness:.7}));m.position.set(x,top+.75,z);m.rotation.y=Math.atan2(nx*s,nz*s);m.receiveShadow=true;scene.add(m)}
   // yan duvarlar, demir parmaklık
   for(const s of[-1,1]){const L=s<0?4.6:6,r=s*(W0+.62+L/2),y=Math.min(H(...at(r-L/2)),H(...at(r+L/2)));tasK(r,0,L,.45,y-.8,y+1.05+Math.abs(H(...at(r-L/2))-H(...at(r+L/2))));kati(r,0,L,.45,y+3);for(let k=-L/2+.2;k<L/2;k+=.24){const[x,z]=at(r+k);kutu(metal,x,y+1.9,z,nx,nz,.035,1.4,.035,koyu)}for(const h of[1.45,2.5]){const[x,z]=at(r);kutu(metal,x,y+h,z,nx,nz,L,.05,.05,koyu)}}
   // güvenlik kulübesi, ortada
   {const[x,z]=at(0,-2.6),y=H(x,z);kutu(plain,x,y+.55,z,nx,nz,1.7,1.5,2.2,krem);kutu(metal,x,y+1.75,z,nx,nz,1.62,.95,2.12,col('#6f93a6'));for(const a of[-1,1])for(const b of[-1,1]){const q=at(a*.8,-2.6+b*1.05);kutu(plain,q[0],y+1.75,q[1],nx,nz,.1,.95,.1,beyaz)}kutu(plain,x,y+2.3,z,nx,nz,2.1,.16,2.6,koyu);kati(0,-2.6,1.7,2.2,y+2.4)}
   // kalkık bariyerler
   for(const s of[-1,1]){const[x,z]=at(s*1.25,-1.6),y=H(x,z);kutu(metal,x,y+.5,z,nx,nz,.32,1.1,.32,col('#e0a92a'));for(let k=0;k<8;k++){const q=at(s*(1.25+.16+k*.17),-1.6),c=k%2?kir:beyaz,A=metal.at(...q),e=at(s*(1.25+.16+(k+1)*.17),-1.6),y0=y+1+k*.48,y1=y0+.48;for(const w of[-1,1])metal.quad(A,[[q[0]+nx*.05*w,y0-.05,q[1]+nz*.05*w],[e[0]+nx*.05*w,y1-.05,e[1]+nz*.05*w],[e[0]+nx*.05*w,y1+.09,e[1]+nz*.05*w],[q[0]+nx*.05*w,y0+.09,q[1]+nz*.05*w]],[nx*w,0,nz*w],null,c)}}
   for(const r of[-W0/2,W0/2]){const[x,z]=at(r);kutu(glow,x,top+.08,z,nx,nz,1.3,.05,.3,wt)}}
  RM.build(scene,std({bake:1,wear:.9,roughness:.6,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-7,polygonOffsetUnits:-60}),0,1);
  plain.build(scene,std({side:THREE.DoubleSide,wear:.4,roughness:.86}),1,1,75);deco.build(scene,std({side:THREE.DoubleSide,wear:.35,roughness:.95}),0,1,75);metal.build(scene,std({side:THREE.DoubleSide,roughness:.45,metalness:.35}),0,1,70);
  kaba.build(scene,std({side:THREE.DoubleSide,wear:.45,roughness:.85,bake:1}),1,1,260);camh.build(scene,std({side:THREE.DoubleSide,color:'#5d7a78',transparent:true,opacity:.38,roughness:.06,depthWrite:false}),0,0,90);yap.build(scene,std({map:TEX.yaprak,alphaTest:.38,side:THREE.DoubleSide,wear:.3,roughness:.75,color:new THREE.Color(1.1,1.1,1.1),envMapIntensity:.3}),1,1,60);flat.build(scene,std({side:THREE.DoubleSide,wear:.6,bake:1,roughness:.92}),1,1);stone.build(scene,std({map:TEX.tas_d,normalMap:TEX.tas_n,roughness:.92,wear:.4,side:THREE.DoubleSide}),1,1);glow.build(scene,new THREE.MeshBasicMaterial({vertexColors:true,color:new THREE.Color(3.2,2.9,2.4)}),0,0);
  // açık camlar
  {const h=new Heap(),q=(x,y,z,w,t,c)=>panel(h,x,y,z,0,1,w,t,col(c));q(60,50,60,1.62,1.72,'#efe8da');q(60,50,60.01,1.25,1.35,'#4a2f1c');q(60,50.25,60.012,.9,.5,'#8a5a30');q(60.2,50.3,60.014,.3,.36,'#c9944e');q(60,49.6,60.015,1.25,.5,'#38231a');kutu(h,60,49.12,60.1,0,1,1.8,.09,.3,col('#ddd4c3'));for(const s of[-1,1])for(let i=0;i<5;i++)q(60+s*(.6-i*.075),50,60.03+(i%2)*.04,.09,1.35,i%2?'#f0d9a8':'#d9b87e');
   const a=h.at(60,60);for(const s of[-1,1]){const x=60+s*.66,e=60+s*1.08,d=60.56;h.quad(a,[[x,49.33,60.02],[e,49.33,d],[e,50.67,d],[x,50.67,60.02]],[0,0,1],null,col('#8fb3c4'));const fr=(y,t)=>h.quad(a,[[x,y,60.03],[e,y,d+.01],[e,y+t,d+.01],[x,y+t,60.03]],[0,0,1],null,col('#f7f3ea'));fr(49.33,.08);fr(50.59,.08);fr(50,.04);kutu(h,e,50,d,0,1,.07,1.34,.05,col('#f7f3ea'))}
   const g=h.geo(a);g.translate(-60,-50,-60);winMesh=new THREE.InstancedMesh(g,std({side:THREE.DoubleSide,roughness:.5,emissive:'#5a3512',emissiveIntensity:.35}),W.wins.length);winMesh.frustumCulled=false;winMesh.castShadow=true;W.wins=W.wins.map((w,i)=>({x:w[0],y:w[1],z:w[2],nx:w[3],nz:w[4],i,open:true,t:0}));W.wins.forEach(w=>setWin(w,true));scene.add(winMesh)}
  seed=1551888942;for(const f of[trees,cars,bogaz,canlilar,mahalle,okulKur]){await nefes();f(scene)}}
const RM=new Heap(),glow=new Heap();const _pd=new Set();function NET_DUP(x,z){const k=Math.round(x/9)+','+Math.round(z/9);if(_pd.has(k))return true;_pd.add(k);return false}


function bogaz(scene){const hc=document.createElement('canvas');hc.width=hc.height=512;const g=hc.getContext('2d'),d=g.createImageData(512,512),K=[];for(let i=0;i<26;i++){const a=rnd(TAU),f=1+Math.random()*13|0;K.push([Math.round(Math.cos(a)*f),Math.round(Math.sin(a)*f),rnd(TAU),1/(1+f*.35)])}for(let y=0,i=0;y<512;y++)for(let x=0;x<512;x++,i+=4){let v=0;for(const[a,b,p,w]of K)v+=Math.sin((a*x+b*y)/512*TAU+p)*w;d.data[i]=d.data[i+1]=d.data[i+2]=128+v*17;d.data[i+3]=255}g.putImageData(d,0,0);
  const n=normalFrom(hc,3.2);n.repeat.set(170,170);sea=new THREE.Mesh(new THREE.PlaneGeometry(7000,7000),std({vertexColors:false,color:'#1a5563',normalMap:n,normalScale:new THREE.Vector2(.55,.55),roughness:.16,metalness:.05,envMapIntensity:1.15}));sea.rotation.x=-Math.PI/2;sea.position.set(1200,.35,200);sea.receiveShadow=false;scene.add(sea);
  // Anadolu yakası
  const pg=new THREE.PlaneGeometry(1500,4200,60,130);pg.rotateX(-Math.PI/2);const P=pg.attributes.position,ah=(x,z)=>Math.max(-3,Math.min(1,(x-1560-50*Math.sin(z/300))/330)*(70+34*Math.sin(z/210)+22*Math.sin(x/130+z/90)+9*Math.sin(x/41)*Math.sin(z/53))),am=new Float32Array(P.count).fill(1),cc=[];for(let i=0;i<P.count;i++){const x=P.getX(i)+2300,z=P.getZ(i)+100;P.setXYZ(i,x,ah(x,z),z);const k=.62+.22*Math.sin(x/47)*Math.sin(z/39);cc.push(k,k*1.04,k*.86)}pg.setAttribute('aM',new THREE.BufferAttribute(am,1));pg.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));const uv=pg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*300,uv.getY(i)*840);pg.computeVertexNormals();scene.add(new THREE.Mesh(pg,std({map:TEX.toprak_d,splat:1,wear:.5,roughness:1})));
  const m=new THREE.Matrix4(),q=new THREE.Quaternion(),Y=new THREE.Vector3(0,1,0),N=1300,b=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),std({vertexColors:false,wear:.3}),N),rf=new THREE.InstancedMesh(new THREE.ConeGeometry(.74,1,4,1),std({vertexColors:false,color:'#b8593a'}),N),tb=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),std({vertexColors:false}),2600);
  for(let i=0;i<N;i++){const sh=sr()<.35,x=(sh?1585:1600)+sr()*(sh?50:520),z=-1600+sr()*3400,w=8+sr()*9,h=6+sr()*9,y=Math.max(1,ah(x,z)),a=sr()*3;q.setFromAxisAngle(Y,a);b.setMatrixAt(i,m.compose(new THREE.Vector3(x,y+h/2-2,z),q,new THREE.Vector3(w,h+2,w)));b.setColorAt(i,FACADE[sr()*14|0]);q.setFromAxisAngle(Y,a+Math.PI/4);rf.setMatrixAt(i,m.compose(new THREE.Vector3(x,y+h+.4,z),q,new THREE.Vector3(w*1.02,3,w*1.02)))}
  const tg=['#4f6b38','#5d7a40','#45603a','#6f8447'].map(col);for(let i=0;i<2600;i++){const x=1590+sr()*700,z=-1700+sr()*3600,s=4+sr()*6;tb.setMatrixAt(i,m.compose(new THREE.Vector3(x,Math.max(0,ah(x,z))+s*.4,z),q,new THREE.Vector3(s,s*.85,s)));tb.setColorAt(i,tg[sr()*4|0])}for(const o of[b,rf,tb]){o.frustumCulled=false;scene.add(o)}
  // Şehir Hatları vapuru
  const bx=new THREE.BoxGeometry(1,1,1),cy=new THREE.CylinderGeometry(1,1,1,18),hull=loft([[-2.4,3.6,18,0],[-1,4.4,20,0],[1.4,5,21.5,0],[1.8,5,21.5,0]],36,4),win=[];for(let s=0;s<2;s++)for(let i=0;i<13;i++)for(const x of[-1,1])win.push([bx,'#24323b',x*(4.3-s*.5),3.3+s*2.7,-13+i*2.1,.1,1,1.3]);
  const v=new THREE.Mesh(merge([[hull,(x,y)=>y<.2?'#1c2126':'#f4f1ea'],[bx,'#f4f1ea',0,3.1,0,8.5,2.6,29],[bx,'#d9b04a',0,4.5,0,9.2,.22,31],[bx,'#f4f1ea',0,5.8,0,7.5,2.5,25],[bx,'#e9e4d8',0,7.2,0,8.4,.22,28],[bx,'#f4f1ea',0,8.5,8,4.2,2.4,4],[cy,'#d9a92c',0,9.8,-2,1.3,5,1.7],[cy,'#1c2126',0,12.4,-2,1.35,.8,1.75],...win]),std({roughness:.5}));v.castShadow=true;scene.add(v);
  const wake=new THREE.Mesh(new THREE.PlaneGeometry(16,90),new THREE.MeshBasicMaterial({map:canvasTex(64,256,g=>{for(let i=0;i<500;i++){const y=Math.random()*256,s=.2+y/256*.8;g.fillStyle=`rgba(255,255,255,${(1-y/256)*.35})`;g.fillRect(32+(Math.random()-.5)*60*s,y,rnd(5),rnd(3))}}),transparent:true,depthWrite:false}));wake.rotation.x=-Math.PI/2;scene.add(wake);LIFE.push((dt,t)=>{const k=(t/1000*7)%2600-1300;v.position.set(1130,.2+Math.sin(t/900)*.25,k);v.rotation.z=Math.sin(t/1300)*.02;wake.position.set(1130,.5,k-62)})}

function canlilar(scene){
  // martılar
  {const wing=s=>geoFrom([0,0,.16,0,0,-.14,s*.62,.02,.05, 0,0,-.14,s*.62,.02,-.12,s*.62,.02,.05, s*.62,.02,.05,s*.62,.02,-.12,s*1.15,0,-.16],null,[1,1,1,1,1,1,.8,.83,.86,1,1,1,.8,.83,.86,.8,.83,.86,.8,.83,.86,.8,.83,.86,.12,.13,.15]),bd=()=>merge([[S,'#fbfaf6',0,0,0,.085,.08,.3],[S,'#fbfaf6',0,.04,.28,.06,.06,.075],[new THREE.ConeGeometry(.02,.1,6),'#e8a32c',0,.035,.38,1,1,1,1.57]]),mt=std({side:THREE.DoubleSide,roughness:.7}),B=bd(),wl=wing(1),wr=wing(-1),F=[];for(let i=0;i<16;i++){const g=new THREE.Group(),a=new THREE.Mesh(wl,mt),b=new THREE.Mesh(wr,mt);g.add(new THREE.Mesh(B,mt),a,b);g.scale.setScalar(1.25);scene.add(g);F.push({g,a,b,r:rnd(16,60),h:rnd(17,34),p:rnd(TAU),w:rnd(.12,.24)*(i%2?1:-1),cx:rnd(-50,50),cz:rnd(-50,50)})}
   LIFE.push((dt,t)=>{t/=1000;for(const f of F){const a=f.p+t*f.w,x=G.x+f.cx+Math.cos(a)*f.r,z=G.z+f.cz+Math.sin(a)*f.r;f.g.position.set(x,G.y+f.h+Math.sin(t*.4+f.p)*3,z);f.g.rotation.set(0,Math.atan2(-Math.sin(a)*f.w,Math.cos(a)*f.w),0);f.g.rotation.z=f.w>0?-.3:.3;const gl=Math.sin(t*.5+f.p*3)>.1?1:.18,w=Math.sin(t*8+f.p)*.55*gl+.12;f.a.rotation.z=w;f.b.rotation.z=-w}})}
  // sokak kedileri
  {const mk=(c1,c2)=>{const f=(x,y,z)=>Math.sin(z*42+y*8)>.35?c2:c1;return[merge([[loft([[-.17,.035,.03,0],[-.1,.075,.075,0],[.02,.07,.07,.01],[.12,.066,.074,.005],[.2,.045,.05,0]],16,4),f,0,.24,0,1,1,1,1.57],[S,c1,0,.35,.21,.068,.062,.06],[new THREE.ConeGeometry(.026,.055,4),c2,-.036,.415,.2],[new THREE.ConeGeometry(.026,.055,4),c2,.036,.415,.2],[S,'#cfe06a',-.026,.36,.263,.012,.012,.006],[S,'#cfe06a',.026,.36,.263,.012,.012,.006],[S,'#e79a92',0,.338,.27,.008,.006,.006],...[-.042,.042].flatMap(x=>[-.12,.13].map(z=>[C,c1,x,.1,z,.019,.21,.019]))]),merge([[loft([[0,.018,.018,0],[.12,.016,.016,-.03],[.24,.012,.012,-.02],[.3,.006,.006,.01]],10,4),f]])]},V=[mk('#d98a3c','#a85c22'),mk('#8b8780','#55524d'),mk('#efe9dd','#2c2826'),mk('#33302e','#24211f')],mt=std({roughness:.95}),L=[];
   for(const p of W.pois.concat(W.pois.filter(p=>p.id)).filter(()=>sr()<.5)){const e=(sr()<.5?-1:1)*(1.6+sr()*2.5),x=p.a[0]+p.a[2]*(1+sr())+p.a[3]*e,z=p.a[1]+p.a[3]*(1+sr())-p.a[2]*e;if(blocked(x,0,z))continue;const v=V[sr()*4|0],g=new THREE.Group(),b=new THREE.Mesh(v[0],mt),t=new THREE.Mesh(v[1],mt);t.position.set(0,.27,-.18);t.rotation.x=-.5;b.castShadow=true;g.add(b,t);g.position.set(x,yerY(x,z),z);g.rotation.y=sr()*6;scene.add(g);L.push({g,b,t,p:sr()*9,x,z,s:0})}
   LIFE.push((dt,t)=>{t/=1000;for(const c of L){const d=Math.hypot(c.x-G.x,c.z-G.z);c.g.visible=d<55;if(d>55)continue;c.t.rotation.z=Math.sin(t*1.7+c.p)*.5;c.b.scale.y=1+Math.sin(t*2.2+c.p)*.012;if(d<2.6&&!c.s){c.s=1.6;c.g.rotation.y=Math.atan2(c.x-G.x,c.z-G.z)}if(c.s>0){c.s=Math.max(0,c.s-dt);const v=3.6*dt,x=c.x+Math.sin(c.g.rotation.y)*v,z=c.z+Math.cos(c.g.rotation.y)*v;if(!blocked(x,0,z)&&H(x,z)>1){c.x=x;c.z=z}else c.g.rotation.y+=1.3;c.g.position.set(c.x,yerY(c.x,c.z)+Math.abs(Math.sin(t*16))*.07,c.z)}}})}
  // havada süzülen polen
  {const N=TOUCH?70:170,p=new Float32Array(N*3);for(let i=0;i<N*3;i++)p[i]=rnd(-14,14);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));const m=new THREE.Points(g,new THREE.PointsMaterial({size:.05,map:SOFT(),transparent:true,opacity:.55,depthWrite:false,color:'#fff0c8'}));m.frustumCulled=false;scene.add(m);LIFE.push((dt,t)=>{t/=1000;for(let i=0;i<N;i++){let x=p[i*3]+(.35+.3*Math.sin(t*.5+i))*dt,y=p[i*3+1]+Math.sin(t*.8+i*2)*.12*dt,z=p[i*3+2]+.22*Math.cos(t*.4+i)*dt;p[i*3]=x>14?-14:x;p[i*3+1]=y;p[i*3+2]=z>14?-14:z<-14?14:z}g.attributes.position.needsUpdate=true;m.position.set(G.x,G.y+7,G.z)})}}
let _soft;const SOFT=()=>_soft||(_soft=canvasTex(64,64,g=>{const a=g.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,'rgba(255,255,255,1)');a.addColorStop(.35,'rgba(255,255,255,.6)');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.fillRect(0,0,64,64)}));
const _o=new THREE.Object3D();
function setWin(w,open){w.open=open;_o.position.set(w.x+w.nx*.05,w.y,w.z+w.nz*.05);_o.rotation.set(0,Math.atan2(w.nx,w.nz),0);_o.scale.setScalar(open?1:1e-4);_o.updateMatrix();winMesh.setMatrixAt(w.i,_o.matrix);winMesh.instanceMatrix.needsUpdate=true}

// Sokak ağı: yaya yürüyüşü ve yol tarifi
const NET={n:[],k:new Map()};
function buildNet(){const id=p=>{const k=p[0]+','+p[1];let i=NET.k.get(k);if(i===undefined){NET.k.set(k,i=NET.n.length);NET.n.push({x:p[0],z:p[1],e:[]})}return i};
  for(const r of W.roads){if(r.b||/motorway|_link/.test(r.k))continue;for(let i=0;i<r.p.length-1;i++){const a=id(r.p[i]),b=id(r.p[i+1]),L=Math.hypot(r.p[i][0]-r.p[i+1][0],r.p[i][1]-r.p[i+1][1]);NET.n[a].e.push([b,L]);NET.n[b].e.push([a,L])}}
  // ana ağa bağlı olmayan parçaları ele
  let best=0,bs=0;const seen=new Int32Array(NET.n.length);let c=0;for(let i=0;i<NET.n.length;i++){if(seen[i])continue;c++;let s=0;const q=[i];seen[i]=c;while(q.length){const a=q.pop();s++;for(const[b]of NET.n[a].e)if(!seen[b]){seen[b]=c;q.push(b)}}if(s>bs){bs=s;best=c}}
  NET.n.forEach((n,i)=>n.ok=seen[i]==best)}
const nearNode=(x,z)=>{let b=-1,d=1e9;NET.n.forEach((n,i)=>{if(!n.ok)return;const q=(n.x-x)**2+(n.z-z)**2;if(q<d){d=q;b=i}});return b};
function route(x,z,X,Z){const s=nearNode(x,z),t=nearNode(X,Z),D=new Float64Array(NET.n.length).fill(1e9),P=new Int32Array(NET.n.length).fill(-1),done=new Uint8Array(NET.n.length),q=[[0,t]];D[t]=0;
  while(q.length){let m=0;for(let i=1;i<q.length;i++)if(q[i][0]<q[m][0])m=i;const[d,a]=q[m];q[m]=q[q.length-1];q.pop();if(done[a])continue;done[a]=1;if(a==s)break;for(const[b,L]of NET.n[a].e)if(d+L<D[b]){D[b]=d+L;P[b]=a;q.push([d+L,b])}}
  const o=[];for(let a=s;a>=0;a=P[a])o.push([NET.n[a].x,NET.n[a].z]);o.push([X,Z]);return o}
function streetAt(x,z){let b='',d=14*14;for(const r of W.roads){if(!r.n||r.b)continue;const bb=r.bb||(r.bb=[Math.min(...r.p.map(p=>p[0])),Math.max(...r.p.map(p=>p[0])),Math.min(...r.p.map(p=>p[1])),Math.max(...r.p.map(p=>p[1]))]);if(x<bb[0]-14||x>bb[1]+14||z<bb[2]-14||z>bb[3]+14)continue;for(let i=0;i<r.p.length-1;i++){const a=r.p[i],c=r.p[i+1],dx=c[0]-a[0],dz=c[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1),q=(a[0]+dx*t-x)**2+(a[1]+dz*t-z)**2;if(q<d){d=q;b=r.n}}}return b}
