const $=id=>document.getElementById(id),modal=$('modal'),inside=$('inside'),log=$('history'),input=$('input'),term=$('term')
const linkedin='https://www.linkedin.com/in/astha-paika-6b925b22b/'
document.querySelector('.in').href=linkedin
$('menu').onclick=()=>$('links').classList.toggle('open')
$('links').onclick=()=>$('links').classList.remove('open')
onscroll=()=>{let current='home';for(let a of $('links').children){if(document.querySelector(a.hash).getBoundingClientRect().top<150)current=a.hash.slice(1)}
for(let a of $('links').children)a.classList.toggle('active',a.hash==='#'+current)}
const projects=collection.slice(0,4)
function show(html){inside.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
$('close').onclick=()=>modal.close()
function project(n,back=null){
 const [category,title,desc,body,stack,status,url]=collection[n]
 show('<div class="caseFile"><small>'+category+' &nbsp; / &nbsp; '+status+'</small><h3>'+title+'</h3><p>'+desc+' '+body+'</p><div class="tags">'+stack.split(' · ').map(t=>'<span>'+t+'</span>').join('')+'</div>'+(n===armIndex?'<svg viewBox="0 0 320 150" width="100%"><path d="M60 135H130" stroke="#718486" stroke-width="6"/><path id="arm" stroke="#57f7de" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle id="wrist" fill="white" r="8"/></svg><label>Elbow angle <input type="range" min="-60" max="100" value="45" id="joint"><output id="angle"></output></label>':'')+'<div id="caseLinks"></div><div id="caseFoot"></div></div>')
 const out=(name,href)=>{const a=document.createElement('a');a.href=href;a.className='outline';a.target='_blank';a.rel='noopener noreferrer';a.textContent=name+' ↗';$('caseLinks').append(a)}
 if(url?.startsWith('https'))out(category==='Games'?'Open game':'Repository',url)
 if(url?.endsWith('.html'))out('Launch demo',url)
 if(url==='Trace.html')out('Read pilot study','Study.html')
 if(url==='route')chip('caseLinks','Try route planner',planner)
 if(url==='game')chip('caseLinks','Play now',game)
 if(url==='research')chip('caseLinks','View papers',()=>gotoSection('research'))
 chip('caseFoot',back?'← Back to results':'Project library',back||(()=>browse()))
 if(!back&&n<4)chip('caseFoot','Next featured →',()=>project((n+1)%4))
 if(n===armIndex){let update=()=>{let a=+$('joint').value,t=(a-40)*Math.PI/180,x=165+76*Math.cos(t),y=76+76*Math.sin(t);$('arm').setAttribute('d','M95 135L165 76L'+x+' '+y);$('wrist').setAttribute('cx',x);$('wrist').setAttribute('cy',y);$('angle').value=a+'°'};$('joint').oninput=update;update()}}
projects.forEach(([tag,title,desc],n)=>{let el=document.createElement('button');el.className='row';el.innerHTML='<small>'+tag+'</small><div><h3>'+title+'</h3><p>'+desc+'</p></div><span>↗</span>';el.onclick=()=>project(n);$('projects').append(el)})
function contact(){show('<small>CONNECT</small><h3>Find Astha Paika</h3><p>For research collaborations, robotics projects or a conversation about books, email me at <a href="mailto:asthapaika647@gmail.com">asthapaika647@gmail.com</a>.</p><a class="btn" href="https://github.com/asthapaikacse">GitHub ↗</a> <a class="outline" href="'+linkedin+'">LinkedIn ↗</a>')}
$('connect').onclick=contact
function book(){show('<small>PLEASE HOLD FOR SUNDAY</small><h3>Prologue · Four Seats</h3><p>On my thirtieth birthday, my best friend remembered my favourite flavour of ice cream.\n\nA year earlier, she had forgotten that I was waiting for her.\n\nI hadn’t forgotten either incident.\n\nFour chairs stood around the table. Joseph was trying to make an old recording play. Guri was making a ceremony of removing the lids from four little tubs of butterscotch. Nilofer, who had arrived with her arms full of mugs, had already told me three things she disliked about my haircut.\n\n“Fourteen minutes until you start telling us about your thesis,” she said.\n\n“Twelve, if you upset me.”\n\n“Lovely. Some things survive.”</p><small>ASTHA PAIKA</small>')}
$('read').onclick=book
const info={reading:'Astha has read three books. '+Array.from(document.querySelectorAll('.reading h3')).map(el=>el.textContent).join(' · '),research:'I compare machine learning methods for electricity demand forecasting, study brain CT classification and investigate graph source detection. My two accepted papers cover short-term energy demand forecasting and a hybrid VMD-XGBoost-LSTM framework for India.',models:'I make 3D models in Onshape, Rhino and Blender. Explore my robotic grip, radial engine and character sculpts in the 3D studio.',about:'Astha Paika works on robotics software, medical imaging and computer vision. She also writes fiction and poetry.',skills:'C++, Qt, QML, Python, OpenCV, PyTorch, Git and Linux.',projects:projects.map(x=>x[1]).join(' · ')+'. Type catalog for the full collection.',education:'Master’s in Computer Science and Engineering at Thapar. First-year CGPA 9.5/10.',experience:'Robotics R&D intern at Stryker.',hobbies:'Astha writes poems, works on a comic book and wrote Please Hold for Sunday, a novel about friendship.'}
function jarvis(){show('<small>JARVIS / LOCAL GUIDE</small><h3>What would you like to know?</h3><div id="topics"></div><p id="reply" aria-live="polite">I use built-in answers. Try “Where does Astha study?” or choose a topic.</p><form id="ask"><input aria-label="Question" placeholder="Ask about Astha…" required><button>Ask ↗</button></form>')
function answer(q){q=q.toLowerCase();if(/machine learning|ai projects|ml projects|ai & ml/.test(q))return browse("AI & ML");if(/project|catalog/.test(q))return browse();if(/studio/.test(q))return openStudio();if(/route|dijkstra|algorithm|pathfind/.test(q))return planner();if(/paper|research|forecast/.test(q))return $('reply').textContent=info.research;if(/models|design|3d/.test(q))return $('reply').textContent=info.models;if(/game|play/.test(q))return game();if(/contact|connect|linkedin|github/.test(q))return contact();if(/books read|novels|reading|how many books/.test(q))return $('reply').textContent=info.reading;if(/read|excerpt/.test(q))return book();let key=[/skill|language|tool|tech/,/study|studies|educat|college|university|academic|cgpa|thapar/,/project|research|built|build/,/work|intern|experience|stryker/,/writ|book|poem|comic|hobb|novel/,/about|who|hello|hi\b|astha/].findIndex(re=>re.test(q));$('reply').textContent=info[['skills','education','projects','experience','hobbies','about'][key]]||'I don’t have that answer yet. Choose a topic above.'}
for(let name of [...Object.keys(info),'read excerpt','studio','route','play game','contact'])chip('topics',name,()=>answer(name))
$('ask').onsubmit=e=>{e.preventDefault();answer(e.target.elements[0].value);e.target.reset()}}
$('jarvis').onclick=jarvis
function chip(id,name,fn){let el=document.createElement('button');el.className='chip';el.textContent=name;el.onclick=fn;$(id).append(el)}
let past=[],index=0
function resize(big){term.classList.toggle('big',big);$('expand').textContent=big?'×':'⛶';$('expand').ariaLabel=big?'Shrink terminal':'Expand terminal';if(big)input.focus()}
$('expand').onclick=()=>resize(!term.classList.contains('big'))
const sections={projects:'work',research:'research',models:'models',journey:'journey',stack:'stack',books:'creative'}
const actions={catalog:()=>browse(),ml:()=>browse("AI & ML"),studio:()=>openStudio(),route:()=>planner(),game,jarvis,contact,book,arm:()=>project(armIndex),library:enterScene,papers:()=>gotoSection('research'),gallery:()=>gotoSection('models')}
function gotoSection(id){dismiss();modal.close();$(id).scrollIntoView()}
function dismiss(){term.hidden=true;resize(false)}
function welcome(){log.textContent='AsthaOS 2.0   /   Local portfolio shell\nTry “ls”, “open models” or “library”. Tab completes commands.\n'}
function launch(){term.hidden=false;if(!log.textContent)welcome();input.focus()}
$('launch').onclick=launch;$('dismiss').onclick=dismiss
const commands=[...Object.keys(info),...Object.keys(actions),'whoami','ls','help','clear','history','exit',...Object.keys(sections).map(x=>'open '+x)]
function run(raw){
let q=raw.trim().toLowerCase();if(!q)return;past.push(q);index=past.length;input.value=''
if(q==='clear'){log.textContent='';return}
if(q==='exit')return dismiss()
let line=document.createElement('b');line.textContent='astha ❯ '+q+'\n';log.append(line)
let msg='';if(q==='whoami')q='about'
if(q==='help')msg='Read    about · skills · education · experience · hobbies\nBrowse  ls · open projects · open research · open models · open journey · open stack · open books\nLaunch  catalog · ml · studio · route · library · game · arm · book · jarvis · contact\nShell   history · clear · exit · Tab to complete · ↑ ↓ to recall'
else if(q==='ls')msg=Object.keys(sections).join('  /  ')
else if(q==='history')msg=past.slice(-15).join('  ·  ')
else if(Object.hasOwn(info,q))msg=info[q]
else if(Object.hasOwn(actions,q)){msg='Opening '+q+'…';actions[q]()}
else if(q.startsWith('open ')&&Object.hasOwn(sections,q.slice(5))){gotoSection(sections[q.slice(5)]);msg='Opened '+q.slice(5)}
else msg='Unknown command. Try help or press Tab.'
log.append(document.createTextNode(msg+'\n'));log.scrollTop=log.scrollHeight
}
document.addEventListener('keydown',e=>{if(modal.open)return
if(e.key==='Escape')dismiss()
if(e.key==='/'&&term.hidden){e.preventDefault();launch()}
if(e.key==='Tab'&&document.activeElement===input&&input.value){let matches=commands.filter(x=>x.startsWith(input.value.toLowerCase()));if(matches.length){e.preventDefault();input.value=matches[0];if(matches.length>1)log.append(document.createTextNode(matches.join(' · ')+'\n'));log.scrollTop=log.scrollHeight}}})
$('command').onsubmit=e=>{e.preventDefault();run(input.value)}
input.onkeydown=e=>{if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();index=Math.max(0,Math.min(past.length,index+(e.key==='ArrowUp'?-1:1)));input.value=past[index]||''}}
for(let name of ['help','about','catalog','papers','studio','route','library','game','jarvis','clear'])chip('quick',name,()=>run(name))
let move
function game(){
show('<small>ARCADE / CIRCUIT RUN</small><h3>Collect all three chips ◆</h3><div id="board"></div><p id="note" aria-live="polite"></p><div class="pad"><button class="chip" data-d="-9">↑</button><br><button class="chip" data-d="-1">←</button><button class="chip" data-d="9">↓</button><button class="chip" data-d="1">→</button><button class="chip" id="reset">Reset</button></div><div id="guides"></div>')
const map=maze
let pos=0,steps=0,items=new Map([[8,'Robotics · Astha built a 3D arm simulator.'],[54,'Writing · Astha wrote Please Hold for Sunday.'],[35,'Research · Astha studies how rumours spread through networks.']]),best
try{best=localStorage.getItem('circuit-best')}catch{}
function draw(note){$('board').innerHTML=Array.from(map,(c,i)=>'<div class="'+(i===pos?'bot':c==='#'?'wall':'')+'">'+(i===pos?'◉':items.has(i)?'◆':'')+'</div>').join('');$('note').textContent=(3-items.size)+'/3 · '+steps+(steps===1?' move':' moves')+(best?' · Best '+best:'')+'\n'+note}
move=d=>{let n=pos+d;if(!items.size||map[n]!=='.'||Math.abs(n%9-pos%9)>1)return;pos=n;steps++;let found=items.get(pos);items.delete(pos);draw(found||'Use arrows, WASD or the controls below.')
if(!items.size){best=Math.min(+best||Infinity,steps);try{localStorage.setItem('circuit-best',best)}catch{}draw(found+' All chips collected!');chip('note','Read the novel opening',book);chip('note','Explore the arm',()=>project(armIndex))}}
chip('guides','A* hint',()=>{
 if(!items.size)return
 let plan=solveRoute(map,true,pos,[...items.keys()])
 draw('Move '+({1:'right →','-1':'left ←',9:'down ↓','-9':'up ↑'}[plan.path[1]-pos])+'. Shortest remaining route: '+plan.cost+' moves.')
 $('board').children[plan.path[1]].style.outline='2px solid #ffcf8c'
})
chip('guides','Race A* vs Dijkstra',planner)
document.querySelectorAll('[data-d]').forEach(el=>el.onclick=()=>move(+el.dataset.d));$('reset').onclick=game;draw('Use arrows, WASD or the controls below.')}
document.querySelectorAll('[data-game]').forEach(el=>el.onclick=game)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.open)resize(false);if(modal.open&&$('board')){let d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9,a:-1,d:1,w:-9,s:9}[e.key];if(d){e.preventDefault();move(d)}}})
const models=['Robotic_Grip','Radial_Engine','Dragon','Cartoon_Cat','Ball_Bearing','Bottle','Centrifugal_Blade_Impeller_Design','Coffee_Table','Flower_Vase','Arandela_Mechanism','Ring','Twisted_Connector','Lego','cartoon','table1']
const modelTitle=n=>({cartoon:'Cartoon character',table1:'Furniture',Lego:'Modular figure',Centrifugal_Blade_Impeller_Design:'Centrifugal impeller'}[n]||n.replaceAll('_',' '))
function viewModel(i){let n=models[i];show('<small>DESIGN / '+(i+1)+' OF 15</small><h3>'+modelTitle(n)+'</h3><img alt="'+modelTitle(n)+'" src="'+n+'.jpg"><div id="picker"></div>');chip('picker','← Previous',()=>viewModel((i+14)%15));chip('picker','Next →',()=>viewModel((i+1)%15))}
models.forEach((n,i)=>{let btn=document.createElement('button');btn.innerHTML='<img loading="lazy" src="'+n+'.jpg" alt="">'+modelTitle(n)+' <span>↗</span>';btn.onclick=()=>openStudio(i);$('gallery').append(btn)})
$('more').onclick=()=>{let grid=$('gallery');grid.hidden=!grid.hidden;$('more').textContent=grid.hidden?'Browse all 15 ↓':'Hide collection ↑';$('more').setAttribute('aria-expanded',!grid.hidden)}
function enterScene(){show('<canvas id="world" aria-label="3D library with Astha typing at her desk. Drag to rotate."></canvas><div id="dock"><small>DRAG TO ROTATE</small></div>');let control=libraryScene($('world'));for(let name of ['←','→','Zoom','Light','Reset'])chip('dock',name,()=>control(name));chip('dock','Projects',()=>browse());chip('dock','AI & ML',()=>browse('AI & ML'));chip('dock','Models',()=>gotoSection('models'));chip('dock','Books',()=>gotoSection('creative'));chip('dock','JARVIS',jarvis)}
$('enter').onclick=enterScene
document.querySelectorAll('.artPage').forEach(page=>{
 page.onclick=()=>{
  show('<button id="artZoom" class="chip">Zoom in +</button><div class="artViewer" tabindex="0"></div>')
  const viewer=inside.querySelector('.artViewer'),img=page.firstElementChild.cloneNode()
  viewer.append(img)
  $('artZoom').onclick=img.onclick=()=>{
   const big=viewer.classList.toggle('enlarged')
   $('artZoom').textContent=big?'Fit page −':'Zoom in +'
   viewer.scrollTo(0,0)
  }
 }
})
$('viewComic').onclick=()=>$('comic').querySelector('.artPage').click()
