// Barzo 2'nin katanası sokaktaki herkese işler: kavgacı, kovalayan, yoldan geçen, çiğköfteci, Abdül. Kan yok; yere serilir, birazdan kalkıp kaçar.
const KESIK=['Şak! "Ekmek almaya çıkmıştım ben!"','Şak! "Montum yeniydi be!"','Şak! "Abi yanlış mahalle mi geldim?"','Şak! "Samuray mısın birader?"','Şak! "Muhtara söyleyeceğim seni!"'];
const KAT_R=2.6,katYakin=()=>{let b=null,bd=KAT_R;for(const n of[...npcs,AK.ab,ADM]){if(!n||n.gone||n.st=='down')continue;const d=Math.hypot(n.x-G.x,n.z-G.z);if(d<bd){bd=d;b=n}}return b};
function slash(){if(G.slash>0)return;G.slash=.46;SES.swish();if(akrepVur(2.9,0))return;const F=fethiHedef(3)||katYakin();if(F)G.yaw=Math.atan2(F.x-G.x,F.z-G.z);const fx=Math.sin(G.yaw),fz=Math.cos(G.yaw),on=n=>{const dx=n.x-G.x,dz=n.z-G.z,d=Math.hypot(dx,dz);return d<KAT_R&&(d<1.3||(dx*fx+dz*fz)/d>.1)};let any=0,yaya=0;
  for(const n of npcs){if(n.gone||n.st=='down'||!on(n))continue;any=1;if(n.f)knock(n);else if(fethiMi(n))fethiVur(n);else{knock(n);n.t=7;n.bay=1;n.laf=1;yaya++}}
  for(const A of[AK.ab,ADM])if(A&&on(A)){any=1;puff(A.x,yerY(A.x,A.z)+1,A.z,8,'#cdbb9a');A===ADM?admBit():abdulGit();AK.bek=Math.max(AK.bek,45);toast('Abdül: "Tamam lan, gidiyorum!"')}
  if(yaya){give(-4*yaya);toast(pick(KESIK)+(yaya>1?' '+yaya+' kişi:':'')+' -'+4*yaya+' respect','r')}if(any){SES.hit();CAM.sh=.2;G.hit=.06}}
