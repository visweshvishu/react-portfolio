const $=s=>document.querySelector(s)
const projects=[
 ['Utsav Hub','Village festival planning, from registration to receipts.','React · Spring Boot · Android · SQLite','I built a shared workspace for festival organisers, volunteers and members. The web app can be installed as a PWA. The Android companion stores records locally so the team can keep working when connectivity drops. Live bidding and streaming require a connection.'],
 ['CareerPilot','A job search workspace with a human approval step.','Java 21 · Spring Boot · Android','I built a scanner for company career portals and a dashboard for matching roles against a résumé. I can save referral opportunities, export results to Excel and review tailored documents before applying.'],
 ['Lekka','Household expenses and shopping lists in one place.','JavaScript · CSS · PWA','I designed a monthly view of household spending with category breakdowns and a shopping list. A separate demo mode lets someone try the app with temporary entries.'],
 ['Madi','A personal diary and planner with voice input.','Android · Java','I brought a daily journal, reminders and expense tracking into one Android app. Home screen widgets give quick access to the day’s plans, and PIN settings help protect diary entries.'],
 ['eTravel','Visa requests and document approvals.','Java · Spring Boot · React · Redux · MSSQL','At Endava, I worked on a visa automation platform for employees. I built REST endpoints and React components for visa requests, document management and approvals.'],
 ['Workers’ Compensation','Pharmacy benefit management for US insurance.','Java · Healthcare','I contributed to the development and delivery of an enterprise Java application for pharmacy benefits in workers’ compensation.'],
 ['Digital Health Formulary & WTC','Healthcare applications and event integrations.','Spring Boot · React · Kafka · PostgreSQL','I worked on Digital Health Formulary and World Trade Center applications, connecting frontend screens to backend APIs and contributing to database and Kafka integrations.'],
 ['Pre-Adjudication Cloud Services','Validation for a healthcare cloud migration.','AWS · PostgreSQL · Splunk · Playwright','I supported the migration of legacy services to AWS. I used Playwright for API and UI checks, then checked logs and database records to validate the results.']
]
const icons=['M12 3l2 6 7 3-7 2-2 7-2-7-7-2 7-3z','M3 11 21 3l-8 18-2-8-8-2ZM11 13 21 3','M4 6h15v14H4Q2 20 2 18V6Q2 4 4 4L17 2M21 11h-6v4h6z','M4 5Q8 3 12 6Q16 3 20 5v15Q16 18 12 21Q8 18 4 20ZM12 6v15','M2 12l8-3V4a2 2 0 0 1 4 0v5l8 3v3l-8-2v5l3 2v2l-5-1-5 1v-2l3-2v-5l-8 2z','M8 21a5 5 0 0 1-5-5c0-3 3-5 6-8s5-6 8-6a5 5 0 0 1 5 5c0 3-3 5-6 8s-5 6-8 6ZM8 9l7 7','M1 12h5l3-8 5 16 3-8h6','M6 19a5 5 0 1 1 0-10 7 7 0 0 1 14 2 4 4 0 0 1-1 8Z']
const colors=['#fa7549','#4356ea','#087763','#864db9','#156baa','#b44560','#137782','#49589d']
const type=i=>i<4?'Personal':'Professional'
const tags=i=>'<div class="tags">'+projects[i][2].split(' · ').map(t=>'<span>'+t+'</span>').join('')+'</div>'
function render(filter){
 $('#grid').innerHTML=[1,2,3,0,4,5,6,7].map(i=>{
 const [name,summary]=projects[i]
 if(filter!=='All' && filter!==type(i))return ''
 return '<button class="project" data-project="'+i+'"><span class="art" style="--color:'+colors[i]+'"><svg viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg><b>'+name+'</b></span><small>'+type(i)+'</small><i>↗</i><strong>'+summary+'</strong></button>'
 }).join('')
}
render('All')
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
 $('.filters [aria-pressed=true]').setAttribute('aria-pressed',false)
 b.setAttribute('aria-pressed',true)
 render(b.textContent)
})
const tour=[
 ['Events','Plan the day','Organisers publish a schedule and volunteers register attendees.','Morning procession|08:30 · 24 registered','Community lunch|12:30 · 86 registered'],
 ['Ledger','Record an offering','Volunteers record offerings and issue receipts. Organisers can review income and costs together.','Offerings received|+ ₹12,000','Decorations|− ₹3,500','Balance|₹8,500'],
 ['Sync','Work offline','An Android device can hold local entries until the connection returns.','Saved on device|3 records','Waiting to sync|3 records']
]
function showStep(index){
 const [,title,desc,...rows]=tour[index]
 $('#demo').innerHTML='<div class="row">'+tour.map(([label],i)=>'<button aria-pressed="'+(index===i)+'">'+label+'</button>').join('')+'</div><h3>'+title+'</h3><p>'+desc+'</p>'+rows.map(x=>'<div class="entry">'+x.replace('|','<b>')+'</b></div>').join('')
 document.querySelectorAll('#demo button').forEach((b,i)=>b.onclick=()=>{showStep(i);$('#demo [aria-pressed=true]').focus()})
}
const dialog=$('dialog')
document.addEventListener('click',e=>{
 const project=e.target.closest('[data-project]')
 if(project){
 const i=Number(project.dataset.project)
 $('article').innerHTML='<small>'+type(i)+' project</small><h2 id="title">'+projects[i][0]+'</h2>'+tags(i)+'<p>'+projects[i][3]+'</p>'+(i===0?'<small>Interactive walkthrough · Sample data</small><div id="demo"></div>':'')
 if(!i)showStep(0)
 dialog.showModal()
 dialog.scrollTop=0
 }
 if(e.target===dialog){ const r=dialog.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close() }
 if(e.target.closest('nav a'))toggleMenu(false)
})
function toggleMenu(open){
 $('#nav').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
}
$('#menu').onclick=()=>toggleMenu(!$('#nav').classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
function theme(dark){
 document.body.classList.toggle('dark',dark)
 $('#theme').setAttribute('aria-pressed',dark)
}
try{theme(localStorage.theme==='dark')}catch{}
$('#theme').onclick=()=>{
 theme(!document.body.classList.contains('dark'))
 try{localStorage.theme=document.body.classList.contains('dark')?'dark':'light'}catch{}
}
$('#copy').onclick=async()=>{
 const link=$('[href^="mailto"]')
 try{await navigator.clipboard.writeText(link.href.slice(7));$('#copy').textContent='Copied!'}
 catch{const r=document.createRange();r.setStart(link.firstChild,0);r.setEnd(link.firstChild,link.href.length-7);getSelection().removeAllRanges();getSelection().addRange(r);$('#copy').textContent='Email selected'}
 setTimeout(()=>$('#copy').textContent='Copy email',2200)
}
