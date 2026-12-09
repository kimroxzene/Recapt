
(()=>{
 const key='recapt-guest-identities-v1';
 let identities={};
 try{identities=JSON.parse(localStorage.getItem(key)||'{}')}catch{}
 const maleNames=new Set(['Miguel','Daniel','Paolo','Carlo','Mark','Joshua','Rafael','Gabriel','Francis','Luis','Jerome','Christian','John','Vincent']);
 const seeded=new Map(seed.customers.map((c,i)=>[String(c.id),i]));
 function synchronize(records){
  let changed=false;
  for(const c of records||[]){
   const id=String(c.id);if(!seeded.has(id))continue;
   if(!identities[id]){
    const cells=maleNames.has(c.name.split(' ')[0])?[1,4,6,8,10,12,14]:[0,2,3,5,7,9,11,13,15];
    identities[id]={name:c.name,email:c.email,portraitCell:Number.isInteger(c.portraitCell)?c.portraitCell:cells[seeded.get(id)%cells.length]};
    changed=true;
   }
   const identity=identities[id];
   if(c.name!==identity.name||c.email!==identity.email||c.portraitCell!==identity.portraitCell)changed=true;
   Object.assign(c,identity);
  }
  return changed;
 }
 synchronize(state.customers);synchronize(seed.customers);
 try{
  for(const storageKey of ['recapt-hotel-v1','recapt-cafe-v1','recapt-restaurant-v1','recapt-salon-v1','recapt-services-v1']){
   const data=JSON.parse(localStorage.getItem(storageKey)||'null');
   if(data&&synchronize(data.customers))localStorage.setItem(storageKey,JSON.stringify(data));
  }
  localStorage.setItem(key,JSON.stringify(identities));save();
 }catch{}
 portrait=function(c){
  if(!c)return circleAvatar('Guest',null,'customer-photo');
  if(safePhoto(c.photo))return circleAvatar(c.name,c.photo,'customer-photo');
  const cell=c.portraitCell??identities[String(c.id)]?.portraitCell;
  if(!Number.isInteger(cell)||c.photo===null)return circleAvatar(c.name,null,'customer-photo');
  return `<span class="customer-photo" data-guest-id="${esc(String(c.id))}" data-portrait-cell="${cell}" role="img" aria-label="Sample portrait for ${esc(c.name)}" style="--portrait-x:${cell%4*100/3}%;--portrait-y:${Math.floor(cell/4)*100/3}%"></span>`;
 };
 const identityRender=render;
 render=function(){synchronize(state.customers);identityRender()};
 if(!window.workspaceBooting)render();
})();
