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
 const loadVideo = slider.querySelector('.load-video');
 loadVideo.onclick=()=>{
  paused=true;
  schedule();
  loadVideo.hidden=true;
  reel.hidden=false;
  reel.src=reel.dataset.src;
  reel.focus();
 };
 let paused = false;

 function schedule(){
  clearTimeout(timer);
  const stop = paused || document.hidden;
  document.body.classList.toggle('effects-paused', paused);
  setSnowRunning(!stop);
  playback.textContent = paused ? '▶' : 'Ⅱ';
  playback.setAttribute('aria-label', paused ? 'Slayt ve kar efektlerini başlat' : 'Slayt ve kar efektlerini duraklat');
  if(!paused && !document.hidden) timer = setTimeout(()=>show(current+1), slides[current].contains(reel) ? 12000 : 3000);
 }
 function show(index){
  const next = (index + slides.length) % slides.length;
  if(next !== current && !paused){
   logo.animate([
    {opacity:0,transform:'scale(.9)',easing:'ease-in-out'},
    {opacity:1,transform:'scale(1)',offset:.33},
    {opacity:1,transform:'scale(1.02)',offset:.65,easing:'ease-in-out'},
    {opacity:0,transform:'scale(1.08)'}
   ],{duration:1100});
  }
  if(!slides[next].contains(reel) && !reel.hidden){
   reel.removeAttribute('src');
   reel.hidden=true;
   loadVideo.hidden=false;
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
const setSnowRunning = setupSnow();
setupSlider();

function setupSnow(){
 const snow = document.createElement('div');
 snow.className = 'snow';
 snow.setAttribute('aria-hidden','true');
 document.body.append(snow);
 const flakes=[];
 let width, height, frame, last;
 function resize(){
  width=innerWidth;
  height=innerHeight;
  const count=Math.min(72,Math.max(24,Math.round(width/21)));
  while(flakes.length>count) flakes.pop().el.remove();
  while(flakes.length<count){
   const el=document.createElement('i');
   const depth=Math.random();
   const size=12+depth*12;
   el.style.width=el.style.height=size+'px';
   el.style.opacity=.5+depth*.45;
   snow.append(el);
   flakes.push({el,size,x:Math.random()*width,y:Math.random()*height,
    phase:Math.random()*6.28,speed:32+depth*44,vx:0,vy:0});
  }
  for(const f of flakes){f.x%=width; f.y%=height}
 }
 resize();
 window.addEventListener('resize',resize);
 function scatter(x,y){
  if(!frame) return;
  for(const f of flakes){
   const dx=f.x-x, dy=f.y-y;
   const distance=Math.hypot(dx,dy);
   if(distance>=120) continue;
   const force=380*(1-distance/120);
   f.vx=force*dx/(distance||1);
   f.vy=force*dy/(distance||1)-90;
  }
 }
 for(const type of ['pointerdown','pointermove']){
  window.addEventListener(type,e=>scatter(e.clientX,e.clientY),{passive:true});
 }
 // Native scrolling can cancel pointer events on touchscreens.
 window.addEventListener('touchmove',e=>{
  for(const t of e.touches) scatter(t.clientX,t.clientY);
 },{passive:true});
 function draw(now){
  const dt=Math.min((now-last)/1000,.05);
  last=now;
  const decay=Math.exp(-4*dt);
  for(const f of flakes){
   f.vx*=decay;
   f.vy*=decay;
   f.x+=(Math.sin(now*.001+f.phase)*17+f.vx)*dt;
   f.y+=(f.speed+f.vy)*dt;
   if(f.y>height+24){f.y=-24; f.x=Math.random()*width}
   if(f.x < -24) f.x=width+24;
   if(f.x > width+24) f.x=-24;
   const angle=f.phase+now*.00045;
   f.el.style.transform=`translate3d(${f.x-f.size/2}px,${f.y-f.size/2}px,0) rotate(${angle}rad)`;
  }
  frame=requestAnimationFrame(draw);
 }
 return running=>{
  if(!running){
   cancelAnimationFrame(frame);
   frame=null;
  }else if(!frame){
   last=performance.now();
   frame=requestAnimationFrame(draw);
  }
 };
}
