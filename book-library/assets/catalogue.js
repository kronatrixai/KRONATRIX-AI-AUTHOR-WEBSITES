(() => {
const q=document.querySelector('#query'), sort=document.querySelector('#book-sort'), list=[...document.querySelectorAll('[data-entry], [data-client-entry]')], buttons=[...document.querySelectorAll('[data-genre-filter]')], count=document.querySelector('#count'), empty=document.querySelector('#empty'), clientEmpty=document.querySelector('#client-empty'), mode=document.querySelector('#book-source'), form=document.querySelector('form#search');
if(!q||!count||!mode||!sort||!form)return;
const params=new URLSearchParams(location.search), langs=new Intl.Collator('en-GB',{sensitivity:'base',numeric:true});
const titles=list.map((item,i)=>({item,index:i,title:item.querySelector('h3')?.textContent??'',author:item.querySelector('.author')?.textContent??''}));
const categories=buttons.map(b=>b.dataset.genreFilter), sources=['both','founding','clients'], sorts=['featured','title','author','title-desc'];
let genre=categories.includes(params.get('genre'))?params.get('genre'):'All Books';
q.value=params.get('q')??'';mode.value=sources.includes(params.get('collection'))?params.get('collection'):'both';sort.value=sorts.includes(params.get('sort'))?params.get('sort'):'featured';
function searchText(s){return String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
function update(sync=true){
 const words=searchText(q.value).trim().split(/\s+/).filter(Boolean);
 let original=0, clients=0;
 const sorted=[...titles].sort((a,b)=> sort.value==='featured'?a.index-b.index:sort.value==='author'?langs.compare(a.author,b.author)||langs.compare(a.title,b.title):sort.value==='title-desc'?langs.compare(b.title,a.title):langs.compare(a.title,b.title));
 for(const {item} of sorted){
   const client=item.hasAttribute('data-client-entry');
   const ok=!(client&&mode.value==='founding')&&!(!client&&mode.value==='clients')&&(client||genre==='All Books'||item.dataset.genre===genre)&&words.every(word=>searchText(item.dataset.find).includes(word));
   item.parentElement.append(item); item.hidden=!ok;
   if(ok){if(client)clients++;else original++;}
 }
 for(const b of buttons)b.setAttribute('aria-pressed',String(genre===b.dataset.genreFilter));
 if (mode.value==='clients') { empty.hidden=true; } else { empty.hidden=original>0; }
 if(clientEmpty)clientEmpty.hidden=clients>0||mode.value==='founding';
 count.textContent=`${original} Cornelius Aurelius ${original===1?'book':'books'} · ${clients} author ${clients===1?'preview':'previews'}`;
 const c=document.querySelector('#client-count');if(c)c.textContent=clients===1?'1 matching preview':`${clients} matching previews`;
 const shelf=document.querySelector('#client-previews');if(shelf)shelf.hidden=mode.value==='founding';
 const active=(q.value.trim()||genre!=='All Books'||mode.value!=='both'||sort.value!=='featured');
 const featured=document.querySelector('#featured');if(featured)featured.hidden=!!active;
 if(sync){
   const p=new URLSearchParams();
   if(q.value.trim())p.set('q',q.value.trim());
   if(genre!=='All Books')p.set('genre',genre);
   if(mode.value!=='both')p.set('collection',mode.value);
   if(sort.value!=='featured')p.set('sort',sort.value);
   history.replaceState(null,'',location.pathname+(p.size?'?'+p:'')+location.hash);
 }
 return clients;
}
form.addEventListener('submit',e=>{e.preventDefault();const matches=update();document.querySelector(matches?'#client-previews':'#categories')?.scrollIntoView();});
q.addEventListener('input',()=>update());
sort.addEventListener('change',()=>update());mode.addEventListener('change',()=>update());
for(const b of buttons)b.addEventListener('click',()=>{genre=b.dataset.genreFilter;update();});
for(const b of document.querySelectorAll('[data-reset]'))b.addEventListener('click',()=>{q.value='';genre='All Books';mode.value='both';sort.value='featured';update();q.focus();});
update(false);
})();