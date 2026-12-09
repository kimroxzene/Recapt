function selectMatchCategory(value){selectedSlot=openSlots().find(s=>s.service===value)?.id;render()}

hotelMatches=function(){
 const m=modeConfig();
 if(!slot(selectedSlot)||slot(selectedSlot).status!=='Open')selectedSlot=openSlots()[0]?.id;
 const selected=slot(selectedSlot),matches=selected?matchList(selected):[];
 const categories=[...new Set(openSlots().map(s=>s.service))];
 return `<section class="panel match-selector compact-match-selector"><div><label for="matchCategory">${m.category}</label><select id="matchCategory" onchange="selectMatchCategory(this.value)">${categories.map(name=>`<option value="${esc(name)}" ${selected?.service===name?'selected':''}>${esc(name)}</option>`).join('')||'<option>No openings</option>'}</select></div><div><label for="slotSelect">${m.kind==='hotel'?'Room & dates':'Opening'}</label><select id="slotSelect" onchange="selectedSlot=Number(this.value);render()">${openSlots().filter(s=>s.service===selected?.service).map(s=>`<option value="${s.id}" ${s.id===selectedSlot?'selected':''}>${esc(s.provider)} · ${stayLabel(s)}</option>`).join('')||'<option>No available capacity</option>'}</select></div><span>${matches.length} matching ${m.plural}</span></section><div class="guest-match-grid">${matches.map(({c})=>{
 const outreach=state.outreach.find(o=>o.slot===selected.id&&o.customer===c.id);
 return `<article class="guest-match-profile"><div class="match-guest-header">${portrait(c)}<div><h2>${esc(c.name)}</h2><p>${esc(c.email||'')}</p></div></div><dl><div><dt>${m.category}</dt><dd>${esc(c.service)}</dd></div><div><dt>Dates</dt><dd>${customerSchedule(c)}</dd></div><div><dt>${m.kind==='dining'?'Party size':'Guests'}</dt><dd>${c.guests}</dd></div><div><dt>Budget</dt><dd>${money(c.budget)}${m.kind==='hotel'?'<small> / night</small>':''}</dd></div></dl><div class="match-profile-footer">${outreach?badge(outreach.status):'<span class="match-compatible">Compatible</span>'}${outreach?'<button onclick="go(&apos;outreach&apos;)">View outreach</button>':`<button class="primary" onclick="compose(${selected.id},${c.id})">Invite ${m.customer.toLowerCase()}</button>`}</div></article>`;
 }).join('')||'<div class="panel match-empty"><h2>No compatible inquiries</h2><p>Choose another opening or add a guest inquiry.</p><button onclick="go(&apos;customers&apos;)">View inquiries</button></div>'}</div>`;
};
const modalWithFooterClose=modal;
modal=function(html){
 modalWithFooterClose(html);
 const dialog=$('modal').querySelector('.dialog');
 dialog.querySelectorAll('button').forEach(button=>{
 const text=button.textContent.trim();
 if(button.getAttribute('onclick')?.includes('closeModal')&&(text==='Close'||text==='×'||text==='✕'||button.getAttribute('aria-label')?.startsWith('Close')))button.remove();
});
 const close=document.createElement('button');close.className='dialog-close';close.type='button';close.setAttribute('aria-label','Close dialog');close.setAttribute('title','Close');
 close.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
 close.onclick=closeModal;dialog.prepend(close);dialog.classList.add('has-corner-close');
 if(!dialog.querySelector('input,select,textarea'))close.focus();
};
if(!window.workspaceBooting)render();