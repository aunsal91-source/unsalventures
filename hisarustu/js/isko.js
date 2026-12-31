// İsko: 6. Sokağı'nın kestirme merdiven köşesindeki binada, birinci kat balkonunda durur. Geçeni "Evde baklava var, gel!" diye çağırır.
// Çıkan salaklık kazanır, respecti düşer. Balkonun yeri sehir.js'te sabitlenir (ISKO.bina, ISKO.kol) ki her cihazda aynı yerde olsun.
const ISKO={bina:2046,kol:1,p:null,c:null,cag:0,s:0,k:-1,ceza:15},ISK_LAF=['Ne baklavası lan? Baklava maklava yok, yedin mi! Hahaha!','Yine mi geldin? Oğlum tepsi boş, dün de boştu!','Baklava vardı da... 2014\'te vardı. Sen niye geldin ki?','Bak hâlâ geliyor ya! Yarın da künefe var de, yine gelirsin sen.'],ISK_CVP=['Salak gibi çıktım yukarı','Bir daha kanmam İsko','Ayıp ediyorsun İsko'];
function iskoHud(){$('salK').hidden=!S0.sal;$('sL').textContent=S0.sal||0}
function iskoKur(){iskoHud();if(!ISKO.p)return;const[x,z,y,nx,nz]=ISKO.p,c=ISKO.c=new Guy(guyParts({skin:SKIN[2],top:'#d8a72c',bottom:'#3a4458',hair:'#1b120c',beard:1,belly:1,short:1,shoes:'#2b2724'}),1);
 // elinde tepsi: üstü kapalı, içi boş
 const t=new THREE.Mesh(merge([[C,'#c9ccd0',0,0,0,.2,.02,.2],[C,'#e9ecee',0,.03,0,.17,.05,.17],[S,'#c9ccd0',0,.065,0,.025,.025,.025]]),shinyMat);t.position.set(0,-.06,.13);c.hand.add(t);
 c.g.position.set(x,y,z);c.g.rotation.y=Math.atan2(nx,nz);scene.add(c.g);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,map:canvasTex(640,200,g=>{g.fillStyle='#fffaf0';g.strokeStyle='#1c1d22';g.lineWidth=9;g.beginPath();g.roundRect(10,10,620,140,34);g.fill();g.stroke();g.beginPath();g.moveTo(285,146);g.lineTo(320,192);g.lineTo(355,146);g.fill();g.stroke();g.fillRect(288,138,64,12);g.fillStyle='#c8322b';g.font='800 78px "Barlow Condensed",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('BAKLAVA VAR, GEL!',320,86,590)})}));s.position.set(x+nx*.9,y+2.25,z+nz*.9);s.renderOrder=9;scene.add(s);
 LIFE.push(dt=>{const dx=G.x-x,dz=G.z-z,d=Math.hypot(dx,dz),on=dx*nx+dz*nz>.5;c.g.visible=d<95;if(d>95||room){s.visible=false;return}const yak=on&&d<18;ISKO.s+=dt;
  c.g.rotation.y+=angD(yak?Math.atan2(dx,dz):Math.atan2(nx,nz),c.g.rotation.y)*Math.min(1,dt*4);c.idle(dt);c.set({...c.p,aRx:-1.05,eR:-.75,...(yak?{aLx:-2.5,aLz:.35,eL:-.5+.45*Math.sin(ISKO.s*8)}:{})},.6);
  s.visible=yak&&ISKO.s%5<3.4;const p=1+.04*Math.sin(ISKO.s*9);s.scale.set(2.3*p,.72*p,1);
  if(d>32)ISKO.cag=0;else if(yak&&!ISKO.cag&&!sayOpen&&!zam&&!G.sean&&G.mode=='out'&&!kovala()&&!FET){ISKO.cag=1;ISKO.s=0;toast('İsko: "Evde baklava var, gel!"');SES.tone(230,.16,'sawtooth',.12,300);SES.tone(310,.28,'sawtooth',.12,200,.18)}})}
// apartman kapısında ya da balkonun altında
function iskoAct(){if(!ISKO.p||G.sean||G.dancing||G.auto)return null;const[x,z,,nx,nz]=ISKO.p,kp=iskoKapi(),ya=(X,Z,r)=>Math.hypot(X-G.x,Z-G.z)<r;return ya(x+nx*1.6,z+nz*1.6,2.6)||ya(kp[0],kp[1],2.4)?{t:'İsko\'ya baklavaya çık',f:iskoEv}:null}
function iskoKapi(){if(ISKO.kp)return ISKO.kp;const[x,z,,nx,nz]=ISKO.p,k=KAPI.find(k=>k.nx*nx+k.nz*nz>.98&&Math.abs((k.x-x)*nx+(k.z-z)*nz)<1.2&&Math.hypot(k.x-x,k.z-z)<14);return ISKO.kp=k?[k.x+k.nx*1.5,k.z+k.nz*1.5]:[x+nx*1.6,z+nz*1.6]}
function iskoEv(){if(kovala())barisBitti(KOV[BAR.kim].ad+' kapıda kaldı, kurtuldun');G.sean=1;G.auto=null;const k=$('kara');k.textContent='İsko\'nun evi';k.classList.add('a');SES.tone(330,.5,'sine',.1,220);
 setTimeout(()=>{const p=iskoKapi();G.x=p[0];G.z=p[1];G.yaw=Math.atan2(ISKO.p[3],ISKO.p[4]);G.cy=G.yaw+.5},1200);
 setTimeout(()=>{k.classList.remove('a');G.sean=0;S0.sal=(S0.sal||0)+1;give(-ISKO.ceza);iskoHud();SES.bad();ISKO.k=(ISKO.k+1)%ISK_LAF.length;say('İsko',ISK_LAF[ISKO.k],[[pick(ISK_CVP),()=>toast('Salaklık +1 (toplam '+S0.sal+'), -'+ISKO.ceza+' respect','r')]])},2300)}
