(() => {
  const doc=document, root=doc.documentElement;
  root.classList.add('js');
  const nav=doc.querySelector('#navigation'), toggle=doc.querySelector('.v4-header .nav-toggle'), langButton=doc.querySelector('[data-language]');
  const KEY='patsphere-language', params=new URLSearchParams(location.search);
  let lang=params.get('lang'); if(!['th','en'].includes(lang)){try{lang=localStorage.getItem(KEY)}catch{}}
  lang=lang==='th'?'th':'en';
  const entries=[...doc.querySelectorAll('[data-th]')].map(node=>[node,node.innerHTML,node.dataset.th]);
  function language(next,explicit=false){
    lang=next; root.lang=lang;
    try{localStorage.setItem(KEY,lang)}catch{}
    for(const [node,en,th] of entries){
      if(lang==='th')node.textContent=th;else node.innerHTML=en;
    }
    if (langButton) {
      langButton.textContent=lang==='en'?'ไทย':'EN';
      langButton.setAttribute('aria-label',lang==='en'?'Switch to Thai':'Switch to English');
    }
    if(explicit){
      const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);
    }
    doc.dispatchEvent(new CustomEvent('patsphere-language',{detail:lang}));
  }
  langButton?.addEventListener('click',()=>language(lang==='en'?'th':'en',true));
  language(lang);
  const close=()=>{nav?.classList.remove('open');toggle?.setAttribute('aria-expanded','false');};
  toggle?.addEventListener('click',()=>{if(nav.classList.contains('open'))close();else{nav.classList.add('open');toggle.setAttribute('aria-expanded','true');}});
  nav?.addEventListener('click',e=>{if(e.target.closest('a'))close()});
  doc.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){close();toggle.focus();}});
  const serviceButtons=[...doc.querySelectorAll('[data-service]')], reduce=matchMedia('(prefers-reduced-motion: reduce)');
  function showService(key,{tap=false}={}){
    const button=serviceButtons.find(b=>b.dataset.service===key);
    if(!button)return false;
    const collapse=tap&&button.getAttribute('aria-expanded')==='true';
    for(const b of serviceButtons){
      const active=b===button&&!collapse;b.setAttribute('aria-expanded',String(active));
      doc.getElementById(b.getAttribute('aria-controls')).hidden=!active;
    }
    if(tap){
      history.replaceState(null,'',location.pathname+location.search+'#'+(collapse?'expertise':key));
      if(!collapse){
        const panel=doc.getElementById(button.getAttribute('aria-controls'));
        panel.focus({preventScroll:true});
        if(panel.getBoundingClientRect().top>innerHeight-160)panel.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});
      }
    }
    return true;
  }
  serviceButtons.forEach(b=>b.addEventListener('click',()=>showService(b.dataset.service,{tap:true})));
  doc.querySelectorAll('.rail a[href^="#"]').forEach(a=>a.addEventListener('click',()=>showService(a.hash.slice(1))));
  const filters=[...doc.querySelectorAll('[data-filter]')], reading=[...doc.querySelectorAll('#reading-grid [data-kind]')];
  function applyFilter(value){
    for(const filter of filters)filter.setAttribute('aria-pressed',String(filter.dataset.filter===value));
    for(const row of reading)row.hidden=value!=='all'&&row.dataset.kind!==value;
  }
  filters.forEach(b=>b.addEventListener('click',()=>applyFilter(b.dataset.filter)));
  function openHash(){
    const id=location.hash.slice(1);
    if(!id||showService(id))return;
    const target=doc.getElementById(id);
    if(!target)return;
    if(target.dataset.kind==='reflection')applyFilter('reflection');
    const details=target.closest('details');if(details)details.open=true;
  }
  openHash();addEventListener('hashchange',openHash);
  if('IntersectionObserver' in window&&!reduce.matches){
    const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target)}}),{threshold:.14});
    doc.querySelectorAll('.reveal').forEach(e=>io.observe(e));
  }
})();
