// Espumoso: gir, masaya otur, çay kahve tatlı söyle, oturduğun yerden masaları kes. Kestikçe adrenalin yükselir, hepsi bitince tavan yapar.
const KESIL=[['sarı kazaklıyı','#e6b12f','#6b3a1f'],['kırmızılıyı','#c22f4d','#1f140e'],['yeşilliyi','#2f8f6a','#c79a55'],['beyazlıyı','#f0ede4','#2a1710'],['maviliyi','#2f6db0','#d9b45c'],['morluyu','#7a4a9c','#1f140e'],['turuncu bluzluyu','#d9722e','#4a2a18'],['siyahlıyı','#26282e','#c9a45a'],['pembeliyi','#e08aa8','#2a1710'],['lacivertliyi','#24386b','#8a4a24']];
const KESLAF=['Göz göze geldiniz, gülümsedi','Kahvesini sana kaldırdı','Arkadaşına seni gösterip güldü','Saçını düzeltti, sana baktı','"Çok baktın, bir çay ısmarla bari"','Göz kırptı','"Önüne dön, espumoson eriyor"','Güldü, başını salladı','"Fotoğrafımı çek istersen, daha uzun sürer"','El salladı'];
function canHud(){const e=$('can'),n=S0.can||0;if(e.childElementCount!=n)e.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 21S3 14.500 3 8.500A4.800 4.800 0 0 1 12 6a4.800 4.800 0 0 1 9 2.500C21 14.500 12 21 12 21z"/></svg>'.repeat(n)}
// nefes bitince ek can devreye girer
function ekCan(){if(!(S0.can>0))return false;S0.can--;G.st=100;canHud();save();SES.coin();toast('Ek can devrede, nefesin doldu. Kalan: '+S0.can,'g');return true}
const oturPoz=(c,q={})=>c.set({y:-.42,rx:.06,lLx:-1.5,lRx:-1.5,lLz:.05,lRz:-.05,kL:1.5,kR:1.5,aLx:-.85,aRx:-.85,aLz:.05,aRz:-.05,eL:-.75,eR:-.75,...q});
ROOMS.espumoso=()=>{const T=[[-3,-1.3],[3,-1.3],[0,-1.3],[-3,1.5],[3,1.5]],P=[];
 T.forEach(([x,z],i)=>[-1,1].forEach((s,j)=>{const[ad,top,hair]=KESIL[i*2+j];P.push({x:x+s*.92,z,yaw:-s*Math.PI/2,sit:1,ad,o:{...kadin(top,hair,['#23252b','#3a4a68','#5a4638'][(i+j)%3]),short:j}})}));
 P.push({x:-.9,z:-4.35,yaw:0,o:{skin:SKIN[2],top:'#2b2320',bottom:'#23252b',beard:1,short:1,hair:'#1f140e'}});
 const r=new Room({title:'Espumoso',fk:'ahsap',w:10.5,d:10,wall:'#d9b48c',bg:'#2a1c14',light:.85,boxes:[[0,-3.6,6.4,.9,1.05,'#5a3522','#efe3cc']],people:P}),L=[];
 const sandalye=(x,z,dx,dz)=>{L.push([B,'#8a4a2c',x,.44,z,.42,.06,.42],[B,'#8a4a2c',x+dx*.2,.74,z+dz*.2,dx?.05:.4,.42,dz?.05:.4]);for(const a of[-.17,.17])for(const b of[-.17,.17])L.push([C,'#2c1b12',x+a,.21,z+b,.016,.42,.016])};
 const fincan=(x,z,c)=>L.push([C,'#fbf7ee',x,.785,z,.085,.012,.085],[C,'#fbf7ee',x,.83,z,.045,.075,.045],[C,c,x,.87,z,.038,.004,.038]),kup=(x,z)=>L.push([C,'#7a4322',x,.82,z,.05,.07,.05],[C,'#d9a86a',x,.875,z,.054,.04,.054],[S,'#fff6e2',x,.91,z,.06,.045,.06],[S,'#8a4a24',x,.95,z,.02,.012,.02]);
 T.forEach(([x,z],i)=>{L.push([C,'#efe3cc',x,.76,z,.52,.04,.52],[C,'#2c1b12',x,.38,z,.04,.74,.04],[C,'#2c1b12',x,.02,z,.26,.03,.26]);sandalye(x-.95,z,-1,0);sandalye(x+.95,z,1,0);fincan(x-.27,z+.12,'#6b3a1c');i%2?fincan(x+.27,z-.1,'#a8431f'):kup(x+.27,z-.1);kup(x,z+.28)});
 L.push([B,'#efe3cc',0,.76,2,1.1,.04,.7],[C,'#2c1b12',0,.38,2,.04,.74,.04],[C,'#2c1b12',0,.02,2,.28,.03,.28]);sandalye(0,2.88,0,1);
 // tezgâh: espresso makinesi, tatlı vitrini
 L.push([B,'#c7ccd0',-2.1,1.36,-3.65,.95,.5,.55],[B,'#23262b',-2.1,1.3,-3.36,.8,.2,.04],[B,'#8f2f24',-2.1,1.63,-3.65,.98,.06,.58]);for(const a of[-.25,.25])L.push([C,'#23262b',-2.1+a,1.2,-3.3,.035,.05,.035],[C,'#fbf7ee',-2.1+a,1.12,-3.3,.04,.06,.04]);
 for(let i=0;i<8;i++){const x=.55+(i%4)*.42,z=-3.75+(i>3?.32:0);L.push([C,'#7a4322',x,1.13,z,.07,.1,.07],[C,'#d9a86a',x,1.2,z,.075,.05,.075],[S,'#fff6e2',x,1.25,z,.082,.06,.082],[S,'#8a4a24',x,1.305,z,.025,.015,.025])}
 r.put(L);const cam_=new THREE.Mesh(new THREE.BoxGeometry(1.9,.42,.8),new THREE.MeshStandardMaterial({color:'#dff0f2',transparent:true,opacity:.16,roughness:.05,depthWrite:false}));cam_.position.set(1.18,1.28,-3.6);r.s.add(cam_);
 r.boxes.push(...T.map(([x,z])=>[x,z,2.3,1,.78]),[0,2,1.1,.7,.78],[0,2.88,.42,.42,.44]);
 const M=l=>{const m=r.put(l);m.visible=false;return m};r.sip=[M([[C,'#f3d9b0',.2,.785,1.9,.08,.01,.08],[C,'#a8371a',.2,.84,1.9,.034,.1,.034],[C,'#e9f0f2',.2,.895,1.9,.037,.012,.037]]),M([[C,'#fbf7ee',.22,.785,1.9,.1,.012,.1],[C,'#fbf7ee',.22,.84,1.9,.055,.09,.055],[C,'#5a2f16',.22,.886,1.9,.047,.004,.047]]),M([[C,'#7a4322',0,.82,1.85,.08,.08,.08],[C,'#d9a86a',0,.88,1.85,.085,.05,.085],[S,'#fff6e2',0,.925,1.85,.095,.07,.095],[S,'#8a4a24',0,.99,1.85,.03,.016,.03]])];
 r.ok=new THREE.Mesh(new THREE.ConeGeometry(.2,.36,4),new THREE.MeshBasicMaterial({color:'#ffc02e'}));r.ok.rotation.x=Math.PI;r.ok.visible=false;r.s.add(r.ok);return r};
const espMenu=()=>menu('Garson','Hoş geldin, masan hazır. Ne alırsın?',[['Çay',15,()=>{room.sip[0].visible=true;feed(60,0,'Çay geldi, ince belli')}],['Kahve',45,()=>{room.sip[1].visible=true;feed(100,40,'Kahve: 40 saniye yorulmak yok')}],['Espumoso tatlısı',90,()=>{room.sip[2].visible=true;feed(100,100,'Espumoso: köpüğü üstünde, 100 saniye yorulmak yok')}]]);
function espOtur(){G.otur={hy:0};G.x=0;G.z=2.78;G.yaw=Math.PI;G.indoorDance=0;G.dancing=false;G.pant=0;espMenu()}
function espKalk(){G.otur=null;G.x=.75;G.z=3.3;room.ok.visible=false}
function espTick(dt,me){const o=G.otur;room.ok.visible=false;if(!o){if(Math.hypot(G.x,G.z-2.88)<1.25)act={t:'Masaya otur',f:espOtur};return}
 const L=room.people.filter(p=>p.ad),p=L.find(p=>!p.kes);let y=0;
 if(p){y=clamp(angD(Math.atan2(p.x-G.x,p.z-G.z),G.yaw),-1.35,1.35);room.ok.visible=true;o.cx=p.x*.55;room.ok.position.set(p.x,1.62+Math.sin(performance.now()/180)*.06,p.z);room.ok.rotation.y=performance.now()/500;
  if(!sayOpen){act={t:'Basılı tut: '+p.ad+' kes',p:(p.k||0)/1.1};if(hold){p.k=(p.k||0)+dt;p.bak=Math.max(p.bak||0,.3);if(p.k>=1.1){p.kes=1;p.bak=3.2;const n=L.filter(q=>q.kes).length;G.adr=Math.min(100,(G.adr||0)+100/L.length);adrHud();SES.coin();toast(KESLAF[(L.indexOf(p)+(room.r0??=Math.random()*10|0))%10]+'. Adrenalin %'+Math.round(G.adr),'g');if(n==L.length){G.adr=100;adrHud();CAM.sh=.4;toast('Herkesi kestin! Kalp 180, adrenalin tavan. Bunu bir yerde atman lazım','r')}}}else p.k=Math.max(0,(p.k||0)-dt)}}
 else if(!sayOpen)act={t:'Bir şey daha söyle',f:espMenu};
 o.hy+=(y-o.hy)*Math.min(1,dt*6);oturPoz(me,{hy:o.hy*.75,ry:o.hy*.25})}
