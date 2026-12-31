// Sikim Şişti Fethi: gözlüklü, esmer, şişman. Barış'la sırayla peşine düşer (kovalama pilav.js'te), yakalarsa 10 saniye lafa tutar.
const FET_AD='Sikim Şişti Fethi',MUH=[
 ['Heh, yakaladım seni! Dur dur, bir şey anlatacağım.','Şimdi bizim kombi bozuldu ya, usta geldi. Usta ama nasıl usta...','Dedi ki "abi bunun kartı yanmış". Kart dediği de şu kadarcık bir şey.','Neyse, konu o değil. Sikim şişti kombiden, sen nasılsın?'],
 ['Gel gel, iki dakika. Sikim şişti evde oturmaktan.','2009\'da bir araba alacaktım, Doblo. Almadım. Bak şimdi kaç para!','O gün alsaydım bugün belki galerim vardı. Belki de yoktu, bilemem.','Rengi de griydi. Gümüş gri değil ama, bildiğin gri.'],
 ['Bir dakika bir dakika, tam sana rastlamam lazımdı!','Dün rüyamda seni gördüm. Yok sen değildin, kuzenimdi galiba.','Neyse, bu kuzenin kayınpederi var, adam Tekirdağ\'da arsa bakıyor.','Arsa da yola cephe değil. Sikim şişti anlatmaktan adama!'],
 ['Kanka dur, acelen ne? Bu yokuş kaçmıyor bir yere.','Otobüs bekledim kırk dakika. Kırk! Geldi, dolu. Binmedim.','Sonra bir tane daha geldi, o da başka hatmış. Sikim şişti durakta.','Sonra yürüdüm. İşte öyle. Sen ne yapıyorsun?']];
let FET=null;
function fethiTut(n){G.auto=null;G.sira=null;n.st='konus';n.t=0;FET={n,t:0,i:-1,l:MUH[G.muh=((G.muh??Math.random()*4|0)+1)%4]};SES.bad();fethiTick(0)}
// true dönerse muhabbet sürüyor
function fethiTick(dt){if(!FET)return false;FET.t+=dt;const i=Math.min(3,FET.t/2.5|0);if(FET.t>=10){FET=null;$('say').classList.remove('a');sayOpen=false;barisUyari('');toast(FET_AD+' sonunda sustu. Hayatından 10 saniye gitti','r');return false}
 if(i!=FET.i){FET.i=i;say(FET_AD,FET.l[i],[]);SES.tone(170,.1,'sawtooth',.07,140);SES.tone(200,.12,'sawtooth',.07,150,.14)}barisUyari(FET_AD+' lafa tuttu: '+Math.ceil(10-FET.t)+' sn');return true}
// Fethi, Barış ve çiğköfteci, şişe ya da katana: kovalarken vurulursa yere oturur, kalkıp kaçar
const fethiMi=n=>n===BAR&&!!KOV[n.kim].vur,fethiHedef=r=>kovala()&&KOV[BAR.kim].vur&&Math.hypot(BAR.x-G.x,BAR.z-G.z)<r&&duz(BAR.x,BAR.z,G.x,G.z)?BAR:null;
function fethiVur(n,sise){const k=n.st=='baris';if(k)barisBitti(KOV[n.kim].tam+': "'+KOV[n.kim].vur[sise?0:1]+'" Kaçıyor: +10 respect',10,'g');if(n.kim=='cigkofte'){CIG.bek=40;n.dn=0}knock(n);n.t=1.3;const A=NET.n[n.a??=nearNode(n.x,n.z)];n.b??=pick(A.e)[0];const B=NET.n[n.b];if(Math.hypot(A.x-G.x,A.z-G.z)>Math.hypot(B.x-G.x,B.z-G.z))[n.a,n.b]=[n.b,n.a];n.stuck=0}
// kovalayanlar: BAR.kim hangisi olduğunu söyler
const KOV={baris:{ad:'Barış',tam:'Barış',balon:'KOAL! KOAL!',punto:92,hiz:4.9,boy:1.02,en:1,o:()=>({skin:SKIN[0],top:'#22252b',bottom:'#5b6f8c',hair:'#2a1d15',beard:1,short:1,shoes:'#f2f2ee'}),tokat:'Barış: "Kanka ayıp ettin, koallıyorduk!"',vur:['Kanka kafama şişe attın lan!','Kanka kılıç ne ya, 50 lira istedik!'],tut:n=>barisIste(n)},
 fethi:{ad:FET_AD,tam:FET_AD,balon:'SİKİM ŞİŞTİ!',punto:88,hiz:4.6,boy:1,en:1.1,o:()=>({skin:'#b0744c',top:'#e3dcc8',bottom:'#3a3f4a',hair:'#14100d',glasses:1,belly:1,sis:1,must:1,short:1,shoes:'#2b2724'}),tokat:FET_AD+': "İki laf edecektik be!"',vur:['Kafama şişe attı lan!','Kılıç çekti lan bu!'],tut:n=>fethiTut(n)}};
