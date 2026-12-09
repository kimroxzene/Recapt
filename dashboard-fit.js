function dashboardKpiTrend(current,previous,unit='percent'){
 const change=unit==='points'?current-previous:previous?(current-previous)/Math.abs(previous)*100:null;
 if(change===null)return '<span class="kpi-trend neutral">No prior data</span>';
 const direction=change>0?'up':change<0?'down':'neutral',arrow=change>0?'↑':change<0?'↓':'—';
 return `<span class="kpi-trend ${direction}">${arrow} ${Math.abs(change).toFixed(1)}${unit==='points'?' pp':'%'}</span>`;
}
metrics=function(){
 const m=modeConfig(),days=reportData(),end=days.at(-1).key,n=Number(reportDays)||7;
 const shift=(key,offset)=>{const d=new Date(key+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+offset);return d.toISOString().slice(0,10)};
 const start=shift(end,1-n),priorStart=shift(start,-n);
 const inPeriod=(key,a,b)=>key>=a&&key<b;
 const confirmed=new Set(state.bookings.map(b=>b.slot));
 const periodValue=(a,b)=>state.bookings.filter(x=>inPeriod(localDateStamp(x.at),a,b)).reduce((sum,x)=>sum+Number(x.value),0);
 const periodRate=(a,b)=>{const slots=state.slots.filter(x=>inPeriod(x.date,a,b));return slots.length?slots.filter(x=>confirmed.has(x.id)).length/slots.length*100:null};
 const currentRate=periodRate(start,shift(end,1)),priorRate=periodRate(priorStart,start);
 const valueTrend=dashboardKpiTrend(periodValue(start,shift(end,1)),periodValue(priorStart,start));
 const rateTrend=currentRate===null||priorRate===null?'<span class="kpi-trend neutral">No prior data</span>':dashboardKpiTrend(currentRate,priorRate,'points');
 const total=state.slots.length,rate=total?Math.round(state.bookings.length/total*100):0;
 return '<div class="stats">'+[
 ['Recovered value',money(revenue()),`${valueTrend}<span class="kpi-comparison">vs prior ${n}d</span>`,'revenue',`Confirmed value in the last ${n} days versus the preceding ${n} days; headline is total recovered value.`],
 ['Recovered bookings',state.bookings.length,'','bookings','Confirmed recoveries'],
 [m.kind==='hotel'?'Available stays':m.kind==='dining'?'Open table slots':'Open appointments',openSlots().length,'','slots','Available booking value'],
 ['Recovery rate',rate+'%',`${rateTrend}<span class="kpi-comparison">vs prior ${n}d</span>`,'rate',`Change in recovered share of slots dated in the last ${n} days versus the preceding ${n} days. pp = percentage points. Headline covers all tracked slots.`]
 ].map(([label,value,note,ico,tip])=>`<div class="stat"><div class="statlabel">${label}<span class="metric-icon">${icon(ico)}</span></div><div class="statvalue">${value}</div><small title="${esc(tip)}">${note}</small></div>`).join('')+'</div>';
};
function dashboardOpenings(){return `<div class="dash-records">${[...openSlots()].sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).slice(0,3).map(s=>`<div class="dash-opening"><button class="dash-opening-details" onclick="eventDetails(${s.id})"><span><strong>${esc(s.service)} <span class="dash-resource">· ${esc(s.provider)}</span></strong><small>${stayLabel(s)}</small></span></button><div class="dash-opening-action"><button class="primary dash-match-button" onclick="openRoomMatches(${s.id})">Find matches <span class="dash-match-count">${matchList(s).length}</span></button><small class="dash-opening-price">${money(s.value)}</small></div></div>`).join('')||'<p class="agenda-empty">No available bookings.</p>'}</div>`}
function dashboardRecoveries(){return `<div class="dash-records">${[...state.bookings].sort((a,b)=>b.at.localeCompare(a.at)).slice(0,3).map(b=>`<button class="dash-recovery" onclick="eventDetails(${b.slot})">${personLine(customer(b.customer),slot(b.slot).service)}<span class="dash-record-value">${money(b.value)}</span></button>`).join('')||'<p class="agenda-empty">No recovered bookings.</p>'}</div>`}
dashboard=function(){const m=modeConfig();return heading('Dashboard','')+metrics().replace('Recovered reservations','Recovered bookings')+`<div class="dashboard-charts">${panel('Recovery performance','',chart().replace('<svg class="chart-svg"','<svg preserveAspectRatio="none" class="chart-svg"'),periodControl())}${panel('Capacity recovery','',utilization())}${activityPanel()}${panel('Outreach activity','',pipeline().replace(/<p class="compact-note">.*?<\/p>/g,'').replace(/<div class="compact-note">.*?<\/div>/g,''),'<button class="textbtn" onclick="go(\'outreach\')">View all</button>')}${panel(m.inventory,'',dashboardOpenings(),'<button class="textbtn" onclick="go(\'slots\')">View all</button>')}</div>`};
const businessHeaderRender=render;
render=function(){businessHeaderRender();const target=document.querySelector('main>header>div');if(target)target.innerHTML=`<button class="dashboard-business-card" onclick="go('settings')" aria-label="Open business settings">${workspacePrefs.business==='PonteFino Hotel'?'<img class="pontefino-wordmark" src="assets/pontefino-logo.svg" alt="PonteFino Hotel">':circleAvatar(workspacePrefs.business,workspacePrefs.businessLogo,'business-avatar')}<span><strong>${esc(workspacePrefs.business)}</strong><small>${esc(workspacePrefs.city||workspacePrefs.businessType)}</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>`};
if(!window.workspaceBooting)render();