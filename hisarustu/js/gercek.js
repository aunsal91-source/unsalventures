// Gerçekçi yüzeyler: sokak, cephe, vitrin, araç malzemeleri; hazır modeller ve trafik
const PAK={};      // yol.json/bin, arac.json/bin, esya.json/bin
const ASFY=.05,KALY=.165;      // asfalt ve kaldırım yüzeyinin araziden yüksekliği
async function gercekYukle(on){const J=u=>fetch(u).then(r=>r.json()),B=u=>fetch(u).then(r=>r.arrayBuffer());
  const L=new THREE.TextureLoader(),T=async(n,u,srgb,rep=true)=>{const t=await L.loadAsync(u);if(srgb)t.colorSpace=THREE.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=TOUCH?4:8;TEX[n]=t};
  const A=await J('model/arac.json');
  const is=[['yolJ',J('yol.json')],['yolB',B('yol.bin')],['aracU',B('model/arac_uzak.bin')],['esyaJ',J('model/esya.json')],['esyaB',B('model/esya.bin')],['ortam',B('doku/ortam.rgbe')]].map(async([k,p])=>{PAK[k]=await p});
  const dk=[['iz_d',1,0],['iz_n',0,0],['ic',1,0],['catlak_d',1,1],['catlak_n',0,1],['duvar_d',1,0],['duvar_n',0,0]].map(([n,s,r])=>T(n,'doku/'+n+'.jpg',s,r)).concat(T('yol','doku/yol.png',0,0),T('yaprak','doku/yaprak.webp',1,0),
    ...['klima','saksi','cop','govde','ortulu'].map(n=>T(n,'model/'+n+'.jpg',1)),...['klima','saksi','govde','ortulu'].map(n=>T(n+'_n','model/'+n+'_n.jpg',0)),...Object.keys(A).filter(k=>A[k].doku).map(k=>T('a_'+k,'model/'+k+'.jpg',1,0)));
  PAK.arac=A;let k=0;const H_=is.concat(dk);await Promise.all(H_.map(p=>p.then(()=>on(++k/H_.length))));
  TEX.yol.flipY=false;TEX.yol.needsUpdate=true;TEX.yol.generateMipmaps=false;TEX.yol.minFilter=THREE.LinearFilter;for(const k in A)if(TEX['a_'+k])TEX['a_'+k].flipY=false;for(const k of['klima','saksi','cop','govde','ortulu'])for(const s of['','_n'])if(TEX[k+s])TEX[k+s].flipY=false;
  TEX.duvarD=dizi(TEX.duvar_d.image,true);TEX.duvarN=dizi(TEX.duvar_n.image,false);TEX.duvar_d.dispose();TEX.duvar_n.dispose();
  // yaya zemini için yol mesafesi
  {const i=TEX.yol.image,c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const d=g.getImageData(0,0,i.width,i.height).data,o=PAK.sd=new Uint8Array(i.width*i.height),o2=PAK.sk=new Uint8Array(i.width*i.height);for(let k=0;k<o.length;k++){o[k]=d[k*4];o2[k]=d[k*4+1]}PAK.sw=i.width;PAK.sh=i.height}
  U.tYol={value:TEX.yol};U.tIc={value:TEX.ic};U.uPx={value:.001};U.uSun={value:SUN}}
// 4x2 sayfayı katmanlı dokuya ayır
function dizi(img,srgb){const S=TOUCH?512:1024,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d',{willReadFrequently:true}),D=new Uint8Array(S*S*32),q=img.width/4;for(let i=0;i<8;i++){g.drawImage(img,(i&3)*q,(i>>2)*q,q,q,0,0,S,S);D.set(g.getImageData(0,0,S,S).data,i*S*S*4)}
  const t=new THREE.DataArrayTexture(D,S,S,8);t.format=THREE.RGBAFormat;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=TOUCH?4:8;t.needsUpdate=true;return t}
function ortamDoku(){const b=new Uint8Array(PAK.ortam),n=b.length/4,o=new Uint16Array(n*4),h=THREE.DataUtils.toHalfFloat;for(let i=0;i<n;i++){const s=2**(b[i*4+3]-128)/255;o[i*4]=h(b[i*4]*s);o[i*4+1]=h(b[i*4+1]*s);o[i*4+2]=h(b[i*4+2]*s);o[i*4+3]=h(1)}
  const t=new THREE.DataTexture(o,512,256,THREE.RGBAFormat,THREE.HalfFloatType);t.mapping=THREE.EquirectangularReflectionMapping;t.colorSpace=THREE.LinearSRGBColorSpace;t.minFilter=t.magFilter=THREE.LinearFilter;t.flipY=true;t.needsUpdate=true;return t}
// ayak bastığı yer: asfaltta alçak, kaldırımda yüksek
function yerY(x,z){const h=H(x,z);if(!PAK.sd)return h+.16;const i=(x-W.x0|0),j=(z-W.z0|0);if(i<0||j<0||i>=PAK.sw-1||j>=PAK.sh-1)return h;const u=x-W.x0-i,v=z-W.z0-j,k=j*PAK.sw+i,f=a=>((a[k]*(1-u)+a[k+1]*u)*(1-v)+(a[k+PAK.sw]*(1-u)+a[k+PAK.sw+1]*u)*v-128)/30,a=f(PAK.sd),b=f(PAK.sk);
  const yol=clamp(a/.24+.5,0,1);return h+(b<0?.02+.14*clamp(1+b/.3,0,1):lerp(KALY,ASFY,yol))}

// --- ortak malzeme kurucu: yüzey hesabı (s*) tek yerde yapılır
const GOLGE=`{vec3 bk=texture2D(uBake,(vW.xz-uB.xy)/uB.zw).rgb;float fr=smoothstep(uR*.72,uR*.98,distance(vW,cameraPosition));sSun*=mix(1.,smoothstep(.12,.9,bk.r),fr);float ao=mix(.6,1.,bk.g);sAO*=ao;}`;
function yuzeyMat(o){const{key,vh='',vm='',fh='',yuzey,bake,unif={},env,son='',...m}=o,M=new THREE.MeshStandardMaterial({envMapIntensity:.6,...m});
  M.onBeforeCompile=s=>{Object.assign(s.uniforms,U,unif);
    s.vertexShader='uniform float uT;varying vec3 vW;\n'+vh+'\n'+s.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\n{vec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvW=(modelMatrix*wq).xyz;}'+vm);
    s.fragmentShader='#define HAF '+(Q.lv<2?1:0)+'\nuniform float uT,uR,uPx;uniform vec3 uSun;uniform vec4 uB;uniform sampler2D uBake,uN,tYol,tIc;varying vec3 vW;vec3 sN,sE;float sR,sM,sSun,sAO,sF,kaplama;'+NOISE+'\n'+fh+'\n'+s.fragmentShader
      .replace('#include <color_fragment>','sE=vec3(0.);sR=.9;sM=0.;sSun=1.;sAO=1.;sF=.04;sN=vec3(0.,1.,0.);{'+yuzey+(bake?GOLGE:'')+'}')
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=sR;').replace('#include <metalnessmap_fragment>','float metalnessFactor=sM;')
      .replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(sN,0.)).xyz);').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=sE;')
      .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor=mix(vec3(sF),diffuseColor.rgb,metalnessFactor);')
      .replace('#include <aomap_fragment>','reflectedLight.directDiffuse*=sSun;reflectedLight.directSpecular*=sSun;reflectedLight.indirectDiffuse*=sAO;reflectedLight.indirectSpecular*=sAO;'+son)};
  M.env_=env===undefined?0:env;MATS.push(M);if(U.env&&M.env_<=(Q.lv||0))M.envMap=U.env;M.customProgramCacheKey=()=>key+(Q.lv<2?'h':'');M.haf=1;return M}

// --- zemin
const ZH=`varying vec3 vN0;uniform sampler2D tD,tN,tC,tCn;float yolS(vec2 p){return(texture2D(tYol,(p-uB.xy)/uB.zw).r*255.-128.)/30.;}
vec3 egri(vec3 n,vec2 k){return normalize(n+vec3(k.x,0.,-k.y));}`;
const ZEMIN={
 asfalt:`vec2 p=vW.xz,uv=vec2(p.x,-p.y);mat2 r=mat2(.8,.6,-.6,.8);vec3 c1=texture2D(tD,uv*.37).rgb,c2=texture2D(tD,r*uv*.083).rgb,n1=texture2D(tN,uv*.37).rgb;vec4 nA=fb4(p*.045),nB=fb4(p*.31),nC=fb4(p*1.7);float a=nA.r,b=nB.r,c=nC.r,yk=smoothstep(60.,12.,distance(vW,cameraPosition));
  float ck=smoothstep(.5,.6,a+(c-.5)*.18);vec3 k=c1;vec2 gx=dFdx(uv)*.21,gy=dFdy(uv)*.21;if(ck>.01){k=mix(c1,textureGrad(tC,uv*.21,gx,gy).rgb*.95,ck);n1=mix(n1,textureGrad(tCn,uv*.21,gx,gy).rgb,ck);}k*=.62+3.6*c2.g;k*=.82+.36*a+.22*(b-.5);
  float sd=yolS(p),kir=smoothstep(.62,.02,sd+(c-.5)*.7);k=mix(k,vec3(.115,.098,.078)*(.7+.6*c),kir*.7);
  float iz=smoothstep(.42,0.,abs(sd-1.35-(b-.5)*.3))+smoothstep(.42,0.,abs(sd-2.75-(b-.5)*.4));k*=1.-.13*iz;float yag=smoothstep(.63,.76,nB.g)*smoothstep(.5,1.2,sd);k*=1.-.42*yag;
  diffuseColor.rgb=k*.94;sR=clamp(.52+n1.b*.42-.07*iz-.1*yag+.1*kir,.42,1.);sN=egri(normalize(vN0),(n1.rg*2.-1.)*(.35+.75*yk));`,
 parke:`vec2 p=vW.xz,uv=vec2(p.x,-p.y);vec3 n1=texture2D(tN,uv*.42).rgb,k=texture2D(tD,uv*.42).rgb;vec4 nB=fb4(p*.4),nC=fb4(p*1.6);float a=fbm(p*.05),b=nB.r,c=nC.r;float g=dot(k,vec3(.333));k=mix(k,vec3(g)*vec3(1.,.97,.93),.45);k*=.72+.62*a+.3*(b-.5);
  float dz=smoothstep(.30,.12,g*2.2);k=mix(k,vec3(.05,.075,.028),dz*smoothstep(.52,.66,b)*.8);float sd=yolS(p),kir=smoothstep(.55,.0,sd+(c-.5)*.6);k=mix(k,vec3(.11,.095,.075),kir*.55);
  float iz=smoothstep(.4,0.,abs(sd-1.3))+smoothstep(.4,0.,abs(sd-2.7));k*=1.-.12*iz;diffuseColor.rgb=k*1.05;sR=clamp(.45+n1.b*.5-.08*iz,.35,1.);sN=egri(normalize(vN0),(n1.rg*2.-1.)*1.1);`,
 kaldirim:`vec2 p=vW.xz,uv=vec2(p.x,-p.y);vec3 n1=texture2D(tN,uv*.34).rgb,k=texture2D(tD,uv*.34).rgb;vec4 nB=fb4(p*.35);float a=fbm(p*.06),b=nB.r,c=fbm(p*1.9);float g=dot(k,vec3(.333));k=mix(k,vec3(g)*vec3(1.02,1.,.95),.5);k*=.78+.5*a+.35*(b-.5);
  float lk=smoothstep(.62,.7,nB.g);k*=1.-.35*lk;float sd=yolS(p),kir=smoothstep(-.75,-.2,sd+(c-.5)*.5);k*=1.-.22*kir;k=mix(k,vec3(.055,.08,.03),smoothstep(.6,.72,nB.b)*smoothstep(.34,.2,g*2.)*.7);
  diffuseColor.rgb=k*1.18;sR=clamp(.5+n1.b*.45,.4,1.);sN=egri(normalize(vN0),(n1.rg*2.-1.)*.9);`,
 bordur:`vec2 q=vK;float tk=floor(q.x),h=fract(sin(tk*12.9898+floor(vW.x*.02)*7.)*43758.5),f=abs(fract(q.x)-.5),der=smoothstep(.488,.5,f);float a=fbm(vW.xz*2.3+vW.y*3.),b=fbm(vW.xz*9.+vW.y*7.);vec3 k=vec3(.40,.385,.36)*(.78+.3*h)*(.72+.56*a)*(.8+.4*b);k*=1.-.75*der;k=mix(k,vec3(.10,.085,.065),smoothstep(.09,.0,q.y)*.75);
  float sy=step(.86,fbm(vW.xz*.021+40.)*1.45);k=mix(k,mod(floor(q.x/2.),2.)<.5?vec3(.62,.44,.05):vec3(.045),sy*smoothstep(.36,.5,a+b*.3));diffuseColor.rgb=k;sR=.82;sN=normalize(vN0+vec3(a-.5,0.,b-.5)*.35);sAO=mix(.55,1.,smoothstep(0.,.14,q.y));`,
 cizgi:`vec2 p=vW.xz,uv=vec2(p.x,-p.y);vec3 n1=texture2D(tN,uv*.37).rgb;float a=fbm(p*.5),b=fbm(p*3.1),g=texture2D(tD,uv*.37).g*8.;float d=smoothstep(.40,.56,a*.55+b*.35+g*.12+.10);if(d<.06)discard;diffuseColor.rgb=uRenk*(.72+.4*b);diffuseColor.a=d*.93;sR=.62;sN=egri(normalize(vN0),(n1.rg*2.-1.)*.4);`,
 iz:`vec2 q=vK;float t=vI.x;vec3 c;vec3 n=vec3(.5,.5,0.);if(t<7.5){vec2 u=vec2((mod(t,4.)+.01+.98*q.x)*.25,1.-(floor(t/4.)+1.-(.01+.98*q.y))*.5);c=texture2D(tD,u).rgb;n=texture2D(tN,u).rgb;sR=.85;if(t>3.5&&t<6.5){sR=.55;sM=.35;c*=.8;}else c*=.85;diffuseColor.a=n.b*(t>6.5?.85:1.);}
   else if(t<8.5){vec2 e=min(q,1.-q)*vI.yz;float m=min(e.x,e.y)+(fbm(vW.xz*3.)-.5)*.12;c=vec3(.032,.032,.034)*(.75+.6*fbm(vW.xz*2.1));c+=.035*smoothstep(.05,.0,abs(m-.04));diffuseColor.a=smoothstep(0.,.03,m)*.86;sR=.9;}
   else{float s=min(abs(q.x-.09),abs(q.x-.91))*vI.y;float u=smoothstep(.13,.07,s)*(.45+.55*fbm(vW.xz*vec2(2.4,2.1)))*smoothstep(0.,.25,q.y)*smoothstep(1.,.6,q.y);c=vec3(.012);diffuseColor.a=u*.62;sR=.7;}
   if(diffuseColor.a<.02)discard;diffuseColor.rgb=c;sN=egri(normalize(vN0),(n.rg*2.-1.)*1.1);`};
ZEMIN.kopru=ZEMIN.asfalt.replace('float sd=yolS(p)','float sd=3.5');ZEMIN.basamak=`vec2 p=vW.xz;vec3 N0=normalize(vN0);vec2 uv=abs(N0.y)>.5?vec2(p.x,-p.y):vec2(p.x+p.y,vW.y);vec3 n1=texture2D(tN,uv*.34).rgb,k=texture2D(tD,uv*.34).rgb;float a=fbm(p*.3),c=fbm(p*2.1+vW.y);float g=dot(k,vec3(.333));k=mix(k,vec3(g)*vec3(1.02,1.,.95),.6)*(.75+.5*a+.3*(c-.5));if(abs(N0.y)<.5)k*=.6;diffuseColor.rgb=k*1.15;sR=.85;sN=abs(N0.y)>.5?egri(N0,(n1.rg*2.-1.)*.6):N0;`;
function zeminMat(t,o={}){const D={asfalt:['asfalt','catlak'],parke:['parke','parke'],kaldirim:['kaldirim','kaldirim'],cizgi:['asfalt','asfalt'],iz:['iz','iz'],bordur:['asfalt','asfalt'],kopru:['asfalt','catlak'],basamak:['kaldirim','kaldirim']}[t],e=t=='bordur'||t=='iz';
  return yuzeyMat({key:'z_'+t,bake:1,side:THREE.DoubleSide,env:t=='asfalt'?0:1,envMapIntensity:.55,yuzey:ZEMIN[t],vh:'varying vec3 vN0;'+(e?'attribute vec2 aK;varying vec2 vK;':'')+(t=='iz'?'attribute vec3 aI;flat varying vec3 vI;':''),vm:'vN0=normal;'+(e?'vK=aK;':'')+(t=='iz'?'vI=aI;':''),
   fh:ZH+(e?'varying vec2 vK;':'')+(t=='iz'?'flat varying vec3 vI;':'')+(t=='cizgi'?'uniform vec3 uRenk;':''),unif:{tD:{value:TEX[D[0]+'_d']},tN:{value:TEX[D[0]+'_n']},tC:{value:TEX[D[1]+'_d']},tCn:{value:TEX[D[1]+'_n']},...(o.renk?{uRenk:{value:new THREE.Color(...o.renk)}}:{})},...(t=='cizgi'||t=='iz'?{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:t=='iz'?-3:-2,polygonOffsetUnits:t=='iz'?-14:-10}:{})})}
const egimN=(x,z)=>{const e=5,a=H(x-e,z)-H(x+e,z),b=H(x,z-e)-H(x,z+e),l=Math.hypot(a,b,2*e);return[a/l,2*e/l,b/l]};
function sokaklar(scene){const J=PAK.yolJ,B=PAK.yolB,ekle=(g,m,far,ord,x,z,r)=>{const o=new THREE.Mesh(g,m);o.receiveShadow=true;o.matrixAutoUpdate=false;o.renderOrder=ord;scene.add(o);if(far)uzak(o,far);return o};
  const kat=(ad,mat,lift,far,ord)=>{const by=new Map();for(const[o,n,q,ni,b]of J[ad]){const v=new Float32Array(B,o,n*2),ix=b==2?new Uint16Array(B,q,ni):new Uint32Array(B,q,ni),c=Math.floor(v[0]/256)+','+Math.floor(v[1]/256);let a=by.get(c);if(!a)by.set(c,a={n:0,m:0,L:[]});a.L.push([v,ix,n]);a.n+=n;a.m+=ni}
    for(const a of by.values()){const p=new Float32Array(a.n*3),nr=new Float32Array(a.n*3),I=new Uint32Array(a.m);let b0=0,t=0;for(const[v,ix,n]of a.L){for(let i=0;i<n;i++){const x=v[i*2],z=v[i*2+1],k=(b0+i)*3;p[k]=x;p[k+1]=H(x,z)+lift;p[k+2]=z;nr.set(egimN(x,z),k)}for(let i=0;i<ix.length;i+=3){if(ad=='sari'){const X=(v[ix[i]*2]+v[ix[i+1]*2]+v[ix[i+2]*2])/3-W.x0|0,Z=(v[ix[i]*2+1]+v[ix[i+1]*2+1]+v[ix[i+2]*2+1])/3-W.z0|0;if(PAK.sd[Z*PAK.sw+X]>=162)continue}I[t++]=b0+ix[i];I[t++]=b0+ix[i+1];I[t++]=b0+ix[i+2]}b0+=n}
     const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(nr,3));g.setIndex(new THREE.BufferAttribute(I.subarray(0,t),1));ekle(g,mat,far,ord)}};
  kat('asf',zeminMat('asfalt'),ASFY,0,5);const pm=zeminMat('parke');kat('prk',pm,ASFY,0,5);kat('kal',zeminMat('kaldirim'),KALY,0,5);kat('yaya',pm,.12,0,5);kat('beyaz',zeminMat('cizgi',{renk:[.72,.71,.68]}),ASFY+.004,260,6);kat('sari',zeminMat('cizgi',{renk:[.62,.40,.045]}),ASFY+.004,180,6);
  // bordür: kesiti olan gerçek taş
  {const[o0,LL]=J.bordur,A=new Float32Array(B,o0),by=new Map(),PR=[[0,-.04,-1,.1],[0,.095,-1,.25],[.03,.128,-.6,.8],[.16,.13,0,1],[.165,.1,.4,.9]];let k=0;for(const L of LL){for(let i=0;i<L-1;){const m=Math.min(L-1,i+16),x=A[(k+i)*5],z=A[(k+i)*5+1],c=Math.floor(x/200)+','+Math.floor(z/200);let a=by.get(c);if(!a)by.set(c,a={p:[],n:[],k:[],i:[]});const b0=a.p.length/3;for(let j=i;j<=m;j++){const[X,Z,nx,nz,s]=A.subarray((k+j)*5,(k+j)*5+5),y=H(X,Z)+ASFY;for(const[d,h,no,nu]of PR){a.p.push(X+nx*d,y+h,Z+nz*d);const l=Math.hypot(no,nu);a.n.push(nx*no/l,nu/l,nz*no/l);a.k.push(s,Math.max(0,h))}}for(let j=0;j<m-i;j++)for(let q=0;q<4;q++){const u=b0+j*5+q;a.i.push(u,u+1,u+5,u+1,u+6,u+5)}i=m}k+=L}
   const mt=zeminMat('bordur');for(const a of by.values()){const g=geoFrom(a.p,a.n);g.setAttribute('aK',new THREE.Float32BufferAttribute(a.k,2));g.setIndex(a.i);ekle(g,mt,TOUCH?80:130,5)}}
  // yol izleri
  {const by=new Map();for(const[x,z,ux,uz,w,h,t]of J.iz){const c=Math.floor(x/200)+','+Math.floor(z/200);let a=by.get(c);if(!a)by.set(c,a={p:[],n:[],k:[],I:[],i:[]});const N=h>2?3:1,b0=a.p.length/3;for(let j=0;j<=N;j++)for(const s of[-1,1]){const f=(j/N-.5)*h,X=x+ux*f-uz*s*w/2,Z=z+uz*f+ux*s*w/2;a.p.push(X,H(X,Z)+ASFY+.006,Z);a.n.push(...egimN(X,Z));a.k.push((s+1)/2,j/N);a.I.push(t,w,h)}for(let j=0;j<N;j++){const u=b0+j*2;a.i.push(u,u+1,u+2,u+1,u+3,u+2)}}
   const mt=zeminMat('iz');for(const a of by.values()){const g=geoFrom(a.p,a.n);g.setAttribute('aK',new THREE.Float32BufferAttribute(a.k,2));g.setAttribute('aI',new THREE.Float32BufferAttribute(a.I,3));g.setIndex(a.i);ekle(g,mt,TOUCH?60:110,7)}}}

// --- cephe: pencere boşluğu, doğrama, cam, perde ve oda ışın izleyerek hesaplanır (gerçek derinlik)
const CEPHE_H=`varying vec2 vU;varying float vG;flat varying vec4 vF,vS;flat varying vec3 vNn,vC;uniform highp sampler2DArray tDu,tDn;uniform highp sampler2D tTip;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float kut(vec2 p,vec4 r,float e){vec2 a=smoothstep(-e,e,p-r.xy),b=smoothstep(-e,e,r.zw-p);return a.x*a.y*b.x*b.y;}
vec4 dik(int t,float m){vec4 r=t==1?vec4(-.62,.92,.62,2.3):t==2?vec4(-1.,.92,1.,2.3):t==3?vec4(-.78,.06,.78,2.32):t==4?vec4(-.31,1.5,.31,2.2):t==5?vec4(-.47,.7,.47,2.42):t==6?vec4(-.8,-.1,.8,2.35):t==7?vec4(-.62,.75,.62,2.45):vec4(9.);r.xz=clamp(r.xz,-m,m);return r;}
vec3 oda(vec2 q,vec3 l,float bw,float k,float s,float lod){vec3 b=vec3(bw*.5+.6,0.,4.2);vec3 o=vec3(q,0.);float tx=((l.x>0.?b.x:-b.x)-o.x)/(abs(l.x)<1e-4?1e-4:l.x),ty=((l.y>0.?2.75:-.02)-o.y)/(abs(l.y)<1e-4?1e-4:l.y),tz=b.z/max(l.z,1e-3);vec3 h=o+l*min(tx,min(ty,tz));vec3 d=normalize(h-vec3(0.,1.35,2.1));float u=fract(atan(d.x,d.z)/6.28318+s),v=clamp(asin(d.y)/3.14159+.5,.02,.98);
  return textureLod(tIc,vec2((mod(k,2.)+clamp(u,.003,.997))*.5,1.-(floor(k*.5)+1.-v)*.25),lod).rgb;}
void duv(vec2 u,float L,out vec3 c,out vec2 n,out float r){float s=L<.5?.42:L<1.5?.38:L<2.5?.30:L<3.5?.62:L<4.5?.55:L<5.5?.34:L<6.5?.42:.5;vec3 q=vec3(u.x*s,-u.y*s,L);c=texture(tDu,q).rgb;vec3 m=texture(tDn,q).rgb;n=m.rg*2.-1.;r=m.b;}`;
const CEPHE=`vec3 N=normalize(vNn),T=vec3(-N.z,0.,N.x);float bw=vF.z;vec3 V=vW-cameraPosition;float ds=length(V);vec3 d=V/ds,l=vec3(dot(d,T),d.y,max(-dot(d,N),.02));float e=max(ds*uPx/max(l.z,.25),.0015);
 vec3 sn=vec3(dot(uSun,T),uSun.y,dot(uSun,N));float cx=clamp(floor(vU.x/bw),0.,vF.y-1.),fl=floor(vU.y/3.);int tb=0;if(vF.y>.5&&fl>=0.&&fl<vF.w){int i=int(vF.x+fl*vF.y+cx+.5);tb=int(texelFetch(tTip,ivec2(i&1023,i>>10),0).r*255.+.5);}int t=tb&7;
 vec2 p=vec2(vU.x-(cx+.5)*bw,vU.y-fl*3.);vec4 r=dik(t,bw*.5-.12);float sd=vS.y,h1=hs(vec2(cx+sd*91.,fl+sd*17.)),h2=hs(vec2(cx*3.1+sd*7.,fl*5.3+sd*3.)),bay=float(int(vS.w)),hg=vW.y-vG;
 // duvar
 float L=vS.x;bool zk=hg<3.1&&fl<1.;if(zk&&vS.z>-.5)L=vS.z;vec3 c;vec2 n;float ro;duv(vU+sd*13.,L,c,n,ro);
#if HAF
 vec4 nq=fb4(vU*.7+sd*5.);float a=fbm(vec2(vU.x*.11+sd*9.,vU.y*.13)),b=nq.r,f=nq.g,g=nq.b;
#else
 float a=fbm(vec2(vU.x*.11+sd*9.,vU.y*.13)),b=fbm(vU*.7+sd*5.),f=fbm(vU*vec2(3.2,.35)+sd*3.),g=fbm(vU*2.9);
#endif

 vec3 tn=vC;if(zk&&vS.z>-.5)tn=mix(vC*.62,vec3(.36,.33,.29),.35);float kt=L<2.5?1.:L<3.5?.12:L<4.5?1.:L<5.5?.35:L<6.5?.1:.3;vec3 w=c*mix(vec3(1.),tn,kt)*1.12;w*=.80+.34*a+.18*(b-.5);
 // solma, dökülen boya, yağmur izi, rutubet
 if(L<2.5){float dk=smoothstep(.70,.72,fbm(vU*.62+sd*21.)+.16*(g-.5))*step(.45,fract(sd*7.3));w=mix(w,mix(w,vec3(.27,.25,.225),.7)*(.62+.6*g),dk*.9);ro+=.05*dk;}
 float ust=vS.w-floor(vS.w),yt=ust*100.-vW.y+floor(vS.w/16.)*100.;
 float akR=(t>0&&t!=6)?smoothstep(.13,.02,min(abs(p.x-r.x),abs(p.x-r.z)))*smoothstep(r.y-1.05,r.y-.05,p.y)*step(p.y,r.y)*smoothstep(.3,.7,f):0.;w*=1.-.42*akR;w*=1.-.26*smoothstep(1.6,0.,yt)*smoothstep(.35,.75,f);float nem=smoothstep(1.35,.1,hg+(b-.5)*1.1);w=mix(w,w*vec3(.52,.49,.43),nem*.8);ro=clamp(ro*.5+.5,.45,1.);if(L>3.5&&L<4.5)ro=.42;
 vec3 nn=vec3(n*(L<2.5?.55:1.),1.);
 // kat silmesi ve söve
 int by=int(mod(floor(vS.w),16.));if((by&1)!=0&&fl>=0.){float y=p.y<1.5?p.y:p.y-3.;float s=smoothstep(.1+e,.1-e,abs(y));w=mix(w,mix(vC,vec3(.85,.82,.76),.6)*(.85+.25*b),s*.85);nn.y+=s*clamp(y*14.,-1.,1.)*.8;w*=1.-.42*smoothstep(-.24,-.1,y)*step(y,-.1);}
 if(t>0&&t!=6){float sw=(by&2)!=0?.13:.0;if(sw>0.){float m=kut(p,vec4(r.x-sw,r.y,r.z+sw,r.w+sw),e);w=mix(w,vec3(.80,.77,.70)*(.82+.3*b),m*.9);vec2 q=vec2(p.x<r.x?p.x-r.x+sw*.5:p.x>r.z?p.x-r.z-sw*.5:0.,p.y>r.w?p.y-r.w-sw*.5:0.);nn.xy+=q*m*9.;}
  if(t!=3){float m=kut(p,vec4(r.x-.1,r.y-.075,r.z+.1,r.y+.005),e);w=mix(w,vec3(.68,.66,.62)*(.75+.4*g),m);nn.y+=m*1.1*smoothstep(-.06,0.,p.y-r.y);w*=1.-.55*kut(p,vec4(r.x-.1,r.y-.17,r.z+.1,r.y-.075),.03);}}
 diffuseColor.rgb=w;sR=ro;sN=normalize(T*nn.x+vec3(0.,nn.y,0.)+N*nn.z);
 // pencere
 float ic=t>0?kut(p,r,e):0.;if(ic>.002){float D=t==6?.3:.19,zf=D-.055;vec2 q=p+l.xy*(zf/l.z);vec3 C;vec3 E=vec3(0.);float R=.5,F=.04,S=1.,A=1.;vec3 NN=N;float Z=zf;
  if(q.x<r.x||q.x>r.z||q.y<r.y||q.y>r.w){float tx=(l.x>0.?r.z-p.x:r.x-p.x)/(abs(l.x)<1e-4?1e-4:l.x),ty=(l.y>0.?r.w-p.y:r.y-p.y)/(abs(l.y)<1e-4?1e-4:l.y);float th=min(tx,ty);vec2 k=p+l.xy*th;Z=l.z*th;NN=tx<ty?T*(l.x>0.?-1.:1.):vec3(0.,l.y>0.?-1.:1.,0.);C=mix(vC,vec3(.8,.78,.73),.55)*(.72+.35*fbm(k*3.+Z*4.));if(tx>=ty&&l.y<0.)C*=.72;R=.9;A=mix(.85,.5,Z/D);q=k;}
  else{ // doğrama
   float kn=.062,px=max(e,.003);float fm=1.-kut(q,r+vec4(kn,kn,-kn,-kn),px);float o=.045;vec2 hw=vec2(r.z-r.x,r.w-r.y);if(t==2){fm=max(fm,smoothstep(o+px,o-px,abs(abs(q.x)-hw.x/6.)));}else if(t!=4)fm=max(fm,smoothstep(o+px,o-px,abs(q.x)));if((t==1||t==7)&&h2>.55||t==5)fm=max(fm,smoothstep(o+px,o-px,abs(q.y-(r.w-.42))));if(t==3)fm=max(fm,smoothstep(o+px,o-px,abs(q.y-.62)));if(t==6)fm=max(fm,smoothstep(o+px,o-px,abs(q.y-2.02)));
   vec3 fc=t==6?vec3(.035,.033,.032):fract(sd*13.7)<.62?vec3(.78,.77,.74):fract(sd*13.7)<.82?vec3(.16,.075,.032):vec3(.055,.058,.062);fc*=.82+.25*fbm(q*4.+sd);vec2 g2=vec2(q.x,q.y)+l.xy*(.055/l.z);
   // cam arkası
   float lod=clamp(log2(max(ds*.09,1.)),0.,5.),lit=(tb&8)!=0?1.:0.;vec3 I;if(t==6){I=vec3(.10,.085,.065)*(.5+.5*smoothstep(0.,2.4,g2.y))+vec3(.5,.36,.2)*smoothstep(.5,.0,length(g2-vec2(0.,2.2)));float fr=smoothstep(.012+px,.012-px,abs(fract(g2.x*6.)-.5)/6.)+smoothstep(.014+px,.014-px,abs(length(fract(g2*vec2(3.,3.))-.5)-.36)/3.);I=mix(I,vec3(.02),clamp(fr,0.,1.));}
   else{
#if HAF
 if(ds>26.)I=vec3(.30,.26,.21)*(.6+.5*h1);else
#endif
 I=oda(g2,l,bw,4.+floor(h1*3.99),h2,lod)*(lit>.5?vec3(1.5,1.18,.78):vec3(.30,.33,.37));vec2 pc=g2+l.xy*(.1/l.z);float yr=hw.x*.5,ac=mix(.1,.98,h2*h2),kv=.5+.5*sin(pc.x*62.+3.*sin(pc.x*11.+sd*40.)+sd*20.);vec3 pr=h1<.45?vec3(.80,.78,.73):h1<.62?vec3(.62,.50,.36):h1<.78?vec3(.36,.42,.45):vec3(.55,.32,.26);vec3 kr=pr*(.55+.5*kv)*(lit>.5?vec3(.75,.6,.42):vec3(.36,.38,.40))*smoothstep(-.2,1.,(r.w-pc.y)*.8+.35);
     float yan=smoothstep(yr*(1.-ac*.75)-.02,yr*(1.-ac*.75)+.02,abs(pc.x));if(h2>.12)I=mix(I,kr,yan*.96);if(h1>.3&&h1<.9){float tv=.5+.5*sin(pc.x*95.+2.*sin(pc.x*17.));I=mix(I,vec3(.60,.61,.60)*(.62+.38*tv)*(lit>.5?vec3(1.,.8,.55):vec3(.62)),.62);}I*=mix(.55,1.,smoothstep(0.,.3,r.w-g2.y));}
   C=vec3(.012,.016,.017);R=.035;F=.085;NN=normalize(N+(T*(hs(vec2(cx+floor(q.x*1.6),fl))-.5)+vec3(0.,h1-.5,0.))*.03+(T*(fbm(q*.9+sd*3.)-.5))*.02);
   // yarı kapalı panjur
   if((tb&16)!=0){float ys=mix(r.w-.25,r.y+.25,h1);float m=smoothstep(ys-px,ys+px,p.y+l.y*(.06/l.z));if(m>.5){float s=fract(q.y*19.);C=(h2>.5?vec3(.62,.60,.55):vec3(.40,.41,.42))*(.75+.3*s)*(.85+.25*fbm(q*3.));I=vec3(0.);R=.6;F=.04;NN=normalize(N+vec3(0.,.55*(s-.5),0.));fm=0.;}}
   E=I;C=mix(C,fc,fm);E*=1.-fm;R=mix(R,.38,fm);F=mix(F,.045,fm);NN=normalize(mix(NN,N,fm));A=mix(1.,.8,fm);if(fm<.5)Z=D;}
  // güneş, söve gölgesinden geçiyor mu
  if(sn.z>.03){vec2 s=(p==q?p:q)+sn.xy/sn.z*Z;S=kut(s,r,.012+Z*.05);}
  diffuseColor.rgb=mix(diffuseColor.rgb,C,ic);sE=E*ic;sR=mix(sR,R,ic);sF=mix(.04,F,ic);sN=normalize(mix(sN,NN,ic));sSun=mix(1.,S,ic);sAO=mix(1.,A,ic);
  // demir parmaklık
  if((tb&32)!=0){float k=max(smoothstep(.009+e,.009-e,abs(fract(p.x/.125)-.5)*.125),smoothstep(.013+e,.013-e,abs(fract((p.y-r.y)/.46+.5)-.5)*.46))*ic;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03),k);sE*=1.-k;sR=mix(sR,.55,k);}}`;
const TIP={a:[0]};
class Cephe{constructor(){this.m=new Map()}
  duvar(cx,cz,q,s,y0,y1,nx,nz,F,S,c){const k=Math.floor(cx/200)+','+Math.floor(cz/200);let a=this.m.get(k);if(!a)this.m.set(k,a={p:[],n:[],u:[],f:[],s:[],g:[],c:[],i:[]});const L=Math.hypot(s[0]-q[0],s[1]-q[1]),b=a.p.length/3,m=Math.max(1,Math.ceil(L/9)),bg=S[4];
    for(let j=0;j<=m;j++){const t=j/m,x=q[0]+(s[0]-q[0])*t,z=q[1]+(s[1]-q[1])*t,gy=H(x+nx*.4,z+nz*.4);for(const y of[y0,y1]){a.p.push(x,y,z);a.n.push(nx,0,nz);a.u.push(L*t,y-bg);a.f.push(...F);a.s.push(S[0],S[1],S[2],S[3]);a.g.push(gy);a.c.push(c.r,c.g,c.b)}if(j<m){const o=b+j*2;a.i.push(o,o+1,o+2,o+1,o+3,o+2)}}}
  build(scene){const th=Math.ceil(TIP.a.length/1024),td=new Uint8Array(1024*th);td.set(TIP.a);const t=new THREE.DataTexture(td,1024,th,THREE.RedFormat);t.needsUpdate=true;const mt=yuzeyMat({key:'cephe',env:0,envMapIntensity:.75,side:THREE.DoubleSide,yuzey:CEPHE,fh:CEPHE_H,vh:'attribute vec2 aU;attribute vec4 aF,aS;attribute vec3 aC;attribute float aG;varying vec2 vU;varying float vG;flat varying vec4 vF,vS;flat varying vec3 vNn,vC;',vm:'vU=aU;vG=aG;vF=aF;vS=aS;vNn=normal;vC=aC;',unif:{tDu:{value:TEX.duvarD},tDn:{value:TEX.duvarN},tTip:{value:t}}});
    for(const a of this.m.values()){const g=geoFrom(a.p,a.n);for(const[k,v,n]of[['aU','u',2],['aF','f',4],['aS','s',4],['aG','g',1],['aC','c',3]])g.setAttribute(k,new THREE.Float32BufferAttribute(a[v],n));g.setIndex(a.i);const m=new THREE.Mesh(g,mt);m.castShadow=m.receiveShadow=true;m.matrixAutoUpdate=false;scene.add(m)}this.m.clear()}}

// --- dükkân vitrini: cam, doğrama ve arkada gerçek mekân panoraması
function vitrin(scene,L){const p=[],n=[],u=[],v=[],ix=[];for(const[x,y,z,nx,nz,w,h,k,s]of L){const b=p.length/3,rx=nz*w/2,rz=-nx*w/2;for(const[a,c]of[[-1,0],[1,0],[1,1],[-1,1]]){p.push(x+rx*a,y+h*c,z+rz*a);n.push(nx,0,nz);u.push(-a*w/2,h*c);v.push(w,h,k,s)}ix.push(b,b+1,b+2,b,b+2,b+3)}
  const g=geoFrom(p,n);g.setAttribute('aU',new THREE.Float32BufferAttribute(u,2));g.setAttribute('aF',new THREE.Float32BufferAttribute(v,4));g.setIndex(ix);
  const m=new THREE.Mesh(g,yuzeyMat({key:'vitrin',env:0,envMapIntensity:.8,side:THREE.DoubleSide,vh:'attribute vec2 aU;attribute vec4 aF;varying vec2 vU;flat varying vec4 vF;flat varying vec3 vNn;',vm:'vU=aU;vF=aF;vNn=normal;',fh:CEPHE_H.replace('varying float vG;flat varying vec4 vF,vS;flat varying vec3 vNn,vC;uniform highp sampler2DArray tDu,tDn;uniform highp sampler2D tTip;','flat varying vec4 vF;flat varying vec3 vNn;').replace(/void duv[\s\S]*$/,''),
   yuzey:`vec3 N=normalize(vNn),T=vec3(-N.z,0.,N.x);vec3 V=vW-cameraPosition;float ds=length(V);vec3 d=V/ds,l=vec3(dot(d,T),d.y,max(-dot(d,N),.03));float e=max(ds*uPx/l.z,.0015),w=vF.x,h=vF.y;vec2 p=vU;float kp=w*.5-1.05;bool sag=vF.w>.5;float px=sag?p.x:-p.x;
    float al=.42,n=max(1.,floor((w-1.05)/1.45+.5)),gw=(w-1.05)/n;float ka=smoothstep(kp-e,kp+e,px);float x=px+w*.5;float dg=smoothstep(.035+e,.035-e,min(abs(px-kp),min(abs(px-w*.5),abs(px+w*.5))));dg=max(dg,(1.-ka)*smoothstep(.028+e,.028-e,abs(fract(x/gw+.5)-.5)*gw));dg=max(dg,smoothstep(.04+e,.04-e,min(abs(p.y-h),abs(p.y-(h-.52)))));dg=max(dg,(1.-ka)*smoothstep(.03+e,.03-e,abs(p.y-al)));dg=max(dg,ka*smoothstep(.09+e,.09-e,p.y));
    float pn=(1.-ka)*smoothstep(al+e,al-e,p.y);vec3 kr=mix(vec3(.05,.052,.055),fract(vF.w*7.7)<.4?vec3(.09,.045,.025):vec3(.42,.43,.43),step(.35,fract(vF.w*3.3)));vec3 I=oda(vec2(p.x,p.y),l,w+1.,vF.z,.25+.5*fract(vF.w*5.1),clamp(log2(max(ds*.05,1.)),0.,5.));I*=vec3(1.18,1.1,.98)*mix(.75,1.15,smoothstep(0.,2.4,p.y));
    float ku=ka*smoothstep(.02+e,.02-e,abs(px-kp-.14))*step(.85,p.y)*step(p.y,1.45);vec3 C=vec3(.012);sR=.03;sF=.075;sN=normalize(N+T*(fbm(p*.8+vF.w*9.)-.5)*.02);float m=max(dg,pn);vec3 fc=mix(kr,kr*.8*(.85+.3*fbm(p*3.)),pn);C=mix(C,fc,m);sE=I*(1.-m);C=mix(C,vec3(.55),ku);sE*=1.-ku;sM=ku*.9;sR=mix(sR,.4,m);sF=mix(sF,.04,m);if(pn>.5){vec2 q=abs(fract(vec2(x/gw,p.y/al))-.5);sN=normalize(N+vec3(0.,step(.4,q.y)*.3,0.));}
    float kir=smoothstep(.5,.0,p.y)*fbm(p*4.);C=mix(C,vec3(.2,.17,.13),kir*.35);diffuseColor.rgb=C;`}));m.receiveShadow=true;scene.add(m)}

// --- araçlar
const PARK={};let TRAF=[];
function aracGeo(B,q,far){const n=q.n,s=q.s,a=new Int16Array(B,q.p,n*4),p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=a[i*4]*s;p[i*3+1]=a[i*4+1]*s;p[i*3+2]=a[i*4+2]*s}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(B,q.nr,n*4),4,true));g.setAttribute('aU',new THREE.BufferAttribute(new Uint16Array(B,q.uv,n*2),2,true));g.setAttribute('aC',new THREE.BufferAttribute(new Uint8Array(B,q.c,n*4),4,true));g.setAttribute('aM',new THREE.BufferAttribute(new Uint8Array(B,q.m,n*4),4,true));g.setIndex(new THREE.BufferAttribute(q.b==2?new Uint16Array(B,q.i,q.ni):new Uint32Array(B,q.i,q.ni),1));return g}
const dilim=(g,a,n)=>{const o=new THREE.BufferGeometry();for(const k in g.attributes)o.setAttribute(k,g.attributes[k]);o.setIndex(g.index);o.setDrawRange(a,n);o.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,.7,0),4);return o};
const AVH='attribute vec2 aU;attribute vec4 aC,aM;attribute vec2 aB;varying vec2 vU,vB;varying vec4 vC,vM;varying vec3 vN0,vO;',AVM='vU=aU*1.00823;vC=vec4(aC.rgb*aC.rgb,1.);vM=aM;vB=aB;vO=transformed;{vec3 q=objectNormal;\n#ifdef USE_INSTANCING\nq=mat3(instanceMatrix)*q;\n#endif\nvN0=mat3(modelMatrix)*q;}',AFH='varying vec2 vU,vB;varying vec4 vC,vM;varying vec3 vN0,vO;uniform sampler2D tA;';
const aracMat=t=>yuzeyMat({key:'arac'+(t?1:0),env:0,envMapIntensity:1,side:THREE.DoubleSide,vh:AVH,vm:AVM,fh:AFH+(t?'\n#define DOK\n':''),unif:{tA:{value:t||FX.white}},
  yuzey:`vec3 c=vC.rgb;\n#ifdef DOK\nif(vU.x<1.003)c*=texture2D(tA,vU).rgb;\n#endif\nfloat bo=vM.x;\n#ifdef USE_COLOR\nc*=mix(vec3(1.),vColor,bo);\n#endif\nsN=normalize(vN0);if(!gl_FrontFacing)sN=-sN;sR=vM.z;sM=vM.y;float a=fbm(vO.xz*1.3+vO.y*2.),b=fbm(vO.zy*5.3+vO.x*3.);float toz=smoothstep(.75,.12,vO.y+(a-.5)*.5)*.5+.13*smoothstep(.5,.75,b)*step(.7,sN.y);c=mix(c,vec3(.20,.175,.14),toz*(bo*.6+.35));sR=mix(sR,.85,toz*.8);sM*=1.-toz*.7;
   float ls=vM.w*3.;if(ls>.5&&ls<1.5){sE=c*.25;sF=.1;}else if(ls>1.5&&ls<2.5){c=mix(c,vec3(.42,.012,.01),.6);sE=vec3(2.6,.05,.03)*vB.x+vec3(.05,0.,0.);sF=.08;}else if(ls>2.5){sE=vec3(2.4,.9,.05)*vB.y;}\n#ifndef USE_COLOR\nbo=0.;\n#endif\nsAO=mix(.35,1.,smoothstep(.0,.45,vO.y));vC_b=bo*(1.-toz);diffuseColor.rgb=c;`.replace('vC_b=','kaplama='),
  son:'\n#ifdef USE_ENVMAP\n{float fr=pow(1.-saturate(dot(geometryNormal,geometryViewDir)),5.);reflectedLight.indirectSpecular+=getIBLRadiance(geometryViewDir,geometryNormal,.06)*(.045+.75*fr)*kaplama*sAO;}\n#endif\n'});
let ARM={};
const camMat=()=>yuzeyMat({key:'acam',env:0,envMapIntensity:1.25,transparent:true,depthWrite:false,side:THREE.DoubleSide,vh:AVH,vm:AVM,fh:AFH,yuzey:`sN=normalize(vN0);vec3 v=normalize(cameraPosition-vW);if(dot(sN,v)<0.)sN=-sN;float f=pow(1.-clamp(dot(sN,v),0.,1.),4.);sR=.03;sF=.09;diffuseColor.rgb=vec3(.012,.017,.018);diffuseColor.a=mix(.5,.94,f);float t=fbm(vO.xz*2.+vO.y);diffuseColor.rgb+=vec3(.05,.045,.035)*smoothstep(.45,.8,t);`});
const MODEL=[['logan',5],['punto',3],['ace',3],['sigil',3],['solar',5],['kiri',3],['station',2.4],['civic',2.4],['mini',.9],['ducato',1.7],['ortulu',.8],['kamyon',.6],['kamyon2',.6]],BOYA=[['#e9eae8',7],['#a9adb0',5],['#6b7075',4],['#2b2d30',3.5],['#0e0f11',2],['#7e1518',1.6],['#1c355e',1.5],['#8a8372',1],['#38513f',.6],['#c3b391',.8],['#4d1b22',.6]];
const agir=(L,r)=>{let s=0;for(const q of L)s+=q[1];r*=s;for(const q of L)if((r-=q[1])<=0)return q[0];return L[0][0]};
function esyaGeo(k){const q=PAK.esyaJ[k],B=PAK.esyaB,a=new Float32Array(B,q.v,q.n*8),b=new THREE.InterleavedBuffer(a,8),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.InterleavedBufferAttribute(b,3,0));g.setAttribute('normal',new THREE.InterleavedBufferAttribute(b,3,3));g.setAttribute('uv',new THREE.InterleavedBufferAttribute(b,2,6));g.setIndex(new THREE.BufferAttribute(q.b==2?new Uint16Array(B,q.i,q.ni):new Uint32Array(B,q.i,q.ni),1));return g}
const esyaMat=(k,o={})=>yuzeyMat({key:'esya'+(TEX[k+'_n']?1:0)+(o.met||0),env:1,envMapIntensity:.7,map:TEX[k],side:THREE.DoubleSide,vh:'varying vec3 vN0;',vm:'{vec3 q=objectNormal;\n#ifdef USE_INSTANCING\nq=mat3(instanceMatrix)*q;\n#endif\nvN0=q;}',fh:'varying vec3 vN0;uniform sampler2D tNr;',unif:{tNr:{value:TEX[k+'_n']||FX.white}},yuzey:`sN=normalize(vN0);if(!gl_FrontFacing)sN=-sN;${TEX[k+'_n']?'vec3 q=texture2D(tNr,vMapUv).rgb;sR=clamp(q.b,.2,1.);vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(vMapUv),uy=dFdy(vMapUv);vec3 tg=dx*uy.y-dy*ux.y,bt=-dx*uy.x+dy*ux.x;float il=inversesqrt(max(max(dot(tg,tg),dot(bt,bt)),1e-12));sN=normalize(sN*1.+((q.r*2.-1.)*tg-(q.g*2.-1.)*bt)*il*.8);':'sR=.7;'}sM=${(o.met||0).toFixed(2)};diffuseColor.rgb*=.8+.4*fbm(vW.xz*.7+vW.y);`});
// uzaklığa göre üç seviye; her model tek çizim
function seviyeli(scene,I,L){ // L: [[geo,mat,uzaklık,üst sınır,gölge,boyalı,[ekler]]]
  const M=L.map(([g,m,R,cap,sh,ren])=>{const o=new THREE.InstancedMesh(g,m,Math.min(cap,Math.max(1,I.length)));o.count=0;o.frustumCulled=false;o.castShadow=!!sh;o.receiveShadow=true;if(ren)o.setColorAt(0,I[0].c||col('#fff'));scene.add(o);return o});
  let S=[];LODS.push((x,z)=>{const R=L[L.length-1][2]*GK();S=I.filter(q=>(q.d=Math.hypot(q.x-x,q.z-z))<R).sort((a,b)=>a.d-b.d)});
  GORUS.push(gor=>{const K=GK();let k=0;const kul=M.map(()=>0);for(const q of S){while(k<L.length-1&&(q.d>L[k][2]*K||kul[k]>=M[k].instanceMatrix.count||L[k][6]&&!L[k][6]()))k++;if(q.d>20&&!gor(q.x,q.z))continue;const o=M[k];if(kul[k]>=o.instanceMatrix.count)break;o.setMatrixAt(kul[k],q.m);if(L[k][5])o.setColorAt(kul[k],q.c);kul[k]++}
    M.forEach((o,i)=>{o.count=kul[i];o.visible=kul[i]>0;o.instanceMatrix.needsUpdate=true;if(o.instanceColor)o.instanceColor.needsUpdate=true})});return M}
// yalnız kameranın gördüğü örnekler çizilir; kamera dönünce ya da yürüyünce yenilenir
const GORUS=[],_gv={x:1e9,z:0,a:0,f:1e9},GK=()=>[.5,.68,1][Q.lv];
function gorusTick(cam){const e=cam.matrixWorld.elements,x=cam.position.x,z=cam.position.z,a=Math.atan2(-e[8],-e[10]);if(_gv.f==_fn&&_gv.k==Q.lv&&Math.hypot(x-_gv.x,z-_gv.z)<2&&Math.abs(angD(a,_gv.a))<.12)return;_gv.x=x;_gv.z=z;_gv.a=a;_gv.f=_fn;_gv.k=Q.lv;
  const fx=Math.sin(a),fz=Math.cos(a),dik=Math.abs(e[9])>.75,c=Math.cos(Math.min(1.5,Math.atan(Math.tan(cam.fov*Math.PI/360)*cam.aspect)+.2)),ax=x-fx*7,az=z-fz*7,g=(X,Z)=>{const dx=X-ax,dz=Z-az;return dik||dx*fx+dz*fz>c*Math.hypot(dx,dz)};for(const f of GORUS)f(g)}
function bosB(g,n){g.setAttribute('aB',new THREE.InstancedBufferAttribute(new Float32Array(n*2),2));return g}
function aracKur(scene,I){ // I: [{m,c,x,z,t}]
  const cm=ARM.cam=camMat(),by={};for(const q of I)(by[q.t]||(by[q.t]=[])).push(q);
  // altındaki yumuşak temas gölgesi
  {const g=new THREE.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);const m=new THREE.MeshBasicMaterial({map:canvasTex(128,128,c=>{const d=c.createImageData(128,128);for(let y=0,i=0;y<128;y++)for(let x=0;x<128;x++,i+=4){const u=Math.abs(x-63.5)/63.5,v=Math.abs(y-63.5)/63.5,s=t=>{t=clamp((1-t)/.34,0,1);return t*t*(3-2*t)};d.data[i+3]=225*s(u)*s(v)}c.putImageData(d,0,0)}),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-20});ARM.golge=[g,m];
   seviyeli(scene,I.map(q=>{const b=q.boy||[1.8,1.4,4.3],e=new THREE.Matrix4().makeScale(b[0]*1.12,1,b[2]*1.08);return{x:q.x,z:q.z,m:q.m.clone().multiply(new THREE.Matrix4().makeTranslation(0,.012,0)).multiply(e)}}),[[g,m,150,260,0,0]]).forEach(o=>o.renderOrder=8)}
  for(const t in by){if(t=='ortulu'){const mt=esyaMat('ortulu');seviyeli(scene,by[t],[[esyaGeo('ortulu'),mt,45,8,1,0],[esyaGeo('ortulu_u'),mt,230,40,0,0]]);continue}
    const A=PAK.arac[t],mu=aracMat(TEX['a_'+t]),g1=aracGeo(PAK.aracU,A.lod[0]),g2=aracGeo(PAK.aracU,A.lod[1]),n=by[t].length,p1=A.lod[0].par,op=bosB(dilim(g1,0,p1[0]),n),gl=dilim(g1,p1[0],p1[1]);
    PARK[t]={A,I:by[t],scene,hazir:0,mu};const hz=()=>PARK[t].hazir;
    // yakın model sonradan gelir; o zamana kadar orta seviye çizilir
    const K0=new THREE.InstancedMesh(op,mu,1),K1=new THREE.InstancedMesh(gl,cm,1);
    const S=seviyeli(scene,by[t],[[bosB(dilim(g1,0,p1[0]),n),mu,14,TOUCH?3:t=='solar'?6:4,1,1,hz],[op,mu,TOUCH?38:58,28,1,1],[bosB(dilim(g2,0,A.lod[1].ni),n),mu,TOUCH?130:240,90,0,1]]);
    // camlar opak gövdeyle aynı örnekleri paylaşır
    const cam=[0,1].map(k=>{const o=new THREE.InstancedMesh(gl,cm,S[k].instanceMatrix.count);o.instanceMatrix=S[k].instanceMatrix;o.frustumCulled=false;o.renderOrder=12;scene.add(o);return o});GORUS.push(()=>cam.forEach((o,k)=>{o.count=S[k].count;o.visible=o.count>0}));PARK[t].S=S;PARK[t].cam=cam}
  // ayrıntılı modeller arkadan yüklenir
  fetch('model/arac_yakin.bin').then(r=>r.arrayBuffer()).then(B=>{for(const t in PAK.arac)ARM[t]={B,A:PAK.arac[t]};for(const t in PARK){const P=PARK[t],G=yakinGeo(t),o=P.S[0];o.geometry=bosB(dilim(G.g,0,G.govde),1*o.instanceMatrix.count);o.material=G.mat;P.cam[0].geometry=dilim(G.g,G.cam0,G.camN);P.hazir=1}_fx=1e9;trafik(scene)}).catch(()=>{})}
function yakinGeo(t){const q=ARM[t];if(q.g)return q;q.g=aracGeo(q.B,q.A.yakin);const p=q.A.par;q.govde=p[0]+p[1]+p[2]+p[3]+p[4];q.cam0=q.govde;q.camN=p[5];q.mat=PARK[t]?.mu||aracMat(TEX['a_'+t]);return q}

// --- akan trafik: birkaç araç, yayaya ve oyuncuya yol verir
function trafik(scene){const E=[],by=new Map(),kk=p=>p[0]+','+p[1];for(const r of W.roads){if(!['residential','tertiary','secondary','unclassified','primary'].includes(r.k)||r.b||r.w<5.4)continue;for(let i=0;i<r.p.length-1;i++)for(const[a,b]of[[r.p[i],r.p[i+1]],[r.p[i+1],r.p[i]]]){const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.5)continue;const ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,ileri=a==r.p[i],o=r.w>=8?r.w*.2:ileri?-.85:.85;let ok=true;for(let d=0;d<=L&&ok;d+=1.5)for(const s of[-1,0,1])if(blocked(a[0]+ux*d-uz*(o+s),H(a[0]+ux*d,a[1]+uz*d)+.5,a[1]+uz*d+ux*(o+s))){ok=false;break}if(!ok)continue;const e={a,b,L,ux,uz,o,w:r.w};E.push(e);const k=kk(a);by.has(k)?by.get(k).push(e):by.set(k,[e])}}
  if(!E.length)return;const T=['solar','logan','punto','ducato','kiri','station'].slice(0,TOUCH?3:6),R=['#f2ab05','#e9eae8','#7e1518','#e9eae8','#2b2d30','#6b7075'];
  TRAF=T.map((t,i)=>{const G=yakinGeo(t),mk=(a,n,m)=>{const o=new THREE.InstancedMesh(bosB(dilim(G.g,a,n),1),m,1);o.setColorAt(0,col(R[i]));o.setMatrixAt(0,new THREE.Matrix4());o.frustumCulled=false;o.receiveShadow=true;return o},g=new THREE.Group(),kas=new THREE.Group();g.add(kas);const p=G.A.par,go=mk(0,p[0],G.mat),cm=mk(G.cam0,G.camN,ARM.cam);go.castShadow=true;cm.renderOrder=12;kas.add(go,cm);let a=p[0];
    const tk=G.A.tek.map((c,j)=>{const m=mk(a,p[j+1],G.mat),y=new THREE.Group(),s=new THREE.Group();a+=p[j+1];m.position.set(-c[0],-c[1],-c[2]);s.add(m);y.add(s);y.position.set(c[0],c[1],c[2]);g.add(y);return{y,s,r:c[3],on:c[2]>0}});const sh=new THREE.Mesh(...ARM.golge);sh.scale.set(G.A.boy[0]*1.12,1,G.A.boy[2]*1.08);sh.position.y=.012;sh.renderOrder=8;g.add(sh);if(i==0)taksiTepe(kas);scene.add(g);g.visible=false;return{g,kas,go,tk,v:0,e:null,d:0,bek:0,pit:0,rol:0,dir:0,L:G.A.boy[2],aci:0}});
  const ucu=e=>(by.get(kk(e.b))||[]).filter(q=>q.b[0]!=e.a[0]||q.b[1]!=e.a[1]),yer=(e,d)=>[e.a[0]+e.ux*d-e.uz*e.o,e.a[1]+e.uz*d+e.ux*e.o];
  const dog=c=>{for(let i=0;i<60;i++){const e=E[Math.random()*E.length|0],[x,z]=yer(e,e.L*.5),d=Math.hypot(x-G.x,z-G.z);if(d<55||d>190||TRAF.some(q=>q!=c&&q.e&&Math.hypot(q.x-x,q.z-z)<14))continue;c.e=e;c.d=e.L*.5;c.n=null;c.v=3;c.x=x;c.z=z;c.aci=Math.atan2(e.ux,e.uz);c.bek=0;return}};
  LIFE.push((dt,t)=>{if(!G||room)return;dt=Math.min(dt,.05);for(const c of TRAF){if(!c.e||Math.hypot(c.x-G.x,c.z-G.z)>230){dog(c);if(!c.e){c.g.visible=false;continue}}
    const e=c.e;if(!c.n){const u=ucu(e);if(u.length){u.sort((a,b)=>(b.ux*e.ux+b.uz*e.uz)-(a.ux*e.ux+a.uz*e.uz));const iyi=u.filter(q=>q.ux*e.ux+q.uz*e.uz>-.35);c.n=(iyi.length?iyi:u)[Math.random()<.7?0:Math.random()*(iyi.length||u.length)|0]}}
    const kal=e.L-c.d,don=c.n?1-(c.n.ux*e.ux+c.n.uz*e.uz):2;let hedef=e.w>=8?8.5:5.6;if(don>.12&&kal<16)hedef=Math.min(hedef,c.n?Math.max(2.2,3+kal*.22-don*1.2):Math.max(0,kal*.35));
    // önünde biri var mı
    const fx=Math.sin(c.aci),fz=Math.cos(c.aci),bak=c.L/2+2.2+c.v*1.15;let en=1e9;const gor=(x,z,r)=>{const dx=x-c.x,dz=z-c.z,i=dx*fx+dz*fz,y=Math.abs(dx*fz-dz*fx);if(i>0&&i<bak+2&&y<1.25+r)en=Math.min(en,i-c.L/2)};gor(G.x,G.z,.35);if(typeof npcs!='undefined')for(const n of npcs)gor(n.x??n.o?.x??1e9,n.z??n.o?.z??1e9,.3);for(const q of TRAF)if(q!=c&&q.e){gor(q.x,q.z,1);gor(q.x-Math.sin(q.aci)*1.8,q.z-Math.cos(q.aci)*1.8,.8)}
    if(en<bak)hedef=Math.min(hedef,Math.max(0,(en-1.5)*1.1));const iv=clamp((hedef-c.v)*2.4,-7,2.2);c.v=Math.max(0,c.v+iv*dt);c.bek=c.v<.15?c.bek+dt:0;if(c.bek>14&&Math.hypot(c.x-G.x,c.z-G.z)>40||!c.n&&kal<2){c.e=null;c.g.visible=false;continue}
    c.d+=c.v*dt;while(c.e&&c.d>c.e.L){if(!c.n){c.e=null;break}c.d-=c.e.L;c.e=c.n;c.n=null}if(!c.e)continue;
    // şeridin biraz ilerisine doğru yumuşak sürüş
    let q=c.e,ld=c.d+2.6+c.v*.35,p;if(ld>q.L&&c.n)p=yer(c.n,Math.min(ld-q.L,c.n.L));else p=yer(q,Math.min(ld,q.L));const now=yer(q,c.d),kx=lerp(c.x+fx*c.v*dt,now[0],Math.min(1,dt*1.6)),kz=lerp(c.z+fz*c.v*dt,now[1],Math.min(1,dt*1.6));c.x=kx;c.z=kz;let da=Math.atan2(p[0]-c.x,p[1]-c.z)-c.aci;da=Math.atan2(Math.sin(da),Math.cos(da));const di=clamp(da,-.62,.62);c.dir+=(di-c.dir)*Math.min(1,dt*7);if(c.v>.05)c.aci+=da*Math.min(1,dt*(.8+c.v*.42));
    const hx=Math.sin(c.aci)*1.3,hz=Math.cos(c.aci)*1.3,yo=yerY(c.x+hx,c.z+hz),ya=yerY(c.x-hx,c.z-hz),yl=H(c.x+hz,c.z-hx),yr=H(c.x-hz,c.z+hx);c.y=c.y===undefined||Math.abs(c.y-(yo+ya)/2)>3?(yo+ya)/2:lerp(c.y,(yo+ya)/2,Math.min(1,dt*14));
    c.g.visible=true;c.g.position.set(c.x,c.y,c.z);c.g.rotation.set(Math.atan2(ya-yo,2.6),c.aci,Math.atan2(yl-yr,2.6)*-1*0+Math.atan2(yl-yr,2.6),'YXZ');
    // süspansiyon: fren dalması, viraj yatması, yol titreşimi
    c.pit+=(clamp(-iv*.0055,-.02,.032)-c.pit)*Math.min(1,dt*5);c.rol+=(clamp(c.dir*c.v*.011,-.04,.04)-c.rol)*Math.min(1,dt*4);c.kas.rotation.set(c.pit,0,c.rol);c.kas.position.y=Math.sin(t*.013+c.L*9)*.0035*Math.min(1,c.v*.3)+Math.sin(c.x*1.9+c.z*2.3)*.006*Math.min(1,c.v*.2);for(const w of c.tk){w.s.rotation.x+=c.v*dt/w.r;if(w.on)w.y.rotation.y=c.dir}
    const B=c.go.geometry.attributes.aB,sg=don>.2&&kal<18&&t%700<360?1:0,fr=iv<-.8||c.v<.2?1:0;if(B.array[0]!=fr||B.array[1]!=sg){B.array[0]=fr;B.array[1]=sg;B.needsUpdate=true}
    // oyuncu aracın içine giremez
    const dx=G.x-c.x,dz=G.z-c.z,cs=Math.cos(c.aci),sn=Math.sin(c.aci),lx=dx*cs-dz*sn,lz=dx*sn+dz*cs,ex=1.22-Math.abs(lx),ez=c.L/2+.34-Math.abs(lz);if(ex>0&&ez>0){let ox=0,oz=0;ex<ez?ox=ex*Math.sign(lx||1):oz=ez*Math.sign(lz||1);G.x+=ox*cs+oz*sn;G.z+=-ox*sn+oz*cs}}})}
let taksiTepe=()=>{};
