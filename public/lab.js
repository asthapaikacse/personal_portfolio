function planner(){
 show(`<div id="lab"><small>ROBOTICS / ROUTE PLANNING</small><h3>One robot. Three pickups.</h3>
 <p>Find the cheapest way to collect all three chips ◆. Tap a floor tile to cycle through wall, slow floor and clear floor.</p>
 <div id="racers">${['A*','Dijkstra'].map((name,i)=>`<div class="racer"><strong>${name}</strong><output></output><div class="field" id="field${i}"></div></div>`).join('')}</div>
 <div id="key"><span>◉ Start</span><span>◆ Chip</span><span>□ Floor · 1</span><span>≈ Slow · 5</span><span>■ Wall</span><span>● Route</span></div>
 <div id="labtools"><button class="btn" id="race">Run both ▷</button><button class="chip" id="skip">Show result</button><button class="chip" id="restore">Reset map</button><button class="chip" id="manual">Play Circuit Run</button></div>
 <p id="verdict" role="status"></p>
 <details><summary>How does the robot choose a route?</summary><p>Think of a warehouse robot picking three orders. A cell alone can’t tell us what it still needs to pick up, so each search state stores its location and a three-bit checklist. This map has at most 63 × 8 = 504 states.</p><p>Both searches use a binary min-heap. Dijkstra prioritizes the energy already spent. A* adds an estimate of the remaining trip. It checks every remaining pickup order using horizontal and vertical distances, ignoring walls and slow terrain. That estimate never overstates the cost, so both searches find a minimum-energy route if one exists.</p><p>Each frame reveals more of the recorded search. Lit tiles show explored locations. The counters include repeated locations with different checklists. The robot can revisit a tile on the final route.</p></details></div>`)
 const lab=$('lab'),fields=[$('field0'),$('field1')],counts=lab.querySelectorAll('output'),run=$('race')
 let map=[...maze],data=[],frame=0,paused=false,finished=false,timer
 const fixed=p=>p===0||pickups.includes(p)
 function paint(){
  fields.forEach(field=>{
   field.replaceChildren()
   map.forEach((c,p)=>{
    let cell=document.createElement('button'),label=p===0?'Start':pickups.includes(p)?'Chip':c==='#'?'Wall':c==='~'?'Slow':'Floor'
    cell.textContent=p===0?'◉':pickups.includes(p)?'◆':c==='~'?'≈':''
    cell.className=label;cell.disabled=fixed(p);cell.setAttribute('aria-label',label+' row '+(1+Math.floor(p/9))+' column '+(1+p%9))
    cell.onclick=()=>{map[p]=c==='.'?'#':c==='#'?'~':'.';prepare();field.children[p].focus({preventScroll:true})}
    field.append(cell)
   })
  })
 }
 function prepare(){
  clearTimeout(timer);paint();frame=0;paused=finished=false
  data=[solveRoute(map),solveRoute(map,false)]
  counts.forEach(out=>out.textContent='0 states')
  $('verdict').textContent='Both robots start in the top left. Run the comparison or edit either map.'
  run.textContent='Run both ▷';$('skip').disabled=false
 }
 function draw(){
  const end=Math.max(...data.map(d=>d.trace.length))
  data.forEach(({trace,path,cost},i)=>{
   let tiles=fields[i].children,seen=Math.min(trace.length,frame)
   for(let k=0;k<seen;k++)tiles[trace[k]].classList.add('seen')
   counts[i].textContent=seen+' states'+(seen===trace.length?(path.length?' · '+cost+' energy':' · blocked'):'')
   if(frame>=end&&path.length){
    let j=Math.min(path.length-1,Math.floor((frame-end)/2))
    for(let k=0;k<=j;k++)tiles[path[k]].classList.add('route')
    fields[i].querySelector('.here')?.classList.remove('here')
    tiles[path[j]].classList.add('here')
   }
  })
  if(frame>=end+2*Math.max(...data.map(d=>d.path.length))){
   finished=true;run.textContent='Replay ↻';$('skip').disabled=true
   let [a,b]=data
   $('verdict').textContent=!a.path.length?'No route reaches every chip. Remove a wall or reset the map.':'Both routes cost '+a.cost+' energy. A* explored '+a.trace.length+' states and Dijkstra explored '+b.trace.length+'. '+(a.trace.length<b.trace.length?'A* checked '+Math.round(100*(1-a.trace.length/b.trace.length))+'% fewer states.':'Both checked the same number of states.')
  }
 }
 function tick(){
  if(!lab.isConnected||!modal.open||paused)return
  frame+=frame<Math.max(...data.map(d=>d.trace.length))?2:1
  draw();if(!finished)timer=setTimeout(tick,32)
 }
 run.onclick=()=>{
  if(finished)prepare()
  if(frame&&!paused){paused=true;clearTimeout(timer);run.textContent='Resume ▷';return}
  paused=false;run.textContent='Pause Ⅱ';$('verdict').textContent='Exploring possible pickup orders…';tick()
 }
 $('skip').onclick=()=>{clearTimeout(timer);frame=Infinity;draw()}
 $('restore').onclick=()=>{map=[...maze];prepare()}
 $('manual').onclick=()=>{clearTimeout(timer);game()}
 prepare()
 if(!reduce)run.click()
}
$('routeLaunch').onclick=planner
if(location.hash==='#route')planner()
