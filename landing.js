(()=>{
 const appRoutes=['dashboard','calendar','slots','customers','matches','outreach','composer','bookings','analytics','plans','guide'];
 const routeToApp=()=>{if(appRoutes.includes(location.hash.slice(1)))location.replace('app.html'+location.hash)};
 window.addEventListener('hashchange',routeToApp);routeToApp();
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');let observer;
 function revealSections(){
  observer?.disconnect();
  if(reduced.matches||!('IntersectionObserver' in window)){document.documentElement.classList.remove('scroll-motion');return}
  document.documentElement.classList.add('scroll-motion');
  observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
 }
 revealSections();reduced.addEventListener('change',revealSections);
 const menu=document.getElementById('siteMenu'),header=document.getElementById('siteHeader');
 menu.addEventListener('click',()=>{const open=header.classList.toggle('mobile-open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
 document.querySelectorAll('#mobileLinks a').forEach(a=>a.addEventListener('click',()=>{header.classList.remove('mobile-open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}));
 document.querySelectorAll('[data-plan]').forEach(link=>link.addEventListener('click',()=>{try{localStorage.setItem('recapt-demo-plan',link.dataset.plan)}catch{}}));
})();
(() => {
 const details={free:{title:'Free Plan',items:['₱0 per month','No subscription fee','No time limit','Basic revenue recovery features','Limited customer inquiry records','Basic recovery tracking','Basic dashboard and recovery monitoring','Suitable for businesses with basic revenue recovery needs']},premium:{title:'Premium Plan',items:['₱499 per month per business','Access while subscription is active','All Free Plan features and advanced tools','Expanded customer inquiry records','Detailed recovery and outreach tracking','Advanced dashboard and analytics','Booking calendar and exportable reports','Planned: multiple locations, team permissions and messaging integrations','Suitable for businesses needing comprehensive revenue recovery tools']}};
 const dialog=document.createElement('dialog');dialog.className='plan-info-dialog';document.body.append(dialog);
 document.querySelectorAll('[data-plan-info]').forEach(button=>button.addEventListener('click',()=>{const plan=details[button.dataset.planInfo];dialog.innerHTML='<button type="button" class="plan-info-close" aria-label="Close plan details">×</button><h2>'+plan.title+'</h2><ul>'+plan.items.map(item=>'<li><span aria-hidden="true">✓</span>'+item+'</li>').join('')+'</ul>';dialog.querySelector('button').addEventListener('click',()=>dialog.close());dialog.showModal();}));
 dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
})();
