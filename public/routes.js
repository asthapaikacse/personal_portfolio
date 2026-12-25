const maze=['.........','.###.###.','...#...#.','.#.###.#.','.#...#...','.###.###.','.........'].join('')
const pickups=[8,54,35]
class MinHeap {
 constructor(){this.a=[]}
 before(x,y){return x.f<y.f||x.f===y.f&&x.g>y.g}
 push(x){
  const a=this.a;let i=a.length
  while(i){let p=(i-1)>>1;if(!this.before(x,a[p]))break;a[i]=a[p];i=p}
  a[i]=x
 }
 pop(){
  const a=this.a,first=a[0],x=a.pop()
  if(a.length){let i=0
   while(i*2+1<a.length){let j=i*2+1;if(j+1<a.length&&this.before(a[j+1],a[j]))j++
    if(!this.before(a[j],x))break;a[i]=a[j];i=j}
   a[i]=x
  }
  return first
 }
}
// Each state combines the robot's position and a bit for each uncollected chip.
function solveRoute(map,smart=true,start=0,targets=pickups){
 const n=map.length,full=(1<<targets.length)-1,dist=new Float64Array(n*(full+1)).fill(Infinity),prev=new Int32Array(dist.length).fill(-1)
 const cache=new Int16Array(dist.length).fill(-1),bits=new Int16Array(n),queue=new MinHeap(),trace=[]
 targets.forEach((p,i)=>bits[p]=1<<i)
 // Lower bound: cheapest order on a grid without shelves or slow tiles.
 function bound(p,m){
  if(!smart||!m)return 0
  const key=p+m*n
  if(cache[key]>=0)return cache[key]
  let best=Infinity
  targets.forEach((q,i)=>{if(m&(1<<i))best=Math.min(best,Math.abs(p%9-q%9)+Math.abs(Math.floor(p/9)-Math.floor(q/9))+bound(q,m^(1<<i)))})
  return cache[key]=best
 }
 const root=start+(full&~bits[start])*n
 dist[root]=0;queue.push({key:root,g:0,f:bound(start,full&~bits[start])})
 while(queue.a.length){
  let {key,g}=queue.pop()
  if(g!==dist[key])continue
  let p=key%n,m=Math.floor(key/n);trace.push(p)
  if(!m){let path=[];for(let k=key;k!==-1;k=prev[k])path.push(k%n);return {path:path.reverse(),cost:g,trace}}
  for(const q of [p+1,p+9,p-1,p-9]){
   if(q<0||q>=n||Math.abs(p%9-q%9)>1||map[q]==='#')continue
   let mask=m&~bits[q],next=mask*n+q,cost=g+(map[q]==='~'?5:1)
   if(cost>=dist[next])continue
   dist[next]=cost;prev[next]=key;queue.push({key:next,g:cost,f:cost+bound(q,mask)})
  }
 }
 return {path:[],cost:Infinity,trace}
}
if(typeof module!=='undefined')module.exports={solveRoute,maze,pickups}
