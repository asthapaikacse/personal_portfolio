const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
function libraryScene(canvas,mini=false){
const ctx=canvas.getContext('2d')
let yaw=0,pitch=.12,drag=null,zoom=1,touch=false,light=true
if(!mini){
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);touch=true}
canvas.onpointermove=e=>{if(!drag)return;yaw=Math.max(-1.04,Math.min(1.04,yaw+(e.clientX-drag[0])*.008));pitch=Math.max(-.04,Math.min(.46,pitch+(e.clientY-drag[1])*.005));drag=[e.clientX,e.clientY]}
canvas.onpointerup=canvas.onpointercancel=()=>drag=null
}
const col=(hex,m)=>'rgb('+[1,3,5].map(i=>Math.min(255,parseInt(hex.slice(i,i+2),16)*m)).join(',')+')'
let last=-100
function frame(time){
if(!canvas.isConnected||(!mini&&!canvas.closest('dialog[open]')))return
requestAnimationFrame(frame)
if(time-last<32||mini&&scrollY>innerHeight)return
last=time;let t=reduce?0:time*.001
let w=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,1.7)),h=Math.round(canvas.clientHeight*Math.min(devicePixelRatio,1.7))
if(!w||!h)return
if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
ctx.clearRect(0,0,w,h)
let a=mini?.32*Math.sin(t*1.6):yaw+(!touch?.17*Math.sin(t*.55):0),sn=Math.sin(a),cs=Math.cos(a),cp=Math.cos(pitch),sp=Math.sin(pitch),f=mini?w*.44:Math.min(w/4.9,h/4.35)*zoom
function project(x,y,z){let d=z*cs-x*sn,b=y*sp+d*cp,k=f*9/(9-b);return [w*.5+k*(x*cs+z*sn),h*(mini?.51:.51)-k*(y*cp-d*sp),b,k]}
let polys=[]
function ball(x,y,z,rx,ry,rz,c,shine=.4){
let [u,v,d,k]=project(x,y,z),r=k*Math.hypot(rx*cs,rz*sn),s=k*Math.hypot(ry*cp,rz*sp)
polys.push([d+.4*rz,()=>{ctx.save();ctx.translate(u,v);ctx.scale(r,s);let g=ctx.createRadialGradient(-.35,-.48,0,0,0,1.15);g.addColorStop(0,col(c,1+shine));g.addColorStop(.48,c);g.addColorStop(1,col(c,.42));ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,1,0,7);ctx.fill();ctx.restore()}])}
function box(x,y,z,l,m,n,c,turn=0){
let p=[];for(let i=0;i<8;i++){let X=(i&1?1:-1)*l/2,Y=(i&2?1:-1)*m/2,Z=(i&4?1:-1)*n/2;p.push(project(x+X,y+Y*Math.cos(turn)-Z*Math.sin(turn),z+Z*Math.cos(turn)+Y*Math.sin(turn)))}
for(let [ids,shade] of [[[4,5,7,6],1],[[1,0,2,3],.53],[[0,4,6,2],.7],[[5,1,3,7],.78],[[2,6,7,3],1.32],[[0,1,5,4],.56]]){
let pts=ids.map(i=>p[i]),[A,B,C]=pts
if((B[0]-A[0])*(C[1]-A[1])>(C[0]-A[0])*(B[1]-A[1]))continue
polys.push([pts.reduce((s,p)=>s+p[2],0)/4,()=>{ctx.beginPath();for(let p of pts)ctx.lineTo(p[0],p[1]);ctx.closePath();ctx.fillStyle=col(c,shade);ctx.fill()}])}}
function bot(x,y,z,s){
let b=(i,j,k,r,h,d,c)=>ball(x+i*s,y+j*s,z+k*s,r*s,h*s,d*s,c)
b(0,-.38,0,.42,.38,.35,'#9982d2');b(0,.15,0,.74,.62,.63,'#dfceff')
b(0,.12,.41,.61,.43,.3,'#17132c')
for(let i of [-1,1]){b(i*.695,.14,0,.12,.25,.22,'#a570fa');b(i*.23,.16,.704,.071,.125*(Math.cos(3*t)>.987?.16:1),.06,'#65faff');b(i*.51,-.36+.12*Math.sin(t*3+i),0,.12,.21,.11,'#e5d6ff')}
b(0,-.058,.707,.079,.023,.05,'#aa8cff')}
if(mini)bot(0,.1*Math.sin(2*t),0,1)
else{
let bg=ctx.createLinearGradient(0,0,0,h);bg.addColorStop(0,light?'#422d56':'#0e1036');bg.addColorStop(1,'#120d20');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h)
let books=['#985b67','#814a40','#624f91','#3e6a72','#c78d58','#66457e','#ac675a']
for(let i=-4;i<=4;i++){
let x=i*2,z=-2.2
box(x-1,0,z,.09,7,.56,'#583647')
for(let j=-3;j<4;j++){box(x,j,z,2,.08,.6,'#754755')
for(let k=0;k<9;k++){let height=.44+.38*Math.abs(Math.sin(i*31+j*17+k*6.7));let X=x-.83+.207*k
box(X,j+.04+height/2,z,.185,height,.4,books[Math.abs(i*3+j*17+k*5)%7])}}}
let bob=.025*Math.sin(t*2),skin='#cb805d',hair='#27192b',coat='#995cca',gold='#ffbf62'
for(let side of [-1,1])box(2.55*side,-2.05,1.06,.25,1.95,.4,'#5b3436')
box(0,-1.91,.15,4.96,1.72,.12,'#513038')
box(0,-1.02,.72,6,.18,1.95,'#8b5043')
ball(0,-.56,0,.77,.84,.43,coat)
ball(0,-.46,.29,.35,.65,.21,'#261d36')
ball(0,.1,.04,.26,.36,.23,skin)
ball(0,.89+bob,-.25,.87,.93,.71,hair)
ball(.23,1.63+bob,-.28,.49,.46,.49,'#392437')
ball(0,.74+bob,.05,.71,.77,.65,skin)
for(let i of [-1,1]){
ball(.67*i,.65+bob,0,.125,.16,.1,skin);ball(.72*i,.43+bob,.12,.06,.13,.045,gold)
ball(i*.67,1.04+bob,.12,.145,.41,.25,hair)
ball(i*.32,1.38+bob,.26,.45,.23,.32,hair)
ball(i*.32,.83+bob,.6,.326,.237,.13,gold)
ball(i*.32,.83+bob,.627,.31,.22,.136,'#211a35')
ball(i*.32-.09,.91+bob,.756,.085,.026,.012,'#ae90d8')
ball(i*.65,-.5,0,.31,.54,.31,coat)
ball(i*.61,-.74,.392,.24,.22,.51,'#ba80eb')
ball(i*.43,-.74+.042*Math.sin(t*10+i),.83,.21,.105,.21,skin)
for(let j=0;j<4;j++)ball(i*(.29+j*.095),-.76+.034*Math.sin(t*10+j+i),.99,.049,.052,.12,skin)
}
box(0,.86+bob,.728,.22,.04,.035,gold)
ball(0,.61+bob,.695,.075,.067,.061,skin)
ball(0,.405+bob,.65,.115,.028,.017,'#862e44')
box(0,-.88,.98,1.58,.075,.93,'#453755')
box(0,-.454,1.5,1.6,.94,.065,'#352c4e',.21)
ball(0,-.45,1.55,.105,.105,.018,'#dfafff')
for(let j=0;j<3;j++)box(-1.65,-.84+.17*j,.85,.89,.15,.75,books[j+1])
bot(-1.64,.18+.1*Math.cos(t*2),.74,.49)
box(1.75,-.83,.68,.7,.14,.62,'#b37147');box(1.75,-.27,.67,.075,1.1,.075,gold)
ball(1.75,.27,.68,.465,.34,.44,light?'#ffc354':'#8663aa')
ball(1.75,.115,.73,.405,.136,.42,light?'#ffdf92':'#c490ff')
}
polys.sort((a,b)=>a[0]-b[0]);for(let p of polys)p[1]()
}
requestAnimationFrame(frame)
return cmd=>{touch=true;if(cmd==='Reset'){yaw=0;pitch=.12;zoom=1;touch=false}else if(cmd==='Light')light=!light;else if(cmd==='Zoom')zoom=zoom===1?1.33:1;else yaw=Math.max(-1.04,Math.min(1.04,yaw+(cmd==='←'?-.26:.26)))}
}
libraryScene(document.getElementById('robot'),true)
if(!reduce){
let dust=document.getElementById('dust'),ctx=dust.getContext('2d')
function shimmer(t){requestAnimationFrame(shimmer);if(scrollY>innerHeight)return;let w=dust.clientWidth,h=dust.clientHeight;if(dust.width!==w||dust.height!==h){dust.width=w;dust.height=h}
ctx.clearRect(0,0,w,h);for(let i=0;i<80;i++){ctx.fillStyle=i%2?'#ffe09b':'#e1bcff';ctx.globalAlpha=.36+.34*Math.sin(t*.001+i*3);ctx.beginPath();ctx.arc((i*137.2+10*Math.sin(i+t*.0007))%w,h-((i*317+t*.008)%h),i%4*.44+.45,0,7);ctx.fill()}}
requestAnimationFrame(shimmer)}
