// Barzo 1'in tombul şişeleri sayılı: atınca eksilir, tekellerden yenisi alınır
const TEKELLER=()=>EKD.filter(p=>p.ek=='tekelci').concat(W.pois.filter(p=>p.id=='tekel'));
function siseHud(){const e=$('sS');e.textContent=S0.sise;e.parentElement.style.display=G.b==0?'':'none';e.parentElement.classList.toggle('bos',!S0.sise);const m=guys[0]?.item;if(m)m.visible=S0.sise>0&&!(CIG.ye>0)}
function siseVer(n){S0.sise+=n;siseHud();save()}
function siseBitti(){let y=null,b=1e9;for(const p of TEKELLER()){const d=Math.hypot(p.a[0]-G.x,p.a[1]-G.z);if(d<b){b=d;y=p}}SES.bad();if(!y)return toast('Tombul şişe bitti','r');G.goal=y;G.way=route(G.x,G.z,y.a[0]+y.a[2]*1.5,y.a[1]+y.a[3]*1.5);quests();toast('Tombul şişe bitti! Yol çizildi: '+y.n+', '+Math.round(b)+' m','r')}
const siseMenu=ad=>menu(ad||'Tekelci','Tombul mu? Dolapta buz gibi. Elinde '+S0.sise+' tane var.',[[1,5],[6,25],[12,45]].map(([n,p])=>[n==1?'1 tombul şişe':n+' tombul şişe',p,()=>{siseVer(n);toast('+'+n+' tombul şişe. Elinde '+S0.sise+' var','g')}]));
