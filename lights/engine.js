// Once the first row of presses is chosen, every row below is forced.
const tables={}
function chase(a,b){
 let mask=(1<<a.length)-1,p=0,r=[]
 for(let x of a){r.push(b);[p,b]=[b,(p^x^b^(b<<1)^(b>>1))&mask]}
 return [b,r]
}
function solve(a){
 let n=a.length
 if(!tables[n]){
  let z=Array(n).fill(0),t=tables[n]={}
  for(let i=0;i<1<<n;i++)(t[chase(z,i)[0]]??=[]).push(i)
 }
 let best
 for(let i of tables[n][chase(a,0)[0]]||[]){
  let r=chase(a,i)[1],s=[]
  r.forEach((x,j)=>{for(let k=0;k<n;k++)if(x>>k&1)s.push(j*n+k)})
  if(!best||s.length<best.length)best=s
 }
 return best
}
function flip(a,i){
 let n=a.length,r=Math.floor(i/n),bit=1<<(i%n)
 a[r]^=(bit|bit<<1|bit>>1)&((1<<n)-1)
 if(r)a[r-1]^=bit
 if(r+1<n)a[r+1]^=bit
}
function generate(n,seed,difficulty){
 let random=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 let a=Array(n).fill(0),pool=Array.from({length:n*n},(_,i)=>i)
 let count=Math.ceil(n*n*[.15,.32,.5][difficulty])
 do{for(let j=0;j<count&&pool.length;j++)flip(a,pool.splice(Math.floor(random()*pool.length),1)[0])}while(!a.some(Boolean)&&pool.length)
 if(!a.some(Boolean))flip(a,0)
 return a
}
