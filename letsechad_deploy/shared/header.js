// Edit the links here once for all pages using this header.
(()=>{
 const header=document.querySelector('header.le-head');
 if(!header)return;
 const links=[
   ['Start Here','/#start'],
   ['Teachings','/teachings'],
   ['Free Course','/foundation'],
   ['About','/about'],
   ['Resources','/resources'],
   ['Contact','/shalom-7mQ92'],
   ['Give','/support']
 ];
 const site='https://letsechad.com';
 const menu=header.querySelector('.le-items'), button=header.querySelector('.le-toggle');
 const page=location.pathname.replace(/\.html$/,'').replace(/\/$/,'');
 const anchors=links.map(([label,path])=>{
   const a=document.createElement('a');
   a.href=site+path;a.textContent=label;
   if(path==='/support')a.className='le-give';
   if(page===path)a.setAttribute('aria-current','page');
   if(path==='/teachings' && (page==='/para'||page.startsWith('/teachings/')))a.setAttribute('aria-current','location');
   return a;
 });
 menu.replaceChildren(...anchors);
 const close=()=>button.setAttribute('aria-expanded','false');
 button.addEventListener('click',()=>button.setAttribute('aria-expanded',String(button.getAttribute('aria-expanded')!=='true')));
 document.addEventListener('click',e=>{if(!header.contains(e.target)||e.target.closest('a'))close()});
 document.addEventListener('focusin',e=>{if(!header.contains(e.target))close()});
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&button.getAttribute('aria-expanded')==='true'){close();button.focus()}
 });
 window.matchMedia('(max-width:1080px)').addEventListener('change',close);
 header.classList.add('le-ready');
})();
