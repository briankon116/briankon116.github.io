const dblp='https://dblp.org/pid/272/8278.html';
const papers=JSON.parse(document.querySelector('#paper-data')?.textContent||'[]');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function links(p,i){return '<div class="links">'+(p.pdf?'<a href="'+p.pdf+'">PDF</a>':'')+(p.link?'<a href="'+p.link+'">'+(p.link===dblp?'Bibliography':p.venue==='ACSAC'?'Conference program':'Paper / project')+'</a>':'')+(p.extra?'<a href="'+p.extra+'">'+p.extraLabel+'</a>':'')+'<button type="button" data-cite="'+i+'">Copy BibTeX</button></div>'}
function card(p,i){return '<article class="paper-card"><div class="meta">'+esc(p.venue)+' · '+p.year+'</div><h3>'+esc(p.title)+'</h3><p>'+esc(p.desc)+'</p>'+(p.award?'<div class="award">'+esc(p.award)+'</div>':'')+links(p,i)+'</article>'}
function listing(p,i){return '<article class="paper-list-item"><div class="meta">'+esc(p.venue)+'<br>'+p.year+'</div><div><h3>'+esc(p.title)+'</h3><div class="authors">'+esc(p.authors)+'</div><p>'+esc(p.desc)+'</p>'+(p.award?'<div class="award">'+esc(p.award)+'</div>':'')+links(p,i)+'</div></article>'}
const path=location.pathname.split('/').filter(Boolean)[0]||'home';
const page=path==='posts'?'post':['home','publications','writing','now','about','cv','posts'].includes(path)?path:'home';
document.querySelectorAll('.page').forEach(el=>el.hidden=el.id!==page);
document.querySelectorAll('nav a').forEach(el=>{if(el.dataset.page===page){el.classList.add('active');el.setAttribute('aria-current','page')}});
if(document.querySelector('#featured'))document.querySelector('#featured').innerHTML=papers.map((p,i)=>p.featured?card(p,i):'').join('');
if(document.querySelector('#cv-papers'))document.querySelector('#cv-papers').innerHTML='<ol>'+papers.map(p=>'<li>'+esc(p.authors)+'. “'+esc(p.title)+'.” <i>'+esc(p.venue)+'</i>, '+p.year+'.</li>').join('')+'</ol>';
let search=document.querySelector('#search'),year=document.querySelector('#year');
function render(){let q=search.value.trim().toLowerCase(),y=year.value;let matches=papers.map((p,i)=>({p,i})).filter(({p})=>(!y||p.year==y)&&(!q||[p.title,p.authors,p.venue,p.desc,p.award].join(' ').toLowerCase().includes(q)));document.querySelector('#count').textContent=matches.length+' publication'+(matches.length===1?'':'s');document.querySelector('#papers').innerHTML=matches.length?matches.map(({p,i})=>listing(p,i)).join(''):'<p>No publications match your search.</p>'}
if(search&&year){search.addEventListener('input',render);year.addEventListener('change',render);render();}
document.addEventListener('click',async e=>{let el=e.target.closest('[data-cite]');if(!el)return;let p=papers[Number(el.dataset.cite)],key=p.authors.split(',')[0].split(' ').pop().toLowerCase()+p.year+p.title.split(/[^a-zA-Z]/)[0].toLowerCase();let cite='@inproceedings{'+key+',\n  title = {'+p.title+'},\n  author = {'+p.authors.split(', ').join(' and ')+'},\n  booktitle = {'+p.venue+'},\n  year = {'+p.year+'}\n}';try{await navigator.clipboard.writeText(cite)}catch{let t=document.createElement('textarea');t.value=cite;document.body.append(t);t.select();document.execCommand('copy');t.remove()}el.textContent='Copied';setTimeout(()=>el.textContent='Copy BibTeX',1800)});
const theme=document.querySelector('#theme');function setTheme(t){document.documentElement.dataset.theme=t;theme.textContent=t==='dark'?'☀':'☾';theme.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode')}let stored;try{stored=localStorage.getItem('bk-theme')}catch{}setTheme(stored||'light');theme.addEventListener('click',()=>{let t=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(t);try{localStorage.setItem('bk-theme',t)}catch{}});
document.querySelector('#print')?.addEventListener('click',()=>window.print());

if(location.hash)requestAnimationFrame(()=>{let target=document.getElementById(location.hash.slice(1));if(target)target.scrollIntoView()});
