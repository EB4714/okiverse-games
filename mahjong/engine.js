const sizes=[12,24,36,48,72,108,144,180,216,288]
function rng(seed){return n=>{seed=(seed+0x6d2b79f5)|0;let x=Math.imul(seed^seed>>>15,1|seed);x^=x+Math.imul(x^x>>>7,61|x);return Math.floor(((x^x>>>14)>>>0)/4294967296*n)}}
function layout(count,seed){
 let r=rng(seed),w=Math.ceil(Math.sqrt(count)*.58)+r(2),h=Math.ceil(count/(w*2)*1.55)+r(2),shape=r(7),half=[],grid=Array(w*h).fill(0)
 let weights=grid.map((_,i)=>{
 let x=(i%w+.5)/w,y=(Math.floor(i/w)+.5)/h*2-1
 return [1.35-x*x-y*y,1-Math.abs(x-Math.abs(y)),1-Math.abs(x*x+y*y-.65),1.25-Math.abs(x-.55)-Math.abs(y+.32),1-.85*Math.abs(y),1-Math.abs(y)*x,1-Math.abs(x+y*.65-.5)][shape]+r(40)/100
 })
 for(let j=0;j<count/2;j++){
 let best=-Infinity,k=0
 for(let i=0;i<grid.length;i++){
 let z=grid[i],x=i%w
 if(z>=4)continue
 let adj=(x&&grid[i-1]>z?1:0)+(x<w-1&&grid[i+1]>z?1:0)+(grid[i+w]>z?1:0)+(grid[i-w]>z?1:0)
 let score=weights[i]+adj*.15+r(100)/160-z*.48+(!x?.14:0)
 if(score>best){k=i;best=score}
 }
 half.push([k%w,Math.floor(k/w),grid[k]++])
 }
 let a=half.flatMap(([x,y,z])=>[[-1-x,y,z],[x,y,z]])
 let min=Math.min(...a.map(p=>p[0])),top=Math.min(...a.map(p=>p[1]))
 return a.map(([x,y,z])=>[x-min,y-top,z])
}
function graph(a){
 let index=new Map(a.map((p,i)=>[p.join(),i]))
 return a.map(([x,y,z])=>[index.get([x,y,z+1].join()),index.get([x-1,y,z].join()),index.get([x+1,y,z].join())])
}
function free(G,active){let out=[];for(let i=0;i<G.length;i++){
 let [up,left,right]=G[i]
 if(active[i]&&!active[up]&&(!active[left]||!active[right]))out.push(i)
}return out}
function peel(G,alive,r){
 for(let attempt=0;attempt<6;attempt++){
 let active=alive.slice(),pairs=[]
 while(true){
 let f=free(G,active)
 if(f.length<2)break
 let i=f.splice(r(f.length),1)[0],j=attempt==5?i^1:f[r(f.length)]
 if(!f.includes(j))break
 active[i]=active[j]=false;pairs.push([i,j])
 }
 if(!active.some(Boolean))return pairs
 }
}
