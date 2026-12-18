const $ = s => document.querySelector(s);
const cards = [...document.querySelectorAll('#cards button')];
const classes = cards.map(card => [
 card.querySelector('b').textContent.replace(' Sınıfı',''),
 card.lastChild.textContent, card.dataset.info
]);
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
 cards[index].onclick=()=>openForm(index);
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

function setupSlider(){
 const slider = $('.slider');
 const slides = [...slider.querySelectorAll('.hero')];
 const dots = [...slider.querySelectorAll('.slide-controls button:not(.playback)')];
 const playback = slider.querySelector('.playback');
 let current = 0, timer, start;
 const logo = slider.querySelector('.slide-logo');
 const reel = slider.querySelector('.reel iframe');
 function pauseForVideo(){
  if(document.activeElement === reel){paused=true; schedule()}
 }
 reel.addEventListener('focus',pauseForVideo);
 window.addEventListener('blur',()=>setTimeout(pauseForVideo,0));
 const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
 let paused = reducedMotion.matches;

 function schedule(){
  clearTimeout(timer);
  playback.textContent = paused ? '▶' : 'Ⅱ';
  playback.setAttribute('aria-label', paused ? 'Geçişleri başlat' : 'Geçişleri duraklat');
  if(!paused && !document.hidden) timer = setTimeout(()=>show(current+1), slides[current].contains(reel) ? 12000 : 3000);
 }
 function show(index){
  const next = (index + slides.length) % slides.length;
  if(next !== current && !reducedMotion.matches){
   logo.animate([
    {opacity:0,transform:'scale(.9)',easing:'ease-in-out'},
    {opacity:1,transform:'scale(1)',offset:.33},
    {opacity:1,transform:'scale(1.02)',offset:.65,easing:'ease-in-out'},
    {opacity:0,transform:'scale(1.08)'}
   ],{duration:1100});
  }
  if(slides[next].contains(reel)){
   if(!reel.hasAttribute('src')) reel.src = reel.dataset.src;
  }else if(reel.hasAttribute('src')){
   reel.removeAttribute('src');
  }
  current = next;
  slides.forEach((slide,i)=>{
   slide.inert = i !== current;
   slide.classList.toggle('active',i === current);
   dots[i].setAttribute('aria-current',String(i === current));
  });
  schedule();
 }
 dots.forEach((dot,i)=>dot.onclick=()=>show(i));
 playback.onclick=()=>{paused=!paused; schedule()};
 slider.addEventListener('focusin',event=>{
  if(event.target.closest('.hero')){paused=true; schedule()}
 });
 slider.addEventListener('touchstart',event=>{
  start = event.touches.length===1 ? event.touches[0] : null;
 },{passive:true});
 slider.addEventListener('touchend',event=>{
  if(!start) return;
  const end = event.changedTouches[0], dx = end.clientX-start.clientX;
  if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(end.clientY-start.clientY)) show(current+(dx<0?1:-1));
  start=null;
 });
 document.addEventListener('visibilitychange',schedule);
 schedule();
}
setupSlider();

function setupSnow(){
 const snow = document.createElement('div');
 snow.className = 'snow';
 snow.setAttribute('aria-hidden','true');
 const count = Math.min(90, Math.max(30, Math.round(innerWidth / 17)));
 for(let i=0; i<count; i++){
  const flake = document.createElement('span');
  const depth = Math.random();
  const duration = 21 - depth * 11 + Math.random() * 4;
  flake.style.left = Math.random() * 100 + '%';
  flake.style.width = 2 + depth * 4 + 'px';
  flake.style.opacity = .35 + depth * .55;
  flake.style.setProperty('--drift', (Math.random() - .5) * 110 + 'px');
  flake.style.animationDuration = duration + 's';
  flake.style.animationDelay = -Math.random() * duration + 's';
  snow.append(flake);
 }
 document.body.append(snow);
}
setupSnow();
