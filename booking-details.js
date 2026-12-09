
eventDetails=function(id){
 const s=slot(Number(id));if(!s)return;
 const m=modeConfig(),b=state.bookings.find(x=>x.slot===s.id),c=b&&customer(b.customer),hotel=m.kind==='hotel';
 const status=s.status==='Open'?'Available':s.status;
 const icons={room:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 9h8m-8 4h8m-8 4h5"/>',dates:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 11h18"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',guests:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m3 10v-3a6 6 0 0 0-2-4"/>',amount:'<rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="12" cy="12.5" r="3"/>'};
 const glyph=key=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[key]+'</svg>';
 const row=(label,value,key)=>`<div><dt>${glyph(key)}${label}</dt><dd>${value}</dd></div>`;
 const shortDay=key=>{const d=new Date(key+'T12:00:00Z');return {month:d.toLocaleDateString('en-US',{month:'short',timeZone:'UTC'}),day:d.getUTCDate(),year:d.getUTCFullYear()}};
 const start=shortDay(s.date),end=shortDay(s.checkout||s.date);
 const dates=hotel?(start.month===end.month&&start.year===end.year?start.month+'. '+start.day+'–'+end.day:start.month+'. '+start.day+' – '+end.month+'. '+end.day+(start.year!==end.year?' '+end.year:'')):start.month+'. '+start.day;
 modal(`<article class="booking-profile"><div class="booking-profile-header"><div class="booking-guest">${c?portrait(c):'<span class="booking-no-guest" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></svg></span>'}<div><span class="booking-eyebrow">${c?m.customer:'Booking details'}</span><h2>${c?esc(c.name):'Unassigned '+m.resource.toLowerCase()}</h2>${c?'<p>'+esc(c.email||'')+'</p>':''}</div></div><span class="booking-status ${s.status.toLowerCase()}">${status}</span></div><dl class="booking-facts">${row(m.category,esc(s.service)+'<small>'+esc(s.provider)+'</small>','room')}${row('Dates',dates,'dates')}${hotel?row('Check-in time','3:00 PM','clock')+row('Check-out time','12:00 PM','clock'):row('Time',esc(s.time)+'–'+endTime(s),'clock')}${row('Capacity',s.maxGuests+' '+(m.kind==='dining'?'seats':'guests'),'guests')}${row('Amount',money(s.value),'amount')}</dl><footer class="booking-profile-footer"><button onclick="closeModal()">Close</button>${s.status==='Open'?`<button class="primary" onclick="openRoomMatches(${s.id})">Find matches <span>(${matchList(s).length})</span></button>`:''}</footer></article>`);
};
