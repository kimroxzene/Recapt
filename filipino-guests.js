
(()=>{
 const first=['Angela','Miguel','Patricia','Camille','Daniel','Maria Cristina','Paolo','Janelle','Carlo','Bea','Mark Anthony','Andrea','Joshua','Nicole','Rafael','Kristine','Gabriel','Alyssa','Francis','Mariel','Jessa','Luis Miguel','Trisha','Jerome','Bianca','Christian','Dianne','John Paul','Rochelle','Vincent'];
 const last=['Santos','Reyes','Dela Cruz','Mendoza','Bautista','Garcia','Ramos','Villanueva','Torres','Castillo','Aquino','Navarro','Cruz','Gonzales','Lopez','Flores','Mercado','Perez','Rivera','Santiago','Hernandez','De Leon','Morales','Aguilar','Soriano','Tolentino','Manalo','Valdez','Francisco','Rosales'];
 const fixtures=new Map(seed.customers.map((c,i)=>[c.id,{name:first[i%30]+' '+last[(i%30+Math.floor(i/30)*7)%30],index:i}]));
 const migrate=data=>{
  if(!data?.customers||data.filipinoGuestVersion===1)return;
  const replacements=[];
  for(const c of data.customers){
   const fixture=fixtures.get(c.id);if(!fixture)continue;
   replacements.push([c.name,fixture.name]);
   c.name=fixture.name;
   c.email=fixture.name.toLowerCase().replaceAll(' ','.')+'@gmail.com';
  }
  for(const o of data.outreach||[]){
   const c=data.customers.find(c=>c.id===o.customer);if(!c||typeof o.message!=='string')continue;
   const previous=replacements.find(([old,name])=>name===c.name);
   if(previous)o.message=o.message.replace(previous[0],c.name).replace(new RegExp('^(Hi|Hello) '+previous[0].split(' ')[0]+'(?=[,! ])'),'$1 '+c.name.split(' ')[0]);
  }
  data.filipinoGuestVersion=1;
 };
 migrate(state);migrate(seed);
 try{
  for(const key of ['recapt-hotel-v1','recapt-cafe-v1','recapt-restaurant-v1','recapt-salon-v1','recapt-services-v1']){
   const data=JSON.parse(localStorage.getItem(key)||'null');if(!data)continue;migrate(data);localStorage.setItem(key,JSON.stringify(data));
  }
  if(workspacePrefs.business==='PonteFino Hotel'){workspacePrefs.businessLogo='assets/pontefino-logo.svg';localStorage.setItem('recapt-workspace-prefs',JSON.stringify(workspacePrefs))}
 }catch{}
 if(!window.workspaceBooting)render();
})();
