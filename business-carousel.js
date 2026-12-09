
(()=>{
 const root=document.querySelector('.business-showcase'),slides=[...root.querySelectorAll('.business-slide')],tabs=[...root.querySelectorAll('[data-business-slide]')],reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let active=0,timer;
 function show(i){const previous=active;root.style.setProperty('--slide-direction',i<previous?'1':'-1');slides.forEach((s,n)=>s.classList.toggle('leaving',n===previous&&i!==previous));active=(i+slides.length)%slides.length;slides.forEach((s,n)=>{s.classList.toggle('current',n===active);s.inert=n!==active;s.setAttribute('aria-hidden',String(n!==active))});tabs.forEach((t,n)=>t.setAttribute('aria-pressed',String(n===active)))}
 function schedule(){clearInterval(timer);if(!document.hidden&&!reduce.matches)timer=setInterval(()=>show(active+1),4000)}
 root.querySelector('.carousel-prev').addEventListener('click',()=>{show(active-1);schedule()});
 root.querySelector('.carousel-next').addEventListener('click',()=>{show(active+1);schedule()});
 root.querySelector('.business-carousel').addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(active+(e.key==='ArrowRight'?1:-1));schedule()}});
 document.addEventListener('visibilitychange',schedule);reduce.addEventListener('change',schedule);
 show(0);schedule();
})();