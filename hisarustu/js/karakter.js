// Eklemli karakterler, duruşlar ve danslar. Karakter +z yönüne bakar; sağ el -x tarafında.
const SKIN=['#d9a57e','#c98f66','#e3b592','#b77b54'];
function merge(list){const p=[],n=[],c=[];for(const[g0,color,x=0,y=0,z=0,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0]of list){const g=g0.index?g0.toNonIndexed():g0.clone();g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(sx,sy,sz)));for(const v of g.attributes.position.array)p.push(v);for(const v of g.attributes.normal.array)n.push(v);const P=g.attributes.position;if(typeof color=='function')for(let i=0;i<P.count;i+=6){let X=0,Y=0,Z=0;for(let j=0;j<6;j++){X+=P.getX(i+j)/6;Y+=P.getY(i+j)/6;Z+=P.getZ(i+j)/6}const k=col(color(X,Y,Z));for(let j=0;j<6;j++)c.push(k.r,k.g,k.b)}else{const k=col(color);for(let i=0;i<P.count;i++)c.push(k.r,k.g,k.b)}}
  const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(p,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));o.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return o}
const S1=new THREE.SphereGeometry(1,18,12),S2=new THREE.SphereGeometry(1,8,6),S=new THREE.SphereGeometry(1,14,10),B=new THREE.BoxGeometry(1,1,1),C=new THREE.CylinderGeometry(1,1,1,10),K=new THREE.CapsuleGeometry(1,1,4,12),HALF=new THREE.SphereGeometry(1,14,8,0,TAU,0,Math.PI*.55),TOR=new THREE.TorusGeometry(1,.12,6,18);
const bodyMat=std({fabric:1,roughness:.78,envMapIntensity:.55}),shinyMat=std({roughness:.28,metalness:.25,envMapIntensity:1.1});
function bottleGeo(){return merge([[C,'#5b2f12',0,0,0,.055,.15,.055],[HALF,'#5b2f12',0,.075,0,.055,.05,.055],[C,'#5b2f12',0,.135,0,.02,.07,.02],[C,'#e8c33c',0,.172,0,.023,.014,.023],[C,'#1b4fa0',0,0,0,.0565,.08,.0565],[C,'#fff',0,0,0,.057,.02,.057]])}
function katanaGeo(){return merge([[C,'#20202a',0,-.02,0,.018,.24,.018],[C,'#c9a13b',0,.11,0,.05,.012,.05],[B,'#e8eef2',0,.5,0,.012,.78,.035],[B,'#fff',0,.5,.016,.013,.78,.008]])}
// kapalı, yumuşak gövde: [yükseklik, yarı en, yarı derinlik, z kayması]
function loft0(P,seg=28,sub=5){const R=[];for(let i=0;i<P.length-1;i++)for(let k=0;k<sub;k++){const t=k/sub,a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];R.push(b.map((v,q)=>.5*(2*v+(c[q]-a[q])*t+(2*a[q]-5*v+4*c[q]-d[q])*t*t+(3*v-a[q]-3*c[q]+d[q])*t*t*t)))}R.push(P[P.length-1]);
  const p=[],ix=[];for(const[y,w,d,z]of R)for(let i=0;i<seg;i++){const a=i/seg*TAU,c=Math.cos(a),s=Math.sin(a),e=.86;p.push(Math.sign(c)*Math.abs(c)**e*w,y,Math.sign(s)*Math.abs(s)**e*d+z)}
  for(let r=0;r<R.length-1;r++)for(let i=0;i<seg;i++){const a=r*seg+i,b=r*seg+(i+1)%seg;ix.push(a,a+seg,b,b,a+seg,b+seg)}
  for(const[r,f]of[[0,0],[R.length-1,1]]){const c=p.length/3;p.push(0,R[r][0]+(f?.004:-.004),R[r][3]);for(let i=0;i<seg;i++){const a=r*seg+i,b=r*seg+(i+1)%seg;f?ix.push(a,c,b):ix.push(b,c,a)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g}
const loft=loft0;
// kısa kesim saç: alın çizgisi açıya göre değişen, başa oturan kabuk
function kisaSac(){const L=[[0,.5],[20,.53],[38,.68],[52,.6],[66,.3],[78,.0],[88,-.2],[104,-.42],[180,-.55]],N=56,R=12,p=[],ix=[];for(let i=0;i<N;i++){const a=i/N*TAU,d=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))*57.2958;let k=0;while(k<L.length-2&&L[k+1][0]<d)k++;let t=clamp((d-L[k][0])/(L[k+1][0]-L[k][0]),0,1);t=t*t*(3-2*t);const e0=Math.asin(lerp(L[k][1],L[k+1][1],t));
    for(let j=0;j<=R;j++){const f=Math.max(0,(j-1)/(R-1)),e=lerp(e0,Math.PI/2,f),q=j?1:.9,c=Math.cos(e)*q,x=Math.sin(a),z=Math.cos(a);p.push(Math.sign(x)*Math.abs(x)**.88*c,Math.sin(e)*(j?1:.97),Math.sign(z)*Math.abs(z)**.88*c)}}
  for(let i=0;i<N;i++)for(let j=0;j<R;j++){const a=i*(R+1)+j,b=(i+1)%N*(R+1)+j;ix.push(a,b,a+1,b,b+1,a+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g}
function guyParts(o){const loft=(P,s=28,u=5)=>loft0(P,o.hd?s:Math.max(6,Math.round(s*.29)*2),o.hd?u:Math.max(1,Math.round(u*.45))),S=o.hd?S1:S2;const s=o.skin,t=o.top,b=o.bottom,sh=o.shoes||'#3a332e',hair=o.hair||'#231710',f=o.fem,w=f?.88:1,B0=+o.belly||0;
  // gövde
  const prof=o.sis?[[-.09,.18,.16,.004],[-.03,.228,.205,.022],[.05,.256,.236,.04],[.14,.264,.246,.046],[.24,.254,.226,.04],[.34,.232,.18,.025],[.43,.21,.138,.01],[.505,.187,.104,0],[.555,.112,.082,0],[.59,.07,.07,.004],[.63,.064,.068,.008]]:[[-.09,.13*w,.105,0],[-.02,.168*w+(f?.012:0),.125,-.005],[.07,(f?.142:.16+B0*.035),.112+B0*.055,.004+B0*.035],[.2,(f?.128:.163+B0*.045),.105+B0*.085,.006+B0*.06],[.33,(f?.152:.188+B0*.012),.122+B0*.03,.008+B0*.026],[.43,.204*w,.12,f?.016:.004],[.505,.187*w,.1,0],[.555,.112*w,.08,0],[.59,.068*w,.068,.004],[.63,.062*w,.066,.008]];
  const lit=(h,k)=>'#'+col(h).multiplyScalar(k).getHexString();
  const T=(x,y,z)=>{const X=Math.abs(x);if(y<(o.shorts?.02:.045))return y>.012&&(o.open||o.shiny||o.kemer)?(X<.03&&z>0?'#d9b04a':'#241c18'):b;if(o.tie&&y>.05)return y>.585?s:t;if(y>.568)return s;
    if(o.vest){if(y>.425&&!(X>.062&&X<.108&&y<.56)&&(y>.47||X>.108||z>0&&X<.062&&y>.445))return s;return t}
    if(o.open&&z>0){if(X<.062-Math.max(0,y-.42)*-.05)return y>.5&&X<.03?s:o.open;if(X<.082)return lit(t,1.9)}
    if(o.shiny&&z>0&&X<(y-.31)*.3)return s;if(o.shiny&&z>0&&X<(y-.27)*.36)return lit(t,1.35);
    if(o.stripes&&X>.15)return'#ffffff';if(z>0&&!o.vest&&y>.545&&X<.05)return s;return t};
  const torso=[[loft(prof,o.hd?64:32,o.hd?12:6),T]];
  if(o.shiny)torso.push([TOR,'#e2b84a',0,.475,.098,.06,.075,.05,-.35],[S,'#e2b84a',0,.4,.125,.017,.021,.008]);
  if(o.tie){torso.push([loft([[.075,.004,.006,.12],[.115,.037,.009,.121],[.2,.034,.009,.119],[.33,.027,.009,.134],[.43,.02,.009,.126],[.505,.015,.01,.1]],14,5),o.tie],[S,o.tie,0,.522,.096,.026,.024,.018],[loft([[.55,.082,.082,.002],[.6,.076,.08,.004]],24,3),lit(t,1.08)],[B,lit(t,.9),.092,.37,.113,.066,.07,.008,0,.42,0]);
    for(const x of[-1,1])torso.push([loft([[-.045,.006,.006,.006],[-.02,.02,.007,.004],[.035,.036,.007,-.012]],12,3),lit(t,1.08),x*.05,.535,.094,1,1,1,-.25,x*.3,x*.38])}
  // baş: hafif iri, çizgi film oranı
  const head=[[loft([[-.045,.05,.052,0],[-.012,.062,.07,.012],[.025,.088,.1,.012],[.085,.112,.122,.003],[.15,.118,.127,-.004],[.21,.108,.118,-.01],[.255,.075,.082,-.014],[.272,.02,.022,-.014]],24,4),s]];
  head.push([S,s,0,.098,.126,.019,.032,.021],[S,s,0,.083,.137,.024,.019,.02]);
  for(const x of[-1,1]){head.push([S,s,x*.118,.105,-.004,.016,.034,.024],[S,'#fbfaf6',x*.044,.128,.107,.0265,.024,.014],[S,o.goz||'#4a2c18',x*.041,.127,.1185,.0145,.0165,.006],[S,'#120b07',x*.041,.127,.1225,.008,.0095,.004],[S,'#ffffff',x*.041+.005,.134,.1255,.004,.004,.002],[loft([[-.026,.004,.004,0],[0,.0095,.007,.003],[.026,.004,.004,0]],8,3),hair,x*.045,.166,.116,1.1,1,1,0,x*-.3,Math.PI/2-x*.12]);if(f)head.push([S,'#1d1512',x*.043,.143,.109,.025,.006,.014])}
  head.push([S,f?'#b5524e':lit(s,.68),0,.043,.108,f?.026:.029,f?.009:.007,.012]);
  if(!o.bald){const H0=new THREE.SphereGeometry(1,o.hd?28:14,o.hd?18:9),P=H0.attributes.position,top=f?1.1:1;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);const line=z>.15?.42+.1*Math.cos(x*4):lerp(f?-.75:-.42,.42,clamp((z+.35)/.5,0,1));let Y=Math.max(y,line),k=y<line?.86:1;P.setXYZ(i,x*k,Y,z*k)}H0.computeVertexNormals();head.push(o.kisa?[kisaSac(),hair,0,.128,-.008,.135,.163,.146]:[H0,hair,0,.128,-.014,.136,.172*top,.148])}
  if(f){head.push([loft([[-.17,.055,.03,0],[-.08,.095,.045,0],[.05,.112,.055,.004],[.15,.1,.05,.01]],20,4),hair,0,0,-.082]);for(const x of[-1,1])head.push([loft([[-.1,.012,.016,0],[0,.02,.026,0],[.13,.02,.03,-.01]],10,3),hair,x*.108,.04,.03])}
  if(o.must)for(const x of[-1,1])head.push([loft([[-.045,.004,.004,-.008],[-.02,.012,.01,0],[.012,.014,.012,.004]],10,3),hair,x*.012,.064,.128,1,1,1,0,0,x*1.38]);
  if(o.beard){const g=loft([[-.06,.045,.05,.018],[-.02,.075,.082,.018],[.03,.099,.112,.012],[.085,.117,.124,-.004]],24,4);const P=g.attributes.position;for(let i=0;i<P.count;i++)if(P.getZ(i)<-.02)P.setZ(i,-.02);g.computeVertexNormals();head.push([g,hair,0,-.003,.002],[S,lit(s,.72),0,.045,.121,.027,.008,.01])}
  if(o.goatee){const g='#'+col(hair).multiplyScalar(.8).getHexString();head.push([loft([[-.03,.02,.02,.004],[-.012,.037,.034,.004],[.014,.038,.034,0],[.03,.03,.022,-.006]],18,4),g,0,.004,.082],[S,lit(s,.66),0,.043,.116,.024,.0065,.01]);for(const x of[-1,1])head.push([S,g,x*.034,.036,.107,.0085,.027,.013,0,0,x*.12],[loft([[-.034,.004,.004,-.005],[-.012,.0085,.007,0],[.01,.008,.008,.003]],10,3),g,x*.007,.064,.13,1,1,1,0,0,x*1.42])}
  if(o.wavy){const h2='#'+col(hair).multiplyScalar(1.22).getHexString();for(let i=0;i<11;i++){const u=(i-5)/5,P=[];for(let k=0;k<=9;k++){const t=k/9,a=.42+t*2.55,r=Math.cos(u*1.3),w=Math.sin(t*9+i*1.1);P.push(new THREE.Vector3(Math.sin(u*1.3)*.13+w*.011,.13+Math.sin(a)*.17*(.45+.55*r)+Math.sin(t*9+i*1.1+1.5)*.007+(t<.12?.012:0),-.016+Math.cos(a)*.146*(.35+.65*r)))}head.push([new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),20,.0235,7),i%2?hair:h2])}
    for(const x of[-1,1])for(let j=0;j<3;j++)head.push([S,j%2?h2:hair,x*(.126-j*.002),.165-j*.034,-.022-j*.014,.017,.028,.036,0,0,x*.2*(j%2?1:-1)])}
  if(o.gel){for(let i=0;i<11;i++){const a=(i-5)/5;head.push([loft([[0,.026,.03,0],[.05,.021,.024,-.014],[.1,.004,.005,-.045]],8,3),hair,a*.082,.235-a*a*.03,.045,1,1,1,.15,0,-a*.35]);head.push([loft([[0,.026,.03,0],[.045,.019,.022,-.012],[.085,.004,.004,-.04]],8,3),hair,a*.078,.25-a*a*.032,-.02,1,1,1,-.1,0,-a*.4])}}
  if(o.band){head.push([loft([[0,.121,.131,0],[.018,.126,.136,0],[.04,.121,.13,0]],28,3),o.band,0,.168,-.006],[S,'#fff',0,.188,.128,.017,.017,.005]);for(const x of[-1,1])head.push([B,o.band,x*.018,.125,-.15,.022,.13,.006,.25,0,x*.2])}
  if(o.cap){const P=[[.165,.126,.136,-.006],[.2,.127,.137,-.008],[.25,.108,.116,-.012],[.285,.05,.055,-.015],[.29,.01,.01,-.015]];head.push([loft(P,28,4),o.cap],[loft([[0,.09,.075,0],[.012,.092,.077,0]],24,2),o.cap,0,.172,.125,1,1,1,.12])}
  if(o.shades)for(const x of[-1,1])head.push([S,'#17181c',x*.046,.131,.114,.042,.029,.014],[B,'#17181c',x*.105,.138,.05,.008,.01,.12],[S,'#7d93b5',x*.046-.012,.139,.1265,.012,.006,.003]);
  if(o.burma){const mix='#'+col(s).lerp(col(hair),.62).getHexString();head.push([loft([[-.05,.051,.054,.001],[-.012,.0655,.074,.012],[.025,.0915,.1035,.012],[.052,.1035,.1155,.008],[.06,.09,.1,.008]],28,4),mix],[S,lit(mix,.72),0,.016,.112,.02,.012,.008],[S,lit(s,.78),0,.044,.1235,.028,.0085,.006]);
    for(const x of[-1,1]){const c=new THREE.CatmullRomCurve3([[.003,.066,.133],[.022,.064,.132],[.044,.056,.123],[.062,.058,.113],[.073,.071,.104]].map(q=>new THREE.Vector3(q[0]*x,q[1],q[2])));for(let i=0;i<=16;i++){const t=i/16,q=c.getPoint(t),k=.0115*(1-t*.8);head.push([S,hair,q.x,q.y,q.z,k*1.15,k,k*.8])}
      const P=[[-.036,.019],[0,.021],[.036,.019],[.039,0],[.032,-.02],[0,-.022],[-.03,-.02],[-.036,0]].map(q=>new THREE.Vector3(q[0]*x,q[1],0));head.push([new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P,true),36,.0046,7,true),'#15161a',x*.049,.129,.132,1,1,1,0,x*.2,0],[B,'#15161a',x*.104,.14,.058,.007,.013,.135,0,x*-.06,0],[B,'#e6e6e6',x*.0835,.141,.1285,.006,.004,.003])}
    head.push([B,'#15161a',0,.137,.139,.024,.007,.007])}
  if(o.glasses)for(const x of[-1,1])head.push([TOR,'#2b2b2b',x*.044,.13,.125,.028,.025,.03],[B,'#2b2b2b',x*.1,.137,.055,.006,.007,.13]);
  // uzuvlar
  const slv=o.vest?s:t,fore=o.short||o.vest?s:t,k=w,ar=o.belly||!f?1:.88;
  const arm=[[loft([[-.29,.041*ar,.043*ar,0],[-.2,.048*ar,.051*ar,0],[-.1,.056*ar,.06*ar,0],[-.02,.062*ar,.066*ar,0],[.03,.052*ar,.058*ar,0],[.052,.028,.034,0]],16,4),(x,y)=>o.short&&y<-.17?s:slv]];
  const el=[[loft([[-.235,.028*ar,.03*ar,0],[-.17,.034*ar,.037*ar,0],[-.08,.044*ar,.046*ar,0],[0,.043*ar,.045*ar,0],[.03,.03,.032,0]],16,4),(x,y)=>fore!=s&&y<-.215?s:fore],
    [loft([[-.335,.012,.011,.004],[-.31,.024,.019,.005],[-.275,.034,.021,.003],[-.24,.029,.024,0],[-.215,.026,.026,0]],14,4),s,0,0,0,.95,1,1.15],[loft([[-.05,.007,.007,0],[-.02,.012,.012,0],[.015,.011,.011,0]],8,3),s,0,-.262,.034,1,1,1,-.45]];
  if(fore!=s)el.push([loft([[0,.034*ar,.036*ar,0],[.03,.036*ar,.038*ar,0]],16,2),lit(t,.8),0,-.215,0]);
  const leg=[[loft([[-.44,.057*k,.062*k,.002],[-.3,.066*k,.072*k,.004],[-.14,.083*k,.09*k,0],[-.02,.094*k,.103*k,-.004],[.05,.07*k,.08*k,-.004]],18,4),b]];
  const fl=o.shiny?.026:0,kn=[[loft([[-.4,(o.shorts?.037:.053)*k+fl,(o.shorts?.04:.058)*k+fl,0],[-.3,.05*k+fl*.5,.056*k+fl*.5,-.004],[-.15,.059*k,.066*k,-.012],[0,.058*k,.063*k,.002],[.035,.045*k,.05*k,.002]],18,4),o.shorts?s:b]];
  if(o.shorts){leg.push([loft([[-.43,.1,.108,.002],[-.41,.103,.111,.002],[-.25,.103,.112,0],[-.05,.1,.112,-.004]],20,3),b]);leg.push([B,'#e9efe2',0,-.24,0,.012,.01,.01]);leg.pop();for(const x of[-1,1])leg.push([B,lit(b,1.75),x*.103,-.25,0,.006,.33,.02])}
  const L=o.pointy?.05:0,foot=loft([[-.09,.03,.018,.012],[-.06,.044,.034,.006],[.01,.045,.043,0],[.09,.049,.03,.012],[.15,o.pointy?.03:.044,.02,.022],[.175+L*1.6,o.pointy?.006:.02,.008,.03]],16,4);foot.rotateX(Math.PI/2);
  if(o.terlik){const sole=loft([[-.012,.05,.132,0],[-.01,.054,.137,0],[.01,.054,.137,0],[.012,.05,.132,0]],22,1);kn.push([foot,s,0,-.424,.01,.86,.82,.9],[sole,lit(o.terlik,.55),0,-.478,.042],[sole,'#e8e2d2',0,-.466,.042,.96,.3,.97]);
    for(let i=0;i<5;i++)kn.push([S,s,(i-2)*.0165,-.449,.158-Math.abs(i-1.2)*.0075,i==1?.012:.0095,.011,.017]);for(const x of[-1,1])kn.push([loft([[-.052,.007,.005,0],[0,.009,.006,.012],[.052,.007,.005,0]],8,3),o.terlik,x*.022,-.424,.108,1,1,1,1.25,x*-.5,x*.34]);kn.push([C,o.terlik,0,-.448,.142,.005,.03,.005])}
  else kn.push([foot,sh,0,-.436,.015],[loft([[-.01,.046,.13+L*.5,0],[.01,.048,.133+L*.5,0]],20,1),'#efeae0',0,-.48,.045+L*.6]);
  if(o.stripes)for(const[P,y,h,r]of[[leg,-.2,.44,.089],[kn,-.19,.38,.064]])for(const x of[-1,1])P.push([B,'#fff',x*r*k,y,0,.006,h,.022]);
  // tek iskelet, tek çizim: her parça kendi kemiğine bağlı
  const out={position:[],normal:[],color:[]},si=[];[torso,head,arm,el,arm,el,leg,kn,leg,kn].forEach((l,b)=>{const g=merge(l);for(const a in out){const A=g.attributes[a].array;for(let i=0;i<A.length;i++)out[a].push(A[i])}for(let i=0;i<g.attributes.position.count;i++)si.push(b,0,0,0)});
  const g=new THREE.BufferGeometry();for(const a in out)g.setAttribute(a,new THREE.Float32BufferAttribute(out[a],3));const n=si.length/4,sw=new Float32Array(n*4);for(let i=0;i<n;i++)sw[i*4]=1;g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));g.lid=s;return g}
const BLOB=()=>BLOB.m||(BLOB.m=new THREE.MeshBasicMaterial({map:SOFT(),color:'#0c1018',transparent:true,opacity:.5,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-20}));
const LID={};
const KEYS=['y','rx','ry','rz','hx','hy','aLx','aLz','aRx','aRz','eL','eR','lLx','lLz','lRx','lRz','kL','kR','sp'];
const REST={y:0,rx:0,ry:0,rz:0,hx:0,hy:0,aLx:0,aLz:.12,aRx:0,aRz:-.12,eL:-.15,eR:-.15,lLx:0,lLz:.03,lRx:0,lRz:-.03,kL:0,kR:0,sp:0};
class Guy{
  constructor(geo,scale=1,eyes){const O=()=>new THREE.Object3D();
    this.g=new THREE.Group();this.r=new THREE.Group();this.g.add(this.r);this.r.scale.setScalar(scale);this.b=O();this.b.position.y=.92;this.r.add(this.b);this.h=O();this.h.position.y=.655;this.h.scale.setScalar(1.27);this.b.add(this.h);
    for(const[s,x]of[['L',1],['R',-1]]){const A=this['a'+s]=O();A.position.set(x*.2,.475,0);const E=this['e'+s]=O();E.position.y=-.28;A.add(E);this.b.add(A);const L=this['l'+s]=O();L.position.set(x*.085,.9,0);const N=this['k'+s]=O();N.position.y=-.42;L.add(N);this.r.add(L)}
    const bones=[this.b,this.h,this.aL,this.eL,this.aR,this.eR,this.lL,this.kL,this.lR,this.kR],m=this.m=new THREE.SkinnedMesh(geo,bodyMat);m.castShadow=m.receiveShadow=true;m.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,1,0),1.7);m.bind(new THREE.Skeleton(bones,bones.map(()=>new THREE.Matrix4())),new THREE.Matrix4());this.r.add(m);
    if(eyes){const k=geo.lid;LID[k]=LID[k]||merge([-1,1].map(x=>[S,'#'+col(k).multiplyScalar(.88).getHexString(),x*.044,.129,.108,.0295,.0265,.0185]));this.lid=new THREE.Mesh(LID[k],bodyMat);this.lid.visible=false;this.h.add(this.lid)}
    const bl=new THREE.Mesh(new THREE.PlaneGeometry(1.15,1.15),BLOB());bl.rotation.x=-Math.PI/2;bl.position.y=.035;this.g.add(bl);
    this.hand=new THREE.Group();this.hand.position.set(0,-.28,0);this.eR.add(this.hand);this.p={...REST};this.ph=rnd(6);this.t=rnd(9);this.bk=rnd(3);this.lag=0;this.lv=0;this.ln=0;this.yw=0}
  // ikincil hareket: dönüşe yatma, başın geriden gelmesi, göz kırpma
  post(dt,yaw,sp){let r=Math.atan2(Math.sin(yaw-this.yw),Math.cos(yaw-this.yw))/Math.max(dt,.004);this.yw=yaw;r=clamp(r,-7,7);this.lv+=(-this.lag*150-this.lv*14-r*5)*Math.min(dt,.033);this.lag=clamp(this.lag+this.lv*Math.min(dt,.033),-.5,.5);this.h.rotation.y+=this.lag;this.h.rotation.z=-this.lag*.35;
    this.ln+=(clamp(-r*sp*.011,-.2,.2)-this.ln)*Math.min(1,dt*8);this.r.rotation.z=this.ln;this.aL.rotation.z+=Math.abs(this.lag)*.5;this.aR.rotation.z-=Math.abs(this.lag)*.5;this.bk-=dt;if(this.lid)this.lid.visible=this.bk<0;if(this.bk<-.12)this.bk=rnd(1.4,4.5)}
  set(q,k=1){const p=this.p;for(const a of KEYS){const v=q[a]===undefined?REST[a]:q[a];p[a]+=(v-p[a])*k}
    this.b.position.y=.92+p.y;this.b.rotation.set(p.rx,p.ry,p.rz);this.h.rotation.set(p.hx,p.hy,0);this.aL.rotation.set(p.aLx,0,p.aLz);this.aR.rotation.set(p.aRx,0,p.aRz);this.eL.rotation.x=p.eL;this.eR.rotation.x=p.eR;
    this.lL.position.y=this.lR.position.y=.9+p.y;this.lL.rotation.set(p.lLx,0,p.lLz);this.lR.rotation.set(p.lRx,0,p.lRz);this.kL.rotation.x=p.kL;this.kR.rotation.x=p.kR;this.r.rotation.y=p.sp}
  walk(dt,v,slope=0){const A=clamp(.26+v*.125,.3,.92),run=v>3.4,up=Math.max(0,slope);this.ph+=dt*v*Math.PI/(1.75*Math.sin(A)*(run?1.28:1));const s=Math.sin(this.ph),c=Math.cos(this.ph),fl=x=>Math.max(0,x)**1.25,st=run?1.65:.95,l=Math.sin(this.ph-.45);
    this.set({y:(run?-.05:-.028)-Math.abs(s)*(run?.055:.032)+(run?Math.abs(c)*.03:0),rx:(run?.24:.045)+slope*.75,ry:s*(run?.2:.1),rz:c*(run?.035:.03),hx:-slope*.5-(run?.12:0)+Math.abs(s)*.03,hy:-s*(run?.16:.07),aLx:l*A*(run?1.05:.8),aRx:-l*A*(run?1.05:.8),aLz:run?.2:.11,aRz:run?-.2:-.11,eL:(run?-1.45:-.28)+l*(run?.3:.16),eR:(run?-1.45:-.28)-l*(run?.3:.16),lLx:-s*A-(run?.12:.04)-up*.5*fl(c),lRx:s*A-(run?.12:.04)-up*.5*fl(-c),kL:fl(c)*st+.07+up*.6*fl(c)+fl(-s)*.1,kR:fl(-c)*st+.07+up*.6*fl(-c)+fl(s)*.1},Math.min(1,dt*18))}
  idle(dt){this.t+=dt;const s=Math.sin(this.t*1.7),w=Math.sin(this.t*.37),q=clamp(w*3,-1,1);this.set({y:-.012+s*.004,rx:.02+s*.014,rz:q*.028,ry:q*.06,hy:Math.sin(this.t*.6)*.35-q*.05,hx:.02+s*.012,aLx:s*.045+.03,aRx:-s*.03+.02,aLz:.13+s*.012,aRz:-.13-s*.012,eL:-.22,eR:-.26,lLz:.06-q*.03,lRz:-.06-q*.03,lLx:q>0?-.1*q:0,kL:q>0?.2*q:.02,lRx:q<0?.1*q:0,kR:q<0?-.2*q:.02},Math.min(1,dt*7))}
  pant(dt){this.t+=dt;const s=Math.sin(this.t*9);this.set({y:-.17,rx:.82+s*.07,hx:-.45+s*.09,aLx:-1.12,aRx:-1.12,aLz:.1,aRz:-.1,eL:-.1,eR:-.1,lLx:-.42,lRx:-.42,lLz:.13,lRz:-.13,kL:.8,kR:.8},Math.min(1,dt*7))}
  dance(dt,i){this.t+=dt;this.set(DANCES[i][1](this.t),Math.min(1,dt*18))}
}
const sn=Math.sin,sq=x=>sn(x)>0?1:-1,ab=x=>Math.abs(sn(x));
// ad, duruş(t), tempo
const DANCES=[
 ['Halay',t=>{const a=t*6,k=Math.max(0,sn(a));return{y:-.03+ab(a)*.05,aLz:1.35,aRz:-1.35,eL:-.5,eR:-.5,lLx:-k*.9,kL:k*.9,lRx:-Math.max(0,-sn(a))*.3,kR:Math.max(0,-sn(a))*.6,rz:sn(a/2)*.09,hx:-.1}},120],
 ['Kolbastı',t=>{const a=t*9;return{y:-.12+ab(a)*.09,rx:.25,aLx:-1+sn(a)*.9,aRx:-1-sn(a)*.9,eL:-1.2,eR:-1.2,lLx:-.5-sn(a)*.6,lRx:-.5+sn(a)*.6,lLz:.2,lRz:-.2,kL:.9+sn(a)*.5,kR:.9-sn(a)*.5,ry:sn(a/2)*.4,sp:sn(t*1.1)*1.2}},150],
 ['Zeybek',t=>{const a=t*1.7,d=Math.max(0,sn(a))**2;return{y:-.42*d,aLz:1.75+sn(a)*.15,aRz:-1.75-sn(a)*.15,eL:-.35,eR:-.35,lLx:-1.35*d,kL:1.6*d,lRx:.25*d,kR:1.35*d,hx:-.12,sp:t*.55}},58],
 ['Apaçi',t=>{const a=t*11,b=sn(t*1.4)>0;return{y:-.1+ab(a)*.05,rx:-.12,aLx:b?-2.4+sn(a)*.6:-.9,aRx:b?-.9:-2.4+sn(a)*.6,aLz:.35,aRz:-.35,eL:-1.1-sn(a)*.7,eR:-1.1+sn(a)*.7,lLz:.24,lRz:-.24,lLx:-.25+sn(a)*.22,lRx:-.25-sn(a)*.22,kL:.5,kR:.5,hx:sn(a)*.22,rz:sn(a/2)*.14}},138],
 ['Robot',t=>{const q=Math.floor(t*3.2),r=n=>((Math.sin(q*12.9+n*78.2)*43758.5)%1);return{aLx:-Math.PI/2*Math.round(Math.abs(r(1))*2)/1.3,aRx:-Math.PI/2*Math.round(Math.abs(r(2))*2)/1.3,aLz:.5*Math.round(Math.abs(r(3))),aRz:-.5*Math.round(Math.abs(r(4))),eL:-Math.PI/2*Math.round(Math.abs(r(5))),eR:-Math.PI/2*Math.round(Math.abs(r(6))),ry:r(7)*.7,hy:r(8)*.9,y:-.03,kL:.12,kR:.12}},112],
 ['Moonwalk',t=>{const a=t*5,s=sn(a);return{y:-.06,rx:.12,lLx:s*.42,lRx:-s*.42,kL:Math.max(0,s)*.8,kR:Math.max(0,-s)*.8,aLx:s*.5,aRx:-s*.5,eL:-.5,eR:-.5,hx:.12+sn(a*2)*.08,sp:sn(t*.45)>.86?t*9:0}},118],
 ['Göbek havası',t=>{const a=t*7.5;return{y:-.07+sn(a*2)*.015,rz:sn(a)*.2,ry:sn(a/2)*.25,rx:-.12,aLz:2.1+sn(t*3)*.3,aRz:-2.1+sn(t*3)*.3,eL:-.7,eR:-.7,lLz:.12+sn(a)*.1,lRz:-.12+sn(a)*.1,kL:.25,kR:.25,sp:t*.8}},128],
];
const BARZO=[
 {ad:'Barzo 1',is:'Tombul şişesini açık camlardan içeri atar',o:{skin:'#ddab84',top:'#9b9fa3',bottom:'#2f8a4a',vest:1,shorts:1,terlik:'#1f3f7a',goz:'#3f8fd6',hair:'#8a5a2c'}},
 {ad:'Barzo 2',is:'Katanasıyla kavgalara koşarak gider',o:{skin:'#e6b896',top:'#34343e',bottom:'#4b5162',open:'#b3353a',goatee:1,wavy:1,hair:'#7d5732',shoes:'#141414'}},
 {ad:'Barzo 3',is:'Yedi ayrı dansla sokağı peşine takar',o:{skin:'#e8b996',top:'#eadcae',bottom:'#3a3f4c',tie:'#17181d',kemer:1,kisa:1,burma:1,hair:'#231a16',shoes:'#17110c'}},
];
function makeBarzo(i){const g=new Guy(guyParts({...BARZO[i].o,hd:1}),i==0?.99:1,true);const add=(ge,rx,y=0)=>{const m=new THREE.Mesh(ge,shinyMat);m.rotation.x=rx;m.position.y=y;m.castShadow=true;g.hand.add(m);g.item=m};if(i==0)add(bottleGeo(),.2,-.02);if(i==1)add(katanaGeo(),1.35);return g}
let NPCV;
function npcVariants(){const T=['#3f6f9c','#c8b27a','#7a9a5a','#b04a3a','#e6e2d6','#54405f','#2f4f4a','#d98f3e'],Bm=['#2f3a4d','#4a4038','#6f7276','#23252b'],Hr=['#1f140e','#3b2414','#6b4a2a','#a88a5c','#c9c6c0'];NPCV=[];for(let i=0;i<16;i++)NPCV.push(guyParts({skin:SKIN[i%4],top:T[i%8],bottom:Bm[(i*3+1)%4],hair:Hr[(i*7)%5],fem:i%2,must:!(i%2)&&i%3==0,short:i%3==1,glasses:i%5==2,cap:i%8==6?'#8d1f24':0,beard:!(i%2)&&i%4==2}))}
