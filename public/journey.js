(()=>{
const paths={
 Work:[
 ['Stryker','2026 · Robotics R&D','Robotics R&D Intern','I work on software for hip replacement planning. One challenge is getting anatomical landmarks, implant positions and the camera into the right coordinate frames so the 3D view matches the plan.',0,['C++','Qt','QML','Git']],
 ['Hero Cycles','Jan – May 2025','R&D Designer','I prototyped an arm for an assembly line in Ludhiana. I designed the gripper to pick up parts and used CAD and Blender to visualize how the components fit together.',0,['Onshape','Blender']],
 ['AACP','Jul – Aug 2024','IoT Security Trainee','In Malerkotla, I studied how connected devices respond to network disruptions and explored ways to protect them.',1,[]],
 ['ICAII','Jun – Jul 2023','Data Science Trainee','I built a student records application in Mohali. A Tkinter interface let users look up student details and update records in a SQL database.',1,['Python','SQL']]
 ],
 Education:[
 ['Thapar Institute','Postgraduate','Computer Science & Engineering','At Thapar Institute of Engineering and Technology, my master’s work spans medical image analysis, machine learning and graph algorithms.',2,['Python','PyTorch','OpenCV'],'9.5 / 10 · First-year CGPA'],
 ['GNDEC, Ludhiana','Undergraduate','B.Tech in Computer Science & Engineering','I studied at Guru Nanak Dev Engineering College in Ludhiana, where my interests grew from programming and databases to computer vision and mechanical design.',2,[],'8.8 / 10 · CGPA'],
 ['CBSE','School','School education','I completed my Class X and Class XII studies under the Central Board of Secondary Education.',2,[],'94.2% · Class XII   /   90.4% · Class X']
 ],
 Achievements:[
 ['Research papers','2 accepted','Forecasting electricity demand','I reviewed short-term forecasting methods and worked on a hybrid model for India that combines signal decomposition, XGBoost and LSTM.',3,[]],
 ['SymPy','Open source','Symbolic mathematics','I contributed code improvements and bug fixes to SymPy, a Python library for working with mathematical expressions.',1,['Python','Git']],
 ['Hackathon','Runner-up','Game development & design','I worked as both game developer and graphics designer on our runner-up team.',3,[]],
 ['Problem solving','400+ problems','Data structures & algorithms','I’ve solved more than 400 problems across LeetCode, Coding Ninjas and GeeksforGeeks. Try the route planner here to see how I use a priority queue to guide a robot.',3,[]]
 ]}
const tools=[
 ['C++','Engineering','cplusplus','#75baff','I use C++ to manage geometry and camera transformations in robotics software.'],
 ['Qt','Engineering','qt','#75e694','I use signals and slots to keep the interface in sync with changes in C++.'],
 ['QML','Engineering','qml','#88e1c3','I bind joint sliders to rotating parts in my Qt Quick 3D arm simulator.'],
 ['Python','Research','python','#ffcf67','I prepare news datasets and compare models for NewsFormer.'],
 ['PyTorch','Research','pytorch','#ff8068','I compare vision transformers and convolutional networks for brain CT research.'],
 ['OpenCV','Research','opencv','#ae99ff','I prepare image frames for computer vision experiments.'],
 ['NumPy','Research','numpy','#75d0ff','I work with numerical arrays in my Formula 1 simulation.'],
 ['SQL','Engineering','sql','#63d7ed','I used SQL to look up and update student records at ICAII.'],
 ['Git','Engineering','git','#ff805b','I manage feature branches, rebase changes and resolve merge conflicts.'],
 ['Linux','Engineering','linux','#ffe090','I use Ubuntu for C++ builds, debugging and Python experiments.'],
 ['Blender','3D design','blender','#ffac60','I sculpted the dragon and modeled the cartoon cat in my 3D studio.'],
 ['Rhino','3D design','rhinoceros','#f3eaff','I use NURBS surfaces to model curved products like my ring and bottle.'],
 ['Onshape','3D design','onshape','#80bcff','I modeled the robotic grip and radial engine as mechanical assemblies.'],
 ['SymPy','Research','sympy','#a2d67b','I contributed fixes to the open-source symbolic mathematics library.']
]
function icon(name){
 const tool=tools.find(t=>t[0]===name)
 return '<i aria-hidden="true" class="toolIcon" style="--paint:'+tool[3]+';--mark:url(icons/'+tool[2]+'.svg)"></i>'
}
function choices(id,list,select){
 const group=$(id)
 for(const title of list){
  let b=document.createElement('button');b.textContent=title
  b.onclick=()=>{for(let el of group.children)el.setAttribute('aria-pressed',el===b);select(title)}
  group.append(b)
 }
 group.firstChild.click()
}
const calm=matchMedia('(prefers-reduced-motion: reduce)')
function tilt(el,amount){
 el.onpointermove=e=>{
  if(calm.matches||e.pointerType!=='mouse')return
  let r=el.getBoundingClientRect()
  el.style.setProperty('--x',((.5-(e.clientY-r.top)/r.height)*amount)+'deg')
  el.style.setProperty('--y',(((e.clientX-r.left)/r.width-.5)*amount)+'deg')
 }
 el.onpointerleave=()=>{el.style.removeProperty('--x');el.style.removeProperty('--y')}
}
function timeline(key){
 const list=paths[key],rail=$('trail')
 rail.replaceChildren()
 let at=0
 function render(i){
  at=(i+list.length)%list.length
  const [name,date,title,text,art,tags,score]=list[at]
  Array.from(rail.children).forEach((b,k)=>b.setAttribute('aria-pressed',k===at))
  $('moment').innerHTML=`<div class="jArt art${art}" aria-hidden="true"></div>
  <div class="jBody"><small>${name} &nbsp; / &nbsp; ${date}</small><h3>${title}</h3><p>${text}</p>
  ${score?'<strong>'+score+'</strong>':''}
  <div class="jTags">${tags.map(t=>'<a href="#stack" data-tool="'+t+'">'+icon(t)+t+'</a>').join('')}</div></div>`
  const extra={ 'Research papers':['Read about the papers ↗',()=>gotoSection('research')],'Problem solving':['Race the algorithms ↗',planner],'Hero Cycles':['View the gripper ↗',()=>viewModel(0)]}[name]
  if(extra){const b=document.createElement('button');b.className='jAction';b.textContent=extra[0];b.onclick=extra[1];$('moment').querySelector('.jBody').append(b)}
  $('moment').querySelectorAll('[data-tool]').forEach(link=>link.onclick=()=>{
    $('toolFilters').firstChild.click()
    const card=Array.from($('toolCards').children).find(c=>c.dataset.name===link.dataset.tool)
    card.click();card.focus({preventScroll:true})
    requestAnimationFrame(()=>card.scrollIntoView({block:'center'}))
  })
 }
 list.forEach(([name,date],i)=>{
  const b=document.createElement('button')
  b.innerHTML='<span>'+date+'</span><strong>'+name+'</strong>'
  b.onclick=()=>render(i);rail.append(b)
 })
 rail.onkeydown=e=>{if(['ArrowUp','ArrowDown','ArrowRight','ArrowLeft'].includes(e.key)){
  e.preventDefault();render(at+(['ArrowUp','ArrowLeft'].includes(e.key)?-1:1));rail.children[at].focus()
 }}
 render(0)
}
function deck(filter){
 const deck=$('toolCards');deck.replaceChildren()
 tools.filter(t=>filter==='All'||filter===t[1]).forEach(([title,group,id,color,usage])=>{
  const b=document.createElement('button')
  b.dataset.name=title;b.style.setProperty('--glow',color);b.setAttribute('aria-pressed','false')
  b.setAttribute('aria-label',title+' · Show use case')
  b.innerHTML=`<span class="jSpin" aria-hidden="true"><span class="jFront">${icon(title)}<strong>${title}</strong><span>↻</span></span><span class="jBack"><strong>${title}</strong>${usage}</span></span>`
  b.onclick=()=>{let flip=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',flip);b.setAttribute('aria-label',title+' · '+(flip?usage:'Show use case'))}
  tilt(b,24);deck.append(b)
 })
}
choices('paths',Object.keys(paths),timeline)
choices('toolFilters',['All','Engineering','Research','3D design'],deck)
tilt($('moment'),9)
info.skills=tools.map(t=>t[0]).join(' · ')+'. Type open stack to explore.'
info.experience='Stryker robotics R&D, Hero Cycles, AACP and ICAII. Type open journey to explore.'
})()
