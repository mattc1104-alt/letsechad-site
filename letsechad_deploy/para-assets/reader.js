// Load the navigation typeface without delaying the first screen.
document.getElementById('ui-font').media='all';

(()=>{
  'use strict';
  const get = id=>document.getElementById(id);
  const all = selector=>Array.from(document.querySelectorAll(selector));
  const root = document.documentElement;
  const panels=all('.popup'), tools=document.querySelector('.tools');
  const chapters=all('main section[id]');
  const chapterLinks=all('#contents a');
  const places=all('[data-place]');

  const note=document.querySelector('.book-note');
  const bar=get('toolbar');
  const head=document.querySelector('.le-head');
  const headerHeight=()=>head ? head.getBoundingClientRect().height : 0;
  const line=bar.querySelector('.meter span');
  const prefix='letsechad.para.first.';
  function read(key){
    try{return localStorage.getItem(prefix+key)}catch{return null}
  }
  function write(key,value){
    try{
      if(value==null)localStorage.removeItem(prefix+key);
      else localStorage.setItem(prefix+key,String(value));
      return true;
    }catch{return false}
  }
  function closePanels(keep=null){
    panels.forEach(p=>{if(p!==keep)p.open=false});
  }
  document.addEventListener('click',e=>{
    const link=e.target.closest('a');
    closePanels(link?null:e.target.closest('.popup'));
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      const p=panels.find(x=>x.open);
      if(p){p.open=false;p.querySelector('summary').focus()}
    }
  });
  document.addEventListener('focusin',e=>closePanels(e.target.closest('.popup')));
  panels.forEach(p=>p.addEventListener('toggle',()=>{
    if(p.open){
      closePanels(p);
      if(p.closest('.toolbar')) fitPanel(p);
      if(p.id==='contents'){
        const current=p.querySelector('[aria-current]');
        const box=p.querySelector('.panel');
        box.scrollTop=current?Math.max(0,current.offsetTop-box.clientHeight/3):0;
      }
    }
  }));
  const theme=get('theme');
  function palette(night){
    root.classList.toggle('night',night);
    theme.setAttribute('aria-pressed',String(night));
  }
  palette(read('night')==='true');
  theme.addEventListener('click',()=>{
    const night=!root.classList.contains('night');
    palette(night);write('night',night);
  });
  function firstVisible(){
    const edge=bar.getBoundingClientRect().bottom+10;
    return places.find(el=>{
      const rect=el.getBoundingClientRect();
      return rect.height && rect.bottom>edge && rect.top<innerHeight;
    });
  }
  function preservePlace(update){
    const el=bar.getBoundingClientRect().top<=headerHeight()+1 && firstVisible();
    const y=el && el.getBoundingClientRect().top;
    update();
    if(el)window.scrollBy(0,el.getBoundingClientRect().top-y);
    track();
  }
  const steps=[90,100,110,120,130,145];
  let step=steps.indexOf(Number(read('size')));
  if(step<0)step=1;
  function resize(){
    root.style.setProperty('--zoom',String(steps[step]/100));
    get('size').textContent=steps[step]+'%';
    get('smaller').disabled=step===0;
    get('larger').disabled=step===steps.length-1;
  }
  resize();
  for(const [id,dir] of [['smaller',-1],['larger',1]]){
    get(id).addEventListener('click',()=>preservePlace(()=>{
      step=Math.min(steps.length-1,Math.max(0,step+dir));
      resize();write('size',steps[step]);
    }));
  }
  const study=get('study');
  const prompts=all('.quiz');
  function fitPanel(p){
    const r=bar.getBoundingClientRect(), panel=p.querySelector('.panel');
    const above=r.top-headerHeight(),below=innerHeight-r.bottom;
    const up=above>below;
    panel.style.top=up?'auto':'100%';
    panel.style.bottom=up?'100%':'auto';
    panel.style.maxHeight=Math.max(70,Math.max(above,below)-12)+'px';
  }
  const exercises=[
    {
      hint:'The Exodus is the clue. Who brought Israel out of Egypt?',
      clues:['Who brought Israel out of Egypt?', 'Whose story would the people already know?',''],
      reason:'Notice whose redemption story is on the calf’s lips. If you guessed one of the first two, notice what your guess assumed: that a substitute announces itself. The dangerous ones never do.'
    },{
      hint:'Think about what each generation inherited from its parents.',
      clues:['What did the reformers leave in place?', 'What did the last generation inherit?',''],
      reason:'A child could grow up, raise children and become a grandparent without ever seeing a king remove the calves.'
    },{
      hint:'Moses went up on the first of Elul. Count forty days.',
      clues:['The first of Tishrei is Rosh Hashanah. Count forty days from the first of Elul.','','The fifteenth of Tishrei begins Sukkot. Count forty days from the first of Elul.'],
      reason:'Yom Kippur marks the day Moses came down with the second tablets after the sin of the golden calf.'
    }
  ];
  prompts.forEach((q,i)=>{
    const info=exercises[i],choices=[...q.querySelectorAll('.answers button')];
    const right=q.querySelector('[data-right]'),msg=q.querySelector('[role=status]');
    const [hint,solve,retry]=q.querySelectorAll('.actions button');
    const key='answer2-'+i;
    function choose(choice,show=false){
      const complete=choice===right;
      choices.forEach(c=>c.setAttribute('aria-pressed',String(c===choice)));
      q.classList.toggle('answered',complete);
      hint.hidden=solve.hidden=complete;retry.hidden=!choice;
      if(!choice){msg.textContent='';write(key,null);return}
      if(complete){
        msg.textContent=(show?'Answer: '+right.lastChild.textContent+'. ':'Correct. ')+info.reason;
        write(key,show?'shown':'solved');
      }else{
        write(key,null);
        msg.textContent='Try again. '+info.clues[choices.indexOf(choice)];
      }
    }
    choices.forEach(c=>c.addEventListener('click',()=>choose(c)));
    hint.onclick=()=>{msg.textContent=info.hint};
    solve.onclick=()=>{choose(right,true);retry.focus({preventScroll:true})};
    retry.onclick=()=>{choose(null);choices[0].focus()};
    const prior=read(key);
    if(prior)choose(right,prior==='shown');
  });
  function mode(){
    root.classList.toggle('plain',!study.checked);
    prompts.forEach(q=>q.hidden=!study.checked);
  }
  study.checked=read('study')!=='false';mode();
  study.addEventListener('change',()=>preservePlace(()=>{mode();write('study',study.checked)}));
  const url=document.querySelector('link[rel=canonical]').href;
  const share=get('share'),copy=get('copy'),status=get('copied'),address=get('address');
  async function copyLink(){
    try{
      await navigator.clipboard.writeText(url);
      status.textContent='Link copied.';address.hidden=true;
    }catch{
      address.hidden=false;address.focus();address.select();
      status.textContent='Select and copy the link above.';
    }
  }
  copy.hidden=false;copy.onclick=copyLink;
  if(navigator.share){
    share.hidden=false;
    share.onclick=async()=>{
      try{await navigator.share({title:'Para: Uncovered',text:'A Torah Teaching for Those Coming Home by Matti Kahana',url})}
      catch(err){if(err.name!=='AbortError')await copyLink()}
    };
  }
  let saved=get(read('mark')||'');
  if(!places.includes(saved))saved=null;
  const begin=get('begin');
  function chapterName(ch){
    return chapterLinks.find(el=>el.hash==='#'+ch.id)?.textContent.replace(/^[א-ת✧✡]+/u,'').trim()||'Para: Uncovered';
  }
  function bookmark(persistent=true){
    const has=Boolean(saved);
    get('go').hidden=get('clear').hidden=!has;
    document.querySelector('.bookmark').classList.toggle('has-mark',has);
    get('save').textContent=has?'Move bookmark here':'Save my place';
    begin.querySelector('span').textContent=has?'Continue reading':'Begin reading';
    begin.hash=has?saved.id:'hashem';
    if(has){
      get('go').hash=saved.id;
      get('saved').textContent=chapterName(saved.closest('section'))+(persistent?'':' · This tab only');
    }else get('saved').textContent='No bookmark yet.';
  }
  bookmark();
  get('save').addEventListener('click',()=>{
    saved=firstVisible() || (get('blessing').getBoundingClientRect().top<0?places[places.length-1]:places[0]);
    bookmark(write('mark',saved.id));
  });
  get('clear').addEventListener('click',()=>{
    saved=null;write('mark',null);bookmark();get('save').focus();
  });
  tools.hidden=false;
  let active=null,queued=false;
  function track(){
    queued=false;
    panels.forEach(p=>{if(p.open && p.closest('.toolbar'))fitPanel(p)});
    const occupied=headerHeight()+bar.offsetHeight; const edge=occupied+Math.min(innerHeight*.27,185);
    const start=chapters[0].getBoundingClientRect().top;
    const end=chapters[chapters.length-1].getBoundingClientRect().bottom;
    const p=Math.max(0,Math.min(1,(occupied-start)/Math.max(1,end-start-innerHeight+occupied)));
    line.style.transform='scaleX('+p+')';
    let now=null;
    for(const ch of chapters){if(ch.getBoundingClientRect().top<=edge)now=ch}
    if(active!==now){
      active=now;
      get('where').textContent=now?chapterName(now):'Para: Uncovered';
      chapterLinks.forEach(link=>{
        if(now && link.hash==='#'+now.id)link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
    }
  }
  const sync=()=>{if(!queued){queued=true;requestAnimationFrame(track)}};
  window.addEventListener('scroll',sync,{passive:true});
  window.addEventListener('resize',sync);
  window.addEventListener('load',sync);
  document.addEventListener('toggle',sync,true);
  if('ResizeObserver' in window)new ResizeObserver(sync).observe(get('main'));
  track();
  let before;
  window.addEventListener('beforeprint',()=>{
    before=note.open;note.open=true;
  });
  window.addEventListener('afterprint',()=>{
    if(before!==undefined){note.open=before;before=undefined}
  });
})();

