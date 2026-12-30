// Görsel altyapı: dokular, fiziksel malzemeler, son işlem hattı ve kalite seviyeleri
const TEX={},U={uB:{value:new THREE.Vector4()},uBake:{value:null},uR:{value:46},uT:{value:0},tG:{value:null},tGn:{value:null}};
const SUN=new THREE.Vector3(-.8*Math.cos(.63),Math.sin(.63),.6*Math.cos(.63)).normalize();
async function loadTex(on){const L=new THREE.TextureLoader(),N=['asfalt','parke','kaldirim','cim','toprak','siva','kiremit','tas'].flatMap(n=>[n+'_d',n+'_n']).concat('golge','gok');let k=0;
  await Promise.all(N.map(async n=>{const t=await L.loadAsync('doku/'+n+'.jpg');if(n.endsWith('_d')||n=='gok')t.colorSpace=THREE.SRGBColorSpace;if(n!='gok'&&n!='golge'){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=TOUCH?4:8}if(n=='golge')t.flipY=false;TEX[n]=t;on(++k/N.length)}));
  TEX.gok.mapping=THREE.EquirectangularReflectionMapping;U.uBake.value=TEX.golge;U.tG.value=TEX.cim_d;U.tGn.value=TEX.cim_n}
const NOISE='float fbm(vec2 p){return texture2D(uN,p*.0625).r;}';
// kendini tekrar eden hazır gürültü dokusu
{const N=256,d=new Uint8Array(N*N*4),o=[[16,.55],[43,.3],[97,.15]].map(([f,w])=>{const g=new Float32Array(f*f).map(()=>Math.random());return(x,y)=>{x*=f/N;y*=f/N;const i=x|0,j=y|0,s=t=>t*t*(3-2*t),u=s(x-i),v=s(y-j),G=(a,b)=>g[(b%f)*f+a%f];return w*((G(i,j)*(1-u)+G(i+1,j)*u)*(1-v)+(G(i,j+1)*(1-u)+G(i+1,j+1)*u)*v)}});for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++,i+=4){d[i]=d[i+1]=d[i+2]=255*o.reduce((a,f)=>a+f(x,y),0);d[i+3]=255}const t=new THREE.DataTexture(d,N,N);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;U.uN={value:t}}
const MATS=[];
// o.bake: uzak gölge/AO haritası, o.wear: leke ve ton farkı, o.splat: çim karışımı, o.wind: rüzgâr, o.fabric: kumaş dokusu
function std(o={}){const{bake,wear=0,splat,wind,fabric,...m}=o,{env:_e,...mm}=m,M=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9,metalness:0,envMapIntensity:.6,...mm});
  M.onBeforeCompile=s=>{Object.assign(s.uniforms,U);const need=bake||wear||splat;
    s.vertexShader='uniform float uT;'+(need?'varying vec3 vW;':'')+(fabric?'varying vec3 vO;':'')+(splat?'attribute float aM;varying float vM;':'')+'\n'+s.vertexShader;
    let end='';if(need)end+='vec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvW=(modelMatrix*wq).xyz;';if(splat)end+='vM=aM;';if(fabric)end+='vO=position;';
    s.vertexShader=s.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\n'+end);
    if(wind)s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{vec3 ip=vec3(0.);\n#ifdef USE_INSTANCING\nip=instanceMatrix[3].xyz;\n#endif\nfloat k=max(0.,position.y+1.8)*.028;transformed.x+=k*(sin(uT*1.3+ip.x*.13)+.45*sin(uT*3.7+position.z*2.3+ip.z))*1.4;transformed.z+=k*cos(uT*1.1+ip.z*.17+position.x*1.7);transformed.y+=.018*sin(uT*5.+position.x*7.+position.z*5.);}');
    s.fragmentShader='uniform float uT,uR;uniform vec4 uB;uniform sampler2D uBake,tG,tGn,uN;'+(need?'varying vec3 vW;':'')+(fabric?'varying vec3 vO;':'')+(splat?'varying float vM;':'')+NOISE+'\n'+s.fragmentShader;
    if(splat)s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`vec3 g1=texture2D(map,vMapUv).rgb,g2=texture2D(tG,vMapUv*.9).rgb,g3=texture2D(tG,vMapUv*.17).rgb;float gm=smoothstep(.38,.62,vM+(fbm(vW.xz*.35)-.5)*.75+(g1.r-.25)*.5);
      vec3 gr=g2*mix(vec3(.82,.95,.62),vec3(1.12,1.08,.78),fbm(vW.xz*.06))*(.55+g3.g*2.2);diffuseColor.rgb*=mix(g1*1.55,gr*1.25,gm);`).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n');
    if(wear)s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>\n{float a=fbm(vW.xz*.11+vW.y*.09),b=fbm(vW.xz*.9+vW.y*.7);diffuseColor.rgb*=1.+${wear.toFixed(2)}*((a-.5)*1.1+(b-.5)*.6);}`);
    if(fabric)s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{vec2 f=vec2(atan(vO.x,vO.z)*70.,vO.y*330.);float w=sin(f.x)*sin(f.y);diffuseColor.rgb*=.985+.018*w+.10*(fbm(vO.xy*13.+vO.z*9.)-.5);}').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{float rm=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);totalEmissiveRadiance+=(diffuseColor.rgb*.75+.05)*vec3(1.,.88,.7)*rm*.55;}');
    if(bake)s.fragmentShader=s.fragmentShader.replace('#include <aomap_fragment>',`{vec3 bk=texture2D(uBake,(vW.xz-uB.xy)/uB.zw).rgb;float fr=smoothstep(uR*.72,uR*.98,distance(vW,cameraPosition));float sv=mix(1.,smoothstep(.12,.9,bk.r),fr);reflectedLight.directDiffuse*=sv;reflectedLight.directSpecular*=sv;float ao=mix(.6,1.,bk.g);reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao*ao;}`)};
  M.env_=m.env===undefined?(m.roughness??.9)<.5?0:9:m.env;delete M.env;MATS.push(M);if(U.env&&M.env_<=(Q.lv||0))M.envMap=U.env;
  M.customProgramCacheKey=()=>[bake,wear,splat,wind,fabric].join();return M}

function setupLight(scene){const p=new THREE.PMREMGenerator(ren);U.env=p.fromEquirectangular(TEX.gok).texture;p.dispose();
  {const g=new THREE.SphereGeometry(3000,40,24),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,1-u.getX(i));const sky=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:TEX.gok,side:THREE.BackSide,fog:false,depthWrite:false,color:new THREE.Color(1.25,1.25,1.25)}));sky.renderOrder=20;sky.frustumCulled=false;scene.add(sky);sky.onBeforeRender=(r,s,c)=>{sky.matrixWorld.setPosition(c.position);sky.modelViewMatrix.multiplyMatrices(c.matrixWorldInverse,sky.matrixWorld)};sky.matrixAutoUpdate=false}
  scene.fog=new THREE.Fog('#c3d2cf',90,2300);U.uB.value.set(W.x0,W.z0,(W.nx-1)*W.step,(W.nz-1)*W.step);
  scene.add(new THREE.HemisphereLight('#bcd6f0','#c4ad8c',2.5));sun=new THREE.DirectionalLight('#ffd9a0',4.1);scene.add(sun,sun.target);sun.castShadow=true;sun.shadow.bias=-.0004;sun.shadow.normalBias=.045;sun.shadow.radius=2.2;const c=sun.shadow.camera;c.near=1;c.far=330}
function sunTo(){const c=sun.shadow.camera,k=(c.right-c.left)/sun.shadow.mapSize.x*4;const x=Math.round(G.x/k)*k,z=Math.round(G.z/k)*k,y=Math.round(G.y);sun.target.position.set(x,y,z);sun.position.set(x+SUN.x*150,y+SUN.y*150,z+SUN.z*150)}

// --- son işlem: SSAO, ışıma, renk düzenleme
const FX={on:false,ao:false};
{const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const mk=(f,u)=>new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:'varying vec2 v;'+f,uniforms:u,depthTest:false,depthWrite:false,toneMapped:false}),tx=()=>({value:null}),v2=()=>({value:new THREE.Vector2()});
 FX.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);FX.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2));FX.q.frustumCulled=false;FX.s=new THREE.Scene();FX.s.add(FX.q);
 FX.mAO=mk(`uniform sampler2D d;uniform mat4 ip;uniform vec2 px;uniform vec2 nf;uniform float pr;
  vec3 P(vec2 u){float z=texture2D(d,u).x;vec4 p=ip*vec4(vec3(u,z)*2.-1.,1.);return p.xyz/p.w;}
  void main(){vec3 p=P(v);if(-p.z>85.){gl_FragColor=vec4(1.);return;}vec3 r=P(v+vec2(px.x,0.))-p,l=p-P(v-vec2(px.x,0.)),t=P(v+vec2(0.,px.y))-p,b=p-P(v-vec2(0.,px.y));vec3 dx=abs(r.z)<abs(l.z)?r:l,dy=abs(t.z)<abs(b.z)?t:b,n=normalize(cross(dx,dy));
   float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831,o=0.;float R=.75+min(1.6,-p.z*.05);float sr=R*pr/-p.z;
   for(int i=0;i<12;i++){float k=(float(i)+.5)/12.;a+=2.39996;vec2 u=v+vec2(cos(a),sin(a))*vec2(px.x/px.y,1.)*sr*k;vec3 q=P(u)-p;float L=dot(q,q);o+=max(0.,dot(q,n)-.02-.0012*-p.z)/(L+.02)*max(0.,1.-L/(R*R));}
   float ao=clamp(1.-o*R*.34,0.,1.);gl_FragColor=vec4(mix(ao,1.,smoothstep(50.,85.,-p.z)));}`,{d:tx(),ip:{value:new THREE.Matrix4()},px:v2(),nf:v2(),pr:{value:1}});
 FX.mBl=mk(`uniform sampler2D t,d;uniform vec2 px;void main(){float c=texture2D(d,v).x,s=0.,w=0.;for(int x=-2;x<=1;x++)for(int y=-2;y<=1;y++){vec2 u=v+(vec2(x,y)+.5)*px;float z=texture2D(d,u).x,k=exp(-abs(z-c)*3000.*(1.-c)*60.)+.0001;s+=texture2D(t,u).r*k;w+=k;}gl_FragColor=vec4(s/w);}`,{t:tx(),d:tx(),px:v2()});
 FX.mDn=mk(`uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=texture2D(t,v).rgb*.25;c+=texture2D(t,v+px*vec2(-1,-1)).rgb*.1875;c+=texture2D(t,v+px*vec2(1,-1)).rgb*.1875;c+=texture2D(t,v+px*vec2(-1,1)).rgb*.1875;c+=texture2D(t,v+px).rgb*.1875;c=min(c,vec3(12.));if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.2,l);}gl_FragColor=vec4(c,1.);}`,{t:tx(),px:v2(),th:{value:0}});
 FX.mUp=mk(`uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture2D(t,v).rgb*.4;c+=(texture2D(t,v+px*vec2(1,0)).rgb+texture2D(t,v-px*vec2(1,0)).rgb+texture2D(t,v+px*vec2(0,1)).rgb+texture2D(t,v-px*vec2(0,1)).rgb)*.15;gl_FragColor=vec4(c*.9,1.);}`,{t:tx(),px:v2()});FX.mUp.blending=THREE.AdditiveBlending;FX.mUp.transparent=true;
 FX.mC=mk(`uniform sampler2D t,b,a;uniform float ex,aoK,T,pulse;
  vec3 aces(vec3 c){const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=A*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);return clamp(B*c,0.,1.);}
  void main(){vec3 c=texture2D(t,v).rgb;c*=mix(1.,texture2D(a,v).r,aoK);c+=texture2D(b,v).rgb*.075;vec2 q=v-.5;c*=1.-dot(q,q)*(.38+pulse*.5);c=aces(c*ex);
   float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.03);c=mix(c*vec3(.955,1.,1.055),c*vec3(1.035,1.005,.955),smoothstep(.05,.75,l));c=mix(c,c*c*(3.-2.*c),.08);c=clamp(c,0.,1.);
   c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));float g=fract(sin(dot(gl_FragCoord.xy+T,vec2(12.9898,78.233)))*43758.5);gl_FragColor=vec4(c+(g-.5)*.012,1.);}`,{t:tx(),b:tx(),a:tx(),ex:{value:1.42},aoK:{value:0},T:{value:0},pulse:{value:0}});
 const white=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1);white.needsUpdate=true;FX.white=white;
 FX.size=(w,h)=>{for(const k of['m','a1','a2',...(FX.bl?['x']:[])])FX[k]?.dispose?.();FX.bl?.forEach(r=>r.dispose());FX.m?.depthTexture?.dispose();if(!FX.on)return;const o={type:THREE.HalfFloatType};FX.w=w;FX.h=h;FX.m=new THREE.WebGLRenderTarget(w,h,{...o,samples:FX.msaa});FX.m.depthTexture=new THREE.DepthTexture(w,h);const a={depthBuffer:false};FX.a1=new THREE.WebGLRenderTarget(w>>1,h>>1,a);FX.a2=new THREE.WebGLRenderTarget(w>>1,h>>1,a);FX.bl=[1,2,3,4,5].map(i=>new THREE.WebGLRenderTarget(Math.max(1,w>>i),Math.max(1,h>>i),{...o,...a}))};
 const pass=(m,t)=>{FX.q.material=m;ren.setRenderTarget(t);ren.render(FX.s,FX.cam)};
 FX.render=(scene,cam)=>{FX.f=(FX.f||0)+1;ren.shadowMap.autoUpdate=false;if(FX.last!=scene||FX.f%(Q.lv==2?2:3)==0)ren.shadowMap.needsUpdate=true;FX.last=scene;if(!FX.on){ren.setRenderTarget(null);ren.render(scene,cam);return}
  ren.setRenderTarget(FX.m);ren.render(scene,cam);FX.info={c:ren.info.render.calls,t:ren.info.render.triangles};const ac=ren.autoClear;
  if(FX.ao){const u=FX.mAO.uniforms;u.d.value=FX.m.depthTexture;u.ip.value.copy(cam.projectionMatrixInverse);u.px.value.set(1/FX.w,1/FX.h);u.pr.value=cam.projectionMatrix.elements[5]*.5;pass(FX.mAO,FX.a1);const b=FX.mBl.uniforms;b.t.value=FX.a1.texture;b.d.value=FX.m.depthTexture;b.px.value.set(2/FX.w,2/FX.h);pass(FX.mBl,FX.a2)}
  let src=FX.m;FX.bl.forEach((r,i)=>{const u=FX.mDn.uniforms;u.t.value=src.texture;u.px.value.set(1/src.width,1/src.height);u.th.value=i?0:1.05;pass(FX.mDn,r);src=r});ren.autoClear=false;for(let i=FX.bl.length-1;i>0;i--){const u=FX.mUp.uniforms;u.t.value=FX.bl[i].texture;u.px.value.set(1/FX.bl[i].width,1/FX.bl[i].height);pass(FX.mUp,FX.bl[i-1])}ren.autoClear=ac;
  const u=FX.mC.uniforms;u.t.value=FX.m.texture;u.b.value=FX.bl[0].texture;u.a.value=FX.ao?FX.a2.texture:FX.white;u.aoK.value=FX.ao?1:0;u.T.value=performance.now()%977;pass(FX.mC,null)}}

// --- kalite: 0 düşük, 1 orta, 2 yüksek; otomatik modda akıcılığa göre değişir
const Q={n:0,s:0,mode:'oto',lv:TOUCH?1:2,wait:0};try{Q.mode=localStorage.getItem('hb_grafik')||'oto'}catch(e){}
const LV=[{pr:1,sh:1024,r:30,on:false,ao:false,ms:0},{pr:1.35,sh:1536,r:38,on:true,ao:false,ms:2},{pr:1.6,sh:3072,r:56,on:true,ao:true,ms:4}];
function applyQ(){const l=LV[Q.lv];for(const M of MATS){const e=M.env_<=Q.lv?U.env:null;if(M.envMap!==e){M.envMap=e;M.needsUpdate=true}}FX.on=l.on;FX.ao=l.ao;FX.msaa=l.ms;G.pr=Math.min(devicePixelRatio||1,l.pr)*(Q.k||1);ren.setPixelRatio(G.pr);ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.5;const s=sun.shadow,c=s.camera;if(s.mapSize.x!=l.sh){s.mapSize.set(l.sh,l.sh);s.map?.dispose();s.map=null}c.left=c.bottom=-l.r;c.right=c.top=l.r;c.updateProjectionMatrix();U.uR.value=l.r*.86;size()}
const ZAYIF=()=>{const g=ren.getContext(),e=g.getExtension('WEBGL_debug_renderer_info');return/Intel|UHD|Iris|SwiftShader|Basic Render/i.test(e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):'')};
function setQ(m){Q.mode=m;Q.dur=Q.pf=Q.at=0;Q.k=1;Q.lv=m=='oto'?(TOUCH||ZAYIF()?1:2):+m;try{localStorage.setItem('hb_grafik',m)}catch(e){}applyQ()}
function kalite(raw){if(Q.mode!='oto'||Q.dur||raw>.3||document.hidden||room){Q.n=Q.s=0;return}Q.n++;Q.s+=raw;if(Q.s<2.5)return;const f=Q.n/Q.s;Q.fps=f;Q.n=Q.s=0;if(Q.at){Q.at=0;return}
  // düşürmek işe yaramadıysa geri al ve öyle kal
  if(Q.pf&&f<Q.pf*1.07){[Q.lv,Q.k]=Q.on_;Q.dur=1;applyQ();return}
  if(f<46){Q.pf=f;Q.on_=[Q.lv,Q.k||1];if((Q.k||1)>.8)Q.k=(Q.k||1)*.86;else if(Q.lv>0){Q.lv--;Q.k=1}else{Q.dur=1;return}Q.at=1;applyQ()}else Q.pf=0}
