// Türkan Şoray İlkokulu: Cami Sokağı'nda, Ekin Cafe'nin karşısındaki dört bina tek okul. Cephe ayarı sehir.js'te, burada tabela, giriş, bahçe, bayrak
function okulKur(scene){const h=new Heap(90),bant=col('#bf5a45'),krem=col('#f3e6c4').multiplyScalar(1.1),beyaz=col('#f4f1ea'),koyu=col('#34383d'),gri=col('#b3afa6');
 // boyalı subasman
 for(const i in OKUL){const b=W.blds[i],p=b.p;for(let k=0;k<p.length;k++){const q=p[k],s=p[(k+1)%p.length],L=Math.hypot(s[0]-q[0],s[1]-q[1]);if(L<.3)continue;const tx=(s[0]-q[0])/L,tz=(s[1]-q[1])/L,nx=tz,nz=-tx,n=Math.ceil(L/3);
   for(let j=0;j<n;j++){const u=(j+.5)/n*L,x=q[0]+tx*u,z=q[1]+tz*u,y=Math.max(H(x-tx*1.5,z-tz*1.5),H(x+tx*1.5,z+tz*1.5));kutu(h,x+nx*.03,y+.1,z+nz*.03,nx,nz,L/n+.02,1.3,.1,bant)}}}
 // tabela: sokağa ve bahçeye bakar
 const T=canvasTex(2048,256,g=>{g.fillStyle='#fbfaf5';g.fillRect(0,0,2048,256);g.strokeStyle='#b3202a';g.lineWidth=12;g.strokeRect(12,12,2024,232);g.fillStyle='#b3202a';g.textAlign='center';g.textBaseline='middle';g.font='800 176px "Barlow Condensed",Arial';g.letterSpacing='6px';g.fillText('TÜRKAN ŞORAY İLKOKULU',1026,138,1940)}),
  tm=std({vertexColors:false,map:T,emissive:'#fff',emissiveMap:T,emissiveIntensity:.22,roughness:.55});
 const duvar=(q,s)=>{const L=Math.hypot(s[0]-q[0],s[1]-q[1]),tx=(s[0]-q[0])/L,tz=(s[1]-q[1])/L,nx=tz,nz=-tx;return{L,nx,nz,at:(a,o)=>[(q[0]+s[0])/2+tx*a+nx*o,(q[1]+s[1])/2+tz*a+nz*o]}};
 const tabela=(d,w,y)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w/8),tm),[X,Z]=d.at(0,.17);m.position.set(X,y,Z);m.rotation.y=Math.atan2(d.nx,d.nz);scene.add(m);const[x,z]=d.at(0,.09);kutu(h,x,y,z,d.nx,d.nz,w+.1,w/8+.1,.14,koyu)};
 const P=W.blds[2051].p,E_=P.map((q,k)=>duvar(q,P[(k+1)%P.length])),sok=E_.filter(d=>d.nx>.8).sort((a,b)=>b.L-a.L)[0],bah=E_.filter(d=>d.nz<-.8).sort((a,b)=>b.L-a.L)[0],g0=W.blds[2051].g;
 tabela(sok,9.6,g0+3.32);tabela(bah,6.2,g0+3.32);
 // çift kanatlı kapı ve saçak
 {const K=(a,o,y,w,ht,d,c)=>{const[x,z]=sok.at(a,o);kutu(h,x,y,z,sok.nx,sok.nz,w,ht,d,c)},[X,Z]=sok.at(0,.5),y=yerY(X,Z),u=2.35;
  K(0,.08,y+u/2,3.1,u,.22,krem);for(const s of[-1,1]){K(s*.62,.16,y+1.08,1.18,2.12,.14,col('#7d1f22'));K(s*.62,.22,y+1.5,.8,.8,.06,col('#a9c4cc'));K(s*.12,.27,y+1.05,.05,.5,.06,beyaz)}
  K(0,.5,y+u+.09,3.5,.14,1.05,bant);K(0,.35,y+.05,3.1,.12,.6,gri)}
 // bahçe: beton zemin, seksek, direkler, alçak duvar üstü demir parmaklık
 const A=[-148.4,-10],B=[-145.6,-9.4],C=[-143.8,-.55],icte=(x,z)=>{const t=clamp((z+9.4)/8.85,0,1);return x<lerp(B[0],C[0],t)&&!blocked(x,0,z)};
 const kare=(x,z,w,d,l,c)=>{const y=(a,b)=>yerY(a,b)+l;h.quad(h.at(x,z),[[x,y(x,z),z],[x,y(x,z+d),z+d],[x+w,y(x+w,z+d),z+d],[x+w,y(x+w,z),z]],[0,1,0],null,c)};
 for(let x=-153;x<-143.6;x+=.5)for(let z=-10;z<-.3;z+=.5)if(icte(x+.25,z+.25))kare(x,z,.5,.5,.02,(Math.floor(x/2)+Math.floor(z/2))&1?col('#9a978f'):col('#a5a29a'));
 {const Y=['#e8b923','#d8453a','#3f7fc0','#4c9a4a'].map(col);[[0,0],[0,1],[-.5,2],[.5,2],[0,3],[-.5,4],[.5,4],[0,5]].forEach(([a,b],i)=>{const x=-148.6+a*.62,z=-3.2-b*.62;kare(x,z,.58,.58,.035,beyaz);kare(x+.05,z+.05,.48,.48,.045,Y[i%4])})}
 const cit=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L,nx=tz,nz=-tx,n=Math.ceil(L/1.6);for(let i=0;i<n;i++){const u=(i+.5)/n*L,x=a[0]+tx*u,z=a[1]+tz*u,y=H(x,z)+.1,w=L/n;kutu(h,x,y+.25,z,nx,nz,w+.02,.9,.24,krem);kutu(h,x,y+.73,z,nx,nz,w+.04,.08,.32,bant);for(const k of[.95,1.65])kutu(h,x,y+k,z,nx,nz,w,.04,.04,koyu);for(let j=0;j<w/.16;j++){const v=(j+.5)*.16-w/2;kutu(h,x+tx*v,y+1.25,z+tz*v,nx,nz,.025,1,.025,koyu)}}
  addSolid([[a[0]+nx*.13,a[1]+nz*.13],[b[0]+nx*.13,b[1]+nz*.13],[b[0]-nx*.13,b[1]-nz*.13],[a[0]-nx*.13,a[1]-nz*.13]],100,H(a[0],a[1])+2);solids.at(-1).duvar=1};
 const ort=t=>[lerp(B[0],C[0],t),lerp(B[1],C[1],t)],k0=ort(.36),k1=ort(.66);cit(A,B);cit(B,k0);cit(k1,C);
 for(const[x,z]of[B,k0,k1,C]){const y=H(x,z);kutu(h,x,y+1.05,z,1,0,.4,2.3,.4,krem);kutu(h,x,y+2.25,z,1,0,.5,.12,.5,bant)}
 // bayrak direği
 {const x=-151.6,z=-1.6,y=yerY(x,z),F=canvasTex(384,256,g=>{const G=256;g.fillStyle='#e30a17';g.fillRect(0,0,384,G);const o=(a,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(a*G,G/2,r*G,0,7);g.fill()};o(.5,.25,'#fff');o(.5625,.2,'#e30a17');g.fillStyle='#fff';g.beginPath();for(let i=0;i<10;i++){const a=Math.PI+i*Math.PI/5,r=(i&1?.125*.382:.125)*G;g.lineTo(.8208*G+Math.cos(a)*r,G/2+Math.sin(a)*r)}g.fill()});
  kutu(h,x,y+.2,z,1,0,.9,.4,.9,gri);const d=new THREE.Mesh(new THREE.CylinderGeometry(.045,.07,7.4,10),std({vertexColors:false,color:'#dfe1e2',roughness:.35,metalness:.6}));d.position.set(x,y+4,z);d.castShadow=true;scene.add(d);
  const fg=new THREE.PlaneGeometry(1.95,1.3,14,1),fp=fg.attributes.position,b0=[...fp.array],f=new THREE.Mesh(fg,std({vertexColors:false,map:F,side:THREE.DoubleSide,roughness:.8}));f.position.set(x+1.02,y+6.95,z);f.castShadow=true;scene.add(f);
  LIFE.push((dt,t)=>{if(Math.abs(G.x-x)+Math.abs(G.z-z)>110)return;for(let i=0;i<fp.count;i++){const u=(b0[i*3]+.975)/1.95;fp.array[i*3+2]=Math.sin(u*7-t/260)*.13*u;fp.array[i*3+1]=b0[i*3+1]-u*u*.12}fp.needsUpdate=true});addSolid([[x-.45,z-.45],[x+.45,z-.45],[x+.45,z+.45],[x-.45,z+.45]],100,y+1)}
 h.build(scene,std({roughness:.8,wear:.25,side:THREE.DoubleSide}),1,1,170)}
