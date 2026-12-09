
let outreachSearch='',outreachChannel='all';
function setOutreachSearch(value){outreachSearch=value;const position=$('outreachSearch')?.selectionStart;render();const input=$('outreachSearch');input.focus({preventScroll:true});if(position!=null)input.setSelectionRange(position,position)}
function outreachStage(o){return o.status==='Confirmed'?'Recovered':o.status==='Declined'?'Declined':o.status==='Interested'?'Responded':['Sent','No response'].includes(o.status)?'Message sent':'Closed'}
function outreachStageMatches(o,value){return value==='All'||value==='Responded'&&['Interested','Declined'].includes(o.status)||outreachStage(o)===value}
function markMessageViewed(id){const o=state.outreach.find(x=>x.id===Number(id));if(!o||o.status!=='Sent')return;o.viewedAt=new Date().toISOString();save();render();toast('Message marked viewed.')}
businessOutreach=function(){
 const sent=state.outreach.filter(o=>o.status!=='Draft');
 const cards=[['Message sent','recovered',sent.filter(o=>outreachStage(o)==='Message sent').length],['Responded','available',sent.filter(o=>['Interested','Declined'].includes(o.status)).length],['Recovered','available',sent.filter(o=>o.status==='Confirmed').length],['Declined','cancelled',sent.filter(o=>o.status==='Declined').length]];
 const query=outreachSearch.trim().toLowerCase();
 const records=sent.filter(o=>outreachStageMatches(o,outreachView)&&(outreachChannel==='all'||o.channel===outreachChannel)&&[customer(o.customer)?.name,customer(o.customer)?.email,slot(o.slot)?.service,slot(o.slot)?.provider,outreachStage(o),o.message].join(' ').toLowerCase().includes(query)).sort((a,b)=>String(b.at).localeCompare(String(a.at)));
 const kpis=`<div class="availability-kpis">${cards.map(([label,tone,count])=>`<button class="availability-kpi ${tone}" aria-pressed="${outreachView===label}" onclick="setOutreachView('${label}')"><span class="availability-kpi-heading">${label}<span class="availability-status-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg></span></span><span class="availability-kpi-value"><strong>${count}</strong></span></button>`).join('')}</div>`;
 const toolbar=`<div class="outreach-toolbar"><input id="outreachSearch" type="search" aria-label="Search outreach" placeholder="Search guest, room or message…" value="${esc(outreachSearch)}" oninput="setOutreachSearch(this.value)"><select aria-label="Message status" onchange="setOutreachView(this.value)">${['All','Message sent','Responded','Recovered','Declined'].map(v=>`<option value="${v}" ${outreachView===v?'selected':''}>${v==='All'?'All statuses':v}</option>`).join('')}</select><select aria-label="Message channel" onchange="outreachChannel=this.value;render()">${['all','Email','SMS','WhatsApp'].map(v=>`<option value="${v}" ${outreachChannel===v?'selected':''}>${v==='all'?'All channels':v}</option>`).join('')}</select></div>`;
 const rows=records.map(o=>{
 const s=slot(o.slot),c=customer(o.customer),stage=outreachStage(o),tone=o.status==='Declined'?'declined':['Interested','Confirmed'].includes(o.status)?(o.status==='Interested'?'awaiting':'interested'):'sent';

 return `<tr data-outreach-id="${o.id}" class="${o.status==='Declined'?'outreach-declined-row':o.status==='Confirmed'?'outreach-recovered-row':''}"><td>${personLine(c,c.email)}</td><td><strong>${esc(s.service)}</strong><small>${esc(s.provider)}</small></td><td>${stayLabel(s)}</td><td><span class="match-message-status ${tone}">${o.status==='Interested'?'Interested':stage}</span></td><td><div class="outreach-row-actions"><button class="textbtn" onclick="outreachDetails(${o.id})">View details</button></div></td></tr>`;
 });
 return kpis+`<section class="panel"><div class="panelhead"><div><h2>Outreach</h2><p>${records.length} records</p></div></div>${toolbar}${table(['Guest','Room','Dates','Status','Details'],rows)}</section>`;
};
let outreachLayoutLastPage=null;
const outreachLayoutRender=render;
render=function(){if(page==='outreach'&&outreachLayoutLastPage!=='outreach'){outreachView='All';outreachSearch='';outreachChannel='all'}if(page==='outreach'&&['Action needed','Draft','Sent','Interested','Confirmed','No response'].includes(outreachView))outreachView='All';outreachLayoutLastPage=page;outreachLayoutRender()};
if(!window.workspaceBooting)render();