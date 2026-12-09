
profileMenu=function(){
 const p=workspacePrefs;
 modal(`<article class="simple-profile"><div class="simple-profile-identity">${circleAvatar(p.name,p.profilePhoto,'large-avatar')}<div><h2>${esc(p.name)}</h2><p>${esc(p.email)}</p><small>Workspace owner</small></div></div><div class="simple-profile-business">${circleAvatar(p.business,p.businessLogo)}<div><strong>${esc(p.business)}</strong><small>${esc(p.businessType)} · ${esc(p.city||'')}</small></div></div><nav class="simple-profile-links" aria-label="Account"><button onclick="editProfile()"><span>Profile</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button><button onclick="closeModal();go('settings')"><span>Business settings</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button><button onclick="closeModal();go('plans')"><span>Subscription plan</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button><button class="simple-signout" onclick="signOutDemo()"><span>Sign out</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5H5v14h4m5-12 5 5-5 5m-5-5h10"/></svg></button></nav></article>`);
};

const simpleProfileRender=render;
function wireSimpleProfile(){makeAction(document.querySelector('.profile'),'Open profile menu',()=>profileMenu())}
render=function(){simpleProfileRender();wireSimpleProfile()};
wireSimpleProfile();
