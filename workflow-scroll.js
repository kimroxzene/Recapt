
(()=>{
 const steps=[...document.querySelectorAll('.process-step')],reduce=matchMedia('(prefers-reduced-motion: reduce)');
 if(!steps.length)return;
 steps.forEach((s,i)=>{s.classList.remove('reveal','step-seen');s.querySelector('.step-icon').textContent=i+1});
 let frame=0,start=null,lastScroll=scrollY;
 function update(){
  frame=0;
  const y=scrollY,first=steps[0].getBoundingClientRect();
  if(start===null&&first.top<innerHeight*.82){
   start=y;
   steps[0].classList.add('step-seen');
  }
  if(start!==null){
   // Each further step needs deliberate scroll progress after the first reveal.
   const reached=Math.min(steps.length-1,Math.floor(Math.max(0,y-start)/120));
   steps.forEach((s,i)=>{if(i<=reached)s.classList.add('step-seen')});
   if(y<start-100){start=null;steps.forEach(s=>s.classList.remove('step-seen'))}
  }
  lastScroll=y;
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update)}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
 update();
})();
