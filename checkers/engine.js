// Positive pieces start at the foot of the board. A move is one entire turn.
const king=p=>Math.abs(p)>200, id=p=>Math.abs(p)%200-1
function opening(team){
 let b=Array(64).fill(0),j=0
 for(let i=0;i<64;i++)if(((i>>3)+i)%2&&(i<24||i>=40))b[i]=(i<24?-1:1)*(team[j++]+1)
 return b
}
function step(b,i,j){
 let a=b.slice(),p=b[i]
 a[i]=0
 if(Math.abs(i-j)>9)a[(i+j)/2]=0
 if(!king(p)&&(p>0?j<8:j>=56))p+=Math.sign(p)*200
 a[j]=p
 return a
}
function moves(b,s){
 let quiet=[],jumps=[]
 function from(a,i,path){
  let continued=false
  for(let dy of king(a[i])?[-1,1]:[-s])for(let dx of [-1,1]){
   let x=(i%8)+dx,j=i+8*dy+dx
   if(x<0||x>7||j<0||j>63)continue
   if(!a[j]&&path.length===1&&!jumps.length)quiet.push([i,j])
   let end=2*j-i
   if(a[j]*s<0&&x+dx>=0&&x+dx<8&&a[end]===0){
    continued=true
    let next=step(a,i,end),route=path.concat(end)
    if(!king(a[i])&&king(next[end]))jumps.push(route)
    else from(next,end,route)
   }
  }
  if(!continued&&path.length>1)jumps.push(path)
 }
 for(let i=0;i<64;i++)if(b[i]*s>0)from(b,i,[i])
 return jumps.length?jumps:quiet
}
function applyMove(b,m){for(let i=1;i<m.length;i++)b=step(b,m[i-1],m[i]);return b}
const capture=m=>Math.abs(m[1]-m[0])>9
function key(b,s){return s+':'+b.map(p=>Math.sign(p)*(king(p)?2:1)).join(',')}
function search(b,s,level){
 let options=moves(b,s),pick=options[Math.floor(Math.random()*options.length)]
 if(!level||options.length<2)return pick
 let deadline=performance.now()+[0,60,150,350,780,1450][level],nodes=0
 function visit(a,side,d,alpha,beta){
  if(++nodes%256===0&&performance.now()>deadline)throw 'timeout'
  let list=moves(a,side)
  if(!list.length)return -100000-d
  if(d<=0&&(!capture(list[0])||level<2||d< -4)){
   let total=0
   a.forEach((p,i)=>{if(p){
    let row=i>>3,col=i%8
    total+=Math.sign(p)*(king(p)?178:100+4*(p>0?7-row:row)+(p>0?row===7:row===0)*6)
    if(col>1&&col<6&&row>1&&row<6)total+=Math.sign(p)*6
   }})
   return total*side+list.length
  }
  for(let m of list){
   alpha=Math.max(alpha,-visit(applyMove(a,m),-side,d-1,-beta,-alpha))
   if(alpha>=beta)break
  }
  return alpha
 }
 for(let depth=1;depth<=[0,1,3,5,8,12][level];depth++){
  let best=-Infinity,choice=pick
  try{
   for(let m of options){
    let value=-visit(applyMove(b,m),-s,depth-1,-Infinity,-best)
    if(value>best){best=value;choice=m}
   }
  }catch(e){if(e==='timeout')break;throw e}
  pick=choice;options=[pick,...options.filter(m=>m!==pick)]
 }
 return pick
}
