'use strict'
const seq=n=>Array.from({length:n},(_,i)=>i),sizes=[3,4,5,6,8,10,12],dirs=[1,2,4,8],opp=d=>({1:4,2:8,4:1,8:2})[d],rot=m=>((m<<1)&15)|(m>>3)
const rng=x=>()=>((x=Math.imul(x,1664525)+1013904223>>>0)/4294967296)
function shuffle(a,r=Math.random){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[j],a[i]]=[a[i],a[j]]}return a}
function near(i,n,d){
 let z=i%(n*n),x=z%n
 return d===1?z<n?-1:i-n:d===2?x===n-1?-1:i+1:d===4?z>=n*n-n?-1:i+n:x?i-1:-1
}
const adj=(i,n)=>dirs.map(d=>near(i,n,d)).filter(j=>j>=0),direction=(i,j,n)=>dirs.find(d=>near(i,n,d)===j)
function turn(t){return {...t,m:rot(t.m),a:t.a?rot(t.a):0}}
function flow(b,n){
 let wet={},entry={},bad=[],hits=new Set,need=0,queue=[]
 b.forEach((t,i)=>{if(t.src)queue.push([i,0,t.src]);if(t.end)need++})
 for(let q=0;q<queue.length;q++){
 let [i,enter,c]=queue[q],t=b[i],channel=t.cross?(enter&5?5:10):15
 let old=wet[i]?.[channel]
 if(old){if(old!==c)bad.push(i);continue}
 if(t.shut||t.trap||t.a&&t.a!==enter||t.tint&&t.tint!==c){bad.push(i);continue}
 ;(wet[i]??={})[channel]=c; (entry[i]??={})[channel]=enter
 if(t.end){if(t.end===c)hits.add(i);else bad.push(i);continue}
 if(t.link!=null&&enter) {queue.push([t.link,0,c]);continue}
 for(let d of dirs)if(d!==enter&&(t.m&d&channel)){
 let j=near(i,n,d)
 if(j<0||!(b[j].m&opp(d)))bad.push(i)
 else queue.push([j,opp(d),c])
 }
 }
 return {wet,entry,bad,hits:hits.size,need,won:need>0&&hits.size===need&&!bad.length}
}
function path(n,r,allowed,goal){
 let list=[...allowed],a=[list[Math.floor(r()*list.length)]],seen=new Set(a),best=a.slice()
 for(let tries=0;a.length&&tries<n*n*2;tries++){
 let j=shuffle(adj(a.at(-1),n),r).find(x=>allowed.has(x)&&!seen.has(x))
 if(j===undefined){a.pop();continue}
 a.push(j);seen.add(j)
 if(a.length>best.length)best=a.slice()
 if(best.length>=goal)break
 }
 return best
}
const all=n=>seq(n*n)
function layout(n,k,r,custom){
 let layers=k===15?2:1,b=seq(n*n*layers).map(()=>({m:0})),main=[]
 function pipe(a,c=1,start=true,finish=true){
 let prev
 a.forEach((i,j)=>{
 let t=b[i],entry=j?direction(i,prev,n):0,out=j<a.length-1?direction(i,a[j+1],n):0
 if(t.m)t.cross=true
 t.m|=entry|out;t.route=c
 if(!j&&start)t.src=c
 if(j===a.length-1&&finish)t.end=c
 if(j&&out&&!t.cross)main.push([i,entry])
 prev=i
 })
 }
 function join(i,j){b[i].link=j;b[j].link=i}
 if(custom)pipe(custom)
 else if(k===3||k===4){
 let cut=Math.floor(n/2)
 for(let c of [1,2]){
 let part=all(n).filter(i=>(i<cut*n)===(c===1)),a=path(n,r,new Set(part),Math.ceil(part.length*.8))
 if(a.length<3)return
 pipe(a,c)
 }
 }else if(k===5||k===13){
 let u=1+Math.floor(r()*(n-2)),v=1+Math.floor(r()*(n-2)),row=seq(n).map(i=>u*n+i),col=seq(n).map(i=>i*n+v)
 if(n===3&&k===5)row.unshift(0)
 pipe(row)
 if(k===5)pipe(col,2)
 else{pipe(col.slice(u),1,false);b[row[v]].cross=false}
 }else if(k===15){
 let a=path(n,r,new Set(all(n)),Math.ceil(n*n*.52)),z=path(n,r,new Set(all(n)),Math.ceil(n*n*.52))
 if(Math.min(a.length,z.length)<3)return
 pipe(a,1,true,false);pipe(z.map(i=>i+n*n),1,false);join(a.at(-1),z[0]+n*n)
 }else{
 let a=path(n,r,new Set(all(n)),Math.min(n*n-1,Math.ceil(n*n*(.53+r()*.31))))
 if(a.length<Math.max(n+1,k===8?6:4))return
 if(k===8){
 let cut=Math.floor(a.length/2)
 pipe(a.slice(0,cut),1,true,false);pipe(a.slice(cut),1,false);join(a[cut-1],a[cut])
 }else pipe(a)
 }
 let loose=shuffle(seq(b.length).filter(i=>!b[i].m),r)
 if([1,14,17].includes(k)&&!loose.length)return
 for(let i of loose)b[i].m=[3,6,9,12,5,10,7][Math.floor(r()*7)]
 if(k===1)b[loose[0]]={m:0,blank:true}
 if(k===14)for(let i of loose.slice(0,n))b[i]={m:0,wall:true}
 if(k===17){let i=loose.find(i=>adj(i,n).some(j=>b[j].route));if(i==null)return
 b[i]={m:direction(i,adj(i,n).find(j=>b[j].route),n),trap:true}}
 let marked=shuffle(main.filter(([i])=>!b[i].cross),r)
 for(let [i,d] of marked.slice(0,Math.max(1,Math.floor(marked.length/4)))){
 let t=b[i]
 if(k===6)t.lock=true
 if(k===7)t.a=d
 if(k===16)t.wild=true
 if([9,10,12].includes(k))t.special=k
 }
 if(k===4)for(let t of b)t.tint=t.route||1+Math.floor(r()*2)
 return b
}
function fixed(t){return t.src||t.end||t.wall||t.lock||t.cross||t.trap||t.blank||t.link!=null}
function swap(b,i,j){[b[i],b[j]]=[b[j],b[i]]}
function solution(b,target){
 let out=[],z=b.slice()
 for(let i=0;i<b.length;i++){
 let t=z[i],goal=target[i]
 if(!goal.route||fixed(goal))continue
 if(t.shut){out.push([i,'open']);t={...t,shut:false}}
 if(t.wild&&t.m!==goal.m){out.push([i,goal.m]);continue}
 let count=0
 while(t.m!==goal.m||t.a!==goal.a&&!!goal.a){if(++count>4)throw Error('Invalid rotation');out.push([i,'rotate']);t=turn(t)}
 }
 return out
}
function apply(b,[i,x]){
 if(x==='open')b[i]={...b[i],shut:false}
 else if(x==='rotate')b[i]=turn(b[i])
 else if(b[i].wild)b[i]={...b[i],m:x}
 else swap(b,i,x)
}
function generate(n,k,seed,custom){
 let r=rng(seed)
 for(let attempt=0;attempt<160;attempt++){
 let target=layout(n,k,r,custom);if(!target||!flow(target,n).won)continue
 let b=target.slice(),ops=[],free=seq(b.length).filter(i=>!fixed(b[i]))
 if(k===1||k===2){
 let j=k===1?b.findIndex(t=>t.blank):free[0],last=-1
 for(let a=0;a<n*3;a++){
 let next=shuffle(k===1?adj(j,n).filter(i=>free.includes(i)):free,r).find(i=>i!==last&&i!==j)
 if(next==null)break
 swap(b,j,next);ops.unshift([next,j]);last=j;j=next
 }
 }else{
 for(let i of free){
 for(let j=Math.floor(r()*4);j>0;j--)b[i]=turn(b[i])
 if(b[i].special)b[i]={...b[i],shut:true}
 if(b[i].wild)b[i]={...b[i],m:7}
 }
 ops=solution(b,target)
 }
 if(!ops.length||flow(b,n).won)continue
 let z=b.slice()
 for(let op of ops)apply(z,op)
 if(flow(z,n).won)return {b,target,ops,n,k,seed}
 }
 throw Error('Could not generate '+[n,k,seed])
}
function level(l){
 let world=Math.floor((l-1)/50),part=(l-1)%50
 let k=world<18?(part%5===4?Math.floor(part/5)%(world+1):world):(l*13)%18
 let n=sizes[Math.min(6,Math.floor(world/4)+Math.floor(part/17))]
 if(l<=5)return generate(3,0,[1,8,9,2,3][l-1])
 return generate(n,k,l*7919)
}
