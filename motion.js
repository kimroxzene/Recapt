// One small motion layer; business actions continue to run synchronously.
(()=>{
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const content=document.getElementById('content');
 let lastState=null,entranceTimer;
 const running=new Set(),ease='cubic-bezier(.2,.75,.25,1)';
 const snapshot=()=>({page,period:reportDays,slot:selectedSlot,filter:calendarFilter,month:`${calendarYear}-${calendarMonth}`,day:calendarDay});
 function animate(el,frames,options={}){
  if(!el||reduced.matches||!el.animate)return;
  const animation=el.animate(frames,{duration:320,easing:ease,...options});
  running.add(animation);animation.finished.catch(()=>{}).finally(()=>running.delete(animation));
 }
 function stop(){running.forEach(a=>a.cancel());running.clear()}
 function fade(el,delay=0){animate(el,[{opacity:.35,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:300,delay})}
 function loadCharts(root=content){
  if(!root)return;
  root.querySelectorAll('.chart-svg').forEach(svg=>{
   const line=svg.querySelector('polyline'),area=svg.querySelector('path[fill^="url"]');
   if(line)animate(line,[{opacity:.8},{opacity:1}],{duration:320});
   if(area)animate(area,[{opacity:.8},{opacity:1}],{duration:620,delay:100,fill:'backwards'});
   const points=svg.querySelectorAll('circle');
   points.forEach((point,i)=>animate(point,[{opacity:.8},{opacity:1}],{duration:180,delay:80+i/Math.max(points.length-1,1)*600,fill:'backwards'}));
  });
  root.querySelectorAll('.donut-layout').forEach(el=>{
   animate(el.querySelector('.donut'),[{opacity:.85,transform:'scale(.98)'},{opacity:1,transform:'scale(1)'}],{duration:350,delay:0,fill:'backwards'});
   fade(el.querySelector('.donut-legend'),120);
  });
  root.querySelectorAll('.activity-stack').forEach((el,i)=>{
   el.style.transformOrigin='bottom';animate(el,[{opacity:.1,transform:'scaleY(.35)'},{opacity:1,transform:'scaleY(1)'}],{duration:520,delay:i*11,fill:'backwards'});
  });
  root.querySelectorAll('.track i').forEach((el,i)=>{
   el.style.transformOrigin='left';animate(el,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:550,delay:i*55,fill:'backwards'});
  });
 }
 function decorate(previous){
  const current=snapshot(),changedPage=!previous||previous.page!==current.page;
  content.querySelectorAll('.activity-day').forEach((column,i)=>column.style.setProperty('--column',i));
  stop();clearTimeout(entranceTimer);content.classList.remove('motion-enter');
  if(!reduced.matches){
   if(changedPage){void content.offsetWidth;content.classList.add('motion-enter');entranceTimer=setTimeout(()=>content.classList.remove('motion-enter'),1000)}
   if(changedPage||document.readyState==='loading')loadCharts();
   else if(current.period!==previous.period)loadCharts(content.querySelector('.chart-figure'));
   else if(current.month!==previous.month)loadCharts(content.querySelector('.activity-wrap'));
   if(!changedPage&&current.period!==previous.period)content.querySelectorAll('.chart-figure').forEach(el=>fade(el));
   if(current.page==='calendar'&&(!previous||current.filter!==previous.filter||current.month!==previous.month)){
    fade(content.querySelector('.month-grid'));content.querySelectorAll('.cal-event').forEach((el,i)=>fade(el,Math.min(i*8,180)));
   }
   if(current.page==='calendar'&&(!previous||current.day!==previous.day||current.filter!==previous.filter))content.querySelectorAll('.calendar-side .day-agenda').forEach(el=>fade(el));
   if(current.page==='matches'&&(changedPage||current.slot!==previous.slot))content.querySelectorAll('.cards .card,.cards .empty').forEach((el,i)=>fade(el,i*45));
  }
  lastState=current;
 }
 const renderView=render;
 render=function(){
  const previous=lastState,active=document.activeElement;
  const focus=content.contains(active)&&active.tagName==='SELECT'?{id:active.id,label:active.getAttribute('aria-label')}:null;
  renderView();decorate(previous);
  if(focus){const replacement=focus.id?document.getElementById(focus.id):[...content.querySelectorAll('select')].find(el=>el.getAttribute('aria-label')===focus.label);replacement?.focus({preventScroll:true})}
 };
 document.addEventListener('pointerdown',event=>{
  if(reduced.matches||event.button!==0)return;
  const button=event.target.closest('button');
  if(!button||button.disabled||button.matches('.activity-day,.cal-event,.mini-days button'))return;
  button.querySelectorAll('.click-wave').forEach(w=>w.remove());
  const bounds=button.getBoundingClientRect(),size=Math.hypot(bounds.width,bounds.height)*2,wave=document.createElement('span');
  wave.className='click-wave';wave.setAttribute('aria-hidden','true');
  wave.style.setProperty('--wave-size',`${size}px`);
  wave.style.setProperty('--wave-x',`${event.clientX-bounds.left}px`);
  wave.style.setProperty('--wave-y',`${event.clientY-bounds.top}px`);
  button.append(wave);
  wave.addEventListener('animationend',()=>wave.remove(),{once:true});
  setTimeout(()=>wave.remove(),600);
 });
 reduced.addEventListener('change',()=>{if(reduced.matches){stop();content.classList.remove('motion-enter');document.querySelectorAll('.click-wave').forEach(w=>w.remove())}});
 decorate(null);
})();
