
function guestInquiryConversation(c){
 const seeded=seed.customers.some(x=>x.id===c.id),m=modeConfig();
 if(!seeded)return [{sender:'guest',text:c.note||'New booking inquiry.'}];
 const dates=customerSchedule(c),room=c.service,budget=money(c.budget),name=c.name.split(' ')[0];
 const openings=[
  `Hi po! May available na ${room} for ${dates}? ${c.guests} po kami.`,
  `Hello! Mag-inquire lang po sana for ${dates}. Interested kami sa ${room}, good for ${c.guests} guests.`,
  `Good afternoon po. Planning a stay sa Batangas on ${dates}. May ${room} pa po kaya?`,
  `Hi, checking availability po for ${dates}. ${room} sana for ${c.guests} guests. Thank you!`,
  `Hello po! Pwede mag-check ng ${room} sa ${dates}? Budget namin around ${budget}${m.kind==='hotel'?' per night':''}.`
 ];
 const replies=[
  'Noted po. Fully booked pa po ang requested dates. Would you like us to contact you if may opening?',
  'Thank you for your inquiry! We can check for an opening that matches your dates and room preference. Okay lang po ba na mag-follow up kami?',
  'Hello! Checking availability for your requested dates. May we message you if a matching booking becomes available?'
 ];
 const yes=[
  `Yes po, please message me if may cancellation. Around ${budget}${m.kind==='hotel'?' per night':''} po ang budget namin.`,
  `Sige po, pa-update na lang. ${c.guests} guests, budget up to ${budget}${m.kind==='hotel'?' per night':''}. Salamat!`,
  `Yes, okay lang po to contact me here. Same dates sana and within ${budget}${m.kind==='hotel'?' per night':''}. Thank you po.`
 ];
 const index=seed.customers.findIndex(x=>x.id===c.id);
 return [{sender:'guest',text:openings[index%openings.length]},{sender:'business',text:replies[index%replies.length]},{sender:'guest',text:c.consent?yes[index%yes.length]:'Check ko muna po with my family. Please wait for my message before sending any follow-up. Thank you!'}];
}
customerTable=function(records){
 return table(['Guest','Inquiry','Requested dates','Follow-up'],records.map(c=>{
 const messages=guestInquiryConversation(c);
 return `<tr data-customer-id="${c.id}"><td>${personLine(c,'Messenger inquiry')}</td><td><strong class="inquiry-room-label">${esc(c.service)}</strong><p class="inquiry-chat-preview">${esc(messages[0].text)}</p></td><td>${customerSchedule(c)}<small>${c.guests} guests</small></td><td>${badge(c.consent?'Allowed':'Not recorded')}</td></tr>`;
 }));
};
customerDetails=function(id){
 const c=customer(Number(id));if(!c)return;
 const m=modeConfig(),messages=guestInquiryConversation(c);
 modal(`<article class="guest-inquiry-chat"><div class="inquiry-chat-profile">${portrait(c)}<div><h2>${esc(c.name)}</h2><p>Messenger inquiry</p></div></div><div class="inquiry-chat-context"><span>${esc(c.service)}</span><span>${customerSchedule(c)}</span><span>${c.guests} guests · ${money(c.budget)}${m.kind==='hotel'?' / night':''}</span></div><div class="inquiry-chat-thread" aria-label="Sample inquiry conversation">${messages.map(message=>`<div class="inquiry-chat-message ${message.sender}"><small>${message.sender==='guest'?esc(c.name.split(' ')[0]):esc(workspacePrefs.business)}</small><p>${esc(message.text)}</p></div>`).join('')}</div><div class="inquiry-chat-permission"><span>Follow-up permission</span><strong>${c.consent?'Recorded':'Not recorded'}</strong></div></article>`);
};
if(!window.workspaceBooting)render();