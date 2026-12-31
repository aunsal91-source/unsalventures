// Abdül sokakta kendiliğinden çıkıp akrep görevi versin mi? Açık. Koşan Abdül ise yalnızca "pasını ben alacakmışım" lafında gelir.
const AK_SOKAK=true;
// Abdül: farklı sokaklarda karşına çıkar, "Şu akrepi öldür!" der. Akrep yol ağında kaçar; şişe, katana ya da tokatla ölür, süre dolarsa ya da arayı açarsa kurtulur.
const AK={bek:45,ab:null,s:null,sok:'',x:1e6,z:1e6},AK_SURE=40,AK_UZAK=36;
const akKac=()=>AK.s&&!AK.s.gone?AK.s:null,akMesgul=()=>!!(AK.s||AK.ab&&AK.ab.st!='kal');
let _akGeo=null,_abGeo=null;
function akrepMesh(){
  if(!_akGeo){const k='#3a1d12',a='#5a2c18',u='#1d0e09',gov=[[S,k,0,.15,.02,.15,.085,.24],[S,a,0,.16,.2,.12,.075,.11],[S,k,0,.15,-.18,.12,.075,.13],[S,'#e8452c',.045,.225,.27,.02,.02,.02],[S,'#e8452c',-.045,.225,.27,.02,.02,.02]];
    for(const q of[-1,1])gov.push([S,a,q*.17,.12,.3,.035,.035,.11,0,q*.5],[S,k,q*.24,.13,.44,.075,.05,.1,0,-q*.15],[S,u,q*.275,.13,.57,.024,.024,.09,0,-q*.25],[S,u,q*.195,.13,.56,.02,.02,.075,0,q*.2]);
    const bac=f=>{const L=[];for(const q of[-1,1])for(let i=0;i<4;i++){if((i+(q>0?1:0))%2!=f)continue;const z=.17-i*.115,y=(i-1.5)*.32*q;L.push([S,a,q*.19,.17,z,.11,.02,.022,0,y,-q*.35],[S,u,q*.32,.1,z-(i-1.5)*.05,.095,.014,.016,0,y,q*-1])}return merge(L)};
    const kuy=[];for(let i=0;i<6;i++){const t=i/5,an=-.25+t*2.5;kuy.push([S,i%2?a:k,0,.1+.17*Math.sin(an)+t*.2,-.12-.2*Math.cos(an*.75)*(1-t*.55),.062-t*.022,.062-t*.02,.075-t*.02])}kuy.push([S,u,0,.45,.03,.034,.034,.05],[S,'#e2b23a',0,.435,.09,.014,.014,.05,.5]);
    _akGeo=[merge(gov),bac(0),bac(1),merge(kuy)]}
  const g=new THREE.Group(),p=_akGeo.map(q=>{const m=new THREE.Mesh(q,shinyMat);m.castShadow=true;g.add(m);return m});p[3].position.set(0,.02,-.24);g.scale.setScalar(1.15);
  const ok=new THREE.Mesh(new THREE.ConeGeometry(.13,.26,4),new THREE.MeshBasicMaterial({color:'#ff3b2a',fog:false}));ok.rotation.x=Math.PI;ok.position.y=1.15;g.add(ok);return{g,p,ok}}
const ABDUL={skin:SKIN[1],top:'#3f7d5a',bottom:'#4b4438',hair:'#1a130e',must:1,beard:1,short:1,cap:'#e6dcc4',shoes:'#2b2724'};
// görüş içinde, tercihen baktığın yönde bir sokak noktası
function abdulYer(){const fx=-Math.sin(G.cy),fz=-Math.cos(G.cy);let b=null,s=1e9;for(const n of NET.n){if(!n.ok||disari(n))continue;const dx=n.x-G.x,dz=n.z-G.z,d=Math.hypot(dx,dz);if(d<7||d>24)continue;const q=Math.abs(d-13)-(dx*fx+dz*fz)/d*9;if(q<s&&!blocked(n.x,0,n.z)&&duz(G.x,G.z,n.x,n.z)){s=q;b=n}}return b}
function abdulGel(){const n=abdulYer();if(!n)return false;const c=new Guy(_abGeo||=guyParts(ABDUL),1.03);scene.add(c.g);AK.ab={c,x:n.x,z:n.z,yaw:Math.atan2(G.x-n.x,G.z-n.z),st:'gel',t:0};AK.sok=streetAt(G.x,G.z)||'';AK.x=G.x;AK.z=G.z;return true}
function abdulGit(){if(AK.ab){scene.remove(AK.ab.c.g);AK.ab=null}}
function abdulSor(){const A=AK.ab;A.st='sor';G.auto=null;G.dancing=false;SES.tone(300,.12,'square',.08,360);
  say('Abdül','Şu akrepi öldür!',[['Nerede lan, tamam!',()=>{if(AK.ab!==A)return;if(akrepCik()){A.st='kal';A.t=0}else{A.st='kal';A.t=0;AK.bek=30;toast('Abdül: "Tüh, deliğe girdi bile"')}}],['Ben akrepten korkarım',()=>{A.st='kal';A.t=0;AK.bek=rnd(80,130);toast('Abdül: "Barzo dedik sana be!"')}]])}
function akrepCik(){const A=AK.ab,a0=Math.atan2(A.x-G.x,A.z-G.z);let y=null;for(let k=0;k<30&&!y;k++){const r=8+k%3,a=a0+(k%2?1:-1)*(.35+(k>>1)*.2),x=G.x+Math.sin(a)*r,z=G.z+Math.cos(a)*r;if(!blocked(x,0,z)&&duz(G.x,G.z,x,z))y=[x,z]}if(!y)return false;
  const m=akrepMesh();scene.add(m.g);const s=AK.s={...m,x:y[0],z:y[1],y:H(...y),yaw:0,st:'walk',v:4.7,alcak:1,t:AK_SURE,f:0,hiz:0,din:1,don:0,tk:0,hay:0};s.a=nearNode(s.x,s.z);s.b=s.a;akrepYon(s);SES.tone(900,.05,'square',.06);SES.tone(1100,.05,'square',.06,0,.08);toast('Akrep kaçıyor! '+(G.b==0?'Şişe at ya da tokatla':G.b==1?'Katanayla vur':'Yetiş, tokatla ez'),'r');return true}
// kavşakta senden uzaklaşan sokağı seçer
function akrepYon(s){const A=NET.n[s.b],dx=A.x-G.x,dz=A.z-G.z,l=Math.hypot(dx,dz)||1;let b=null,e=-1e9;for(const[i]of A.e){const N=NET.n[i];if(disari(N))continue;const x=N.x-A.x,z=N.z-A.z,q=(x*dx+z*dz)/(l*(Math.hypot(x,z)||1))+rnd(.45)-(i==s.a?.7:0);if(q>e){e=q;b=i}}if(b===null)b=s.a;s.a=s.b;s.b=b}
function akrepSon(t,r,c){const s=AK.s;if(!s)return;s.gone=1;scene.remove(s.g);s.ok.geometry.dispose();s.ok.material.dispose();AK.s=null;if(G.kisi===s)G.kisi=null;AK.bek=rnd(110,170);G.bt=Math.max(G.bt||0,12);barisUyari('');if(r)give(r);if(t)toast(t,c)}
function akrepOldu(){const s=akKac();if(!s)return;puff(s.x,s.y+.2,s.z,12,'#5a2c18',1);puff(s.x,s.y+.2,s.z,5,'#b7c94a');SES.hit();CAM.sh=.2;G.hit=.06;akrepSon('Akrep öldü! Abdül: "Helal olsun barzo!" +15 respect',15,'g')}
const akrepVur=(r,on)=>{const s=akKac();if(!s)return false;const dx=s.x-G.x,dz=s.z-G.z,d=Math.hypot(dx,dz);if(d>r||d>1.2&&(dx*Math.sin(G.yaw)+dz*Math.cos(G.yaw))/d<on)return false;G.yaw=Math.atan2(dx,dz);akrepOldu();return true};
// şişe için hedef: önünde ve görüş hattında
const akrepHedef=()=>{const s=akKac();if(!s)return null;const dx=s.x-G.x,dz=s.z-G.z,d=Math.hypot(dx,dz);return d<17&&d>.8&&(dx*-Math.sin(G.cy)-dz*Math.cos(G.cy))/d>.6&&duz(G.x,G.z,s.x,s.z)?s:null};
// şişe havadayken yarı yarıya fark edip fırlar
const akrepUrk=()=>{const s=akKac();if(s&&Math.random()<.5)setTimeout(()=>{if(!s.gone){s.hiz=.6;s.din=1.6}},110)};
function akrepTick(dt){const s=akKac(),A=AK.ab;
  if(room){if(s)akrepSon('Sen içerideyken akrep kaçtı','','r');if(A){abdulGit();AK.bek=Math.max(AK.bek,40)}return}
  if(!A&&!s){if(AK_SOKAK&&(AK.bek-=dt)<0){AK.bek=3;const sok=streetAt(G.x,G.z)||'';if(!sayOpen&&!zam&&!kovala()&&!FET&&!G.sira&&!G.sean&&!G.auto&&!(G.pant>0)&&!(G.charge>=0)&&(sok!=AK.sok||Math.hypot(G.x-AK.x,G.z-AK.z)>90))abdulGel()}}
  if(A){const dx=G.x-A.x,dz=G.z-A.z,d=Math.hypot(dx,dz);A.t+=dt;A.yaw+=angD(Math.atan2(s&&A.st=='kal'?s.x-A.x:dx,s&&A.st=='kal'?s.z-A.z:dz),A.yaw)*Math.min(1,dt*7);
    if(A.st=='gel'){if(d>45||A.t>25){abdulGit();AK.bek=20}else if(d<2.5){if(!sayOpen&&!zam&&!(G.charge>=0)&&!kovala()&&!FET)abdulSor()}else{const v=Math.min(3.1,d);A.x+=dx/d*v*dt;A.z+=dz/d*v*dt;collide(A,.3);A.c.walk(dt,v);if(A.t>3&&A.t-dt<=3)toast('Abdül: "Barzooo, bi bak hele!"')}}
    else if(A.st=='sor'){if(!sayOpen)A.st='kal'}
    if(AK.ab){if(A.st!='gel'){A.c.idle(dt);if(s||A.st=='sor')A.c.set({...A.c.p,aRx:-1.45,eR:-.1},.6);if(!s&&A.st=='kal'&&(d>40||A.t>20&&d>14)||d>120){abdulGit()}}}
    if(AK.ab){const y=yerY(A.x,A.z);A.c.g.position.set(A.x,y,A.z);A.c.g.rotation.y=A.yaw}}
  if(!s)return;
  if(sayOpen||zam)return;
  s.t-=dt;s.f+=dt;s.don-=dt;const dx=s.x-G.x,dz=s.z-G.z,d=Math.hypot(dx,dz);
  if(s.t<=0||d>AK_UZAK||disari(s)){puff(s.x,s.y+.1,s.z,5,'#cdbb9a');SES.bad();return akrepSon(d>AK_UZAK?'Akrep arayı açtı, kaçtı!':'Akrep mazgala girdi, kaçtı!',0,'r')}
  // yaklaşınca kısa bir depar atar, sonra dinlenmesi gerekir
  s.din-=dt;if(s.hiz>0)s.hiz-=dt;else if(d<3.7&&s.din<0){s.hiz=.65;s.din=2.4}
  s.v=s.hiz>0?7:d>16?3.4:4.6;
  let a=NET.n[s.a],b=NET.n[s.b],L=Math.hypot(b.x-a.x,b.z-a.z)||1,ux=(b.x-a.x)/L,uz=(b.z-a.z)/L;
  if(s.don<=0&&d<9&&(ux*dx+uz*dz)/(d||1)<-.6){[s.a,s.b]=[s.b,s.a];s.don=1.6;[a,b]=[b,a];ux=-ux;uz=-uz}
  const kal=(b.x-s.x)*ux+(b.z-s.z)*uz;if(kal<.7){akrepYon(s);s.hay=0}
  else{const il=Math.min(kal,1.4),lo=1.5*Math.sin(s.f*2.3),tx=b.x-ux*(kal-il)-uz*lo,tz=b.z-uz*(kal-il)+ux*lo,ex=tx-s.x,ez=tz-s.z,e=Math.hypot(ex,ez)||1,m=Math.min(e,s.v*dt),ox=s.x,oz=s.z;s.x+=ex/e*m;s.z+=ez/e*m;if(!(s.hay>0))collide(s,.22);else s.hay-=dt;
    // sıkıştıysa önce başka yola döner, olmazsa duvar dibinden süzülür
    if(Math.hypot(s.x-ox,s.z-oz)<m*.3){if((s.tk+=dt)>.35){s.tk=0;s.hay=.5}}else s.tk=0;s.yaw+=angD(Math.atan2(ex,ez),s.yaw)*Math.min(1,dt*12)}
  s.y=yerY(s.x,s.z);s.g.position.set(s.x,s.y,s.z);s.g.rotation.y=s.yaw;const w=Math.sin(s.f*s.v*5);s.p[1].rotation.y=w*.22;s.p[2].rotation.y=-w*.22;s.p[1].position.y=Math.max(0,w)*.03;s.p[2].position.y=Math.max(0,-w)*.03;s.p[3].rotation.set(-.12+.1*Math.sin(s.f*6),.2*Math.sin(s.f*4),0);s.ok.position.y=1.1+.08*Math.sin(s.f*7);s.ok.rotation.y=s.f*3;
  if(Math.random()<dt*9)puff(s.x,s.y+.05,s.z,1,'#cdbb9a');
  barisUyari('Akrep '+Math.round(d)+' m, '+Math.ceil(s.t)+' sn: '+(G.b==0&&S0.sise>0?'şişe at!':G.b==1?'katana!':'tokatla!'))}
// "Pasını ben alacakmışım" lafından sonra Abdül yandan koşarak gelir, "Biz öyle adamlar değiliz!" diye önünde sağa sola koşturur, sonra kaçar gider.
let ADM=null,_admM=null;
function admBit(){if(ADM){scene.remove(ADM.c.g);ADM=null}}
function abdulKos(){admBit();abdulGit();AK.bek=Math.max(AK.bek,45);G.bt=Math.max(G.bt||0,14);const fx=-Math.sin(G.cy),fz=-Math.cos(G.cy),rx=-fz,rz=fx;let y=null;
  for(const r of[9,7,5,3.5])for(const s of kar([1,-1]))for(const o of[3,1.5,0,-1.5]){if(y)break;const x=G.x+rx*s*r+fx*o,z=G.z+rz*s*r+fz*o;if(!blocked(x,0,z)&&duz(G.x,G.z,x,z))y=[x,z,s]}
  y||=[G.x-fx*2,G.z-fz*2,1];
  _admM||=new THREE.SpriteMaterial({transparent:true,depthTest:false,map:canvasTex(640,290,g=>{g.fillStyle='#fffaf0';g.strokeStyle='#1c1d22';g.lineWidth=9;g.beginPath();g.roundRect(10,10,620,226,40);g.fill();g.stroke();g.beginPath();g.moveTo(280,232);g.lineTo(318,282);g.lineTo(356,232);g.fill();g.stroke();g.fillRect(284,222,68,14);g.fillStyle='#c8322b';g.font='800 92px "Barlow Condensed",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('BİZ ÖYLE',320,76,580);g.fillText('ADAMLAR DEĞİLİZ!',320,172,580)})});
  const c=new Guy(_abGeo||=guyParts(ABDUL),1.03),b=new THREE.Sprite(_admM);b.scale.set(2.3,1.04,1);b.position.y=2.68;b.renderOrder=9;c.g.add(b);scene.add(c.g);
  ADM={c,b,x:y[0],z:y[1],s:y[2],yaw:Math.atan2(G.x-y[0],G.z-y[1]),t:0,k:0,ses:0};c.g.position.set(y[0],yerY(y[0],y[1]),y[1]);c.g.rotation.y=ADM.yaw;toast('Abdül: "Biz öyle adamlar değiliz!"','r')}
function admTick(dt){const A=ADM;if(!A)return;if(room)return admBit();A.t+=dt;const fx=-Math.sin(G.cy),fz=-Math.cos(G.cy),rx=-fz,rz=fx,son=A.t>9,geldi=A.k>0;
  // önce yanına koşar, sonra önünde bir sağa bir sola; takılırsa yön değiştirir
  if(!geldi&&(Math.hypot(A.x-G.x-fx*3,A.z-G.z-fz*3)<1.2||A.t>2.5)){A.k=1;A.s=-A.s}
  const en=innerWidth<innerHeight?1.5:2.6,on=son?0:3.2,yan=son?A.s*30:geldi?A.s*en:0,uzak=Math.hypot(A.x-G.x,A.z-G.z),dog=!son&&(A.dog=uzak<2.2?0:Math.max(0,(A.dog||0)-dt))>0,tx=dog?G.x:G.x+fx*on+rx*yan,tz=dog?G.z:G.z+fz*on+rz*yan,ex=tx-A.x,ez=tz-A.z,e=Math.hypot(ex,ez)||1,m=Math.min(e,5.6*dt),ox=A.x,oz=A.z;A.x+=ex/e*m;A.z+=ez/e*m;collide(A,.3);
  const l=Math.hypot(A.x-ox,A.z-oz);A.dur=l<m*.4?(A.dur||0)+dt:0;if(geldi&&!son&&(e<.35||A.dur>.25)){if(A.dur>.25&&uzak>4)A.dog=1.5;A.s=-A.s;A.dur=0}
  if(l>.005)A.yaw+=angD(Math.atan2(A.x-ox,A.z-oz),A.yaw)*Math.min(1,dt*11);A.c.walk(dt,5.6);const w=Math.sin(A.t*13)*.35;A.c.set({...A.c.p,aLx:-2.6+w,aRx:-2.6-w,aLz:.35,aRz:-.35,eL:-.3,eR:-.3},.7);
  A.c.g.position.set(A.x,yerY(A.x,A.z),A.z);A.c.g.rotation.y=A.yaw;if((A.ses-=dt)<0&&!son){A.ses=1.7;[210,250,190,230,170].forEach((f,i)=>SES.tone(f,.11,'sawtooth',.1,f*.8,i*.13))}
  if(son&&(A.t>12||Math.hypot(A.x-G.x,A.z-G.z)>14)){puff(A.x,yerY(A.x,A.z)+.8,A.z,4,'#cdbb9a');admBit()}}
