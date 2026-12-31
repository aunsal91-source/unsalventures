// Sokakta laf atma, numara alma, telefondan flört. S0.tel: {ad:{p:puan,s:adım,t:sonraki mesaj zamanı}}
// adım 0-2 sohbet, 3 buluşma, 4 görüşülüyor, 5 arkadaş, 6 engelledi
const LAF=[
 [2,'Bu yokuşu gülümseyerek çıkan ilk insansın.','Gülümsemiyorum, nefesim kesildi. Ama güzel laftı.'],
 [2,'Çok güzel gülüyorsun, söylemesem içimde kalırdı.','Hah, söyledin rahatladın. Ben de sevindim şimdi.'],
 [2,'O elindeki kitabı bitirdim ben, sonunu söylemem ama.','Sakın! Katili öğrenirsem seni bilirim.'],
 [2,'Mahallenin kedileri bile sana yol veriyor, fark ettin mi?','Ben onlara mama veriyorum, karşılıklı bir ilişkimiz var.'],
 [1,'Baban hırsız mı? Yıldızları çalıp gözlerine koymuş.','Bu laf ikimizden de yaşlı. Ama güldüm, kabul.'],
 [1,'Yokuş mu dik, ben mi sana düştüm?','Dikkat et, düşenin halini gördüm, pek iyi değil.'],
 [1,'Sende navigasyon var mı? Gözlerinde kayboldum.','Düz git, meydandan sağa. Bulursun kendini.'],
 [-2,'Şşt, yavrum baksana!','Yavrun sensin. Annene de böyle mi sesleniyorlar?'],
 [-2,'Nereye böyle yalnız yalnız güzelim?','Sana hesap verecek değilim!'],
 [-2,'Fıstık mısın mübarek?','Terbiyeni takın!']];
const KIZ={
 Ece:{is:'Mimarım, 28 yaşındayım, bu yokuşlara da mesleki olarak küsüm.',c:[
  ['Eve geldim, bacaklarım tutmuyor. Bu mahalleyi kim çizdi?',[['Senin gibi biri çizse düz olurdu.',2],['Yokuş değil o, karakter.',1],['Spor yap biraz.',-2]]],
  ['Bugün müteahhit "şu kolonu kaldıralım" dedi. Kolonu.',[['Adamı kaldırsaydınız.',2],['Kolon olmadan da durur belki?',-1],['Anlat, dinliyorum. Çay koydum.',2]]],
  ['İtiraf edeyim, sokakta beni güldüren ilk sensin.',[['İkincisi olmasın diye çalışırım.',2],['Herkese aynı lafı atıyorum ya.',-2],['Yokuşun oksijensizliğindendir.',1]]]]},
 Zeynep:{is:'Boğaziçi\'nde fizik doktorası yapıyorum, 27 yaşındayım.',c:[
  ['Laboratuvardan şimdi çıktım. Saat kaç, hangi yıldayız?',[['Tezi bitirdiğin yıl.',2],['Geç oldu, yat.',-1],['Börekçi açık, istersen getireyim.',2]]],
  ['Sana bir soru: Schrödinger\'in kedisi Hisarüstü\'nde yaşasa?',[['Hem tok hem aç, ama kesin şişman olurdu.',2],['Kim o, senin eski mi?',1],['Fizikten anlamam, sıkıcı.',-2]]],
  ['Hocam "sosyal hayatın var mı" dedi. Seni anlattım.',[['Bilimsel yayına girdim yani.',2],['Övdün mü bari?',1],['Hocan niye karışıyor sana, kim o?',-2]]]]},
 Burcu:{is:'Diş hekimiyim, 30 yaşındayım. Gülüşüne de mesleki olarak baktım.',c:[
  ['Bugün on iki dolgu yaptım. Sen ne yaptın?',[['Üç yokuş çıktım, sen kazandın.',2],['Hiç, yattım.',1],['Benimkine de bedava baksana.',-2]]],
  ['Gofret yediğini gördüm sanki Kılıçoğlu\'nun önünde?',[['Fırçaladım! Şahidim de var.',2],['Beni mi takip ediyorsun?',-1],['Yarısını sana ayırmıştım.',2]]],
  ['Hastam bana şiir yazmış. Ağzı uyuşukken.',[['Ben ayıkken yazarım.',2],['Kimmiş o, adresini at.',-2],['Kafiye tutmuş mu bari?',1]]]]},
 Melis:{is:'Geceleri plak çalıyorum, gündüz uyuyorum. 29.',c:[
  ['Şu an bir set hazırlıyorum. Araya ne koyayım?',[['Müslüm. Güven bana.',2],['Ne koyarsan güzel olur.',1],['Kızdan DJ mi olur?',-2]]],
  ['Dediğini çaldım, bütün mekân ağladı.',[['Görev tamamlandı.',2],['Ben demiştim.',1],['Parasını alırım artık.',-1]]],
  ['Cumaya listeye bir isim yazabiliyorum.',[['Yazarsan en önde oynarım.',2],['Üç barzo gelsek?',1],['Zaten girerim, beni tanırlar.',-1]]]]},
 Asli:{ad:'Aslı',is:'Edebiyat öğretmeniyim, 31 yaşındayım. Lafına not veririm.',c:[
  ['Kırk sınav kâğıdı okudum. Birinde seni andıran bir cümle vardı.',[['Kaç aldı?',2],['Kopya çekmiştir.',1],['Boş ver kâğıtları, bana bak.',-2]]],
  ['En sevdiğin şair kim? Dikkat, tuzak soru.',[['Orhan Veli. Bu denize o da bakmış.',2],['Şair değil ama Müslüm Baba.',1],['Şiir mi okunur ya.',-2]]],
  ['Noktalama işaretlerini doğru kullanıyorsun, etkilendim.',[['Seninle konuşurken nokta koyamıyorum, hep virgül,',2],['Otomatik düzeltme o.',1],['Ne diyon ya',-1]]]]},
 Pinar:{ad:'Pınar',is:'Avukatım, 32 yaşındayım. Söylediğin her şey aleyhine kullanılabilir.',c:[
  ['Duruşma ertelendi. Yine. Moralimi düzelt.',[['İtiraz ediyorum: bu güzel gün ertelenemez.',2],['Avukat değiştir.',1],['Kadınlar çok stres yapıyor.',-2]]],
  ['BİM\'den kulağından tutulup atılan sen miydin?',[['Müvekkilim suskunluk hakkını kullanıyor.',2],['Bendim. Kulağım hâlâ kızarık.',2],['İftira, dava açacağım.',1]]],
  ['Seni savunurum ama ücretim ağır.',[['Ömür boyu börek yeter mi?',2],['Taksit olur mu?',1],['Benden de mi para alacaksın?',-1]]]]}};
const kiz=k=>KIZ[k].ad||k, kar=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const BEKLE=25000;
function lafAt(n){n.laf=1;n.st='konus';SES.tone(520,.08,'triangle',.12,700);const sec=v=>pick(LAF.filter(l=>l[0]==v)),kac=()=>{n.st='flee';n.t=4};
 const tokat=who=>{n.tk=.5;setTimeout(()=>{SES.hit();CAM.sh=.3;puff(G.x,G.y+1.6,G.z,4,'#ffd9a0');give(-8);toast('Şlak! '+who+' tokadı bastı: -8 respect','r');kac()},180)};
 say('Yoldan geçen kadın','Yanından geçiyor. Bir laf at bakalım, ama lafına dikkat et.',[...kar([sec(2),sec(1),sec(-2)]).map(l=>[l[1],()=>{
   if(l[0]<0)return say('Yoldan geçen kadın',l[2],[['Özür dilerim, haklısın',()=>{give(-3);toast('Rezil oldun: -3 respect','r');kac()}],['Ne var ya, iltifat ettik',()=>tokat('Kadın')]],BARZO[G.b].ad+': '+l[1]);
   const yeni=Object.keys(KIZ).filter(k=>!S0.tel?.[k]);
   if(!yeni.length||Math.random()<.2)return say('Yoldan geçen kadın',l[2]+' Ama müsait değilim, kolay gelsin.',[['Eyvallah, iyi günler',()=>{give(3);toast('Efendice geçtin: +3 respect','g')}],['Dur dur, bir numara ver',()=>tokat('Kadın')]],BARZO[G.b].ad+': '+l[1]);
   const k=pick(yeni),ad=kiz(k);say(ad,l[2]+' Ben '+ad+'. '+KIZ[k].is+' Sen ne yaparsın?',kar([['Barzoyum. Yokuşta çanta taşır, börek ısmarlarım.',2],['Mahallenin sevilen simasıyım.',1],['Boş ver beni, numaranı ver.',-2]]).map(([t,v])=>[t,()=>{
     if(l[0]+v>=3)return say(ad,'Güldürdün beni. Al numaram, yaz bana.',[['Numarayı kaydet',()=>{S0.tel=S0.tel||{};S0.tel[k]={p:0,s:0,t:Date.now()+8000};give(8);toast(ad+' rehberde: +8 respect','g');telTik()}]]);
     say(ad,v<0?'Hop, o ne öyle? Yok, numara falan yok.':'Tatlısın ama numaramı vermeyeyim, tanışmış olalım.',[['Saygı duyarım, iyi günler',()=>{give(3);toast('Efendi adam: +3 respect','g')}],['Hadi ama, naz yapma',()=>tokat(ad)]])}]),BARZO[G.b].ad+': '+l[1])}]),['Bu gece pasını ben alacakmışım',()=>{kac();abdulKos()}],['Bir şey deme, yol ver']])}
const okunmadi=()=>Object.entries(S0.tel||{}).filter(([k,c])=>KIZ[k]&&c.s<5&&Date.now()>=c.t);
let _tel=0;function telTik(){const n=okunmadi().length,b=$('telBtn');b.classList.toggle('yeni',n>0);b.lastChild.textContent=n||'';if(n>_tel&&G.mode!='menu'){SES.tone(990,.09,'sine',.14);SES.tone(1320,.12,'sine',.14,0,.1);toast('Telefon: '+kiz(okunmadi().at(-1)[0])+' mesaj attı')}_tel=n}
setInterval(()=>{if(G.mode!='menu')telTik()},1000);
const DURUM=c=>c.s==6?'engelledi':c.s==5?'arkadaşız':Date.now()>=c.t?'yeni mesaj':c.s==4?'görüşüyoruz':'yazıyor...';
function telefon(){if(sayOpen||zam||G.ear||G.mode=='menu')return;hold=false;const L=Object.entries(S0.tel||{}).filter(([k])=>KIZ[k]);
 if(!L.length)return say('Telefon','Rehber bomboş. Sokakta yoldan geçen bir kadına laf at, lafın güzelse numarasını verir.',[['Kapat']]);
 say('Telefon','Kime yazıyorsun?',[...L.map(([k,c])=>[kiz(k)+' ('+DURUM(c)+')',()=>sohbet(k)]),['Kapat']])}
function sohbet(k){const c=S0.tel[k],ad=kiz(k),geri=['Kapat'],bitti=(s,b)=>{c.s=s;c.t=Date.now()+(b||BEKLE);save();telTik()};
 if(c.s==6)return say(ad,'Bu kişi seni engelledi.',[['Hak ettim',telefon]]);
 if(c.s==5)return say(ad,'Naber arkadaşım? Bak "arkadaşım" diyorum.',[['Anladık, eyvallah',telefon]]);
 if(Date.now()<c.t)return say(ad,c.s==4?'Son mesaj: "Yine görüşelim." Kalp var sonunda.':'Son görülme az önce. Üst üste yazma, bekle biraz.',[['Tamam',telefon]]);
 if(c.s==4)return say(ad,pick(['Günaydın! Rüyamda yokuş düzelmişti.','Bugün aklıma geldin, sebebi de o ilk laf.','Taksi bulamadım, yürüyorum. Sen olsan çantamı taşırdın.']),[['Kalp at',()=>{give(4);toast(ad+': +4 respect','g');bitti(4,120000)}],['Akşam çay içelim',()=>{give(4);toast(ad+': Olur, gelirim!','g');bitti(4,120000)}],['Uyudun mu? (gece mesajı)',()=>gece(k)]]);
 if(c.s==3)return say(ad,'Yazışmak güzel de, bir yüz yüze görüşsek mi?',[['Ekin\'de zebzeli omlet, 180 ₺',bulus(k,180,15,'Omleti bölüştünüz, sohbet üç saat sürdü')],['La Liberta\'da iki bira, 140 ₺',bulus(k,140,15,'Bardakları çalmadın bile, büyük gelişme')],['Sahilde çay, 40 ₺',bulus(k,40,20,'Boğaz, çay, martılar. En güzeli buydu')],['Bu hafta yoğunum',()=>{toast(ad+': Tamam, haber ver.');bitti(3,60000)}]]);
 const[m,o]=KIZ[k].c[c.s];say(ad,m,kar(o).map(([t,v])=>[t,()=>{c.p+=v;SES.tone(700,.06,'sine',.12,900);
  if(c.p<=-2){bitti(6);give(-4);SES.bad();return say(ad,'Yok, bu böyle olmayacak. Kendine iyi bak.',[['Engellendin (-4)']])}
  if(c.s<2){bitti(c.s+1);toast(ad+(v>1?': çok güldü':v>0?': gülümsedi':': "Hımm." Soğudu biraz.'),v>0?'g':'r')}
  else if(c.p>=4){bitti(3,12000);give(10);toast(ad+' senden hoşlanıyor: +10 respect','g')}
  else{bitti(5);say(ad,'Çok tatlısın ama biz arkadaş kalalım mı?',[['Olur, arkadaşlık da güzel (+4)',()=>give(4)]])}}]))}
const bulus=(k,p,r,t)=>()=>{if(S0.p<p)return buy(p)();buy(p,()=>{const c=S0.tel[k];c.s=4;c.t=Date.now()+120000;give(r);toast(t+': +'+r+' respect','g');telTik()})()};
