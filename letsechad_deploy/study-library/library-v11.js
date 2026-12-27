(()=>{
const $=(s,root=document)=>root.querySelector(s),all=(s,root=document)=>Array.from(root.querySelectorAll(s));
const input=$('#glossSearch'),clear=$('#clear'),results=$('#hits'),isGloss=!!$('.glossary'),count=$('#glossCount');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u0591-\u05bd\u05bf\u05c1\u05c2\u05c7’']/g,'').replace(/\s+/g,' ').trim();
const panels=all('main section'),nav=all(isGloss?'aside a':'.tools a');
let last;
function track(){
 let section=panels.filter(x=>!x.hidden&&x.getBoundingClientRect().top<200).pop();
 if(section===last)return;last=section;
 nav.forEach(a=>a.classList.toggle('active',a.hash==='#'+section?.id))
}
addEventListener('scroll',track,{passive:true});track();
let search,reset;
function notify(s){
 $('#toast').textContent=s;clearTimeout(notify.timer);notify.timer=setTimeout(()=>$('#toast').textContent='',2300)
}
if(isGloss){
 const key='le.glossary.saved',saved=$('#saved'),empty=$('#empty'),menu=$('.entries select');
 let list=new Set(),only=false;
 try{list=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
 const cards=all('.term-c').map(el=>{
 const name=$('.term-name',el).textContent;
 const text=norm(all('span,p',el).map(x=>x.textContent).join(' '));
 el.append($('#actions').content.cloneNode(true));
 const save=$('.save',el),copy=$('.copy',el);
 save.setAttribute('aria-label','Save '+name);copy.setAttribute('aria-label','Copy link to '+name);
 save.onclick=()=>{
 const has=list.has(el.id);if(has)list.delete(el.id);else list.add(el.id);
 try{localStorage.setItem(key,JSON.stringify([...list]));notify(has?'Removed from saved terms':'Saved on this device')}catch{notify('Changes apply to this visit only')}
 search()
 };
 copy.onclick=async()=>{
 const url=new URL(location.href.startsWith('about:')?'https://letsechad.com/glossary':location.href);url.hash=el.id;url.search='';
 try{await navigator.clipboard.writeText(url.href);notify('Link copied')}catch{prompt('Copy this link',url.href)}
 };
 return {el,text,save}
 });
 search=()=>{
 const q=norm(input.value);let n=0;
 for(const {el,text,save} of cards){
 const marked=list.has(el.id);save.setAttribute('aria-pressed',marked);save.title=marked?'Remove from saved terms':'Save term';
 el.hidden=(only&&!marked)||!text.includes(q);if(!el.hidden)n++
 }
 panels.forEach((p,i)=>{
 p.hidden=!$('.term-c:not([hidden])',p);nav[i].hidden=p.hidden;menu.options[i+1].hidden=p.hidden
 });
 menu.selectedIndex=0;count.textContent=n+(n===1?' term':' terms');clear.hidden=!input.value;
 saved.setAttribute('aria-pressed',only);$('b',saved).textContent=list.size;
 empty.hidden=!!n;
 $('p',empty).textContent=only?'Use the bookmark beside a term to save it here.':'Try a shorter spelling or search in Hebrew.';
 track()
 };
 reset=()=>{only=false;input.value='';search()};
 menu.hidden=false;saved.hidden=false;
 menu.onchange=()=>{if(menu.value)location.hash=menu.value;menu.selectedIndex=0};
 $('button',empty).onclick=reset;
 saved.onclick=()=>{only=!only;input.value='';search();$('.layout').scrollIntoView()};
 $('#find').onclick=e=>{e.preventDefault();scrollTo(0,0);input.focus({preventScroll:true})};
 input.onkeydown=e=>{if(e.key==='Enter')($('.term-c:not([hidden])')||empty).scrollIntoView()};
 addEventListener('hashchange',()=>{let target=document.getElementById(location.hash.slice(1));if(target?.closest('[hidden]')){reset();target.scrollIntoView()}});
 search()
}else{
 const rows=JSON.parse($('#index').textContent).map(([name,id])=>[name,'Glossary','glossary.html#'+id,norm(name)]);
 [...all('.guide-c'),...all('.cat-grid a'),...all('.read-c,.faq-item,.ext-c')].forEach((el,i)=>{
 const name=($('.guide-t,.ext-name,.read-t,.faq-q span',el)||el.firstChild).textContent.trim();
 el.id='entry-'+i;rows.push([name,$('h2',el.closest('section')).textContent,el.closest('.cat-grid')?el.getAttribute('href'):'#'+el.id,norm(el.textContent)])
 });
 search=()=>{
 const q=norm(input.value);clear.hidden=!input.value;results.replaceChildren();results.hidden=!q;if(!q)return;
 const matches=rows.filter(row=>row[3].includes(q)).sort((a,b)=>Number(norm(b[0]).startsWith(q))-Number(norm(a[0]).startsWith(q)));
 if(!matches.length){const p=document.createElement('p');p.textContent='No matches. Try a shorter phrase.';results.append(p)}
 for(const [name,group,url] of matches){
 const a=document.createElement('a'),label=document.createElement('small');a.href=url;label.textContent=group;a.append(name,label);
 if(url.startsWith('#'))a.onclick=e=>{e.preventDefault();reset();let el=$(url);if(el.matches('details'))el.open=true;el.tabIndex=-1;location.hash=url;el.focus({preventScroll:true});el.scrollIntoView()};
 results.append(a)
 }
 results.scrollTop=0
 };
 reset=()=>{input.value='';search()};
 input.onkeydown=e=>{if(e.key==='Enter')$('a',results)?.click()};
 document.addEventListener('click',e=>{if(!e.target.closest('.lookup'))results.hidden=true});
 input.onfocus=search;input.onclick=search;
 if(location.hash.startsWith('#entry-')){const el=document.getElementById(location.hash.slice(1));if(el?.matches('details'))el.open=true;el?.scrollIntoView()}
}
$('.lookup').hidden=false;input.oninput=search;clear.onclick=()=>{reset();input.focus()};
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.target.matches('input,textarea,select')){e.preventDefault();scrollTo(0,0);input.focus()}
 if(e.key==='Escape'&&e.target.closest('.lookup')){reset();input.focus()}
});
})();

