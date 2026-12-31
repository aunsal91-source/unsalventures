// Gece mesajları: "görüşüyoruz" aşamasında cilveli yazışma. İmalı ve komik, açık saçık değil; en ateşli yer sansürlü. Adrenalini yükseltir.
// her adım: [onun mesajı, iyi cevap, idare eder, kaba]
const GECE={
 Ece:[['Uyuyamadım. Aklımda bir çizim var, içinde sen varsın.','Projeye bizzat geleyim, yerinde inceleyelim.','Kaç katlıyım?','Uzatma, foto at.'],
  ['Bu akşam üstümde sadece o eski bol gömlek var. Bir de baret.','Baret kalsın, iş güvenliği önemli.','Gömlek kaç beden?','Barete gerek yok, soyun.'],
  ['Sen gelsen bu bina deprem yönetmeliğine takılır, haberin olsun.','Temelden sallarız, hasar tespitini sabah yaparız.','Kolonlar sağlam mı?','Lafı bırak, adres at.']],
 Zeynep:[['Laboratuvarda yalnızım. Işıklar kapandı, ben çıkmadım.','Karanlıkta deney yapılır mı? Gönüllüyüm.','Sigorta mı attı?','İyi, foto at o zaman.'],
  ['İki cisim yaklaşınca aradaki sıcaklık artar, biliyor muydun?','Teoriyi anladım, uygulamalı derse geçelim.','Klimayı açsana.','Fizik falan boş, soyun.'],
  ['Şu an nabzım yüz yirmi. Ölçtüm. Sebep sensin.','Benimki ölçülmüyor, alet bozuldu.','Kahveyi azalt bence.','Kanıtla, video çek.']],
 Burcu:[['Muayenehaneyi kapattım. Koltuk boş, geriye yatıyor.','Ağzımı açar, gözümü kapatırım doktor hanım.','Randevu lazım mı?','Koltuğu bırak, foto at.'],
  ['Eldivenlerimi çıkardım. Bu gece mesaiyi elle yapıyorum.','Uyuşturma iğnesi istemem, her şeyi hissedeyim.','Ellerin üşümesin.','Eldiven yetmez, devam et.'],
  ['Biraz acıyabilir. Dayanabilir misin?','Dayanamazsam elini sıkarım, bırakma yeter.','Dolgu mu bu?','Oyalama beni, adres at.']],
 Melis:[['Set bitti. Eve geldim, bas hâlâ içimde titriyor.','Sesi kısma, geliyorum, birlikte titreriz.','Komşular uyumuyor mu?','Müzik kalsın, foto at.'],
  ['Yavaş bir plak koydum. Işığı da kıstım.','İğneyi nazik indiririm, plağı çizmem.','Hangi plak?','Yavaşı sevmem, soyun.'],
  ['Ritmi sen tut, ben üstüne bir şeyler eklerim.','Sabaha kadar aynı parça, hep başa sararız.','Ben ritim tutamam ki.','Laf çok, icraat yok.']],
 Asli:[['Yataktayım, kitap okuyorum. Aynı satırı dördüncü kez.','Bırak kitabı, devamını ben fısıldarım.','Kitap mı kötü?','Kitabı at, foto at.'],
  ['Sana üç nokta koyuyorum... Gerisini sen doldur.','Boşluğu doldururum hocam, acele etmem.','Virgül olsa olur mu?','Üç nokta ne, soyun işte.'],
  ['Bu gece seni sözlüye kaldırabilirim.','Çalıştım geldim. Bütünlemeye kalsam da razıyım.','Yazılı olsa?','Ders bitti, adres at.']],
 Pinar:[['Cübbemi astım. Altında ne olduğu gizlilik kapsamında.','Gizlilik kararının kaldırılmasını talep ediyorum.','Cübbe terletiyor mu?','Boş yapma, foto at.'],
  ['Hakkında yakalama kararı çıkarttım. Bileklerini uzat.','Teslim oluyorum, direnmiyorum.','Suçum ne?','Karar sende kalsın, soyun.'],
  ['İfaden bu gece alınacak. Uzun sürer.','Her şeyi itiraf ederim, tekrar tekrar.','Avukatım gelsin mi?','Uzatma, adres at.']]};
const SANSUR=['Sonra yavaşça ▇▇▇▇▇▇, ben de ▇▇▇ ▇▇▇▇▇▇▇▇!','Gelirsen önce ▇▇▇▇▇, sonra ▇▇▇▇▇▇▇ ve sabaha kadar ▇▇▇▇!','Bir de o ▇▇▇▇▇ yok mu, onu ▇▇▇▇▇▇▇▇ isterim!'];
function gece(k,i=0,iyi=0){const ad=kiz(k),c=S0.tel[k],son=()=>{c.t=Date.now()+120000;save();telTik()},art=n=>{G.adr=Math.min(100,(G.adr||0)+n);adrHud()};
 if(i>2){const t=iyi>2;art(t?100:0);son();if(t)CAM.sh=.4;return say(ad,t?pick(SANSUR):'Hah, tatlısın ama uykum geldi. Yarın devam ederiz.',[[t?'Telefon elimde eridi':'İyi geceler',()=>toast(t?'Adrenalin tavan! Ayşegül Hanım\'ın zilini çalma vakti':'Adrenalin %'+Math.round(G.adr),t?'r':'g')]])}
 const[m,a,b,d]=GECE[k][i];say(ad,m,kar([[a,()=>{art(28);SES.tone(180+i*50,.3,'sine',.14,260+i*60);gece(k,i+1,iyi+1)}],[b,()=>{art(8);gece(k,i+1,iyi)}],[d,()=>{son();give(-4);SES.bad();say(ad,'Hop, böyle kabalaşınca büyü kaçtı. Hadi iyi geceler.',[['Haklısın, ayıp ettim (-4)']])}]]))}
