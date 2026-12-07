const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const cards=[...document.querySelectorAll('.template-card')],filters=[...document.querySelectorAll('.filter')],more=document.querySelector('#more-templates');let expanded=false,filter='All';
function render(){cards.forEach((card,i)=>{card.hidden=filter==='All'?!expanded&&i>=6:card.dataset.category!==filter;});filters.forEach(b=>{const active=b.dataset.filter===filter;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});more.hidden=filter!=='All'||expanded;}
filters.forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;render();}));more.addEventListener('click',()=>{expanded=true;render();});
function fit(p){if(p.clientWidth)p.firstElementChild.style.transform=`scale(${p.clientWidth/794})`;}
const papers=[...document.querySelectorAll('.paper-window')];const observer=new ResizeObserver(entries=>entries.forEach(e=>fit(e.target)));papers.forEach(p=>{observer.observe(p);fit(p);});render();
