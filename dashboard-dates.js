
let dashboardDateFrom='',dashboardDateTo='',dashboardDatePreset='all';
function dashboardPresetRange(preset,now=new Date()){
 const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Manila',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
 const get=type=>parts.find(p=>p.type===type).value;
 const to=get('year')+'-'+get('month')+'-'+get('day'),start=new Date(to+'T12:00:00Z');
 start.setUTCDate(start.getUTCDate()-(preset==='7'?6:preset==='30'?29:0));
 return {from:start.toISOString().slice(0,10),to};
}
function selectDashboardPreset(preset){
 if(preset==='custom'){
  document.getElementById('dashboardCustomDates').hidden=false;
  document.querySelectorAll('.dashboard-date-presets button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.preset==='custom')));
  document.getElementById('dashboardDateFrom').focus();
  return;
 }
 const range=dashboardPresetRange(preset);
 dashboardDateFrom=range.from;dashboardDateTo=range.to;dashboardDatePreset=preset;render();
}

function applyDashboardDates(){
 const from=document.getElementById('dashboardDateFrom').value,to=document.getElementById('dashboardDateTo').value;
 if(from&&to&&from>to){toast('End date must be on or after the start date.');return}
 dashboardDateFrom=from;dashboardDateTo=to;dashboardDatePreset=from||to?'custom':'all';render();
}
function resetDashboardDates(){dashboardDateFrom='';dashboardDateTo='';dashboardDatePreset='all';render()}
const dateFilteredDashboard=dashboard;
dashboard=function(){
 const toolbar=`<div class="dashboard-datebar"><span>Overview</span><details class="dashboard-date-filter"><summary>${dashboardDateFrom||dashboardDateTo?dashboardDatePreset==='today'?'Today':dashboardDatePreset==='7'?'Last 7 days':dashboardDatePreset==='30'?'Last 30 days':esc((dashboardDateFrom||'Start')+' – '+(dashboardDateTo||'End')):'Filter dates'}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M7 12h10M10 17h4"/></svg></summary><div class="dashboard-date-popover"><strong>Booking dates</strong><nav class="dashboard-date-presets" aria-label="Date presets">${[['today','Today'],['7','Last 7 days'],['30','Last 30 days'],['custom','Custom date range']].map(([value,label])=>`<button type="button" data-preset="${value}" aria-pressed="${dashboardDatePreset===value}" onclick="selectDashboardPreset('${value}')">${label}</button>`).join('')}</nav><section id="dashboardCustomDates" ${dashboardDatePreset==='custom'?'':'hidden'}><label for="dashboardDateFrom">From</label><input id="dashboardDateFrom" type="date" value="${dashboardDateFrom}"><label for="dashboardDateTo">To</label><input id="dashboardDateTo" type="date" value="${dashboardDateTo}"><div><button onclick="resetDashboardDates()">Clear</button><button class="primary" onclick="applyDashboardDates()">Apply</button></div></section><button type="button" class="dashboard-date-clear" onclick="resetDashboardDates()">All dates</button></div></details></div>`;
 if(!dashboardDateFrom&&!dashboardDateTo)return toolbar+dateFilteredDashboard();
 const original=state;
 const slots=original.slots.filter(s=>(!dashboardDateFrom||s.date>=dashboardDateFrom)&&(!dashboardDateTo||s.date<=dashboardDateTo)),ids=new Set(slots.map(s=>s.id));
 try{
 state={...original,slots,bookings:original.bookings.filter(b=>ids.has(b.slot)),outreach:original.outreach.filter(o=>ids.has(o.slot))};
 return toolbar+dateFilteredDashboard();
 }finally{state=original}
};
render();
