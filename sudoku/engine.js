const seq=n=>Array.from({length:n},(_,i)=>i)
function random(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
function mix(a,r=Math.random){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const shapes={4:2,6:2,9:3,12:3,16:4}
function build(n,v,seed){
 let rand=random(seed),h=shapes[n],w=n/h,L=v===4?21:n,N=L*L,groups=[],region=[],sol=Array(N).fill(0),extra=[],parity={},marks={},peers=seq(N).map(()=>new Set)
 function order(h){return mix(seq(n/h),rand).flatMap(i=>mix(seq(h),rand).map(j=>i*h+j))}
 function board(y,x){
 let rows=order(h),cols=order(w),nums=mix(seq(n).map(i=>i+1),rand)
 let cells=seq(n).map(i=>seq(n).map(j=>(y+i)*L+x+j))
 let boxes=seq(n).map(()=>[]),map={}
 cells.forEach((row,i)=>row.forEach((k,j)=>{
 let t=v===1?+'123456789456789123789123456935241867617538294842697531298314675371865942564972318'[i*n+j]-1:v===7?(i*3+Math.floor(i/3)+j)%9:(rows[i]*w+Math.floor(rows[i]/h)+cols[j])%n
 if(sol[k])map[t]=sol[k]
 boxes[Math.floor(i/h)*h+Math.floor(j/w)].push(k);row[j]=k
 }))
 let free=nums.filter(a=>!Object.values(map).includes(a))
 cells.forEach((row,i)=>row.forEach((k,j)=>{
 let t=v===1?+'123456789456789123789123456935241867617538294842697531298314675371865942564972318'[i*n+j]-1:v===7?(i*3+Math.floor(i/3)+j)%9:(rows[i]*w+Math.floor(rows[i]/h)+cols[j])%n
 sol[k]=map[t]??=free.pop()
 }))
 if(v===2){
 // Exchange equal digits across neighbouring regions while keeping each connected.
 for(let b of mix([0,1,3,4,6,7],rand)){
 let A=boxes[b],B=boxes[b+1],edge=(b%3)*3+2
 let a=A.find(k=>k%n===edge&&B.some(j=>j%n===edge+1&&sol[k]===sol[j]))
 if(a!==undefined){let j=B.find(k=>sol[k]===sol[a]);A[A.indexOf(a)]=j;B[B.indexOf(j)]=a}
 }}
 boxes.forEach(box=>box.forEach(i=>region[i]=Math.floor(groups.length/n)*n+boxes.indexOf(box)))
 groups.push(...cells,...seq(n).map(j=>cells.map(r=>r[j])),...boxes)
 }
 if(v===4){board(6,6);for(let y of [0,12])for(let x of [0,12])board(y,x)}else board(0,0)
 let active=seq(N).filter(i=>sol[i])
 if(v===1)groups.push(seq(n).map(i=>i*n+i),seq(n).map(i=>i*n+n-1-i))
 if(v===2&&region.every((b,i)=>b===Math.floor(i/27)*3+Math.floor(i%9/3)))return build(n,v,seed+1)
 groups.forEach(g=>g.forEach(i=>g.forEach(j=>{if(i!==j)peers[i].add(j)})))
 if(v===7)for(let i of active)for(let j of active)if(Math.abs(i%L-j%L)*Math.abs(Math.floor(i/L)-Math.floor(j/L))===2)peers[i].add(j)
 if(v===5)for(let i of mix(active,rand).slice(0,38))parity[i]=sol[i]%2
 if(v===3||v===6){
 for(let y=0;y<n;y++)for(let x=0;x<n;){
 let i=y*n+x,len=v===3?(x===0&&rand()<.5?3:Math.min(2,n-x)):2
 if(v===6&&x===8)break
 if(v===3&&n-x===3)len=3
 let a=seq(len).map(j=>i+j)
 if(v===6&&sol[i]>sol[i+1])a.reverse()
 extra.push(a);let total=a.reduce((s,k)=>s+sol[k],0)
 a.forEach((k,j)=>marks[k]={a,j,total});x+=len
 }}
 return {n,v,L,sol,groups,peers,active,region,parity,marks,extra}
}
function mask(b,a,i){
 let m=(1<<b.n)-1
 for(let j of b.peers[i])if(a[j])m&=~(1<<(a[j]-1))
 if(i in b.parity)m&=b.parity[i]?0x5555:0xaaaa
 let e=b.marks[i]
 if(e){
 if(b.v===6){let other=a[e.a[1-e.j]]
 m&=e.j?~((1<<(other||1))-1):(1<<((other||b.n)-1))-1}
 else{
 let left=e.total,count=0
 for(let j of e.a)if(j!==i){if(a[j])left-=a[j];else count++}
 for(let d=1;d<=b.n;d++)if(left-d<count||left-d>count*b.n)m&=~(1<<(d-1))
 }}
 return m
}
function solve(b,grid,limit=30000){
 let a=grid.slice(),count=0,answer
 for(let i of b.active)if(a[i]&&!(mask(b,a,i)&1<<(a[i]-1)))return {count:0}
 function walk(){
 if(--limit<0||count>=2)return
 let min=99,k=-1,m
 for(let i of b.active)if(!a[i]){
 let u=mask(b,a,i),z=u,num=0
 while(z){num++;z&=z-1}
 if(!num)return
 if(num<min){min=num;k=i;m=u;if(num===1)break}
 }
 if(k<0){count++;answer=a.slice();return}
 while(m&&count<2&&limit>=0){a[k]=32-Math.clz32(m&-m);walk();m&=m-1}
 a[k]=0
 }
 walk();return {count:limit<0?-1:count,answer}
}
function generate(b,d,seed){
 let a=b.sol.slice(),left=Math.floor(b.active.length*[.37,.48,.56,.64][d])
 // A cell forced by its neighbours keeps the previous solution unique.
 let more=[]
 for(let i of mix(b.active,random(seed^123456))){
 let m=mask(b,a,i)
 if(!(m&(m-1))){a[i]=0;if(!--left)break}else more.push(i)
 }
 if(left&&b.L<=9)for(let i of more){
 a[i]=0;if(solve(b,a,1200).count!==1)a[i]=b.sol[i];else if(!--left)break
 }
 return a
}
function campaign(level){
 let n=level<=100?4:level<=600?6:level<=3000?9:level<=4000?12:16,d=Math.floor((level-(n===4?1:n===6?101:n===9?601:n===12?3001:4001))/({4:25,6:125,9:600,12:250,16:250}[n]))
 return {n,d,seed:Math.imul(level,2654435761)>>>0,v:0}
}
