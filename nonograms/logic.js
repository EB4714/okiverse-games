const seq=n=>Array.from({length:n},(_,i)=>i)
function lines(n){return seq(2*n).map(i=>seq(n).map(j=>i<n?i*n+j:j*n+i-n))}
function runs(a){let out=[],last=0;for(let v of a){if(v>0){if(v===last)out.at(-1)[1]++;else out.push([v,1])}last=v}return out}
// An automaton consumes one cell per transition. Only repeated colours require a spacer.
function machine(clues){
 let edges=[],s=0,prev
 for(let [v,k] of clues){
 if(prev===v){edges.push([s,s+1,1]);s++}
 edges.push([s,s,1])
 while(k--){edges.push([s,s+1,1<<v]);s++}
 prev=v
 }
 edges.push([s,s,1]);return {edges,s}
}
function propagate(dom,L,M){
 let todo=new Set(L.keys()),n=L[0].length
 for(let i of todo){
 todo.delete(i)
 let a=L[i],{edges,s}=M[i],forward=Array.from({length:n+1},()=>new Uint8Array(s+1));forward[0][0]=1
 for(let j=0;j<n;j++)for(let [from,to,bit] of edges)if(forward[j][from]&&(dom[a[j]]&bit))forward[j+1][to]=1
 if(!forward[n][s])return false
 let back=new Uint8Array(s+1);back[s]=1
 for(let j=n-1;j>=0;j--){
 let next=new Uint8Array(s+1),x=a[j],mask=0
 for(let [from,to,bit] of edges)if(back[to]&&forward[j][from]&&(dom[x]&bit)){next[from]=1;mask|=bit}
 back=next
 if(mask!==dom[x]){dom[x]=mask;todo.add(i<n?j+n:j)}
 }
 }
 return true
}
function verify(a,add=false,initial=[]){
 let n=Math.sqrt(a.length),L=lines(n),M=L.map(l=>machine(runs(l.map(i=>a[i])))),D=new Uint8Array(a.length).fill(a.reduce((m,v)=>m|1<<v,1)),given=initial.slice(),steps=0
 for(let i of given)D[i]=1<<a[i]
 function search(dom){
 if(++steps>180)return 3
 if(!propagate(dom,L,M))return 0
 let q=[];dom.forEach((v,i)=>{if(v&(v-1))q.push(i)})
 if(!q.length)return 1
 if(add){let stride=Math.max(1,Math.floor(q.length/Math.ceil(q.length*.08)));for(let j=Math.floor(stride/2);j<q.length;j+=stride){let i=q[j];given.push(i);dom[i]=1<<a[i]}return search(dom)}
 let i=q[0],count=0
 for(let v=1;v<=dom[i];v*=2)if(dom[i]&v){let clone=dom.slice();clone[i]=v;count+=search(clone);if(count>=2)return count}
 return count}
 let count=search(D);return {count,given}
}
