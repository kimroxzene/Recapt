let identity={business:'PonteFino Hotel',email:'jamie@gmail.com'};try{identity={...identity,...JSON.parse(localStorage.getItem('recapt-workspace-prefs')||'{}')}}catch{}
document.getElementById('sessionBusiness').textContent=identity.business;document.getElementById('sessionEmail').textContent=identity.email;document.getElementById('sessionInitials').textContent=identity.business.trim().split(/\s+/).map(w=>w[0]).slice(0,2).join('');
document.getElementById('continueDemo').onclick=()=>{try{localStorage.setItem('recapt-demo-session','active')}catch{}location.href='app.html#dashboard'};

const businessLogo=document.getElementById('sessionBusinessLogo');
if(identity.business==='PonteFino Hotel')businessLogo.src='assets/pontefino-logo.svg';
else if(typeof identity.businessLogo==='string'&&/^data:image\/(png|jpeg|webp);base64,/i.test(identity.businessLogo))businessLogo.src=identity.businessLogo;
else{businessLogo.hidden=true;document.getElementById('sessionInitials').hidden=false}
businessLogo.onerror=()=>{businessLogo.hidden=true;document.getElementById('sessionInitials').hidden=false};
