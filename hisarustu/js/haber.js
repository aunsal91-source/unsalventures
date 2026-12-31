// Mahalle haberi: oyuna girdikten biraz sonra, sonra birkaç dakikada bir üstte çıkar.
const HABER={t:20,l:['Mehmet Çayoğlu Almanya\'dan geldi, kira için Rambo\'yu arıyor!'],i:0};
function haberVer(){const p=document.createElement('p'),b=document.createElement('b');b.textContent='Mahalle haberi';p.className='h';p.append(b,HABER.l[HABER.i++%HABER.l.length]);$('toast').append(p);setTimeout(()=>p.remove(),7000);SES.tone(660,.18,'triangle',.14);SES.tone(880,.3,'triangle',.14,0,.2)}
function haberTick(dt){if((HABER.t-=dt)>0||room||sayOpen||zam||G.sean||kovala()||FET||akMesgul())return;HABER.t=rnd(200,280);haberVer()}
// Mehmet Çayoğlu: arada sokağa çıkar, "RAMBO! RAMBO!" diye bağırarak dolanır. Bildiğin yaya gibi yürür, uzaklaşınca kaybolur, bir süre sonra başka sokakta yine çıkar.
const MEH={n:null,t:24,geo:null,m:null,b:null};
function mehmetGel(){const C=NET.n.map((n,i)=>[n,i]).filter(([n])=>{const d=Math.hypot(n.x-G.x,n.z-G.z);return n.ok&&d>10&&d<38&&!disari(n)});if(!C.length)return false;
  const fx=-Math.sin(G.cy),fz=-Math.cos(G.cy),puan=([n])=>(duz(G.x,G.z,n.x,n.z)?0:40)-((n.x-G.x)*fx+(n.z-G.z)*fz)*.4,[q,i]=C.sort((a,b)=>puan(a)-puan(b))[0];
  MEH.geo||=guyParts({skin:SKIN[2],top:'#6b4a2f',bottom:'#3c4a63',hair:'#6d6a66',must:1,belly:1,short:0,open:'#e8e4d8',shoes:'#2a211b'});
  const c=new Guy(MEH.geo,1.03);scene.add(c.g);
  MEH.b||=merge([[B,'#7a2430',0,-.27,0,.13,.36,.46],[B,'#5c1822',0,-.27,.12,.135,.365,.03],[B,'#5c1822',0,-.27,-.12,.135,.365,.03],[TOR,'#1d1a18',0,-.07,0,.07,.05,.05,0,Math.PI/2]]);const v=new THREE.Mesh(MEH.b,shinyMat);v.castShadow=true;c.hand.add(v);
  MEH.m||=new THREE.SpriteMaterial({transparent:true,map:canvasTex(512,200,g=>{g.fillStyle='#fffaf0';g.strokeStyle='#1c1d22';g.lineWidth=9;g.beginPath();g.roundRect(10,10,492,140,34);g.fill();g.stroke();g.beginPath();g.moveTo(215,146);g.lineTo(250,192);g.lineTo(285,146);g.fill();g.stroke();g.fillRect(218,138,64,12);g.fillStyle='#c8322b';g.font='800 82px "Barlow Condensed",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('RAMBO! RAMBO!',256,86,462)})});
  const s=new THREE.Sprite(MEH.m);s.scale.set(1.9,.74,1);s.position.y=2.5;s.renderOrder=9;c.g.add(s);
  const n=MEH.n={c,x:q.x,z:q.z,fem:0,y:H(q.x,q.z),yaw:rnd(6),st:'walk',t:0,v:1.35,o:rnd(-1,1)>0?1.3:-1.3,a:i,b:pick(q.e)[0],s:0,s0:s,bt:0};npcs.push(n);return true}
function mehmetTick(dt){const n=MEH.n;if(n&&n.gone){MEH.n=null;MEH.t=rnd(70,130);return}
  if(!n){if((MEH.t-=dt)<0&&!room){MEH.t=5;mehmetGel()}return}
  if(room)return;n.bt+=dt;const k=n.bt%5,on=k<2.8&&n.st!='down'&&n.st!='flee';if(on&&!n.s0.visible&&n.c.g.visible){const d=Math.hypot(n.x-G.x,n.z-G.z),v=.16*Math.max(0,1-d/28);if(v>.01)for(const a of[0,.45]){SES.tone(185,.16,'sawtooth',v,240,a);SES.tone(240,.2,'sawtooth',v,150,a+.17)}}
  n.s0.visible=on;const p=1+.05*Math.sin(n.bt*9);n.s0.scale.set(1.9*p,.74*p,1)}
