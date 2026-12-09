(()=>{
const names={"Deluxe King": "De Luxe Room", "Deluxe Twin": "Premium Room", "Premier Bay View": "One-Bedroom Loft", "Family Room": "Two-Bedroom Loft", "Junior Suite": "Executive Suite"};
const apply=data=>{
 if(!data||data.pontefinoVersion)return;
 for(const x of [...data.slots,...data.customers]){
  x.service=names[x.service]||x.service;
  if(x.note)x.note=x.note.replaceAll('Manila','Batangas City').replaceAll('king room','queen room');
 }
 for(const o of data.outreach)if(o.message)o.message=o.message.replaceAll('Luna Bay Hotel','PonteFino Hotel').replaceAll('Manila','Batangas City');
 data.pontefinoVersion=1;
};
apply(state);
try{const old=JSON.parse(localStorage.getItem('recapt-hotel-v1')||'null');if(old){apply(old);localStorage.setItem('recapt-hotel-v1',JSON.stringify(old))}}catch{}
if(workspacePrefs.business==='PonteFino Hotel'||workspacePrefs.business==='Luna Bay Hotel'){
 workspacePrefs={...workspacePrefs,business:'PonteFino Hotel',businessType:'Hotel',city:'Batangas City',address:'Gov. Antonio Carpio Road, Pastor Village, Gulod Labac',businessPhone:'+63 917 505 4214',businessEmail:'reservations@pontefinohotel.com',businessLogo:"assets/pontefino-logo.svg"};
 try{localStorage.setItem('recapt-workspace-prefs',JSON.stringify(workspacePrefs))}catch{}
}
const catalog=catalogFor;
catalogFor=function(mode){const items=catalog(mode);return mode==='hotel'?items.filter((x,i)=>items.findIndex(y=>y.name===x.name)===i):items};
})();
