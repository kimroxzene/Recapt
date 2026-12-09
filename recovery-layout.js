function guestMatchStatus(outreach){return !outreach||outreach.status==='Draft'?'Not invited':outreach.status}

function compactSummaryCards(items){return '<div class="availability-kpis">'+items.map(([label,value,tone])=>`<div class="availability-kpi ${tone}"><span class="availability-kpi-heading">${label}<span class="availability-status-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/></svg></span></span><span class="availability-kpi-value"><strong>${value}</strong></span></div>`).join('')+'</div>'}
let recoveryQuery='',recoveryRoom='all',recoveryDate='';
function filterRecovered(key,value){if(key==='search')recoveryQuery=value;if(key==='room')recoveryRoom=value;if(key==='date')recoveryDate=value;const pos=$('recoverySearch')?.selectionStart;render();if(key==='search'){const input=$('recoverySearch');input.focus({preventScroll:true});if(pos!=null)input.setSelectionRange(pos,pos)}}
businessBookings=function(){
 const records=state.bookings.filter(b=>{const s=slot(b.slot),c=customer(b.customer);return(recoveryRoom==='all'||s.service===recoveryRoom)&&(!recoveryDate||reservationCalendarEvents([s],recoveryDate,activeBusinessMode,'all').length)&&[c.name,c.email,s.service,s.provider].join(' ').toLowerCase().includes(recoveryQuery.toLowerCase())}).sort((a,b)=>b.at.localeCompare(a.at));
 const value=records.reduce((sum,b)=>sum+Number(b.value),0);
 const cards=compactSummaryCards([['Recovered bookings',records.length,'recovered'],['Recovered amount',money(value),'available']]);
 const filters=`<div class="recovery-toolbar"><input id="recoverySearch" type="search" aria-label="Search recovered reservations" placeholder="Search guest or room…" value="${esc(recoveryQuery)}" oninput="filterRecovered('search',this.value)"><select aria-label="Recovered room type" onchange="filterRecovered('room',this.value)"><option value="all">All room types</option>${[...new Set(state.bookings.map(b=>slot(b.slot).service))].map(name=>`<option ${recoveryRoom===name?'selected':''}>${esc(name)}</option>`).join('')}</select><input type="date" aria-label="Filter stay date" title="Stay date" value="${recoveryDate}" onchange="filterRecovered('date',this.value)">${recoveryDate?'<button class="textbtn" onclick="filterRecovered(&apos;date&apos;,&apos;&apos;)">All dates</button>':''}</div>`;
 return cards+`<section class="panel"><div class="panelhead"><div><h2>Recovered reservations</h2><p>${records.length} records</p></div><button onclick="exportReport()">Export CSV</button></div>${filters}${table(['Guest','Room','Stay dates','Amount','Confirmed'],records.map(b=>{const s=slot(b.slot),c=customer(b.customer);return `<tr data-slot-id="${s.id}"><td>${personLine(c)}</td><td><strong>${esc(s.service)}</strong><small>${esc(s.provider)}</small></td><td>${stayLabel(s)}</td><td><strong>${money(b.value)}</strong></td><td>${date(localDateStamp(b.at))}<small>${new Date(b.at).toLocaleTimeString('en-PH',{hour:'numeric',minute:'2-digit',timeZone:'Asia/Manila'})}</small></td></tr>`}))}</section>`;
};
let pendingMatchSlot=null,matchFilterSlot=null;
function openRoomMatches(id){pendingMatchSlot=Number(id);selectedSlot=Number(id);closeModal();go('matches')}
let matchFilterType='all',matchFilterRoom='all',matchFilterDate='',matchFilterStatus='all',matchFilterQuery='';
function filterGuestMatches(key,value){
 if(['type','room','date'].includes(key))matchFilterSlot=null;
 if(key==='type'){matchFilterType=value;matchFilterRoom='all'}
 if(key==='room')matchFilterRoom=value;
 if(key==='date')matchFilterDate=value;
 if(key==='status')matchFilterStatus=value;
 if(key==='search')matchFilterQuery=value;
 const pos=$('matchSearch')?.selectionStart;render();
 if(key==='search'){const input=$('matchSearch');input.focus({preventScroll:true});if(pos!=null)input.setSelectionRange(pos,pos)}
}
hotelMatches=function(){
 const m=modeConfig(),available=openSlots(),types=[...new Set(available.map(s=>s.service))];
 const rooms=[...new Set(available.filter(s=>matchFilterType==='all'||s.service===matchFilterType).map(s=>s.provider))];
 const matchingPairs=available.filter(s=>(matchFilterSlot===null||s.id===matchFilterSlot)&&(matchFilterType==='all'||s.service===matchFilterType)&&(matchFilterRoom==='all'||s.provider===matchFilterRoom)&&(!matchFilterDate||s.date===matchFilterDate)).flatMap(s=>matchList(s).map(({c})=>({s,c,o:state.outreach.find(o=>o.slot===s.id&&o.customer===c.id)}))).filter(({c})=>[c.name,c.email].join(' ').toLowerCase().includes(matchFilterQuery.toLowerCase()));
 const pairs=matchingPairs.filter(({o})=>matchFilterStatus==='all'||guestMatchStatus(o)===matchFilterStatus);
 const statusCards=`<div class="availability-kpis match-status-kpis">${[['Not invited','cancelled'],['Sent','recovered'],['Interested','available'],['Declined','cancelled']].map(([status,tone])=>`<button class="availability-kpi ${tone}" aria-pressed="${matchFilterStatus===status}" onclick="filterGuestMatches('status','${status}')"><span class="availability-kpi-heading">${status}<span class="availability-status-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg></span></span><span class="availability-kpi-value"><strong>${matchingPairs.filter(({o})=>guestMatchStatus(o)===status).length}</strong></span></button>`).join('')}</div>`;
 const toolbar=`<section class="panel match-filter-panel"><div class="match-table-title"><h2>Guest matches</h2><p>${pairs.length} ${pairs.length===1?'record':'records'}</p></div><div class="match-filter-toolbar"><input id="matchSearch" type="search" aria-label="Search matching guests" placeholder="Search guests…" value="${esc(matchFilterQuery)}" oninput="filterGuestMatches('search',this.value)"><select aria-label="Match room type" onchange="filterGuestMatches('type',this.value)"><option value="all">All types</option>${types.map(name=>`<option ${name===matchFilterType?'selected':''}>${esc(name)}</option>`).join('')}</select><select aria-label="Match room" onchange="filterGuestMatches('room',this.value)"><option value="all">All rooms</option>${rooms.map(name=>`<option ${name===matchFilterRoom?'selected':''}>${esc(name)}</option>`).join('')}</select><input type="date" aria-label="Match check-in date" title="Check-in date" value="${matchFilterDate}" onchange="filterGuestMatches('date',this.value)"><select aria-label="Invitation status" onchange="filterGuestMatches('status',this.value)">${['all','Not invited','Sent','Interested','Declined','No response'].map(v=>`<option value="${v}" ${matchFilterStatus===v?'selected':''}>${v==='all'?'All statuses':v}</option>`).join('')}</select></div><div class="match-filter-caption"><button class="textbtn" onclick="matchFilterSlot=null;matchFilterType='all';matchFilterRoom='all';matchFilterDate='';matchFilterStatus='all';matchFilterQuery='';render()">View all</button></div></section>`;
 return statusCards+toolbar+`<section class="match-tile-grid" aria-label="Matching guests">${pairs.map(({s,c,o})=>`<article class="match-tile" role="button" tabindex="0" aria-label="View ${esc(c.name)} match details" onclick="if(!event.target.closest('button,a'))guestMatchDetails(${s.id},${c.id})" onkeydown="if(event.target===this&&(event.key==='Enter'||event.key===' ')){event.preventDefault();guestMatchDetails(${s.id},${c.id})}"><div class="match-tile-person">${personLine(c,c.email)}</div><dl><div><dt>${m.category}</dt><dd>${esc(s.service)}<small>${esc(s.provider)}</small></dd></div><div><dt>Dates</dt><dd>${customerSchedule(c)}</dd></div><div><dt>Budget</dt><dd>${money(c.budget)}${m.kind==='hotel'?'<small class="inline"> / night</small>':''}</dd></div></dl><div class="match-tile-footer"><span class="match-message-status ${guestMatchStatus(o).toLowerCase().replaceAll(' ','-')}">${esc(guestMatchStatus(o))}</span><button class="${!o||o.status==='Draft'?'primary':''}" onclick="event.stopPropagation();${!o||o.status==='Draft'?'openGuestComposer':'guestMatchDetails'}(${s.id},${c.id})">${!o||o.status==='Draft'?'Invite guest':'View details'}</button></div></article>`).join('')||'<div class="panel match-empty"><h2>No matching inquiries</h2><p>Try another room, date or status.</p></div>'}</section>`;


};
const recoveryLayoutRender=render;
let recoveryLayoutLastPage=null;
render=function(){
 if(page==='matches'&&(recoveryLayoutLastPage!=='matches'||pendingMatchSlot!==null)){
  const target=pendingMatchSlot!==null?slot(pendingMatchSlot):null;
  matchFilterSlot=target?.status==='Open'?target.id:null;
  matchFilterType=target?.status==='Open'?target.service:'all';
  matchFilterRoom=target?.status==='Open'?target.provider:'all';
  matchFilterDate=target?.status==='Open'?target.date:'';
  matchFilterStatus='all';matchFilterQuery='';pendingMatchSlot=null;
 }
 recoveryLayoutLastPage=page;recoveryLayoutRender();
};
if(!window.workspaceBooting)render();
function guestMatchDetails(sid,cid){
 const s=slot(Number(sid)),c=customer(Number(cid));if(!s||!c)return;
 const o=state.outreach.find(x=>x.slot===s.id&&x.customer===c.id),status=guestMatchStatus(o),m=modeConfig();
 modal(`<article class="match-detail-profile"><div class="match-detail-person">${portrait(c)}<div><h2>${esc(c.name)}</h2><p>${esc(c.email||'')}</p></div></div><span class="match-message-status ${status.toLowerCase().replaceAll(' ','-')}">${esc(status)}</span><dl class="booking-facts"><div><dt>${m.category}</dt><dd>${esc(s.service)}<small>${esc(s.provider)}</small></dd></div><div><dt>Requested dates</dt><dd>${customerSchedule(c)}</dd></div><div><dt>Available dates</dt><dd>${stayLabel(s)}</dd></div><div><dt>Guests</dt><dd>${c.guests}</dd></div><div><dt>Budget</dt><dd>${money(c.budget)}${m.kind==='hotel'?' / night':''}</dd></div><div><dt>Booking amount</dt><dd>${money(s.value)}</dd></div><div><dt>Contact permission</dt><dd>${c.consent?'Recorded':'Not recorded'}</dd></div>${c.phone?'<div><dt>Phone</dt><dd>'+esc(c.phone)+'</dd></div>':''}${c.note?'<div><dt>Inquiry</dt><dd>'+esc(c.note)+'</dd></div>':''}</dl><div class="match-detail-actions">${o?`<button class="primary" onclick="closeModal();go('outreach')">View outreach</button>`:`<button class="primary" onclick="openGuestComposer(${s.id},${c.id})">Compose invitation</button>`}</div></article>`);
}
