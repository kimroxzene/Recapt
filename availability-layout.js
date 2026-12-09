const availabilityRoomPhotos={
 'De Luxe Room':'assets/pontefino-room.jpg',
 'Premium Room':'assets/pontefino-premium.jpg',
 'Executive Suite':'assets/pontefino-executive.jpg',
 'One-Bedroom Loft':'assets/pontefino-one-bedroom.jpg',
 'Two-Bedroom Loft':'assets/pontefino-two-bedroom.jpg'
};
const availabilityPhotoRows=slotRows;
slotRows=function(records){
 const rows=availabilityPhotoRows(records);
 if(modeConfig().kind!=='hotel')return rows;
 return rows.map((html,i)=>{
  const s=records[i],photo=availabilityRoomPhotos[s.service];
  if(!photo)return html;
  return html.replace('<td>','<td><div class="availability-room-identity"><img class="availability-room-photo" src="'+photo+'" alt="'+esc(s.service)+' at PonteFino Hotel" loading="lazy" width="72" height="56"><div>').replace('</td>','</div></div></td>');
 });
};
function resetAvailabilityFilters(){slotView='All';serviceView='All services';render()}

slotWorkspace=function(){
 const m=modeConfig(),shown=state.slots.filter(s=>(slotView==='All'||(slotView==='Cancelled'?s.reason==='Cancellation'&&s.status==='Open':s.status===slotView))&&(serviceView==='All services'||s.service===serviceView));
 const filters=`<div class="availability-filters"><select aria-label="Filter availability status" onchange="setSlotView(this.value)">${[['All','All records',state.slots.length],['Open','Available',openSlots().length],['Cancelled','From cancellations',state.slots.filter(s=>s.reason==='Cancellation'&&s.status==='Open').length],['Recovered','Recovered',state.bookings.length],['Unfilled','Unfilled',state.slots.filter(s=>s.status==='Unfilled').length]].map(([v,label,count])=>`<option value="${v}" ${slotView===v?'selected':''}>${label}</option>`).join('')}</select><select aria-label="Filter by ${m.category.toLowerCase()}" onchange="setServiceView(this.value)">${categoryOptions(serviceView,true)}</select></div>`;
 const statusCards=`<div class="availability-kpis" aria-label="Availability summary">${[
 ['Open','Available',openSlots().length,'available'],
 ['Cancelled','Cancelled',state.slots.filter(s=>s.reason==='Cancellation'&&s.status==='Open').length,'cancelled'],
 ['Recovered','Recovered',state.slots.filter(s=>s.status==='Recovered').length,'recovered'],
 ['Unfilled','Unfilled',state.slots.filter(s=>s.status==='Unfilled').length,'unfilled']
 ].map(([value,label,count,tone])=>`<button class="availability-kpi ${tone}" aria-pressed="${slotView===value}" onclick="setSlotView('${value}')"><span class="availability-kpi-heading">${label}<span class="availability-status-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${tone==='available'?'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4m8-4v4M4 10h16m-8 3v4m-2-2h4"/>':tone==='cancelled'?'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4m8-4v4M4 10h16m5 3 4 4m0-4-4 4"/>':tone==='recovered'?'<circle cx="12" cy="12" r="8"/><path d="m8 12 3 3 5-6"/>':'<circle cx="12" cy="12" r="8"/><path d="M12 8v5m0 3h.01"/>'}</svg></span></span><span class="availability-kpi-value"><strong>${count}</strong><svg class="availability-kpi-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></span></button>`).join('')}</div>`;
 const addButton=`<button class="primary availability-add" onclick="slotForm()">+ Add ${m.kind==='hotel'?'room':m.kind==='dining'?'table':'appointment'}</button>`;
 return statusCards+panel(m.kind==='hotel'?'Room availability':m.kind==='dining'?'Table availability':'Appointment availability',`${shown.length} records`,table([m.category+' / '+m.resource.toLowerCase(),m.kind==='hotel'?'Stay dates':'Date & time',m.valueLabel,'Status','Next step'],slotRows(shown)),`<div class="availability-header-actions">${filters}${addButton}</div>`);
};
let availabilityLastPage=null,availabilityLastMode=null;
const availabilityRender=render;
render=function(){
 if(page==='slots'&&(availabilityLastPage!=='slots'||availabilityLastMode!==activeBusinessMode)){slotView='All';serviceView='All services'}
 availabilityLastPage=page;availabilityLastMode=activeBusinessMode;
 availabilityRender();
};
if(!window.workspaceBooting)render();