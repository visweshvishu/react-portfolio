// Original festival postcard, drawn once at double resolution.
(() => {
const c=document.querySelector('canvas').getContext('2d')
c.scale(2,2)
let seed=80
const rnd=()=> (seed=seed*16807%2147483647)/2147483647
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function dot(x,y,r,col){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=col;c.fill()}
function line(x,y,X,Y,col,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function poly(col,...pts){c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fillStyle=col;c.fill()}
function gradient(a,b,...cols){let g=c.createLinearGradient(0,a,0,b);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g}
function glow(x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');dot(x,y,r,g)}
rect(0,0,800,680,gradient(0,450,'#16104c','#54269a','#bc438e','#ff795d','#ffcc67'))
for(let i=0;i<250;i++)dot(rnd()*800,rnd()*300,rnd()*1.6,'#fff7dc99')
glow(430,329,260,'#ffbd46')
dot(430,329,133,'#fff1ae')
for(let i=0;i<65;i++)rect(rnd()*800,230+rnd()*168,20+rnd()*150,rnd()*5,'#ffb6984a')
for(let [x,y,r] of [[198,209,89],[607,130,76],[693,245,41]]){
 glow(x,y,r,'#ff804485')
 for(let i=0;i<44;i++){
 let a=i*.143,dx=Math.cos(a),dy=Math.sin(a),s=r*(.34+rnd()*.66)
 for(let k=.19;k<1;k+=.07)dot(x+s*dx*k,y+s*dy*k+15*k*k,rnd()*1.8,k>.65?'#fff7ad':'#ffba74')
 }}
for(let j=0;j<3;j++)for(let x=0;x<800;x++){
 let y=342+j*41+24*Math.sin(x/52+j*5)+rnd()*6+18*Math.sin(x/29)
 rect(x,y,1,480-y,['#ac396c','#6e235d','#341448'][j])
}
const ink='#160f35'
function tower(x,y,s){
 c.save();c.translate(x,y);c.scale(s,s)
 rect(-71,-58,142,58,ink)
 for(let i=0;i<8;i++){
 let w=84-i*7,t=-55-i*29
 rect(-w,t-28,w*2,28,'#822143')
 for(let u=-w+4;u<w-4;u+=12){
 rect(u,t-25,7,20,'#e2572a');rect(u,t-22,3,15,'#ffad3c');dot(u+3,t-22,3,'#ffe486')
 }
 poly(ink,-w-7,t-5,w+7,t-5,w-1,t+3,1-w,t+3)
 rect(-w-6,t-6,w*2+12,3,'#ffc054')
 for(let u=-w;u<=w;u+=10)dot(u,t-4,1.9,'#fff3ac')
 for(let u of [-w+7,0,w-7]){
 rect(u-8,t-22,16,15,'#44113b')
 dot(u,t-21,8,'#44113b');dot(u,t-21,4,'#ffd354');rect(u-3,t-18,6,9,'#ff8729')
 poly('#ffb936',u-12,t-22,u,t-35,u+12,t-22,u,t-26)
 }
 }
 rect(-36,-305,72,19,'#b9372d')
 poly('#ff9032',-44,-300,-29,-319,29,-319,44,-300)
 for(let i=-3;i<=3;i++){dot(i*9,-322,4,'#ffc341');rect(i*9-1,-329,2,8,'#fff186')}
 line(0,-320,0,-378,ink,3)
 poly('#f63d1c',0,-378,23,-375,51,-361,24,-364,0,-354)
 for(let i=-3;i<=3;i++)rect(i*20-5,-46,10,46,'#fa772b')
 dot(0,-33,17,'#fff199');rect(-17,-33,34,33,'#fff199')
 glow(0,-22,64,'#ffb731')
 c.restore()
}
for(let i=0;i<46;i++){
 let x=rnd()*800,y=420+rnd()*31
 rect(x,y,52,472-y,ink)
 for(let j=0;j<5;j++)rect(x+10*j,y+7,4,7,'#ff9541')
}
tower(275,466,.44);tower(551,465,.56);tower(417,466,.92)
for(let y=469;y<680;y++){
 rect(0,y,800,1,'#20113e')
 for(let i=0;i<42;i++){
 let x=rnd()*800
 rect(x,y,3+rnd()*27,1,Math.abs(x-410)<rnd()*146?'#ff9637a8':'#bb427d59')
 }}
for(let i=0;i<112;i++){dot(i*8,463,2.7,'#ffef7a');glow(i*8,463,10,'#ff9928')}
function palm(x,y,s){
 c.save();c.translate(x,y);c.scale(s,Math.abs(s))
 poly(ink,-64,240,-36,112,-3,0,5,0,-23,112,-39,240)
 for(let i=0;i<10;i++){
 c.rotate(.64)
 for(let k=0;k<95;k+=2)line(k,-Math.sin(k/38)*29,k+8,-Math.sin(k/38)*29+Math.sin(k/31)*19+rnd()*6,ink,3)
 }
 c.restore()
}
palm(84,281,1.28);palm(161,372,.69);palm(699,331,-1);palm(794,267,-1.4)
for(let side of [0,800])for(let i=0;i<7;i++){
 let x=side?800-18*i:0
 rect(x,460+i*13,side?18*i:155+i*18,15,ink)
}
for(let [a,b,h] of [[-90,460,118],[361,896,80],[-90,224,173],[640,934,180]]){
 for(let x=a;x<b;x++){
 let y=h*Math.sin(Math.PI*(x-a)/(b-a))-22
 dot(x,y,2,ink)
 if((x-a)%23===0){line(x,y,x,y+11,ink,2);glow(x,y+13,20,'#ffa32c');dot(x,y+13,4,'#fff7ac')}
 }}
rect(0,463,800,217,gradient(463,680,'#10092700','#110b28df','#0d0925'))
for(let i=0;i<90;i++){let x=rnd()*800,y=484+rnd()*185;glow(x,y,9,'#ff922760');dot(x,y,rnd()*2,'#ffb5478a')}
})()
