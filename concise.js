// Page names already appear in the header. Keep accessible headings without repeating them visually.
heading=function(title,sub,actions=''){return `<div class="heading concise-heading ${actions?'':'no-page-actions'}"><h1 class="visually-hidden">${esc(shortTitles[page]||title)}</h1>${actions?`<div class="actions">${actions}</div>`:''}</div>`};
const detailedPanel=panel;
panel=function(title,sub,body,action=''){const redundant=['Confirmed booking value','Current stage counts','Confirmed bookings','Newest first','All tracked stays','All tracked appointments','Tracked stays','Tracked reservations','Tracked appointments','Tracked bookings'];if(redundant.includes(sub))sub='';if(sub==='Estimated booking value, not collected payment')sub='Estimated value · Confirmed only';return detailedPanel(title,sub,body,action)};
const detailedChart=chart;chart=function(){return detailedChart().replaceAll('Estimated recovered booking value','Estimated value')};
const informativeActivity=activityPanel;activityPanel=function(){return informativeActivity().replace('Hover for daily values · Select a day to view bookings','')};
const detailedWorkspace=render;render=function(){detailedWorkspace();document.querySelectorAll('#content .portrait-note').forEach(el=>el.remove())};
if(!window.workspaceBooting)render();