const $=s=>document.querySelector(s)
const projects=[
 ['eTravel','Visa requests and document approvals.','Java · Spring Boot · React · Redux · MSSQL','At Endava, I worked on a visa automation platform for employees. I built REST endpoints and React components for visa requests, document management and approvals.'],
 ['Workers’ Compensation','Pharmacy benefit management for US insurance.','Java · Healthcare','I contributed to the development and delivery of an enterprise Java application for pharmacy benefits in workers’ compensation.'],
 ['Digital Health Formulary & WTC','Healthcare applications and event integrations.','Spring Boot · React · Kafka · PostgreSQL','I worked on Digital Health Formulary and World Trade Center applications, connecting frontend screens to backend APIs and contributing to database and Kafka integrations.'],
 ['Pre-Adjudication Cloud Services','Validation for a healthcare cloud migration.','AWS · PostgreSQL · Splunk · Playwright','I supported the migration of legacy services to AWS. I used Playwright for API and UI checks, then checked logs and database records to validate the results.']
]
const icons=['M2 12l8-3V4a2 2 0 0 1 4 0v5l8 3v3l-8-2v5l3 2v2l-5-1-5 1v-2l3-2v-5l-8 2z','M8 21a5 5 0 0 1-5-5c0-3 3-5 6-8s5-6 8-6a5 5 0 0 1 5 5c0 3-3 5-6 8s-5 6-8 6ZM8 9l7 7','M1 12h5l3-8 5 16 3-8h6','M6 19a5 5 0 1 1 0-10 7 7 0 0 1 14 2 4 4 0 0 1-1 8Z']
const colors=['#95c7ff','#ffaaa7','#87e6cd','#c1a5ff']
const tags=i=>'<div class="tags">'+projects[i][2].split(' · ').map(t=>'<span>'+t+'</span>').join('')+'</div>'
function render(filter){
 $('#utsav').hidden=filter==='Professional'
 $('#grid').hidden=filter==='Personal'
 $('#grid').innerHTML=projects.map(([name,summary],i)=>{
 return '<button class="project" data-project="'+i+'"><small>0'+(i+2)+'</small><span class="art" style="--color:'+colors[i]+'"><svg viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg></span><span><strong>'+name+'</strong><span class="summary">'+summary+'</span></span><i>↗</i></button>'
 }).join('')
}
render('All')
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
 $('.filters [aria-pressed=true]').setAttribute('aria-pressed',false)
 b.setAttribute('aria-pressed',true)
 render(b.textContent)
})
const dialog=$('dialog')
document.addEventListener('click',e=>{
 const project=e.target.closest('[data-project]')
 if(project){
 const i=Number(project.dataset.project)
 $('article').innerHTML='<small>Professional project</small><h2 id="title">'+projects[i][0]+'</h2>'+tags(i)+'<p>'+projects[i][3]+'</p>'
 if(!dialog.open)dialog.showModal()
 const next=document.createElement('button')
 next.className='pill'
 next.textContent='Next project →'
 next.onclick=()=>{document.querySelectorAll('.project')[(i+1)%projects.length].click();$('article button').focus()}
 $('article').append(next)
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
 const card=e.target.closest('.project')
 if(!card)return
 const r=card.getBoundingClientRect()
 const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
 card.style.setProperty('--x',x*100+'%')
 card.style.setProperty('--y',y*100+'%')

})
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

const clock=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'})
function updateTime(){$('time').textContent=clock.format(new Date())+' IST'}
updateTime()
setInterval(updateTime,15000)

// Draw a deterministic mountain lake. All movement lives in CSS.
function landscape(){
 let seed=318
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 let stars=''
 for(let i=0;i<135;i++){
 const size=random()*2+.6
 stars+='<b style="left:'+random()*100+'%;top:'+random()*80+'%;width:'+size+'px;height:'+size+'px;animation-delay:-'+random()*6+'s"></b>'
 }
 $('.stars').innerHTML=stars
 let scene='<svg viewBox="0 0 1600 380" preserveAspectRatio="none"><defs><linearGradient id="lake" x2="0" y2="1"><stop stop-color="#ffbc9f"/><stop offset=".35" stop-color="#975689"/><stop offset="1" stop-color="#181633"/></linearGradient></defs>'
 const colors=['#eb918e','#b36588','#814b82','#533975','#362957','#211b42','#111126']
 for(let layer=0;layer<7;layer++){
 const ridge=[0,0]
 for(let i=0;i<8;i++){
 const distance=1<<i
 for(let j=distance-1;j>=0;j--)ridge.splice(j+1,0,(ridge[j]+ridge[j+1])/2+(random()-.5)*104/Math.pow(1.63,i))
 }
 let points='',trees=''
 ridge.forEach((noise,index)=>{
 const x=index*6.25
 const edge=Math.abs(x-800)/800
 const y=245+layer*13-185*edge+noise+Math.sin(x/71+layer*3)*edge*28
 points+=x+','+y+' '
 if(layer>3){
 for(let k=0;k<3;k++){
 const tx=x+random()*6,h=(5+random()*random()*46)*edge*edge*(layer-3)/3
 trees+='M'+tx+' '+(y-h)+'l'+h*.2+' '+(h+6)+'h-'+h*.4+'Z'
 }
 }
 })
 scene+='<g fill="'+colors[layer]+'"><polygon points="0,390 '+points+'1600,390"/><path d="'+trees+'"/></g>'
 if(layer===2){
 scene+='<rect y="260" width="1600" height="120" fill="url(#lake)"/>'
 for(let i=0;i<360;i++){
 const x=random()*560+520,y=261+random()*110
 scene+='<rect x="'+x+'" y="'+y+'" width="'+random()*53+'" height="1.6" fill="'+(Math.abs(x-795)<random()*95?'#ffe2a6':'#412550')+'" opacity=".4"/>'
 }
 }
 }
 $('#land').innerHTML=scene+'</svg>'
}
landscape()

const tour=$('#tour'), screenButton=$('#screen'), zoom=$('#zoom')
const features=[
 ['Home','home','Start at the festival home','The first event date and shortcuts to events and offerings greet visitors. Organisers can also jump straight to people, contributions and management.'],
 ['Offerings','offerings','Track every contribution','The committee can see what arrived and what’s still promised. In this ledger, two of the six offerings are pending.'],
 ['Add offering','offerings-detail','Record a new offering','When a donor promises rice for the festival meal, a volunteer can log the quantity, value and donor, then mark it received on delivery.'],
 ['Events','events','Plan the festival together','Organisers can compare dates, venues and registrations at a glance. The clay workshop has just four places left.'],
 ['Details','events-detail','Where to meet','Open Ganesh Sthapana to check the date and venue for the opening puja, then share the details with other volunteers.'],
 ['Expenses','expenses','Check festival spending','The committee has spent ₹18,500 on the stage, food and flowers. The ₹2,600 lighting bill stays out of the total until someone marks it paid.'],
 ['Reports','reports','Share the accounts','Filter the ledger by date, category or payment status. Export the matching entries to Excel for review or PDF for the committee.'],
 ['Team','team','Find the right person','Who’s handling registrations? Search by name or filter by role to find volunteers and see each person’s responsibilities.']
]
let stage=0,requestId=0
const panels=features.map(([name,file],i)=>{
 const button=document.createElement('button')
 button.textContent=name
 button.onclick=()=>showFeature(i)
 $('#steps').append(button)
 const image=new Image()
 image.alt='Utsav Hub '+name+' screen'
 image.dataset.file='utsav/'+file+'.png'
 return image
})
async function showFeature(index){
 if(index<0||index>=features.length)return
 const id=++requestId
 const image=panels[index]
 if(!image.src)image.src=image.dataset.file
 await image.decode().catch(()=>{})
 if(id!==requestId)return
 tour.style.setProperty('--slide',index<stage?'-28px':'28px')
 stage=index
 const [,,title,caption]=features[index]
 $('#stepTitle').textContent=title
 $('#storyText').textContent=caption
 $('#position').textContent=String(index+1).padStart(2,'0')+' / '+String(features.length).padStart(2,'0')
 $('#back').disabled=!index
 $('#forward').textContent=index===features.length-1?'Finish ✓':'Next →'
 Array.from($('#steps').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
 screenButton.querySelector('img')?.remove()
 screenButton.prepend(image)
 const feature=$('.feature')
 feature.classList.remove('enter')
 void feature.offsetWidth
 feature.classList.add('enter')
 tour.scrollTop=0
 const next=panels[index+1]
 if(next&&!next.src)next.src=next.dataset.file
}
function explore(i){
 showFeature(i)
 tour.showModal()
}
$('#story').onclick=()=>explore(0)
$('.showcase').onclick=()=>explore(0)
$('#back').onclick=()=>showFeature(stage-1)
$('#forward').onclick=()=>stage===features.length-1?tour.close():showFeature(stage+1)
tour.onkeydown=e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault()
  showFeature(stage+(e.key==='ArrowRight'?1:-1))
 }
}
let start
screenButton.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
screenButton.ontouchend=e=>{
 if(!start)return
 const end=e.changedTouches[0],dx=end.clientX-start.clientX
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(end.clientY-start.clientY)){
  e.preventDefault()
  showFeature(stage+(dx<0?1:-1))
 }
 start=null
}
screenButton.onclick=()=>{
 const img=$('#zoom img')
 img.src=panels[stage].src
 img.alt=panels[stage].alt
 zoom.showModal()
 const area=$('#zoom div')
 area.scrollTo((area.scrollWidth-area.clientWidth)/2,0)
}
for(const box of [tour,zoom])box.onclick=e=>{
 if(e.target!==box)return
 const r=box.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()
}
