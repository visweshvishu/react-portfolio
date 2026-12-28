const $=s=>document.querySelector(s)
const dialog=$('dialog')
const video=$('video')
function openDemo(){
 dialog.showModal()
 dialog.scrollTop=0
}
$('.feature').onclick=e=>{
 e.preventDefault()
 openDemo()
 video.play().catch(()=>video.focus({preventScroll:true}))
}
dialog.addEventListener('close',()=>{
 video.pause()
 if(location.hash==='#utsav')history.replaceState(null,'',location.pathname+location.search)
})
if(location.hash==='#utsav')openDemo()
document.addEventListener('click',e=>{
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
 const card=e.target.closest('.feature')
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
document.querySelectorAll('.split,footer').forEach(el=>reveal.observe(el))
