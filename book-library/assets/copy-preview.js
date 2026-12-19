(() => {
  const status=document.querySelector('#preview-share-status'),btn=document.querySelector('#copy-preview');
  if(!status||!btn)return;
  btn.addEventListener('click',async()=>{
    const url=new URL(location.pathname,location.origin);url.hash='reader';
    try{await navigator.clipboard.writeText(url.href);status.textContent='Preview link copied. The library is still private.'}
    catch{ const fallback=document.querySelector('#preview-share-url');fallback.value=url.href;fallback.hidden=false;fallback.focus();fallback.select();status.textContent='Select and copy this private reader link.' }
  });
})();