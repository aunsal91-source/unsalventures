// URFAM kuryesi: yoldan geçen kuryeyi çevir, kutunun üstüne otur, gerçek yoldan meydana git. Taksiler binilmez, "Taksi yok" şakası aynen durur.
// TRF gercek.js'teki trafik ağıdır: E şeritler, by başlangıç noktasına göre şeritler, kk nokta anahtarı, yer şerit üstünde konum.
let TRF=null;
const takM=()=>TRAF.find(c=>c.t=='motor'),urfam=c=>c.kut&&c.kut.material===_kk.m[0];
const TAK={cag:null,bek:0,t:12,ag:null,sure:0,say:0},MEYDAN=[-57,160.5];
// hedef şeride geriye doğru en kısa yollar: D şerit başından hedefe metre, N sıradaki şerit
function takAg(son,d0,max=1e9){const{E,kk}=TRF,D=new Map([[son,d0]]),N=new Map(),done=new Set(),q=[[d0,son]];if(!TRF.gel){TRF.gel=new Map();for(const e of E){const k=kk(e.b);TRF.gel.has(k)?TRF.gel.get(k).push(e):TRF.gel.set(k,[e])}}
  while(q.length){let m=0;for(let i=1;i<q.length;i++)if(q[i][0]<q[m][0])m=i;const[d,e]=q[m];q[m]=q[q.length-1];q.pop();if(done.has(e))continue;done.add(e);if(d>max)break;for(const p of TRF.gel.get(kk(e.a))||[]){const u=p.a[0]==e.b[0]&&p.a[1]==e.b[1],n=d+p.L+(u?60:0);if(n<(D.get(p)??1e9)){D.set(p,n);N.set(p,e);q.push([n,p])}}}return{D,N,son}}
const takYol=(ag,e)=>{const o=[];while(e!==ag.son&&(e=ag.N.get(e))&&o.length<900)o.push(e);return o};
function takYakin(x,z,R){let b=null,bd=R;for(const e of TRF.E){if(Math.abs(e.a[0]-x)>e.L+R||Math.abs(e.a[1]-z)>e.L+R)continue;const t=clamp((x-e.a[0])*e.ux+(z-e.a[1])*e.uz,0,e.L),p=TRF.yer(e,t),d=Math.hypot(p[0]-x,p[1]-z);if(d<bd){bd=d;b=[e,t]}}return b}
const takMeydan=()=>{if(!TAK.ag){const[e]=takYakin(...MEYDAN,20)||[];if(e)TAK.ag=takAg(e,e.L*.5)}return TAK.ag};
const takUzak=()=>Math.hypot(G.x-MEYDAN[0],G.z-MEYDAN[1])>50;
// arada bir kurye oyuncunun bulunduğu yoldan geçer, bir URFAM bir DOYDOS
function takGonder(){const c=takM();if(!c||c.e&&Math.hypot(c.x-G.x,c.z-G.z)<50)return false;const y=takYakin(G.x,G.z,16);if(!y)return false;const ag=takAg(y[0],y[1],130),C=[...ag.D].filter(([e,d])=>{const p=TRF.yer(e,0),u=Math.hypot(p[0]-G.x,p[1]-G.z);return d>58&&d<125&&u>52&&!TRAF.some(q=>q!=c&&q.e&&Math.hypot(q.x-p[0],q.z-p[1])<12)});if(!C.length)return false;
  const e=pick(C)[0],p=TRF.yer(e,0);c.e=e;c.d=0;c.n=null;c.rota=takYol(ag,e);c.v=4;c.x=p[0];c.z=p[1];c.y=undefined;c.aci=Math.atan2(e.ux,e.uz);c.bek=0;kurye(c);if(c.kut)c.kut.material=_kk.m[TAK.say++&1];return true}
// trafik döngüsü çağırır: çevrilen ya da binilen kuryenin hızı
function takHiz(c,h,fx,fz){if(G.tak===c){const k=(TAK.ag.D.get(c.e)??1e9)-c.d;return Math.min(h>=5?h*1.6:h,Math.max(0,k*.8))}if(TAK.cag===c){const i=(G.x-c.x)*fx+(G.z-c.z)*fz;return Math.min(h,i<.6?0:i*.8)}return urfam(c)&&takUzak()&&Math.hypot(c.x-G.x,c.z-G.z)<30?Math.min(h,4.2):h}
function takAct(){const c=takM();if(G.tak)return{t:'Kestirmeden git',f:takVar};if(!c||!c.e||!c.g.visible||!urfam(c)||!TRF||!takUzak()||kovala()&&TAK.cag!==c&&Math.hypot(c.x-G.x,c.z-G.z)>20)return null;const d=Math.hypot(c.x-G.x,c.z-G.z);if(d<c.L/2+2.4&&c.v<1)return{t:'Kuryenin arkasına bin, meydana git',f:takBin};if(TAK.cag!==c&&d<24&&Math.abs(c.y-G.y)<4&&(G.x-c.x)*Math.sin(c.aci)+(G.z-c.z)*Math.cos(c.aci)>-4)return{t:'URFAM kuryesini durdur',f(){TAK.cag=c;TAK.bek=0;SES.tone(880,.12,'square',.1);SES.tone(1180,.16,'square',.1,0,.13);toast('Kurye duruyor, yanına gidip arkasına bin')}};return null}
function takBin(){const c=takM(),ag=takMeydan();if(!c||!c.e||!ag)return;if(kovala())barisBitti(KOV[BAR.kim].ad+' arkanda kaldı, motorla kurtuldun: +5 respect',5,'g');else toast('URFAM kuryesi: "Meydana mı? Atla, sipariş beklesin."');G.dancing=false;SES.beat(null);G.charge=-1;G.auto=null;G.drunk=0;admBit();TAK.cag=null;TAK.sure=0;c.n=null;c.bek=0;c.rota=takYol(ag,c.e);G.tak=c;SES.tone(110,.18,'square',.16,85);if(!ag.D.has(c.e))takVar()}
// vardık: kestirmede ya da yol tıkanınca kurye doğrudan meydana alınır
function takVar(){const c=G.tak,ag=TAK.ag;if(!c)return;if(c.e!==ag.son||Math.abs(c.d-ag.son.L*.5)>3){const e=ag.son,p=TRF.yer(e,e.L*.5);c.e=e;c.d=e.L*.5;c.n=null;c.x=p[0];c.z=p[1];c.y=undefined;c.aci=Math.atan2(e.ux,e.uz)}c.rota=null;c.v=0;G.tak=null;const fx=Math.sin(c.aci),fz=Math.cos(c.aci);let y=null;for(const[s,o]of[[1,0],[1,1.5],[1,-1.5],[-1,0],[-1,1.5]]){const q={x:c.x-fz*s*(c.en+.6)+fx*o,z:c.z+fx*s*(c.en+.6)+fz*o};if(!blocked(q.x,0,q.z)){y=q;break}}
  G.x=y?y.x:c.x-fz*2;G.z=y?y.z:c.z+fx*2;collide(G,.35);G.y=yerY(G.x,G.z);G.yaw=c.aci;guys[G.b].g.rotation.set(0,G.yaw,0);G.bt=Math.max(G.bt||0,10);TAK.t=rnd(40,60);SES.tone(300,.06,'square',.14);toast('Meydandasın. Kurye: "Hadi eyvallah, lahmacun soğudu."','g')}
function taksiTick(dt){if(!TRF||room)return;const c=takM();if(!c)return;
  if(G.tak){TAK.sure+=dt;G.x=c.x;G.z=c.z;G.yaw=c.aci;G.pant=0;G.bt=Math.max(G.bt||0,8);CIG.bek=Math.max(CIG.bek,4);AK.bek=Math.max(AK.bek,5);if(!drag&&!document.pointerLockElement)G.cy+=angD(c.aci+Math.PI,G.cy)*Math.min(1,dt*2.2);
    const k=(TAK.ag.D.get(c.e)??1e9)-c.d;if(!c.e||k<1.2&&c.v<1.2||c.bek>6||TAK.sure>60)takVar();return}
  if(TAK.cag){TAK.bek+=c.v<.3?dt:0;if(!c.e||TAK.bek>20||Math.hypot(c.x-G.x,c.z-G.z)>38){TAK.cag=null;toast('Kurye beklemedi, siparişe gitti')}return}
  if((TAK.t-=dt)<0)TAK.t=takUzak()&&takGonder()?rnd(22,34):4}
// barzo taşıma kutusunun üstünde oturur, motorla birlikte yatar
function takPoz(g){const c=G.tak,s=Math.sin(TAK.sure*9)*.03;g.set({y:0,rx:.12,ry:0,rz:0,hx:-.05,hy:Math.sin(TAK.sure*.8)*.35,sp:0,lLx:-1.18,lRx:-1.18,lLz:.4,lRz:-.4,kL:1.25,kR:1.25,aLx:-1.05+s,aRx:-1.05-s,aLz:-.05,aRz:.05,eL:-.15,eR:-.15},1);c.kas.updateWorldMatrix(true,false);g.g.position.set(0,.4,-.7).applyMatrix4(c.kas.matrixWorld);c.kas.getWorldQuaternion(g.g.quaternion)}
