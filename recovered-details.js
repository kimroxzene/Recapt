
const fullBookingDetails=eventDetails;
eventDetails=function(id){
 const s=slot(Number(id)),b=s&&state.bookings.find(b=>b.slot===s.id);
 if(!s||s.status!=='Recovered'||!b)return fullBookingDetails(id);
 const c=customer(b.customer),outreach=state.outreach.find(o=>o.slot===s.id&&o.customer===b.customer&&o.status==='Confirmed');
 const confirmedAt=new Date(b.at).toLocaleString('en-PH',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',timeZone:'Asia/Manila'});
 const source=s.reason==='Cancellation'?'Cancelled reservation':s.reason||'Available capacity';
 const recoveryReason=b.recoveryReason||(outreach?'Follow-up on a matching guest inquiry. Guest confirmed and booking requirements were completed.':'Guest confirmed and booking requirements were completed.');
 const cancelledBy=s.cancelledBy||s.originalGuestName;
 const history=b.recoveryHistory||[];
 const timeline=history.length?`<section class="recovery-history"><h3>Recovery history</h3><ol>${history.map(item=>`<li><time>${new Date(item.at).toLocaleString('en-PH',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZone:'Asia/Manila'})}</time><strong>${esc(item.title)}</strong><p>${esc(item.detail)}</p></li>`).join('')}</ol></section>`:'';


 modal(`<article class="recovered-detail"><div class="recovered-detail-header"><div class="match-detail-person">${portrait(c)}<div><h2>${esc(c.name)}</h2><p>${esc(c.email||'')}</p></div></div><span class="match-message-status interested">Recovered</span></div><dl class="booking-facts"><div><dt>Room</dt><dd>${esc(s.service)}<small>${esc(s.provider)}</small></dd></div><div><dt>Stay dates</dt><dd>${stayLabel(s)}</dd></div><div><dt>Amount</dt><dd>${money(b.value)}</dd></div><div><dt>Confirmed</dt><dd>${confirmedAt}<small>Philippine time</small></dd></div><div><dt>Opening source</dt><dd>${esc(source)}</dd></div>${s.reason==='Cancellation'?`<div><dt>Cancelled by</dt><dd>${cancelledBy?esc(cancelledBy):'Not recorded'}</dd></div>`:''}${s.cancellationReason?'<div><dt>Cancellation reason</dt><dd>'+esc(s.cancellationReason)+'</dd></div>':''}<div><dt>Recovery reason</dt><dd>${esc(recoveryReason)}</dd></div></dl>${timeline}</article>`);
};
