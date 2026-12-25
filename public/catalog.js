const categories=['All',...new Set(collection.map(c=>c[0]))]
const matchWork=(category,query)=>collection.reduce((acc,row,i)=>{
 const terms=query.toLowerCase().trim().split(/\s+/)
 if((category==='All'||category===row[0])&&terms.every(t=>row.slice(0,6).join(' ').toLowerCase().includes(t)))acc.push(i)
 return acc
},[])
function browse(category='All',query='',restore=null){
 show(`<section id="catalogue"><small>ASTHA PAIKA &nbsp; / &nbsp; WORK</small><h2>Project library<b>.</b></h2>
 <div class="lookup"><input id="findWork" type="search" autocomplete="off" aria-label="Search projects" placeholder="Search by project, topic or tool…"><output id="totalWork" aria-live="polite"></output></div>
 <div id="filters" role="group" aria-label="Project categories"></div><div id="findings"></div></section>`)
 const input=$('findWork'),list=$('findings')
 input.value=query
 function render(){
  const found=matchWork(category,input.value)
  $('totalWork').textContent=found.length+' / '+collection.length
  for(const btn of $('filters').children)btn.setAttribute('aria-pressed',btn.textContent===category)
  list.replaceChildren()
  for(const i of found){
   const [type,title,desc,,stack,status]=collection[i],button=document.createElement('button')
   button.innerHTML='<small>'+type+' · '+status+'</small><strong>'+title+' <b>↗</b></strong><span>'+desc+'</span><em>'+stack+'</em>'
   button.dataset.index=i
   button.onclick=()=>{const pos=list.scrollTop;project(i,()=>browse(category,input.value,{i,pos}))}
   list.append(button)
  }
  if(!found.length){list.innerHTML='<p>No matching projects.</p>';chip('findings','Clear search and filters',()=>browse())}
  list.scrollTop=0
 }
 for(const label of categories)chip('filters',label,()=>{category=label;render()})
 input.oninput=render;render()
 if(restore){list.scrollTop=restore.pos;list.querySelector('[data-index="'+restore.i+'"]')?.focus({preventScroll:true})}
 else if(matchMedia('(pointer:fine)').matches)input.focus()
}
$('browseWork').textContent='Project library ('+collection.length+') ↗'
$('browseWork').onclick=()=>browse()
$('aiWork').textContent='AI & ML ('+matchWork('AI & ML','').length+') →'
$('aiWork').onclick=()=>browse('AI & ML')
function openCatalogueLink(){if(location.hash==='#project-library')browse();if(location.hash==='#machine-learning')browse('AI & ML')}
addEventListener('hashchange',openCatalogueLink)
openCatalogueLink()
const cursor=document.createElement('div')
cursor.id='workCursor';cursor.setAttribute('aria-hidden','true');cursor.innerHTML='<span>View ↗</span>';document.body.append(cursor)
const motion=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
let frameId=0,cx=0,cy=0,tx=0,ty=0
function follow(){
 cx+=(tx-cx)*.32;cy+=(ty-cy)*.32
 cursor.style.transform='translate3d('+cx+'px,'+cy+'px,0)'
 frameId=Math.abs(cx-tx)+Math.abs(cy-ty)>.4?requestAnimationFrame(follow):0
}
function release(){cursor.classList.remove('activeCursor');cancelAnimationFrame(frameId);frameId=0}
for(const el of $('projects').children){
 el.onpointermove=e=>{
  if(e.pointerType!=='mouse'||!motion.matches||modal.open)return release()
  const r=el.getBoundingClientRect()
  el.style.setProperty('--px',e.clientX-r.left+'px');el.style.setProperty('--py',e.clientY-r.top+'px')
  tx=e.clientX+(e.clientX>innerWidth-120?-108:18);ty=e.clientY+(e.clientY<70?22:-58)
  if(!cursor.classList.contains('activeCursor')){cx=tx;cy=ty;cursor.classList.add('activeCursor')}
  if(!frameId)follow()
 }
 for(const event of ['pointerleave','pointerdown','pointercancel','click'])el.addEventListener(event,release)
}
addEventListener('blur',release);addEventListener('scroll',release,{passive:true})
const picks=document.querySelectorAll('.picks button')
picks.forEach((button,i)=>button.onclick=()=>{
 picks.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
 const indices=i?matchWork('AI & ML','').slice(0,4):[0,1,2,3]
 Array.from($('projects').children).forEach((el,j)=>{
  const n=indices[j], [tag,title,desc]=collection[n]
  el.querySelector('small').textContent=tag
  el.querySelector('h3').textContent=title
  el.querySelector('p').textContent=desc
  el.onclick=()=>project(n)
 })
})
