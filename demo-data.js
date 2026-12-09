// Fictional, deterministic pitching dataset. No customer data is imported.
const demoServices=[
 {name:'Deep tissue massage',value:120,duration:60,provider:'Sarah Chen'},
 {name:'Signature facial',value:95,duration:60,provider:'Emma Wilson'},
 {name:'Sports recovery massage',value:145,duration:75,provider:'Marcus Teo'},
 {name:'Hydrating facial',value:135,duration:60,provider:'Priya Shah'},
 {name:'Aromatherapy massage',value:110,duration:60,provider:'Nadia Rahman'},
 {name:'Express facial',value:65,duration:30,provider:'Emma Wilson'}
];
function enrichDemo(data){
 const first=['Chloe','Lucas','Isabelle','Noah','Grace','Benjamin','Hannah','Ryan','Maya','Adam','Charlotte','Aaron','Zoe','Nathan','Lily','Isaac','Aria','Adrian','Clara','Julian','Ava','Leon','Natalie','Darren','Serena','Elliot','Jasmine','Caleb','Rachel','Sean','Tessa','Evan','Vanessa','Joel','Megan','Oliver','Alyssa','Gabriel','Leah','Nicholas','Nicole','Dylan','Victoria','Joshua','Audrey','Samuel','Elena','Zachary','Michelle','Ian','Sabrina','Theo','Valerie','Keith','Andrea','Timothy','Melissa','Felix','Celine','Louis','Daphne','Vincent','Rebecca','Jordan'];
 const last=['Tan','Lim','Wong','Lee','Chua','Ng','Koh','Goh','Ong','Low','Shah','Teo','Yeo','Chan','Ho','Rahman'];
 let sequence=0;
 const stamp=(d,t='09:00')=>new Date(d+'T'+t+':00+08:00').toISOString();
 const daysBefore=(date,n)=>{let d=new Date(date+'T12:00:00');d.setDate(d.getDate()-n);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
 function add(date,index,status){
  const id=1000+sequence++,svc=demoServices[index%demoServices.length],name=first[(id-1000)%first.length]+' '+last[(id*7)%last.length];
  const minutes=t=>Number(t.slice(0,2))*60+Number(t.slice(3));
  const times=['09:00','10:30','12:00','13:30','15:00','16:30'];
  const preferred=index%5;
  const time=[...times.slice(preferred),...times.slice(0,preferred)].find(t=>!data.slots.some(s=>s.date===date&&s.provider===svc.provider&&minutes(t)<minutes(s.time)+s.duration&&minutes(t)+svc.duration>minutes(s.time)));
  if(!time)throw new Error('Demo provider has no free appointment time');
  const s={id,service:svc.name,date,time,duration:svc.duration,value:svc.value,provider:svc.provider,reason:index%3===0?'Unbooked capacity':'Cancellation',status};
  // Stagger appointments for the same specialist: each generated day uses distinct services.
  const c={id,name,email:name.toLowerCase().replace(' ','.')+id+'@gmail.com',service:svc.name,date,from:'08:30',to:'18:00',consent:true,note:['Asked for a cancellation opening.','Requested this service after a previous visit.','Flexible on time; prefers this date.','Asked to be contacted if an earlier slot opens.'][id%4],inquiredAt:status==='Open'?`2026-11-${20+id%3}`:daysBefore(date,2+id%5)};
  data.slots.push(s);data.customers.push(c);
  if(status==='Recovered'){
   data.outreach.push({id,slot:id,customer:id,status:'Confirmed',channel:['Email','WhatsApp','SMS'][id%3],message:`Hi ${name.split(' ')[0]}, a ${svc.name.toLowerCase()} appointment is available on ${date} at ${time}. Please reply if you would like to book.`,at:stamp(daysBefore(date,1),'16:00')});
   data.bookings.push({id,slot:id,customer:id,value:s.value,at:stamp(date,'08:00')});
  }else if(status==='Open'&&id%5!==0){
   const stage=['Draft','Sent','Interested','Declined'][id%4];
   data.outreach.push({id,slot:id,customer:id,status:stage,channel:['Email','WhatsApp','SMS'][id%3],message:`Hi ${name.split(' ')[0]}, we have a ${svc.name.toLowerCase()} opening on ${date} at ${time} (${svc.value} SGD). Would you like to book?`,at:stamp('2026-11-23','09:00')});
  }else if(status==='Unfilled'){
   data.outreach.push({id,slot:id,customer:id,status:id%2?'Declined':'No response',channel:id%2?'Email':'SMS',message:'An appointment matching your inquiry is available.',at:stamp(daysBefore(date,1),'15:00')});
  }
 }
 // Recovery history: varied daily volume, value, services and unsuccessful attempts.
 for(let day=1;day<=23;day++){
  const date=`2026-11-${String(day).padStart(2,'0')}`,count=[2,3,2,4,3,1,2][(day-1)%7];
  for(let j=0;j<count;j++)add(date,(day+j)%6,((day*3+j)%7===0)?'Unfilled':'Recovered');
 }
 // Upcoming capacity: all remains open until the confirmation workflow completes.
 for(let day=24;day<=35;day++){
  const date=day<=30?`2026-11-${day}`:`2026-12-${String(day-30).padStart(2,'0')}`;
  for(let j=0;j<(day%3===0?3:2);j++)add(date,(day+j+1)%6,'Open');
 }
 data.demoVersion=2;return data;
}
function migrateDemo(existing,expanded){
 if(existing.demoVersion===2)return existing;
 // Merge new fixture IDs only. Preserve existing user records and original demo actions.
 for(const key of ['slots','customers','outreach','bookings']){
  const ids=new Set(existing[key].map(row=>row.id));
  for(const row of expanded[key])if(row.id>=1000&&row.id<10000&&!ids.has(row.id))existing[key].push(structuredClone(row));
 }
 existing.demoVersion=2;return existing;
}
