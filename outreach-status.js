
const invitationBeforeStatusColors=invitationPreview;
invitationPreview=function(id){
 const opened=state.outreach.find(x=>x.id===Number(id));
 if(opened&&opened.status==='Sent'&&!opened.viewedAt){opened.viewedAt=new Date().toISOString();save();render()}
 invitationBeforeStatusColors(id);
 const o=state.outreach.find(x=>x.id===Number(id));if(!o)return;
 const dialog=$('modal').querySelector('.dialog'),status=dialog?.querySelector('.invitation-status');
 if(status){status.classList.toggle('declined',o.status==='Declined');status.classList.toggle('confirmed',o.status==='Confirmed')}
 dialog?.querySelectorAll('.customer-preview-label>span,.preview-footnote').forEach(el=>{if(el.classList.contains('preview-footnote'))el.remove();else el.textContent='Guest invitation'});
 dialog?.querySelectorAll('button').forEach(el=>{if(el.textContent.trim()==='Demo: business confirmation')el.textContent='Confirm booking'});
};

outreachDetails=function(id){
 const o=state.outreach.find(x=>x.id===Number(id));if(!o)return;
 const c=customer(o.customer),s=slot(o.slot),editable=o.status==='Sent'&&s.status==='Open';
 const status=o.status==='Interested'?'Interested':outreachStage(o);
 modal(`<article class="simple-outreach-detail ${o.status==='Declined'?'is-declined':o.status==='Confirmed'?'is-recovered':''}"><div class="match-detail-person">${portrait(c)}<div><h2>${esc(c.name)}</h2><p>${esc(c.email)}</p></div></div><span class="match-message-status ${o.status==='Declined'?'declined':['Interested','Confirmed'].includes(o.status)?'interested':'sent'}">${status}</span><dl class="booking-facts"><div><dt>Room</dt><dd>${esc(s.service)}<small>${esc(s.provider)}</small></dd></div><div><dt>Dates</dt><dd>${stayLabel(s)}</dd></div></dl><div class="outreach-message-body"><h3>Invitation</h3><p>${esc(o.message||'')}</p></div>${editable?`<div class="simple-outreach-actions"><button onclick="invitationPreview(${o.id})">Open guest invitation</button></div>`:o.status==='Interested'&&s.status==='Open'?`<div class="simple-outreach-actions"><button class="primary" onclick="closeModal();confirmForm(${o.id})">Confirm booking</button></div>`:''}</article>`);
};
const recordGuestResponse=response;
response=function(id,status){
 const o=state.outreach.find(x=>x.id===Number(id));
 const prior=o?.status;
 recordGuestResponse(id,status);
 if(o&&prior==='Sent'&&o.status===status&&['Interested','Declined'].includes(status)){
  const now=new Date().toISOString();o.viewedAt=o.viewedAt||now;o.respondedAt=now;save();render();
 }
};
const outreachClickRender=render;
render=function(){
 outreachClickRender();
 if(page==='outreach')document.querySelectorAll('[data-outreach-id]').forEach(row=>{
  makeAction(row,'View guest and message details',()=>outreachDetails(Number(row.dataset.outreachId)));
 });
};
addEventListener('storage',event=>{
 if(event.key===businessStateKey(activeBusinessMode)&&event.newValue){
  state=loadBusinessState(activeBusinessMode);render();
 }
});
if(!window.workspaceBooting)render();