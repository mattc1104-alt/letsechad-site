(()=>{
 const bar=document.querySelector('.bar');
 if(!bar)return;
 const root=document.documentElement, menu=bar.querySelector('details'), article=document.querySelector('.reading');
 const get=k=>{try{return localStorage.getItem('echad.'+k)}catch{}};
 const set=(k,v)=>{try{localStorage.setItem('echad.'+k,v)}catch{}};
 let size=Number(get('size'))||116, dark=get('night')==='true';
 const night=bar.querySelector('#night');
 function apply(){
 size=Math.min(155,Math.max(105,size));
 root.style.setProperty('--size',size/100+'rem');
 root.toggleAttribute('data-night',dark);
 night.setAttribute('aria-pressed',String(dark));
 set('night',dark);set('size',size);progress();
 }
 function progress(){
 const box=article.getBoundingClientRect(), top=bar.getBoundingClientRect().bottom;
 bar.querySelector('i').style.width=100*Math.min(1,Math.max(0,(top-box.top)/Math.max(1,box.height-innerHeight+top)))+'%';
 }
 const nav=menu.querySelector('nav');
 article.querySelectorAll('h2').forEach((h,i)=>{
 if(!h.id)h.id='part-'+(i+1);
 const link=document.createElement('a');link.href='#'+h.id;link.textContent=h.textContent;nav.append(link);
 });
 if(!nav.children.length)menu.hidden=true;
 document.addEventListener('click',e=>{if(!menu.contains(e.target)||e.target.closest('a'))menu.open=false});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});
 bar.querySelector('#larger').onclick=()=>{size+=10;apply()};
 bar.querySelector('#smaller').onclick=()=>{size-=10;apply()};
 night.onclick=()=>{dark=!dark;apply()};
 const share=bar.querySelector('#share');
 share.onclick=async()=>{
 const url=document.querySelector('link[rel=canonical]').href;
 try{if(navigator.share)await navigator.share({title:document.title,url});
 else{await navigator.clipboard.writeText(url);share.textContent='Copied';setTimeout(()=>share.textContent='Share',2000)}}
 catch(e){if(e.name!=='AbortError')prompt('Copy this link',url)}
 };
 bar.hidden=false;apply();addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);addEventListener('load',progress);
})();
