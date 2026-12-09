// Hotel fixtures use their own storage key, preserving the earlier wellness demo.

const hotelRoomTypes=[

 {name:'De Luxe Room',rate:4200,guests:2,detail:'Queen bed · 42 m²'},

 {name:'Premium Room',rate:4600,guests:2,detail:'Two single beds · 36 m²'},

 {name:'One-Bedroom Loft',rate:6800,guests:2,detail:'Queen bed · 103 m²'},

 {name:'Two-Bedroom Loft',rate:8200,guests:4,detail:'Queen & two single beds · 138 m²'},

 {name:'Executive Suite',rate:11500,guests:2,detail:'Queen bed · 54 m²'},

 {name:'Executive Suite',rate:9500,guests:3,detail:'Queen bed · 54 m²'}

];

function hotelDatePlus(day,n){const d=new Date(day+'T12:00:00');d.setDate(d.getDate()+Number(n));return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}

function hotelNights(start,end){return Math.round((new Date(end+'T12:00:00Z')-new Date(start+'T12:00:00Z'))/86400000)}

const wellnessEnrich=enrichDemo;

enrichDemo=function(data){wellnessEnrich(data);const oldNames=demoServices.map(s=>s.name);

 for(const [i,s] of data.slots.entries()){const type=Math.max(0,oldNames.indexOf(s.service)),r=hotelRoomTypes[type];s.service=r.name;s.provider=`Room ${s.id<1000?201+i:(type+2)*100+10+s.id%4}`;s.date=s.date;s.checkout=hotelDatePlus(s.date,1);s.nights=1;s.nightly=r.rate;s.value=r.rate;s.maxGuests=r.guests;s.time='15:00';s.duration=60;}

 for(const c of data.customers){const type=Math.max(0,oldNames.indexOf(c.service)),r=hotelRoomTypes[type];c.service=r.name;c.checkout=hotelDatePlus(c.date,1);c.guests=type===3?4:Math.min(r.guests,2);c.budget=r.rate+1000;c.from='00:00';c.to='23:59';c.note=c.id===1?'Asked for a queen room for a Batangas City overnight stay. Waiting for availability.':c.id===2?'Looking for a queen room for two guests. Flexible if a cancellation opens.':`Previously asked about ${r.name.toLowerCase()} availability for ${c.guests} guests. Budget up to ₱${c.budget.toLocaleString('en-PH')} per night.`;}

 const familyStay=data.slots.find(s=>s.status==='Open'&&s.service==='Two-Bedroom Loft');if(familyStay){familyStay.nights=2;familyStay.checkout=hotelDatePlus(familyStay.date,2);familyStay.value=familyStay.nightly*2;data.customers.filter(c=>c.service===familyStay.service&&c.date===familyStay.date).forEach(c=>c.checkout=familyStay.checkout);}
 for(const b of data.bookings)b.value=data.slots.find(s=>s.id===b.slot).value;

 for(const o of data.outreach){const s=data.slots.find(s=>s.id===o.slot),c=data.customers.find(c=>c.id===o.customer);o.message=`Hi ${c.name.split(' ')[0]}, a ${s.service} is available at PonteFino Hotel for ${s.date} to ${s.checkout}, for up to ${s.maxGuests} guests at ₱${s.value.toLocaleString('en-PH')} for the stay. Would you like to request this room? Your reservation is subject to hotel confirmation.`;}

 data.hotelVersion=1;return data;

};

const wellnessMigrate=migrateDemo;migrateDemo=function(existing,expanded){return existing.hotelVersion===1?wellnessMigrate(existing,expanded):structuredClone(expanded)};



function stayLabel(s){return `${date(s.date)} – ${date(s.checkout)} · ${s.nights} ${s.nights===1?'night':'nights'}`}

function roomType(name){return hotelRoomTypes.find(r=>r.name===name)||hotelRoomTypes[0]}

function hotelOverlap(a,b){return a.provider.toLowerCase()===b.provider.toLowerCase()&&a.date<b.checkout&&b.date<a.checkout}

