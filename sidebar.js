(()=>{
 const sidebar=document.getElementById('workspaceSidebar');
 const toggle=document.getElementById('sidebarToggle');
 let collapsedState=false,slide;
 function setCollapsed(collapsed,animate=false){
  collapsedState=collapsed;
  if(slide){slide.cancel();slide=null}
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!animate||reduced||!sidebar.animate){sidebar.hidden=collapsed;sidebar.inert=collapsed}
  else{
   sidebar.hidden=false;sidebar.inert=collapsed;
   slide=sidebar.animate(collapsed?[{transform:'translateX(0)',opacity:1},{transform:'translateX(-100%)',opacity:0}]:[{transform:'translateX(-100%)',opacity:0},{transform:'translateX(0)',opacity:1}],{duration:220,easing:'cubic-bezier(.2,.75,.25,1)'});
   slide.onfinish=()=>{sidebar.hidden=collapsedState;slide=null};
  }
  document.body.classList.toggle('sidebar-collapsed',collapsed);
  toggle.setAttribute('aria-expanded',String(!collapsed));
  toggle.setAttribute('aria-label',collapsed?'Open sidebar':'Close sidebar');
  toggle.title=collapsed?'Open sidebar':'Close sidebar';
 }
 window.toggleSidebar=()=>{
  const collapsed=!collapsedState;
  setCollapsed(collapsed,true);
  try{localStorage.setItem('recapt-sidebar-collapsed',String(collapsed))}catch{}
 };
 try{setCollapsed(localStorage.getItem('recapt-sidebar-collapsed')==='true')}catch{setCollapsed(false)}
})();
