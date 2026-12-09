
(()=>{
 const update=records=>{for(const c of records||[])if(typeof c.email==='string')c.email=c.email.replace(/@example\.com$/i,'@gmail.com')};
 update(state.customers);update(seed.customers);
 if(typeof workspacePrefs.email==='string')workspacePrefs.email=workspacePrefs.email.replace(/@example\.com$/i,'@gmail.com');
 if(typeof workspacePrefs.businessEmail==='string')workspacePrefs.businessEmail=workspacePrefs.businessEmail.replace(/@example\.com$/i,'@gmail.com');
 try{
  for(const key of ['recapt-hotel-v1','recapt-cafe-v1','recapt-restaurant-v1','recapt-salon-v1','recapt-services-v1']){
   const data=JSON.parse(localStorage.getItem(key)||'null');if(!data)continue;update(data.customers);localStorage.setItem(key,JSON.stringify(data));
  }
  localStorage.setItem('recapt-workspace-prefs',JSON.stringify(workspacePrefs));
 }catch{}
 if(!window.workspaceBooting)render();
})();
