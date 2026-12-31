// Beyaz Kale: Nispetiye'de Çıtır Kuruyemiş, Güven Gıda ve Demli Çay Evi'nin birleştiği tek büyük mekân (iki cephe, tek tabela dili)
const BK=[[-147.05,170.55,-.3877,-.9218,10.6],[-137.32,167.83,-.1072,-.9942,8]],BKK=[-141.7,168.3];
function beyazKale(scene){const h=new Heap(80),ak=col('#ffffff').multiplyScalar(1.45),gr=col('#efeae0').multiplyScalar(1.2),lac=col('#1d3557'),T=121.35;
 const D=canvasTex(2048,256,g=>{g.fillStyle='#f6f3ec';g.fillRect(0,0,2048,256);g.strokeStyle='#1d3557';g.lineWidth=8;g.strokeRect(14,14,2020,228);g.fillStyle='#1d3557';g.font='800 196px "Barlow Condensed",Arial';g.textAlign='center';g.textBaseline='middle';g.letterSpacing='18px';g.fillText('BEYAZ KALE',1030,138);
   for(const x of[210,1838]){g.save();g.translate(x,0);for(const[a,b,w,H_]of[[-95,96,42,116],[53,96,42,116],[-53,126,106,86]])g.fillRect(a,b,w,H_);for(const a of[-101,-79,-57,47,69,91])g.fillRect(a-2,78,14,20);for(const a of[-44,-18,8,34])g.fillRect(a-6,108,16,20);g.fillStyle='#f6f3ec';g.beginPath();g.arc(0,176,19,Math.PI,0);g.rect(-19,176,38,37);g.fill();g.restore()}}),
  sm=std({vertexColors:false,map:D,emissive:'#fff',emissiveMap:D,emissiveIntensity:.3,roughness:.5});
 const kule=(x,z,nx,nz,w,y0,y1)=>{kutu(h,x,(y0+y1)/2,z,nx,nz,w,y1-y0,w,ak);kutu(h,x,y1+.05,z,nx,nz,w+.18,.14,w+.18,gr);kutu(h,x,y0+.45,z,nx,nz,w+.1,.9,w+.1,gr);for(const a of[-1,1])for(const o of[-1,1]){const k=w*.36;kutu(h,x+nz*a*k+nx*o*k,y1+.3,z-nx*a*k+nz*o*k,nx,nz,w*.32,.38,w*.32,ak)}};
 BK.forEach(([x,z,nx,nz,w],i)=>{const g=H(x+nx,z+nz),at=(a,o)=>[x+nx*o+nz*a,z+nz*o-nx*a],K=(a,o,y,W_,H_,D_,c)=>{const[X,Z]=at(a,o);kutu(h,X,y,Z,nx,nz,W_,H_,D_,c)},b=g+2.93;
  K(0,.1,(b+T)/2,w+1,T-b,.3,ak);K(0,.16,b+.05,w+1,.12,.42,lac);K(0,.14,T,w+1,.12,.42,gr);const n=Math.round((w+.8)/.95);for(let k=0;k<n;k++)K(((k+.5)/n-.5)*(w+.8),.1,T+.27,.5,.44,.34,ak);
  const sw=i?6.4:8.4,s=new THREE.Mesh(new THREE.PlaneGeometry(sw,sw/8),sm),[X,Z]=at(0,.275);s.position.set(X,(b+T)/2+.05,Z);s.rotation.y=Math.atan2(nx,nz);scene.add(s);
  // dış uçtaki kule
  const e=(i?-1:1)*(w/2+.3),[ex,ez]=at(e,.12);kule(ex,ez,nx,nz,.62,H(ex+nx*.4,ez+nz*.4)-.4,T+.55)});
 // iki cephenin birleştiği köşe kulesi
 const nx=-.2511,nz=-.968;kule(BKK[0]-nx*.02,BKK[1]-nz*.02,nx,nz,1.05,H(BKK[0]+nx,BKK[1]+nz)-.5,T+1.1);
 h.build(scene,std({roughness:.8}),0,1,200)}
const bkMenu=()=>menu('Beyaz Kale','Hoş geldin, içerisi de dışarısı da bizim. Nereye istersen otur, ne vereyim?',[['Serpme kahvaltı',150,()=>feed(100,150,'Serpme kahvaltı: masada yer kalmadı, 150 saniye yorulmak yok')],['Kiremitte köfte',130,()=>feed(100,130,'Köfte cızır cızır geldi: 130 saniye yorulmak yok')],['Kaşarlı köri',140,()=>feed(100,140,'Kaşarlı köri geldi, kaşarı uzadıkça uzuyor: 140 saniye yorulmak yok')],['Türk kahvesi',35,()=>feed(100,20,'Kahve bol köpüklü: 20 saniye yorulmak yok')],['Demli çay',10,()=>feed(100,0,'İnce belli, tavşan kanı. Nefesin yerinde')]]);
EKV.beyazkale=['Beyaz Kale\'ye otur',()=>bkMenu()];
const pogMenu=()=>menu('Poğaçacı','Tepsi yeni çıktı, sıcak sıcak. Hangisinden?',[['Peynirli poğaça',20,()=>feed(100,20,'Peynirli poğaça: 20 saniye yorulmak yok')],['Zeytinli poğaça',20,()=>feed(100,20,'Zeytinli poğaça: çekirdeği çıktı ama olsun, 20 saniye yorulmak yok')],['Tereyağlı açma',25,()=>feed(100,30,'Açma ağızda dağıldı: 30 saniye yorulmak yok')],['Demli çay',10,()=>feed(100,0,'Poğaçanın yanına çay, nefesin yerinde')]]);
EKV.pogaca=['Poğaça al',()=>pogMenu()];
// Cami Sokağı
const sansimMenu=()=>menu('Şansım Döner','Bugün şansın yaver, döner yeni takıldı. Nasıl keseyim?',[['Yarım ekmek döner',90,()=>feed(100,80,'Yarım ekmek döner: turşusu bol, 80 saniye yorulmak yok')],['Dürüm döner',110,()=>feed(100,100,'Dürüm döner: lavaşı çıtır, 100 saniye yorulmak yok')],['Porsiyon döner',160,()=>feed(100,150,'Porsiyon döner: pilavı üstüne kattı, 150 saniye yorulmak yok')],['Ayran',15,()=>feed(100,0,'Ayranı diktin, bıyık oldu. Nefesin yerinde')]]);
EKV.sansim=['Döner ye',()=>sansimMenu()];
const concMenu=()=>menu('Concrete Cafe','Hoş geldin. Beton duvar, sert kahve. Ne içersin?',[['Filtre kahve',70,()=>feed(100,40,'Filtre kahve: gözün açıldı, 40 saniye yorulmak yok')],['Flat white',90,()=>feed(100,50,'Flat white: köpüğü ipek gibi, 50 saniye yorulmak yok')],['Buzlu latte',100,()=>feed(100,60,'Buzlu latte: beynin dondu, 60 saniye yorulmak yok')],['San Sebastian',160,()=>feed(100,100,'San Sebastian: ortası akıyor, 100 saniye yorulmak yok')]]);
EKV.concrete=['Concrete Cafe\'ye otur',()=>concMenu()];
