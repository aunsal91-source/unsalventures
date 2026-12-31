// Arka plan müziği: SoundCloud'un kendi oynatıcısı (dosya kopyalanmaz). Dans ve parti ritmi varken, sekme arkadayken susar.
const MUZ={acik:true,w:null,hazir:false,cal:false,calis:false,ses:28,t:0};try{MUZ.acik=localStorage.getItem('hb_muzik')!='0'}catch(e){}
const MUZ_URL='https://w.soundcloud.com/player/?url='+encodeURIComponent('https://api.soundcloud.com/tracks/305652514')+'&auto_play=true&visual=false&show_artwork=false&show_comments=false&hide_related=true&show_reposts=false&color=%23e8b32c';
function muzikHud(){$('muzB').replaceChildren(...[[true,'Açık'],[false,'Kapalı']].map(([v,t])=>{const b=document.createElement('button');b.textContent=t;b.className=MUZ.acik==v?'a':'';b.onclick=()=>muzikAyar(v);return b}));$('muzF').style.display=MUZ.acik?'':'none'}
function muzikKur(){if(MUZ.f||!MUZ.acik)return;const f=MUZ.f=document.createElement('iframe');f.allow='autoplay; encrypted-media';f.title='SoundCloud: meğer benmişim anakin';f.src=MUZ_URL;$('muzF').append(f);
  const s=document.createElement('script');s.src='https://w.soundcloud.com/player/api.js';s.onerror=()=>{$('muz').style.display='none'};s.onload=()=>{const E=SC.Widget.Events,w=MUZ.w=SC.Widget(f);
    w.bind(E.READY,()=>{MUZ.hazir=true;w.setVolume(MUZ.ses);muzikUy();setTimeout(()=>{if(!MUZ.calis&&!MUZ.cal2&&muzikIster())toast('Müzik için: ayarlardan (sağdaki düğme) oynata bas')},3500)});
    w.bind(E.PLAY,()=>{MUZ.calis=MUZ.cal2=true;MUZ.elle=false;w.setVolume(MUZ.ses);if(!muzikIster())w.pause()});w.bind(E.PAUSE,()=>{MUZ.calis=false;if(muzikIster()&&$('ayar').classList.contains('a')&&performance.now()-MUZ.t>600)MUZ.elle=true});
    w.bind(E.FINISH,()=>{MUZ.calis=false;w.seekTo(0);w.play()})};document.head.append(s)}
const muzikIster=()=>MUZ.acik&&!document.hidden&&SES.beatK===null&&!KOPUK;
function muzikUy(){if(!MUZ.hazir)return;const i=muzikIster();if(i==MUZ.cal)return;MUZ.cal=i;MUZ.t=performance.now();if(i){if(!MUZ.elle)MUZ.w.play()}else MUZ.w.pause()}
function muzikAyar(v){MUZ.acik=v;MUZ.elle=false;try{localStorage.setItem('hb_muzik',v?'1':'0')}catch(e){}muzikHud();v&&!MUZ.f?muzikKur():muzikUy()}
setInterval(muzikUy,400);document.addEventListener('visibilitychange',muzikUy);muzikHud();
