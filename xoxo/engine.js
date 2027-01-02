const seq=n=>Array.from({length:n},(_,i)=>i),pick=a=>a[Math.floor(Math.random()*a.length)],other=p=>p==='X'?'O':'X'
function lines(n,k){
 let a=[]
 for(let i of seq(n*n))for(let [x,y] of [[1,0],[0,1],[1,1],[-1,1]]){
 let end=i%n+x*(k-1)
 if(end>=0&&end<n&&Math.floor(i/n)+y*(k-1)<n)a.push(seq(k).map(j=>i+j*(x+y*n)))
 }
 return a
}
const L=lines(3,3),win=(b,l,p)=>l.find(a=>a.every(i=>b[i]===p)),group=i=>Math.floor(i/27)*3+Math.floor(i%9/3),sub=i=>Math.floor(i/9)%3*3+i%3,idx=(g,j)=>Math.floor(g/3)*27+g%3*3+Math.floor(j/3)*9+j%3
function legal(s){
 let {b,n,m}=s
 return seq(b.length).filter(i=>!b[i]&&i!==s.freeze&&(m!==9||i+n>=b.length||b[i+n])&&(m!==3||!s.zone[group(i)]&&(s.to<0||s.to===group(i))))
}
function step(a,i,power=''){
 let s={...a,b:a.b.slice(),zone:a.zone.slice(),order:a.order.slice(),spent:{...a.spent},freeze:-1,last:i},p=s.turn,b=s.b
 if(power)s.spent[p]=true
 if(power==='freeze')s.freeze=i
 else{
 if(power==='move')b[s.order.find(j=>b[j]===p)]=''
 if(s.m===4&&s.order.length===6)b[s.order.shift()]=''
 b[i]=p;s.order.push(i)
 if(s.m===3){
 let g=group(i),small=seq(9).map(j=>b[idx(g,j)])
 if(win(small,L,p))s.zone[g]=p
 else if(small.every(Boolean))s.zone[g]='#'
 s.to=s.zone[sub(i)]?-1:sub(i)
 let row=win(s.zone,L,p)
 if(row)s.line=row.flatMap(g=>seq(9).map(j=>idx(g,j)))
 }else s.line=win(b,s.lines,p)
 }
 s.turn=other(p)
 if(s.line)s.result=s.m===5?s.turn:p
 else if(!legal(s).length||s.order.length&&s.moves>=119)s.result='Draw'
 s.moves++
 return s
}
const memo=new Map()
function solve(s){
 if(s.result)return s.result==='Draw'?0:s.result===s.turn?1:-1
 let key=s.m+s.turn+s.b.map(x=>x||'.').join('')
 if(memo.has(key))return memo.get(key)
 let v=-1
 for(let i of legal(s)){v=Math.max(v,-solve(step(s,i)));if(v===1)break}
 memo.set(key,v);return v
}
function best(s,d=5){
 let a=legal(s),p=s.turn
 if(Math.random()<[1,.68,.36,.16,.045,0][d])return pick(a)
 let exact=d>=4&&s.n===3&&s.m!==4
 function score(i){
 let t=step(s,i)
 if(t.result===p)return 1e7
 if(exact)return -solve(t)*10000+Math.random()
 if(t.result)return t.result==='Draw'?0:-1e7
 let val=Math.random()*3
 if(s.m===3&&t.zone[group(i)]===p)val+=500
 let b=s.m===3?seq(9).map(j=>s.b[idx(group(i),j)]):s.b
 for(let row of s.m===3?L:s.lines)if(row.includes(s.m===3?sub(i):i)){
 let c=row.map(j=>b[j])
 if(c.includes('#'))continue
 if(!c.includes(p))val+=8**c.filter(Boolean).length
 if(!c.includes(other(p)))val+=6**c.filter(Boolean).length
 }
 if(d>=3&&s.n<=6&&legal(t).some(j=>step(t,j).result===t.turn))val-=10000
 return val
 }
 return a.map(i=>[i,score(i)]).sort((x,y)=>y[1]-x[1])[0][0]
}
function init(m,n,k){
 let s={m,n,k,lines:lines(n,k),b:Array(n*n).fill(''),zone:Array(9).fill(''),to:-1,freeze:-1,spent:{},order:[],turn:'X',moves:0}
 if(m===8)for(let i of [0,1,2])s.b[pick(legal(s))]='#'
 if(m===11||m===12){
 let puzzles=[]
 for(let row of L)for(let hole of row){
 let left=seq(9).filter(i=>!row.includes(i))
 for(let i of left)for(let j of left)if(i<j){
 let b=s.b.slice();row.forEach(v=>b[v]='X');b[hole]='';b[i]=b[j]='O';puzzles.push(b)
 }}
 s.b=m===11?puzzles[Math.floor(Date.now()/86400000)%puzzles.length]:pick(puzzles)
 }
 return s
}
