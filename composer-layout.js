let composerSelectedPair='';
function openGuestComposer(sid,cid){
 const s=slot(Number(sid)),c=customer(Number(cid));
 if(!s||!c||!matchList(s).some(x=>x.c.id===c.id))return toast('This guest no longer matches the opening.');
 composerSelectedPair=s.id+','+c.id;selectedSlot=s.id;closeModal();go('composer');
}

function composerPairs(){return openSlots().flatMap(s=>matchList(s).map(({c})=>({s,c})))}
function composerGuestChoices(query=''){
 const unique=[...new Map(composerPairs().map(p=>[p.c.id,p.c])).values()];
 return unique.filter(c=>[c.name,c.email].join(' ').toLowerCase().includes(query.toLowerCase())).map(c=>`<button type="button" onclick="chooseComposerGuest(${c.id})">${personLine(c,c.email)}</button>`).join('')||'<p class="agenda-empty">No matching guests.</p>';
}
function chooseComposerGuest(cid){
 const pair=composerPairs().find(p=>p.c.id===Number(cid));if(!pair)return;
 composerSelectedPair=pair.s.id+','+pair.c.id;render();closeComposerPicker();
}
function closeComposerPicker(){
 document.querySelectorAll('.composer-guest-picker,.composer-picker-toggle').forEach(el=>el.open=false);
 document.querySelector('.composer-picker-toggle>summary')?.focus({preventScroll:true});
}
function chooseComposerOpening(value){
 const pair=composerPairs().find(p=>p.s.id+','+p.c.id===value);if(!pair)return;
 composerSelectedPair=value;$('recipient').value=value;showComposerPerson();closeComposerPicker();
}
function composerPicker(pairs){
 const active=pairs.find(p=>p.s.id+','+p.c.id===composerSelectedPair)||pairs[0];
 if(active)composerSelectedPair=active.s.id+','+active.c.id;
 return `<details class="panel composer-picker-toggle"><summary>Change guest or room<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg></summary><section class="composer-picker"><div class="composer-picker-field"><label>Guest</label><details class="composer-guest-picker"><summary>${active?personLine(active.c):'<span>No compatible guests</span>'}<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg></summary><div class="composer-guest-popover"><input type="search" aria-label="Search recipient guests" placeholder="Search guest name or email…" oninput="document.getElementById('composerGuestChoices').innerHTML=composerGuestChoices(this.value)"><div id="composerGuestChoices">${composerGuestChoices()}</div></div></details></div><div class="composer-picker-field"><label for="composerOpening">Room & dates</label><select id="composerOpening" onchange="chooseComposerOpening(this.value)">${pairs.filter(p=>p.c.id===active?.c.id).map(({s,c})=>`<option value="${s.id},${c.id}" ${composerSelectedPair===s.id+','+c.id?'selected':''}>${esc(s.service)} · ${esc(s.provider)} · ${stayLabel(s)}</option>`).join('')||'<option>No compatible openings</option>'}</select></div><select id="recipient" hidden aria-hidden="true" tabindex="-1">${pairs.map(({s,c})=>`<option value="${s.id},${c.id}" ${composerSelectedPair===s.id+','+c.id?'selected':''}>${esc(c.name)}</option>`).join('')||'<option value=""></option>'}</select></section></details>`;
}
const invitationBeforeTimes=invitationMessage;
invitationMessage=function(s,c){
 const first=c.name.split(' ')[0],m=modeConfig();
 return `Hi ${first}! May available na ${s.service} sa ${workspacePrefs.business} for ${stayLabel(s)}. ${money(s.value)} ang total${m.kind==='hotel'?' (check-in 3 PM, check-out 12 PM)':''}. Interested ka pa po? Reply lang para ma-confirm natin ang booking. Salamat!`;
};
function composerContext(s,c){return `<div class="composer-guest">${portrait(c)}<div><h2>${esc(c.name)}</h2><p>${esc(c.email||'')}</p></div></div><dl class="composer-facts"><div><dt>${modeConfig().category}</dt><dd>${esc(s.service)}<small>${esc(s.provider)}</small></dd></div><div><dt>Dates</dt><dd>${stayLabel(s)}</dd></div>${modeConfig().kind==='hotel'?'<div><dt>Check-in</dt><dd>3:00 PM</dd></div><div><dt>Check-out</dt><dd>12:00 PM</dd></div>':'<div><dt>Time</dt><dd>'+esc(s.time)+'–'+endTime(s)+'</dd></div>'}<div><dt>Amount</dt><dd>${money(s.value)}</dd></div></dl>`}
businessComposer=function(){
 const pairs=openSlots().flatMap(s=>matchList(s).map(({c})=>({s,c})));
 return composerPicker(pairs)+`<div class="composer-layout"><section class="panel composer-recipient"><div id="composerPerson"></div></section><section class="panel composer-editor"><h2>Invitation</h2><form id="inlineMessageForm"><label for="composerChannel">Channel</label><select id="composerChannel" name="channel"><option>Email</option><option>SMS</option><option>WhatsApp</option></select><label for="composerMessage">Message</label><textarea id="composerMessage" name="message" maxlength="2000" rows="5" required></textarea><div class="composer-footer"><button type="submit" name="action" value="draft">Save draft</button><button class="primary" type="submit" name="action" value="send">Send invitation</button></div></form></section></div>`;
};
showComposerPerson=function(){
 const select=$('recipient'),target=$('composerPerson'),form=$('inlineMessageForm');if(!select||!target||!form)return;
 if(!select.value){target.innerHTML='<p class="agenda-empty">Add an opening and a compatible inquiry to start.</p>';form.querySelectorAll('input,select,textarea,button').forEach(el=>el.disabled=true);return}
 const [sid,cid]=select.value.split(',').map(Number),s=slot(sid),c=customer(cid);
 composerSelectedPair=select.value;
 target.innerHTML=composerContext(s,c);
 const existingRecord=state.outreach.find(o=>o.slot===sid&&o.customer===cid);
 $('composerMessage').value=existingRecord?.status==='Draft'?existingRecord.message:invitationMessage(s,c);
 if(existingRecord?.status==='Draft')$('composerChannel').value=existingRecord.channel;
 const existing=!!existingRecord&&existingRecord.status!=='Draft';
 form.querySelectorAll('button').forEach(el=>el.disabled=existing);
 if(existing)target.insertAdjacentHTML('beforeend','<p class="composer-existing">Invitation already recorded. <button class="textbtn" type="button" onclick="go(&apos;outreach&apos;)">View outreach</button></p>');
 form.onsubmit=e=>{
  e.preventDefault();
  if(!matchList(s).some(x=>x.c.id===cid))return toast('This opening or inquiry is no longer available.');
  const current=state.outreach.find(o=>o.slot===sid&&o.customer===cid);
  if(current&&current.status!=='Draft')return toast('An invitation already exists.');
  const fields=Object.fromEntries(new FormData(form));
  const record={slot:sid,customer:cid,status:e.submitter.value==='draft'?'Draft':'Sent',...fields,at:new Date().toISOString()};
  if(current)Object.assign(current,record);else state.outreach.push({id:Date.now(),...record});
  save();outreachView='Action needed';go('outreach');toast(e.submitter.value==='draft'?'Draft saved.':'Invitation marked Sent.');
 };
};
const contextualCompose=compose;
compose=function(sid,cid){contextualCompose(sid,cid);const form=$('messageForm');if(!form)return;const s=slot(Number(sid)),c=customer(Number(cid));const dialog=form.closest('.dialog');dialog.querySelector('p.subtitle')?.remove();form.insertAdjacentHTML('beforebegin','<div class="composer-modal-context">'+composerContext(s,c)+'</div>')};
if(!window.workspaceBooting)render();