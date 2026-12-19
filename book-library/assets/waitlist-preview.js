(() => {
 const api='https://kronatrix-author-waitlist-service.cozylemon39.chatgpt.site/api/';
 const form=document.querySelector('#author-waitlist');
 if(!form)return;
 const status=document.querySelector('#waitlist-status'), button=form.querySelector('button'), hold=document.querySelector('#waitlist-withdraw'), link=document.querySelector('#withdraw-link');
 async function post(route,body) {const r=await fetch(api+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10000)});const b=await r.json();if(!r.ok)throw new Error(b.error||'Unable to complete that request.');return b}
 form.addEventListener('submit',async e=>{
 e.preventDefault();if(button.disabled)return;button.disabled=true;status.textContent='Submitting…';hold.hidden=true;
 try{const d=await post('signup',{email:document.querySelector('#waitlist-email').value,consent:document.querySelector('#waitlist-consent').checked,website:document.querySelector('#waitlist-website').value});status.textContent=d.withdrawalToken?'Thanks, we’ve received your email. We’ll let you know when book listings open.':d.message;if(d.withdrawalToken){link.href='/book-library/#withdraw='+d.withdrawalToken;hold.hidden=false;form.reset()}}catch(e){status.textContent=e.name==='TimeoutError'||e instanceof TypeError?'Could not connect. Try again.':e.message}finally{button.disabled=false}
 });
 const match=location.hash.match(/^#withdraw=([a-f0-9]{64})$/u);
 if(match){history.replaceState(null,'',location.pathname+location.search);const section=form.closest('section'), cancel=document.createElement('button');cancel.type='button';cancel.className='btn';cancel.textContent='Confirm withdrawal';form.hidden=true;section.querySelector('h2').textContent='Leave the author waitlist';const text=section.querySelector('h2').nextElementSibling;text.textContent='Remove your signup so you won’t get a launch notification.';const result=document.createElement('p');result.role='status';section.append(cancel,result);cancel.onclick=async()=>{cancel.disabled=true;try{const d=await post('withdraw',{token:match[1]});result.textContent=d.message;cancel.hidden=true}catch{result.textContent='Could not withdraw. Please try again.';cancel.disabled=false}}}
})();