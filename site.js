const $ = s => document.querySelector(s);
const classes = [
 ['B','Manuel otomobil','Debriyaj kontrolü, vites geçişleri ve park manevralarını manuel otomobilde çalış.'],
 ['B Otomatik','Otomatik otomobil','Otomatik vitesli otomobilde hız kontrolü, şerit takibi ve park pratiği yap.'],
 ['A1','Motosiklet','Hafif motosikletle denge, kalkış ve kontrollü frenlemeyi öğren.'],
 ['A2','Manuel motosiklet','Orta güçte motosikletle vites geçişlerini ve viraj tekniğini çalış.'],
 ['A2 Otomatik','Otomatik motosiklet','Otomatik motosikletle düşük hızda denge ve manevra pratiği yap.'],
 ['A','Motosiklet','Yüksek güçlü motosikletle gaz kontrolü ve güvenli frenleme üzerine çalış.']
];
const dialog = $('dialog'), choice = $('#choice');
function showInfo(){
 $('#info').textContent = classes[choice.value]?.[2] || 'Sana uygun sınıfı belirlemek için kursla görüşebilirsin.';
}
function openForm(index){
 choice.value=index;
 showInfo();
 dialog.showModal();
}
choice.add(new Option('Henüz karar vermedim','-1'));
classes.forEach(([name,type],index)=>{
 choice.add(new Option(name+' · '+type,index));
 const card=document.createElement('button');
 card.innerHTML='<i></i><i></i><b>'+name+' Sınıfı</b>'+type;
 if(index>=2) card.className='motor';
 card.onclick=()=>openForm(index);
 $('#cards').append(card);
});
choice.onchange=showInfo;
$('#apply').onclick=()=>openForm(-1);
$('#close').onclick=()=>dialog.close();
$('form').onsubmit=e=>{
 e.preventDefault();
 const [name,time]=Array.from(document.querySelectorAll('input'),x=>x.value.trim());
 const msg=['Merhaba,'+(name?' ben '+name+'.':''),choice.value==='-1'?'Ehliyet sınıfı seçimi ve ön kayıt hakkında bilgi almak istiyorum.':classes[choice.value][0]+' sınıfı için ön kayıt ve ücret bilgisi almak istiyorum.',time?'Uygun olduğum zaman: '+time:''].filter(Boolean).join(' ');
 window.open('https://wa.me/905011001915?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer');
};
const filters=document.querySelectorAll('.filters button');
filters.forEach((button,n)=>button.onclick=()=>{
 filters.forEach(b=>b.setAttribute('aria-pressed',b===button));
 document.querySelectorAll('#cards button').forEach((card,i)=>card.hidden=n===1?i>=2:n===2&&i<2);
});
function menu(open){
 $('nav').classList.toggle('open',open);
 $('#menu').setAttribute('aria-expanded',open);
}
$('#menu').onclick=()=>menu(!$('nav').classList.contains('open'));
$('nav').onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape') menu(false)});
const links=[...document.querySelectorAll('nav a')];
function markSection(){
 let active=links.findLast(a=>$(a.hash).getBoundingClientRect().top<=110);
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)active=links.at(-1);
 links.forEach(a=>a.classList.toggle('active',a===active));
}
addEventListener('scroll',markSection,{passive:true});
markSection();
