// Yalnız Durak Copy'nin (Nafi Baba Camii'nin altı) önünde satılır; sen oradayken müşteri de gelir.
// Radyo Boğaziçi partisine çakma bilet: yoldan geçene 15 ₺'ye satılır, dörtte bir ihtimalle yakalanıp 200 ₺ ceza ödersin (paran yetmezse cebindeki kadar).
const BILET={fiyat:15,ceza:200,risk:.25},BIL_OK=['"Kapıda sorun çıkmaz di mi?"','"Oha, çok ucuzmuş!"','"Hologramı nerede bunun?"','"İki kişi girebiliyor muyuz?"','"Radyo Boğaziçi diye yazıyor, tamam."'],BIL_YOK=['"Ben Radyo Boğaziçi\'ndenim, bu bilet çakma!"','"Boğaziçi\'ni tek ğ ile yazmışsın, sahte bu!"','"O parti geçen haftaydı, yakalandın!"'];
const DCOPY={p:null,x:0,z:0,i:-1,r:7,ic:0,t:0};
const durakta=()=>DCOPY.p&&!room&&Math.hypot(G.x-DCOPY.x,G.z-DCOPY.z)<DCOPY.r;
const durakYakin=()=>DCOPY.p&&!room&&Math.hypot(G.x-DCOPY.x,G.z-DCOPY.z)<45;   // sen yaklaşırken müşteri de yola çıkar
function durakKur(){const p=DCOPY.p=EKD.find(p=>p.m=='durak');if(!p)return;const[x,z,nx,nz]=p.a,at=(a,o)=>[x+nx*o+nz*a,z+nz*o-nx*a];[DCOPY.x,DCOPY.z]=at(0,3.2);
 // yaya ağına kapı önü eklenir: gelen geçen buradan da dolaşır
 const Y=NET.n.map((n,i)=>[i,Math.hypot(n.x-DCOPY.x,n.z-DCOPY.z)]).filter(([i])=>NET.n[i].ok).sort((a,b)=>a[1]-b[1]).slice(0,2),k=DCOPY.i=NET.n.length;NET.n.push({x:DCOPY.x,z:DCOPY.z,e:Y,ok:true});for(const[i,l]of Y)NET.n[i].e.push([k,l]);
 // kapının yanında fotokopi makinesi
 const[X,Z]=at(-2.75,.5),m=new THREE.Mesh(merge([[B,'#d9dcdd',0,.42,0,.8,.8,.6],[B,'#2f3437',0,.86,0,.84,.09,.62],[B,'#e8eaea',0,.95,-.04,.7,.1,.5],[B,'#3f7fbf',.3,.93,.27,.16,.03,.08],[B,'#f7f6f0',-.5,.62,0,.24,.05,.34],[B,'#8d9496',-.5,.585,0,.28,.02,.4],[B,'#2f3437',0,.3,.302,.7,.02,.01],[B,'#2f3437',0,.52,.302,.7,.02,.01]]),shinyMat);m.position.set(X,yerY(X,Z),Z);m.rotation.y=Math.atan2(nx,nz);m.castShadow=m.receiveShadow=true;scene.add(m);
 addSolid([at(-3.2,.15),at(-2.3,.15),at(-2.3,.85),at(-3.2,.85)],m.position.y-1,m.position.y+1);
 LIFE.push(dt=>{const ic=durakta();if(ic&&!DCOPY.ic&&G.mode=='out'&&!sayOpen&&!G.tak){DCOPY.ic=1;toast('Durak Copy: çakma biletler sıcak sıcak çıktı, gelen geçene sat')}if(!ic&&Math.hypot(G.x-DCOPY.x,G.z-DCOPY.z)>DCOPY.r+6)DCOPY.ic=0;if(durakYakin()&&(DCOPY.t-=dt)<0){DCOPY.t=2.5;musteri()}})}
// ortalıkta müşteri azsa caddeden biri daha gelir
function musteri(){if(npcs.filter(n=>!n.f&&!n.bil&&n.st=='walk'&&Math.hypot(n.x-DCOPY.x,n.z-DCOPY.z)<24).length>2||npcs.filter(n=>!n.f).length>(TOUCH?20:30))return;
 const fx=-Math.sin(G.cy),fz=-Math.cos(G.cy),C=[];for(const[b]of NET.n[DCOPY.i].e)for(const[a]of NET.n[b].e){const q=NET.n[a],d=Math.hypot(q.x-G.x,q.z-G.z);if(a!=DCOPY.i&&d>14&&d<48)C.push([a,b,((q.x-G.x)*fx+(q.z-G.z)*fz)/d>.5&&duz(G.x,G.z,q.x,q.z)?1:0])}if(!C.length)return;C.sort((p,q)=>p[2]-q[2]);const E=C.filter(c=>c[2]==C[0][2]),[a,b]=pick(E),n=mkNpc(NET.n[a].x,NET.n[a].z);n.a=a;n.b=b;n.s=0;n.v=rnd(1.7,2.2)}
// sen yakındayken bilet almamış yayalar dükkâna sapar
const biletYon=(n,op)=>durakYakin()&&!n.bil&&op.some(e=>e[0]==DCOPY.i)?DCOPY.i:null;
function biletAct(){if(!durakta())return null;let n=null,bd=2.8;for(const q of npcs){if(q.f||q.bil||q.st!='walk'||q.kim||q===MEH.n)continue;const d=Math.hypot(q.x-G.x,q.z-G.z);if(d<bd){bd=d;n=q}}return n?{t:'Çakma parti bileti sat, 15 ₺',f:()=>biletSat(n)}:null}
function biletSat(n){n.bil=1;G.yaw=Math.atan2(n.x-G.x,n.z-G.z);if(Math.random()<BILET.risk){const c=Math.min(BILET.ceza,S0.p);n.st='konus';n.t=-1.5;SES.bad();CAM.sh=.15;if(c)give(0,-c);toast(pick(BIL_YOK)+' Ceza: -'+c+' ₺','r');return}
  n.st='happy';n.t=4;n.dn=Math.random()*7|0;give(0,BILET.fiyat);toast('Bilet satıldı: +15 ₺. '+pick(BIL_OK),'g')}
