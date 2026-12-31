importScripts('rules.js')
const worth={p:100,n:315,b:330,r:500,q:900,k:0}
function choose(fen,level){
 const g=new Chess(fen),legal=()=>g.moves({verbose:true}).sort((a,b)=>(worth[b.captured]||0)-(worth[a.captured]||0))
 let list=legal(),end=Date.now()+2100
 if(!level)return list[Math.floor(Math.random()*list.length)]
 function score(depth,alpha,beta){
  if(Date.now()>end)throw Error()
  if(!depth&&!g.in_check()){
   let v=0
   g.board().forEach((row,y)=>row.forEach((p,x)=>{if(p)v+=(g.turn()==p.color?1:-1)*(worth[p.type]+(p.type=='k'?0:7-Math.abs(3.5-x)-Math.abs(3.5-y))*(p.type=='n'?6:2)+(p.type=='p'?(p.color=='w'?6-y:y-1)*5:0))}))
   return v
  }
  let moves=legal()
  if(!moves.length)return g.in_check()?-100000-depth:0
  if(!depth)return -scoreStatic()
  for(const m of moves){g.move(m);let v=-score(depth-1,-beta,-alpha);g.undo();if(v>alpha)alpha=v;if(alpha>=beta)break}
  return alpha
 }
 function scoreStatic(){return g.board().flat().reduce((v,p)=>v+(p?(g.turn()==p.color?-1:1)*worth[p.type]:0),0)+30}
 let pick=list[0]
 for(let depth=1;depth<=(level===1?2:4);depth++){
  let high=-Infinity,best=pick
  try{for(const m of list){g.move(m);let v=-score(depth-1,-Infinity,Infinity)+Math.random()*(level===1?45:3);g.undo();m.value=v;if(v>high){best=m;high=v}}}
  catch{break}
  list.sort((a,b)=>b.value-a.value);pick=best
 }
 return pick
}
onmessage=e=>postMessage(choose(...e.data))
