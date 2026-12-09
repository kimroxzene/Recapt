
(()=>{
 const names=['Rica Dimaculangan','Adrian Macatangay','Melissa Panganiban','Patrick Ilagan','Katrina Alonzo','Renz Villanueva','Mica Cabrera','Dennis Malabanan'];
 const reasons=['Family plans changed; requested cancellation.','Work trip was moved to another week.','Unable to travel on the reserved dates.','Changed travel plans due to a family commitment.','Event was rescheduled; room no longer needed.','Requested different dates, releasing the original room.'];
 const ids=new Set(seed.bookings.map(b=>b.id));
 function enrich(data){
  let changed=false;
  for(const [i,b] of data.bookings.entries()){
   if(!ids.has(b.id)||b.recoveryHistory)continue;
   const s=data.slots.find(s=>s.id===b.slot),c=data.customers.find(c=>c.id===b.customer);if(!s||!c)continue;
   const confirmed=new Date(b.at).getTime(),when=hours=>new Date(confirmed-hours*3600000).toISOString();
   const history=[];
   if(s.reason==='Cancellation'){
    s.cancelledBy=s.cancelledBy||names[i%names.length];s.cancellationReason=s.cancellationReason||reasons[i%reasons.length];
    history.push({at:when(3),title:'Room released',detail:s.cancelledBy+' cancelled. '+s.cancellationReason});
   }else history.push({at:when(3),title:'Opening identified',detail:s.provider+' was available for the requested dates.'});
   history.push({at:when(2),title:'Guest followed up',detail:'The earlier inquiry from '+c.name+' matched the room, stay dates and budget. A follow-up invitation was sent.'});
   history.push({at:when(1),title:'Guest accepted',detail:c.name+' replied with interest and confirmed the stay.'});
   history.push({at:b.at,title:'Booking recovered',detail:'Hotel booking requirements were completed and the reservation was confirmed.'});
   b.recoveryHistory=history;b.sampleRecoveryHistory=true;
   b.recoveryReason='Recovered through a follow-up invitation to a matching earlier guest inquiry.';
   changed=true;
  }
  return changed;
 }
 if(enrich(state))save();
 enrich(seed);
})();
