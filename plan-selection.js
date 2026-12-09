(()=>{
 const plans={starter:{name:'Starter',price:29,currency:'PHP'},growth:{name:'Growth',price:79,currency:'PHP'},scale:{name:'Scale',price:149,currency:'PHP'}};
 let key=new URLSearchParams(location.search).get('plan');
 if(!plans[key]){try{key=localStorage.getItem('recapt-demo-plan')}catch{}}
 if(!plans[key])key='growth';
 try{localStorage.setItem('recapt-demo-plan',key)}catch{}
 const selected=plans[key];
 if(new URLSearchParams(location.search).has('plan'))toast(`${selected.name} selected · Demo only. All core features unlocked.`);
})();