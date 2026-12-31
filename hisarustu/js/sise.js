// Barzo 1'in tombul şişeleri sayılı: atınca eksilir, tekellerden yenisi alınır
const TEKELLER=()=>EKD.filter(p=>p.ek=='tekelci').concat(W.pois.filter(p=>p.id=='tekel'));
function siseHud(){const e=$('sS');e.textContent=S0.sise;e.parentElement.style.display=G.b==0?'':'none';e.parentElement.classList.toggle('bos',!S0.sise);const m=guys[0]?.item;if(m)m.visible=S0.sise>0&&!(CIG.ye>0)}
function siseVer(n){S0.sise+=n;siseHud();save()}
// baktığın yöndeki yoldan geçen: açık cam da varsa ancak çok yakın ve tam karşıdaysa öne geçer
function kisiHedef(cam){const A=akrepHedef();if(A)return A;let b=null,s=1e9;const fx=-Math.sin(G.cy),fz=-Math.cos(G.cy);for(const n of npcs){if(n.gone||n.f||n===BAR||n.st=='down')continue;const dx=n.x-G.x,dz=n.z-G.z,d=Math.hypot(dx,dz);if(d>(cam?6:15)||d<1)continue;const c=(dx*fx+dz*fz)/d;if(c<(cam?.95:.84))continue;const q=d*(2-c);if(q<s&&duz(G.x,G.z,n.x,n.z)){s=q;b=n}}return b}
const BAYIL=['Küt! Olduğu yere yığıldı','Tombul şişe kafada, adam rüyada','Bayıldı, yıldızları sayıyor','Işıklar gitti, şalter indi'];
function bayilt(n){knock(n);n.t=9;n.bay=1;n.laf=1;give(-4);toast(pick(BAYIL)+': -4 respect','r')}
function siseBitti(){let y=null,b=1e9;for(const p of TEKELLER()){const d=Math.hypot(p.a[0]-G.x,p.a[1]-G.z);if(d<b){b=d;y=p}}SES.bad();if(!y)return toast('Tombul şişe bitti','r');G.goal=y;G.way=route(G.x,G.z,y.a[0]+y.a[2]*1.5,y.a[1]+y.a[3]*1.5);quests();toast('Tombul şişe bitti! Yol çizildi: '+y.n+', '+Math.round(b)+' m','r')}
const siseMenu=ad=>menu(ad||'Tekelci','Tombul mu? Dolapta buz gibi. Elinde '+S0.sise+' tane var.',[[1,5],[6,25],[12,45]].map(([n,p])=>[n==1?'1 tombul şişe':n+' tombul şişe',p,()=>{siseVer(n);toast('+'+n+' tombul şişe. Elinde '+S0.sise+' var','g')}]));
