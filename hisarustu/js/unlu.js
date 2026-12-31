// Hisar Unlu Mamulleri: ekmek alınır, koparıla koparıla yenir, can kazandırır
const CAN_UST=10;let _ekmek;
function ekmekMesh(){_ekmek||=merge([[S,'#c98a42',0,.03,0,.062,.19,.055],[S,'#e2b06a',0,.03,.026,.03,.15,.034],...[-.07,0,.07].map(y=>[B,'#f0d5a0',0,.035+y,.056,.05,.012,.012,0,0,.5])]);const m=new THREE.Mesh(_ekmek,bodyMat);m.rotation.x=1.2;m.position.set(0,-.02,.05);return m}
function ekmekYe(n){agzaAt(ekmekMesh(),'#e8c890',()=>{S0.can=Math.min(CAN_UST,(S0.can||0)+n);canHud();save();SES.coin();toast('Ekmek bitti, köşesi de gitti: +'+n+' can. Toplam '+S0.can,'g')})}
function unluMenu(){if((S0.can||0)>=CAN_UST)return say('Fırıncı','Maşallah '+S0.can+' canın var, turp gibisin. Ekmeği ihtiyacı olana bırak.',[['Hayırlı işler']]);menu('Hisar Unlu Mamulleri','Ekmek yeni çıktı, elini yakmasın.',[['Sıcak ekmek, +1 can',15,()=>ekmekYe(1)]])}
EKV.unlu=['Sıcak ekmek al',()=>unluMenu()];
