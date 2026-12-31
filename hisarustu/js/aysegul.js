// Ayşegül Hanım: sade bina. Espumoso'dan yükselen adrenalin burada 15 dakikalık seansla sıfırlanır (içerisi gösterilmez).
function adrHud(){const e=$('adr'),a=G.adr||0;e.classList.toggle('a',a>0);e.classList.toggle('t',a>60);e.firstElementChild.firstElementChild.style.width=a+'%'}
let kalp=0;
function adrTick(dt){if(!(G.adr>0))return;if(!G.otur)G.adr=Math.max(0,G.adr-dt*.3);if(G.adr>60&&(kalp-=dt)<0){kalp=.62;SES.tone(64,.12,'sine',.4,44);SES.tone(58,.12,'sine',.3,40,.17)}adrHud()}
const adrNabiz=()=>G.adr>60&&!sayOpen?.28+.28*Math.sin(performance.now()/98):0;
function aysegulKur(){const[x,z,nx,nz]=W.pois.find(p=>p.id=='aysegul').a,y=H(x+nx,z+nz)+.05,L=[[B,'#d8cfbf',0,1.25,.05,1.5,2.5,.1],[B,'#5a1f24',0,1.13,.1,1.12,2.2,.08],[B,'#74302f',0,1.65,.15,.82,.8,.03],[B,'#74302f',0,.62,.15,.82,.72,.03],[S,'#e0b85a',.42,1.08,.18,.045,.045,.045],[B,'#b9ada0',0,.05,.5,1.9,.16,.9],[B,'#d8cfbf',0,2.62,.3,1.9,.1,.7],[B,'#2b2320',.86,1.35,.07,.14,.2,.06],[S,'#e8e2d2',.86,1.35,.11,.03,.03,.02]];
 const g=new THREE.Group(),m=new THREE.Mesh(merge(L),std({roughness:.6}));m.castShadow=m.receiveShadow=true;g.add(m);const t=canvasTex(1024,170,c=>signCanvas(c,0,0,1024,170,'AYŞEGÜL HANIM','gorev')),s=new THREE.Mesh(new THREE.PlaneGeometry(2.3,.38),std({vertexColors:false,map:t,emissive:'#fff',emissiveMap:t,emissiveIntensity:.4,roughness:.4}));s.position.set(0,2.95,.12);g.add(s);
 const l=new THREE.Mesh(new THREE.SphereGeometry(.09,12,8),new THREE.MeshBasicMaterial({color:new THREE.Color(2.4,1.5,.8)}));l.position.set(0,2.5,.42);g.add(l);g.position.set(x,y,z);g.rotation.y=Math.atan2(nx,nz);scene.add(g)}
function aysegul(){if(!(G.adr>0))return say('Ayşegül Hanım','Sen bugün pek sakinsin canım. Önce git Espumoso\'da bir otur, sonra gel.',[['Haklısın abla']]);
 say('Ayşegül Hanım','Oy oy, nabzın kapıdan duyuluyor. Geç bakalım.',[['15 dakikalık seans, 150 ₺',()=>{give(0,-150);seans()},S0.p<150],['Yanlış kapıyı çalmışım']])}
function seans(){if(kovala())barisBitti(KOV[BAR.kim].ad+' kapıda kaldı, kurtuldun');G.sean=1;G.auto=null;hold=false;const k=$('kara');k.textContent='15 dakika sonra';k.classList.add('a');SES.tone(330,.5,'sine',.1,220);
 setTimeout(()=>{G.adr=0;adrHud();G.st=100;G.pant=0;const a=W.pois.find(p=>p.id=='aysegul').a;G.x=a[0]+a[2]*2;G.z=a[1]+a[3]*2;G.yaw=Math.atan2(a[2],a[3]);G.cy=G.yaw+.5},1200);
 setTimeout(()=>{k.classList.remove('a');G.sean=0;[523,659,784].forEach((f,i)=>SES.tone(f,.4,'sine',.12,0,i*.16));puff(G.x,G.y+1.7,G.z,6);say(BARZO[G.b].ad,'Oh be, zehrimi attım!',[['Dünya varmış']]);toast('Rahatladın: adrenalin sıfır, nefes full','g')},2700)}
