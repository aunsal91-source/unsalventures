// Damga Çiğköfte: dükkânın önünde bekleyen usta seni görünce peşine düşer, yedirmeden bırakmaz. Yiyince arkandan duman çıkar.
const CIG={bek:0,ye:0,dum:0,s:0};let _durum;
const durumMesh=()=>{_durum||=merge([[C,'#e9d3a4',0,0,0,.036,.2,.036],[C,'#f4f2ec',0,-.05,0,.04,.11,.04],[C,'#c8322b',0,-.05,0,.0405,.03,.0405],[S,'#8c2f16',0,.1,0,.031,.022,.031],[S,'#5f9a35',.014,.112,.01,.017,.022,.017],[S,'#5f9a35',-.014,.11,-.008,.015,.02,.015]]);const m=new THREE.Mesh(_durum,bodyMat);m.rotation.x=1.2;m.position.set(0,-.02,.05);return m};
Object.assign(KOV,{cigkofte:{ad:'Çiğköfteci',tam:'Damga çiğköftecisi',balon:'ÇİĞKÖFTE!',punto:96,hiz:5.9,boy:1.02,en:1.04,inat:1,o:()=>({skin:SKIN[1],top:'#b5202a',bottom:'#1f2126',cap:'#b5202a',hair:'#15100d',must:1,belly:1,short:1,shoes:'#f2f2ee'}),ek:c=>c.hand.add(durumMesh()),tokat:'Çiğköfteci: "İsot kaçtı gözüme be!"',vur:['Dürüme cam kaçtı lan!','Dürümü kesecektin, beni değil!'],tut:n=>cigYedir(n)}});
function cigKur(){const p=EKD.find(p=>p.ek=='cigkofte');if(!p)return;const[x,z,nx,nz]=p.a,K=KOV.cigkofte;CIG.p=p;
 const at=(a,o)=>[x+nx*o+nz*a,z+nz*o-nx*a];let yer=at(0,1.3);for(const[a,o]of[[1.3,.75],[-1.3,.75],[1,.95],[-1,.95],[0,1.3],[.6,1.3],[-.6,1.3],[0,1.8],[1.2,1.6],[-1.2,1.6],[0,2.4]]){const q=at(a,o);if(!blocked(q[0],0,q[1])){yer=q;break}}
 const c=new Guy(K.geo||=guyParts(K.o()),K.boy);c.g.scale.x*=K.en;c.g.scale.z*=K.en;K.ek(c);c.g.position.set(yer[0],yerY(...yer),yer[1]);c.g.rotation.y=Math.atan2(nx,nz);scene.add(c.g);CIG.c=c;CIG.x=yer[0];CIG.z=yer[1];CIG.a=Math.atan2(nx,nz)}
// Damga'nın çevresinden ayrılmaz: bu kadar metreden sonra kovalamayı bırakıp tezgâha döner
const CIG_R=24;
function cigDon(n,dt){n.dn=(n.dn||0)+dt;let dx=CIG.x-n.x,dz=CIG.z-n.z;const l=Math.hypot(dx,dz);if(l<.8||n.dn>20)return rmNpc(n);n.c.g.visible=true;if(n.dol>0){n.dol-=dt;const c=Math.cos(1.75),q=Math.sin(1.75)*n.ta,a=dx*c-dz*q;dz=dx*q+dz*c;dx=a}
 const s=Math.min(l,3.6*dt),o={x:n.x+dx/l*s,z:n.z+dz/l*s};collide(o,.28);if(!(n.dol>0)){n.tk2=Math.hypot(CIG.x-o.x,CIG.z-o.z)>l-s*.35?(n.tk2||0)+dt:0;if(n.tk2>.25){n.tk2=0;n.tn=(n.tn||0)+1;n.ta=n.tn%2?1:-1;n.dol=.35+.22*Math.min(n.tn,6)}}n.x=o.x;n.z=o.z;n.yaw+=angD(Math.atan2(dx,dz),n.yaw)*Math.min(1,dt*8);n.c.walk(dt,3.6)}
// true: ağız dolu, yürünmez
function cigTick(dt){CIG.bek-=dt;const c=CIG.c;
 if(c&&!room){const d=Math.hypot(G.x-CIG.x,G.z-CIG.z),yok=BAR&&!BAR.gone&&BAR.kim=='cigkofte';c.g.visible=d<90&&!yok;
  if(c.g.visible){c.idle(dt);c.set({...c.p,aRx:-1.35+.25*Math.sin(c.t*3),eR:-.5},.5);c.g.rotation.y+=angD(d<22?Math.atan2(G.x-CIG.x,G.z-CIG.z):CIG.a,c.g.rotation.y)*Math.min(1,dt*5);
   if(d<17&&CIG.bek<=0&&G.mode=='out'&&!kovala()&&!FET&&!CIG.ye&&G.bt<1e6&&!sayOpen&&!zam&&!G.sean&&!(G.charge>=0)&&duz(CIG.x,CIG.z,G.x,G.z)){G.kimZ='cigkofte';G.cigYer=[CIG.x,CIG.z];G.bt=0}}}
 if(CIG.ye>0){const o=CIG.ye;CIG.ye-=dt;if(Math.floor(o/.45)!=Math.floor(CIG.ye/.45)){SES.tone(190,.07,'sawtooth',.07,110);puff(G.x+Math.sin(G.yaw)*.3,G.y+1.5,G.z+Math.cos(G.yaw)*.3,1,CIG.kir)}
  if(CIG.ye<=0){CIG.ye=0;CIG.m?.removeFromParent();CIG.m=null;for(const g of guys)if(g.item)g.item.visible=true;siseHud();CIG.son()}}
 if(CIG.dum>0){CIG.dum-=dt;const k=Math.min(1,CIG.dum/3);CIG.s+=dt*(TOUCH?22:34)*(.35+.65*k);while(CIG.s>1){CIG.s--;const f=Math.random()<.16*k,sx=Math.sin(G.yaw),sz=Math.cos(G.yaw),n=puffs.length;puff(G.x-sx*.2,G.y+.86,G.z-sz*.2,1,f?'#ff8a2e':pick(['#c9c4bd','#8d8781','#5f5a55']));const p=puffs[n];if(p){const v=rnd(.6,1.5);p.vx=-sx*v+rnd(-.2,.2);p.vz=-sz*v+rnd(-.2,.2);p.vy=f?.2:rnd(.35,.9);p.t=p.T=f?.4:rnd(1.3,2.2);p.r=f?.2:rnd(.38,.7);p.o=f?1:.85}}}
 return CIG.ye>0}
// eline verir, 2.7 saniye yedirir, bitince son() çalışır
function agzaAt(m,kir,son){G.dancing=false;G.auto=null;CIG.ye=2.7;CIG.kir=kir;CIG.son=son;CIG.m?.removeFromParent();guys[G.b].hand.add(CIG.m=m);const e=guys[G.b].item;if(e)e.visible=false}
const cigPoz=g=>{if(CIG.ye>0)g.set({...g.p,aRx:-1.35,aRz:.32,eR:-1.75+.18*Math.sin(CIG.ye*14),hx:.12+.05*Math.sin(CIG.ye*14)},.6)};
function cigYedir(n){G.auto=null;G.sira=null;G.dancing=false;n.st='konus';n.t=0;G.kimZ=null;CIG.bek=90;SES.bad();const ye=()=>agzaAt(durumMesh(),'#8c3a1c',()=>{CIG.dum=12;SES.tone(150,.5,'sawtooth',.14,60);toast('Acı aşağı indi, popon tutuştu!','r')}),ye2=t=>()=>say('Çiğköfteci',t,[['Hart diye ısır',ye]]);
 say('Çiğköfteci','Yakaladım! Damga\'nın çiğköftesini yemeden şuradan şuraya gidemezsin. Aç ağzını!',[['Ver abi, yiyelim',ye],['Abi tokum valla',ye2('Çiğköfteye tokluk mu olur? Aç bakayım, uçak geliyor!')],['Acısız var mı?',ye2('Acısızı biz çocuğa vermiyoruz. Bol isot koydum, afiyet olsun.')]])}
