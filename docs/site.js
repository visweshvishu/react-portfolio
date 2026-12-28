const $=s=>document.querySelector(s)
const projects=[
 ['eTravel','Visa requests and document approvals.','Java · Spring Boot · React · Redux · MSSQL','At Endava, I worked on a visa automation platform for employees. I built REST endpoints and React components for visa requests, document management and approvals.'],
 ['Workers’ Compensation','Pharmacy benefit management for US insurance.','Java · Healthcare','I contributed to the development and delivery of an enterprise Java application for pharmacy benefits in workers’ compensation.'],
 ['Digital Health Formulary & WTC','Healthcare applications and event integrations.','Spring Boot · React · Kafka · PostgreSQL','I worked on Digital Health Formulary and World Trade Center applications, connecting frontend screens to backend APIs and contributing to database and Kafka integrations.'],
 ['Pre-Adjudication Cloud Services','Validation for a healthcare cloud migration.','AWS · PostgreSQL · Splunk · Playwright','I supported the migration of legacy services to AWS. I used Playwright for API and UI checks, then checked logs and database records to validate the results.']
]
const icons=['M2 12l8-3V4a2 2 0 0 1 4 0v5l8 3v3l-8-2v5l3 2v2l-5-1-5 1v-2l3-2v-5l-8 2z','M8 21a5 5 0 0 1-5-5c0-3 3-5 6-8s5-6 8-6a5 5 0 0 1 5 5c0 3-3 5-6 8s-5 6-8 6ZM8 9l7 7','M1 12h5l3-8 5 16 3-8h6','M6 19a5 5 0 1 1 0-10 7 7 0 0 1 14 2 4 4 0 0 1-1 8Z']
const colors=['#156baa','#b44560','#137782','#49589d']
const tags=i=>'<div class="tags">'+projects[i][2].split(' · ').map(t=>'<span>'+t+'</span>').join('')+'</div>'
function render(filter){
 $('#utsav').hidden=filter==='Professional'
 if($('#utsav').hidden)$('video').pause()
 $('#grid').hidden=filter==='Personal'
 $('#grid').innerHTML=projects.map(([name,summary],i)=>{
 return '<button class="project" data-project="'+i+'"><span class="art" style="--color:'+colors[i]+'"><svg viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg><b>'+name+'</b></span><small>Professional</small><i>↗</i><strong>'+summary+'</strong></button>'
 }).join('')
}
render('All')
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
 $('.filters [aria-pressed=true]').setAttribute('aria-pressed',false)
 b.setAttribute('aria-pressed',true)
 render(b.textContent)
})
$('.feature').onclick=()=>{
 if($('#utsav').hidden)$('.filters button').click()
 $('video').play().catch(()=> $('video').focus({preventScroll:true}))
}
const dialog=$('dialog')
document.addEventListener('click',e=>{
 const project=e.target.closest('[data-project]')
 if(project){
 const i=Number(project.dataset.project)
 $('article').innerHTML='<small>Professional project</small><h2 id="title">'+projects[i][0]+'</h2>'+tags(i)+'<p>'+projects[i][3]+'</p>'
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
 $('#theme').title=dark?'Switch to light mode':'Switch to dark mode'
 $('#theme svg').innerHTML=dark?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>':'<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>'
}
theme(true)
try{theme(localStorage.theme!=='light')}catch{}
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

// Keep the wave behind the content, with no per-frame JavaScript.
for(let i=0;i<36;i++){
 const path=document.createElementNS('http://www.w3.org/2000/svg','path')
 path.setAttribute('d','M-10 '+(100+i*5)+' C420 '+(470-i*7)+' 635 '+(-90+i*10)+' 990 '+(160+i*3)+' S1320 '+(100-i*4)+' 1460 '+(70+i*3))
 $('#waves g').append(path)
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let paused=false
try{paused=localStorage.motion==='off'}catch{}
function updateMotion(){
 document.documentElement.classList.toggle('still',paused||reduce.matches)
 const control=$('#motion')
 control.title=paused?'Enable motion':'Pause motion'
 control.setAttribute('aria-label',control.title)
 control.querySelector('path').setAttribute('d',paused?'M7 4 20 12 7 20Z':'M8 5v14M16 5v14')
}
updateMotion()
reduce.addEventListener('change',updateMotion)
$('#motion').onclick=()=>{
 paused=!paused
 updateMotion()
 try{localStorage.motion=paused?'off':'on'}catch{}
}
document.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||paused||reduce.matches)return
 const card=e.target.closest('.feature,.project')
 if(!card)return
 const r=card.getBoundingClientRect()
 const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
 card.style.setProperty('--x',x*100+'%')
 card.style.setProperty('--y',y*100+'%')
 if(card.matches('.feature')){
 card.style.setProperty('--rx',(0.5-y)*7+'deg')
 card.style.setProperty('--ry',(x-0.5)*8+'deg')
 }
})
$('.feature').onpointerleave=()=>$('.feature').removeAttribute('style')
const links=[...document.querySelectorAll('nav a')]
function readPosition(){
 const length=document.documentElement.scrollHeight-innerHeight
 $('#progress').style.setProperty('--read',Math.min(1,Math.max(0,scrollY/Math.max(1,length))))
 const current=links.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.4).pop()
 for(const link of links){
 if(link===current)link.setAttribute('aria-current','location')
 else link.removeAttribute('aria-current')
 }
}
addEventListener('scroll',readPosition,{passive:true})
addEventListener('resize',readPosition)
new ResizeObserver(readPosition).observe(document.body)
const reveal=new IntersectionObserver(entries=>{
 for(const item of entries)if(item.isIntersecting){
 item.target.classList.add('arrive')
 reveal.unobserve(item.target)
 }
})
document.querySelectorAll('.split,footer,.heading').forEach(el=>reveal.observe(el))
