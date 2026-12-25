$('enterStudio').onclick=()=>openStudio()
const TAU=Math.PI*2
function sculpture(index){
 const T=THREE,g=new T.Group(),silver=0xbec8de,dark=0x26324e,brass=0xf7ab50,blue=0x4076d8,cyan=0x46dcca,white=0xf5efff
 function add(geo,c,x,y,z){
  let o=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,metalness:.36,roughness:.32,side:T.DoubleSide}));o.position.set(x,y,z);g.add(o);return o
 }
 const box=(x,y,z,w,h,d,c)=>add(new T.BoxGeometry(w,h,d),c,x,y,z)
 const cyl=(x,y,z,r,h,c,n=40)=>add(new T.CylinderGeometry(r,r,h,n),c,x,y,z)
 const ball=(x,y,z,r,c,h=r,d=r)=>{let o=add(new T.SphereGeometry(1,16,10),c,x,y,z);o.scale.set(r,h,d);return o}
 const tor=(x,y,z,r,t,c)=>add(new T.TorusGeometry(r,t,10,40),c,x,y,z)
 const V=(...p)=>new T.Vector3(...p)
 function rod(a,b,r,c,end=r){let v=V(...a),w=V(...b),d=w.clone().sub(v),o=add(new T.CylinderGeometry(end,r,d.length(),14),c,...v.lerp(w,.5).toArray());o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
 function array(n,fn){for(let i=0;i<n;i++){let a=i*TAU/n;fn(Math.sin(a),Math.cos(a),a,i)}}
 const sides=[-1,1]
 switch(index){
 case 0:
 box(0,.44,0,1.66,.15,.43,silver);cyl(0,.68,0,.13,.56,brass)
 for(let s of sides){
  rod([s*.55,.47,0],[s*.21,.86,0],.08,blue)
  for(let z of [-.12,.12]){rod([s*.74,.46,z],[s*.57,-.53,z],.046,dark);rod([s*.48,.46,z],[s*.4,-.5,z],.04,silver)}
  box(s*.515,-.58,0,.29,.46,.41,blue);box(s*.372,-.66,0,.07,.35,.37,dark)
  for(let j=0;j<5;j++)box(s*.34,-.8+j*.065,0,.035,.025,.32,brass)
  for(let x of [.48,.74])ball(s*x,.45,.225,.062,brass)
 }break
 case 1:
 array(5,(x,y,a)=>{
  const p=r=>[x*r,y*r,0]
  rod(p(.23),p(1),.16,cyan)
  for(let j=0;j<7;j++)rod(p(.72+j*.048),p(.745+j*.048),.207,dark)
  rod(p(.54),p(.7),.17,brass)
  for(let s of sides)rod([x*.27+s*y*.137,y*.27-s*x*.137,.13],[x*.94+s*y*.16,y*.94-s*x*.16,.13],.019,silver)
 });cyl(0,0,0,.37,.44,dark).rotation.x=Math.PI/2;tor(0,0,.23,.27,.04,silver);ball(0,0,.23,.18,brass);array(10,(x,y)=>ball(.31*x,.31*y,.23,.026,white));break
 case 2:{
 const path=new T.CatmullRomCurve3([[1,-.62,.1],[.24,-.8,0],[-.15,-.45,0],[0,.04,0],[-.16,.48,0],[-.46,.55,.04]].map(p=>V(...p)))
 for(let j=0;j<40;j++){let p=path.getPoint(j/40);ball(...p.toArray(),.035+.17*Math.sin(j*.063),silver)}
 ball(-.52,.63,0,.28,silver,.22,.21);ball(-.77,.54,.01,.22,silver,.13,.18)
 for(let s of sides){
 ball(-.63,.67,s*.18,.045,brass);rod([-.44,.74,s*.1],[-.12,1.04,s*.25],.073,silver,.001)
 const a=[.08,.03,s*.08],b=[.42,.81,s*.45]
 rod(a,b,.043,silver)
 for(let j=0;j<4;j++){const point=k=>[1.05-.1*k,.74-.21*k,s*(.78+.04*k)]
 let geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...point(j),...a,...point(j),...point(j+1)],3));geom.computeVertexNormals();add(geom,0x8673ac,0,0,0);rod(b,point(j),.02,silver,.005)}
 rod([0,-.24,s*.12],[-.22,-.52,s*.24],.085,silver,.045)
 }break}
 case 3:{
 const orange=0xed8b3a
 ball(0,-.29,0,.36,orange,.47,.27);ball(0,-.32,.17,.26,0xffddba,.31,.12);ball(0,.38,0,.55,orange,.45,.42)
 for(let s of sides){rod([s*.34,.55,0],[s*.4,1,0],.17,orange,.015);ball(s*.18,.43,.401,.045,dark,.066,.025);ball(s*.31,-.24,0,.113,orange,.3,.11);ball(s*.19,-.76,0,.155,orange,.25,.14)
 for(let j=0;j<3;j++)rod([s*.2,.25,.4],[s*.64,.18+j*.09,.34],.009,white)}
 ball(0,.29,.415,.065,0x572c35,.042,.045);break}
 case 4:
 for(let r of [.48,.93])tor(0,0,0,r,.094,silver)
 array(10,(x,y)=>ball(x*.7,y*.7,0,.187,brass));for(let z of [-.135,.135])tor(0,0,z,.7,.027,blue);break
 case 5:case 8:{
 let shape=index===5?[[0,-1],[.46,-1],[.59,-.79],[.59,.03],[.48,.33],[.16,.66],[.16,.94],[.12,.94]]:[[0,-1],[.35,-1],[.41,-.72],[.62,-.33],[.55,-.09],[.22,.36],[.18,.66],[.24,1],[.18,1]]
 let geo=new T.LatheGeometry(shape.map(p=>new T.Vector2(...p)),96),pos=geo.attributes.position
 for(let j=0;j<pos.count;j++){let f=1+.061*Math.sin(12*Math.atan2(pos.getX(j),pos.getZ(j))+pos.getY(j)*(index===5?9:1));pos.setX(j,pos.getX(j)*f);pos.setZ(j,pos.getZ(j)*f)}
 geo.computeVertexNormals();add(geo,index===5?blue:cyan,0,0,0)
 if(index===5)cyl(0,.84,0,.18,.31,silver);break}
 case 6:
 cyl(0,-.16,0,1,.1,dark);cyl(0,.11,0,.22,.59,silver)
 array(14,(x,y,a)=>{const points=[];for(let j=0;j<=12;j++){let t=j/12,r=.18+.81*t,q=a+t*.74;for(let h of [-.12,.36-.29*t])points.push(r*Math.cos(q),h,r*Math.sin(q))}
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(points,3));let ids=[];for(let j=0;j<24;j+=2)ids.push(j,j+1,j+2,j+2,j+1,j+3);geo.setIndex(ids);geo.computeVertexNormals();add(geo,silver,0,0,0)});g.rotation.x=.65;break
 case 7:cyl(0,0,0,1,.42,white,6);array(6,(x,y)=>{rod([0,.213,0],[x,.213,y],.009,dark);cyl(.64*x,-.36,.64*y,.06,.35,brass)});g.rotation.x=.47;break
 case 9:for(let i=0;i<5;i++)cyl(0,i*.147,0,1-.17*i,.15,i%2?silver:dark);cyl(0,.75,0,.1,.19,brass);g.rotation.x=.4;break
 case 10:tor(0,0,0,.82,.148,silver);for(let z of [-.085,.085])tor(0,0,z,.925,.018,brass);g.rotation.y=.55;break
 case 11:for(let s of sides){tor(.72*s,0,0,.235,.11,silver);box(s*.37,0,0,.37,.35,.16,blue).rotation.y=s*.42}box(0,0,0,.5,.35,.13,blue).rotation.x=.65;break
 case 12:cyl(0,.65,0,.24,.44,brass);cyl(0,.9,0,.14,.1,brass);box(0,.05,0,.67,.66,.36,0xdc3730)
 for(let s of sides){box(.18*s,-.62,0,.31,.64,.42,blue);rod([s*.34,.27,0],[s*.5,-.18,0],.115,0xda352e);tor(s*.5,-.24,0,.095,.045,brass);ball(.09*s,.68,.22,.023,dark)}break
 case 13:ball(0,-.12,0,.48,silver,.62,.34);ball(0,.53,0,.34,silver);ball(0,.48,.32,.11,silver)
 for(let s of sides){ball(.14*s,.58,.31,.067,dark);rod([.34*s,.13,0],[.92*s,.12,0],.12,silver);ball(.97*s,.12,0,.14,silver);rod([.2*s,-.45,0],[.2*s,-.94,0],.14,silver);ball(.2*s,-.92,.09,.17,dark,.11,.23)}break
 case 14:box(0,.27,0,2,.11,.75,silver);for(let s of sides){box(.95*s,0,0,.1,.54,.75,silver);box(.57*s,-.28,0,.85,.11,.75,silver)}g.rotation.x=.26
 }
 const bb=new T.Box3().setFromObject(g),sz=bb.getSize(V()),center=bb.getCenter(V());g.position.sub(center)
 const root=new T.Group();root.add(g);root.scale.setScalar(1.82/Math.max(sz.x,sz.y,sz.z));return root
}
function openStudio(start=0){
 show(`<div id="showroom"><div id="space"><div id="roomTop"><small id="serial"></small><h3 id="piece"></h3></div><div id="originalArt" hidden><img alt=""></div><p id="roomHint"></p></div>
 <div id="roomBar"><button id="backArt" aria-label="Previous exhibit">←</button><select id="catalog" aria-label="Choose exhibit">${models.map((n,i)=>'<option value="'+i+'">'+modelTitle(n)+'</option>').join('')}</select><button id="forthArt" aria-label="Next exhibit">→</button>
 <button id="wide">Room view</button><button id="autoSpin">Pause rotation</button><button id="magnify">Zoom +</button><button id="compare">Original render</button></div></div>`)
 let idx=start,paused=reduce,wide=false,zoom=false,original=false,renderer,world,raf,drag,still,goal=start,place=start,dist=reduce?3.65:10.1,spin=.25,pitch=.08
 const space=$('space'),catalog=$('catalog'),art=$('originalArt'),hint=$('roomHint'),count=models.length,step=TAU/count
 const studios=models.map((_,i)=>[2,3,13].includes(i)?'Blender':[5,7,10,14].includes(i)?'Rhino':'Onshape')
 function display(){
  catalog.value=idx
  $('serial').textContent=String(idx+1).padStart(2,'0')+' / 15   ·   '+studios[idx]+'   /   '+(original||still?'ORIGINAL':'3D STUDY')
  $('piece').textContent=modelTitle(models[idx])
  let img=art.firstElementChild;img.src=models[idx]+'.jpg';img.alt=modelTitle(models[idx])+' original render'
  art.hidden=!original
  if(still){still.replaceChildren(img.cloneNode());hint.textContent='Render gallery · WebGL unavailable'}
  else hint.textContent=original?'Original design by Astha Paika':wide?'Drag to look around  ·  Select a piece to approach':'Drag to rotate  ·  ← → change exhibit'
  $('wide').hidden=original;$('wide').textContent=wide?'Approach':'Room view'
  $('compare').textContent=original?'Back to 3D':'Original render'
  $('autoSpin').textContent=paused?'Spin':'Pause rotation'
  $('magnify').textContent=zoom?'Zoom −':'Zoom +'
  $('autoSpin').hidden=$('magnify').hidden=!!still||original||wide
  $('compare').hidden=!!still
 }
 function change(i){
  let delta=(i-idx+count)%count;if(delta>count/2)delta-=count
  goal+=delta;idx=(i+count)%count;spin=.25;pitch=.08;zoom=false;display()
 }
 $('backArt').onclick=()=>change(idx-1);$('forthArt').onclick=()=>change(idx+1)
 catalog.onchange=()=>change(+catalog.value)
 $('wide').onclick=()=>{wide=!wide;zoom=false;display()}
 $('magnify').onclick=()=>{zoom=!zoom;display()}
 $('autoSpin').onclick=()=>{paused=!paused;display()}
 $('compare').onclick=()=>{original=!original;display()}
 function keyboard(e){if(e.target===catalog)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();change(idx+(e.key==='ArrowLeft'?-1:1))}}
 modal.addEventListener('keydown',keyboard)
 function clean(){
  cancelAnimationFrame(raf);modal.removeEventListener('keydown',keyboard)
  world?.traverse(n=>{n.geometry?.dispose();n.material?.dispose()});renderer?.dispose()
 }
 modal.addEventListener('close',clean,{once:true})
 try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false})}
 catch(e){renderer=cpuRenderer()}
 const T=THREE,cam=new T.PerspectiveCamera(48,1,.06,65),canvas=renderer.domElement
 space.prepend(canvas);renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));world=new T.Scene()
 world.background=new T.Color(0x120e24);world.fog=new T.FogExp2(0x171126,.057)
 const pi=Math.PI
 function item(parent,geometry,material,x,y,z){const m=new T.Mesh(geometry,material);m.position.set(x,y,z);parent.add(m);return m}
 const lit=c=>new T.MeshBasicMaterial({color:c}),metal=c=>new T.MeshStandardMaterial({color:c,metalness:.36,roughness:.55})
 const ink=metal(0x29263f),slate=metal(0x413752),base=metal(0x151625),warm=lit(0xffcb83),purple=lit(0xbc91ff),bright=lit(0xf5e1ff)
 function slab(p,x,y,z,w,h,d,m){return item(p,new T.BoxGeometry(w,h,d),m,x,y,z)}
 function hoop(p,y,r,t,m){let o=item(p,new T.TorusGeometry(r,t,8,64),m,0,y,0);o.rotation.x=pi/2}
 const stations=[],exhibits=[]
 slab(world,0,-.1,0,34,.2,34,base);slab(world,0,6.1,0,34,.2,34,ink)
 for(let r of [3,6,8.4,11.6]){hoop(world,.009,r,.013,r===8.4?warm:slate);hoop(world,5.88,r,.04,purple)}
 const grid=new T.GridHelper(30,30,0x594977,0x45395f);grid.position.y=.008;world.add(grid)
 for(let i=0;i<count;i++){
  const pivot=new T.Group(),stand=new T.Group();pivot.rotation.y=-i*step;world.add(pivot);pivot.add(stand);stand.position.z=-10
  stations.push(stand)
  slab(stand,0,3,-2,5.14,6,.24,ink)
  slab(stand,0,2.8,-1.82,3.85,5.45,.12,base)
  for(const side of [-1,1]){
   slab(stand,side*2.1,3,-1.78,.24,6,.3,slate)
   slab(stand,side*1.98,2.85,-1.61,.028,5.2,.04,purple)
   slab(stand,side*1.72,2.95,-1.71,.018,4.9,.03,warm)
   slab(stand,side*1.22,.015,.36,.013,.01,3.7,slate)
  }
  for(let j=0;j<4;j++)slab(stand,0,4.56+j*.14,-1.7,2.75,.022,.045,slate)
  for(const [y,r,h,m] of [[.11,1.23,.22,slate],[.24,1.16,.05,purple],[.55,1,.6,ink],[.88,1.16,.07,warm],[.98,1.17,.13,slate],[1.06,1.08,.04,base]])item(stand,new T.CylinderGeometry(r,r,h,56),m,0,y,0)
  hoop(stand,1.09,.87,.019,purple);hoop(stand,4.3,1.01,.034,bright);hoop(stand,4.35,1.14,.025,warm)
  const piece=sculpture(i);piece.position.y=2.19;stand.add(piece);exhibits.push(piece)
 }
 world.add(new T.HemisphereLight(0xfff5ff,0xb299ee,1.75))
 const key=new T.PointLight(0xffe3bd,35,9),rim=new T.PointLight(0xb092ff,23,7),fill=new T.PointLight(0x78cfff,14,7)
 world.add(key,rim,fill)
 const sparks=new T.BufferGeometry(),coords=[]
 for(let i=0;i<380;i++)coords.push(Math.random()*24-12,Math.random()*5,Math.random()*24-12)
 sparks.setAttribute('position',new T.Float32BufferAttribute(coords,3));world.add(new T.Points(sparks,new T.PointsMaterial({color:0xffca84,size:.023})))
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,goal];canvas.setPointerCapture(e.pointerId);if(!wide)paused=true;display()}
 canvas.onpointermove=e=>{if(!drag)return;if(wide){goal=drag[2]-(e.clientX-drag[0])*.009/step
 const selected=((Math.round(goal)%count)+count)%count;if(selected!==idx){idx=selected;display()}return}spin+=(e.clientX-drag[0])*.013;pitch=Math.max(-1.5,Math.min(1.5,pitch+(e.clientY-drag[1])*.013));drag=[e.clientX,e.clientY]}
 canvas.onpointerup=e=>{
  if(wide&&drag){
   if(Math.abs(e.clientX-drag[0])<5){
    const rect=canvas.getBoundingClientRect()
    const angle=Math.atan(((e.clientX-rect.left)/rect.width*2-1)*cam.aspect*Math.tan(cam.fov*pi/360))
    goal=Math.round(place+angle/step);idx=((goal%count)+count)%count;wide=false;display()
   }else goal=Math.round(goal)
  }
  drag=null
 }
 canvas.onpointercancel=()=>{drag=null;goal=Math.round(goal)}
 let last=performance.now(),W,H
 function draw(now){
  if(!space.isConnected||!modal.open)return
  raf=requestAnimationFrame(draw)
  if(renderer.cpu&&now-last<40)return;let dt=Math.min(.12,(now-last)*.001);last=now
  if(original||document.hidden)return
  let w=space.clientWidth,h=space.clientHeight;if(!w||!h)return
  if(w!==W||h!==H){W=w;H=h;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  const ease=reduce?1:1-Math.exp(-dt*4.5)
  place+=(goal-place)*ease
  const travel=Math.min(1,Math.abs(goal-place)),target=wide?10:(zoom?2.7:3.88)*Math.max(1,.85/cam.aspect)
  dist+=(Math.min(10,target+travel*2.1)-dist)*(reduce?1:1-Math.exp(-dt*2.35))
  const a=place*step,s=Math.sin(a),c=Math.cos(a)
  cam.position.set(s*(10-dist),2.59,-c*(10-dist));cam.lookAt(s*10,2.15,-c*10)
  key.position.set(s*8-c*1.7,4.4,-c*8-s*1.7);rim.position.set(s*11.22,3.5,-c*11.22);fill.position.set(s*9+c*2,2,-c*9+s*2)
  if(!paused)spin+=dt*.43
  for(let i=0;i<count;i++){
   const diff=Math.abs(Math.atan2(Math.sin(i*step-a),Math.cos(i*step-a)))
   stations[i].visible=diff<(renderer.cpu?1.09:1.9);if(renderer.cpu)exhibits[i].visible=diff<(dist>7?1.06:.68)
   exhibits[i].rotation.set(i===idx?pitch:.12,i===idx?spin:.3,0,'YXZ')
  }
  renderer.render(world,cam)
 }
 display();raf=requestAnimationFrame(draw)
}
// A depth buffer keeps the room and exhibits interactive without GPU support.
function cpuRenderer(){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:false})
 let width,height,pixels,image,depth
 const transform=new THREE.Matrix4(),view=new THREE.Matrix4(),normal=new THREE.Matrix3()
 const cache=new WeakMap()
 function paint(obj){
  if(!obj.isMesh)return
  const geo=obj.geometry,mat=obj.material
  let data=cache.get(geo)
  if(!data){
   let a=geo.attributes.position
   data={src:a.array,xy:new Float32Array(a.count*3),idx:geo.index?.array||Array.from({length:a.count},(_,i)=>i)}
   cache.set(geo,data)
  }
  const {src,xy,idx}=data,m=transform.multiplyMatrices(view,obj.matrixWorld).elements
  let left=width,right=0,top=height,bottom=0
  for(let j=0;j<src.length;j+=3){
   let x=src[j],y=src[j+1],z=src[j+2],d=m[3]*x+m[7]*y+m[11]*z+m[15]
   let u=xy[j]=width*.5*(1+(m[0]*x+m[4]*y+m[8]*z+m[12])/d)
   let v=xy[j+1]=height*.5*(1-(m[1]*x+m[5]*y+m[9]*z+m[13])/d)
   xy[j+2]=1/d
   left=Math.min(left,u);right=Math.max(right,u);top=Math.min(top,v);bottom=Math.max(bottom,v)
  }
  if(left>=width||right<0||top>=height||bottom<0)return
  const hex=mat.color.getHex(),red=hex>>16,green=(hex>>8)&255,blue=hex&255
  const n=normal.getNormalMatrix(obj.modelViewMatrix).elements
  for(let j=0;j<idx.length;j+=3){
   let a=idx[j]*3,b=idx[j+1]*3,c=idx[j+2]*3
   const za=xy[a+2],zb=xy[b+2],zc=xy[c+2]
   if(za<=0||zb<=0||zc<=0)continue
   let x=xy[a],y=xy[a+1],u=xy[b]-x,v=xy[b+1]-y,r=xy[c]-x,s=xy[c+1]-y,det=u*s-v*r
   if(Math.abs(det)<.001||det>0&&mat.side!==THREE.DoubleSide)continue
   const x0=Math.max(0,Math.ceil(x+Math.min(0,u,r))),x1=Math.min(width-1,Math.floor(x+Math.max(0,u,r)))
   const y0=Math.max(0,Math.ceil(y+Math.min(0,v,s))),y1=Math.min(height-1,Math.floor(y+Math.max(0,v,s)))
   if(x1<x0||y1<y0)continue
   let brightness=1,shine=0
   if(!mat.isMeshBasicMaterial){
    const A=src[b]-src[a],B=src[b+1]-src[a+1],C=src[b+2]-src[a+2],D=src[c]-src[a],E=src[c+1]-src[a+1],F=src[c+2]-src[a+2]
    let nx=B*F-C*E,ny=C*D-A*F,nz=A*E-B*D
    const X=n[0]*nx+n[3]*ny+n[6]*nz,Y=n[1]*nx+n[4]*ny+n[7]*nz,Z=n[2]*nx+n[5]*ny+n[8]*nz
    const inv=(det>0?-1:1)/Math.sqrt(X*X+Y*Y+Z*Z)
    brightness=.46+.74*Math.max(0,(-.52*X+.71*Y+.46*Z)*inv)+.24*Math.abs(X*inv)
    shine=100*Math.pow(Math.max(0,(-.27*X+.42*Y+.864*Z)*inv),24)
   }
   brightness*=Math.min(1,.5+za*2.5)
   const color=0xff000000|Math.min(255,red*brightness+shine)|Math.min(255,green*brightness+shine)<<8|Math.min(255,blue*brightness+shine+5)<<16
   let db=s/det,dc=-v/det
   for(let row=y0;row<=y1;row++){
    let p=((x0-x)*s-(row-y)*r)/det,q=((row-y)*u-(x0-x)*v)/det
    for(let k=row*width+x0,end=row*width+x1;k<=end;k++,p+=db,q+=dc){
     if(p<-.00001||q<-.00001||p+q>1.00001)continue
     const z=za+p*(zb-za)+q*(zc-za)
     if(z>depth[k]){depth[k]=z;pixels[k]=color}
    }
   }
  }
 }
 return {cpu:true,domElement:canvas,setPixelRatio(){},dispose(){},setSize(w,h){
  const scale=Math.min(1,920/w,740/h)
  width=canvas.width=Math.round(w*scale);height=canvas.height=Math.round(h*scale)
  image=ctx.createImageData(width,height);pixels=new Uint32Array(image.data.buffer);depth=new Float32Array(width*height)
 },render(scene,cam){
  depth.fill(0);pixels.fill(0xff271b18)
  cam.updateMatrixWorld();scene.updateMatrixWorld();view.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
  scene.traverseVisible(obj=>{if(obj.isMesh){obj.modelViewMatrix.multiplyMatrices(cam.matrixWorldInverse,obj.matrixWorld);paint(obj)}})
  ctx.putImageData(image,0,0)
 }}
}
if(location.hash==='#studio')openStudio()
addEventListener('hashchange',()=>{if(location.hash==='#studio'&&!modal.open)openStudio()})
