const games=['Klondike','Spider','FreeCell','Pyramid','TriPeaks','Golf','Yukon','Forty Thieves'],modes=['Classic','Relaxed','Time Attack','Daily Challenge','Tournament','Expert','Challenge','Random'],seq=n=>Array.from({length:n},(_,i)=>i),rank=c=>c%13+1,suit=c=>Math.floor(c/13)%4,red=c=>suit(c)%2,lastCard=p=>p.at(-1),symbols='♠♥♣♦',value=c=>'A 2 3 4 5 6 7 8 9 10 J Q K'.split(' ')[c%13],nameOf=c=>value(c)+symbols[suit(c)]
function rng(seed){return ()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)}
function mix(a,r=Math.random){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function layout(v){
 let rows=v==3?[1,2,3,4,5,6,7]:[3,6,9,10],l=[]
 rows.forEach((n,y)=>seq(n).forEach(j=>{let x=v==3?(6-y)/2+j:y==3?j:Math.floor(j/(y+1))*3+(j%(y+1))+(3-y)/2;l.push({x,y})}))
 return l.map(o=>({...o,under:l.flatMap((p,i)=>p.y==o.y+1&&Math.abs(p.x-o.x)==.5?['t'+i]:[])}))
}
function deal(v,seed,diff=1,draw=1){
 let r=rng(seed),N=[7,10,8,28,28,7,7,10][v],cols=seq(N).map(i=>'t'+i),fs=seq([4,0,4,0,0,0,4,8][v]).map(i=>'f'+i),cs=v==2?['c0','c1','c2','c3']:[],p={s:mix(seq(v==1||v==7?104:52),r),w:[],done:[]},hidden={},map=[3,4].includes(v)?layout(v):null
 for(let a of [...cols,...cs,...fs])p[a]=[]
 cols.forEach((a,i)=>{let n=[i+1,i<4?6:5,i<4?7:6,1,1,5,i?i+5:1,4][v];p[a]=p.s.splice(-n);hidden[a]=v==1?n-1:v==0||v==6?i:0})
 if(v==4||v==5)p.w.push(p.s.pop())
 let b={v,N,cols,fs,cs,p,hidden,map,moves:0,draw,diff,passes:0}
 if(diff===0&&v!==1&&!(v===0&&draw===3))guided(b,r)
 return b
}
function guided(b,r){
 let {p,cols,v}=b,bag=seq(13).map(i=>mix(seq(4).map(s=>s*13+i),r))
 if(v===3){
 let left=Object.fromEntries(cols.map(t=>[t,1])),pairs=mix(seq(6).flatMap(i=>seq(2).map(()=>[i,11-i])),r)
 while(cols.some(t=>left[t])){
 let open=mix(cols.filter((t,i)=>left[t]&&b.map[i].under.every(x=>!left[x])),r)
 if(open.length===1||!pairs.length){if(!bag[12].length)return guided(b,r);let t=open[0];p[t]=[bag[12].pop()];left[t]=0}
 else{let pair=mix(pairs.pop(),r);for(let i=0;i<2;i++){let t=open[i];p[t]=[bag[pair[i]].pop()];left[t]=0}}
 }
 }else if(v===4||v===5){
 let left=Object.fromEntries(cols.map(t=>[t,p[t].length])),order=[]
 while(cols.some(t=>left[t])){let available=cols.filter((t,i)=>left[t]&&(!b.map||b.map[i].under.every(x=>!left[x])));let t=mix(available,r)[0];order.push([t,--left[t]])}
 let z=Math.floor(r()*13),step=r()<.5?1:12;p.w=[bag[z].pop()]
 for(let [t,i] of order){z=(z+step)%13;p[t][i]=bag[z].pop()}
 }else{
 let left=Object.fromEntries(cols.map(t=>[t,p[t].length])),ranks=seq(b.fs.length).map(()=>0)
 while(cols.some(t=>left[t])){let t=mix(cols.filter(t=>left[t]),r)[0],s=mix(seq(b.fs.length).filter(s=>ranks[s]<13&&ranks[s]===Math.min(...ranks)),r)[0];p[t][--left[t]]=s*13+ranks[s]++}
 let used=new Set(cols.flatMap(t=>p[t]));let rest=seq(b.fs.length*13).filter(x=>!used.has(x))
 p.s=v===7?mix(rest,r).sort((a,b)=>rank(b)-rank(a)):mix(rest,r);return
 }
 p.s=mix(bag.flat(),r)
}
const shape=b=>b.v==3||b.v==4,exposed=(b,t)=>!b.map||t[0]!='t'||b.map[+t.slice(1)].under.every(a=>!b.p[a].length),face=(b,t,i)=>i>=(b.hidden[t]||0)&&!(b.v===4&&!exposed(b,t)),ss=(b,c)=>b.v===1?suit(c)%[1,2,4][b.diff]:suit(c),pair=(b,c,d)=>rank(c)==rank(d)+1&&(b.v==1?ss(b,c)==ss(b,d):red(c)!=red(d))
function legal(b,a,i,t){
 let {v,p,cols,cs}=b,A=p[a],B=p[t];if(!A||!B||i<0||i>=A.length||!face(b,a,i)||!exposed(b,a)||a=='s'||a=='done')return false
 let c=A[i],d=lastCard(B),n=A.length-i
 if(v==3)return a==t?rank(c)==13:a!=t&&exposed(b,t)&&t!='s'&&t!='done'&&rank(c)+rank(d)==13
 if(a==t||a=='w'&&n>1)return false
 if(v==4||v==5)return n===1&&t==='w'&&[1,12].includes(Math.abs(rank(c)-rank(d)))
 if(n>1&&(v==7||a[0]!='t'||v!=6&&!A.slice(i+1).every((x,j)=>pair(b,A[i+j],x))))return false
 if(t[0]=='c')return !B.length&&n==1
 if(t[0]=='f')return n==1&&a[0]!='f'&&suit(c)==+t.slice(1)%4&&rank(c)==B.length+1
 if(t[0]!='t')return false
 if(v==2&&n>(1+cs.filter(x=>!p[x].length).length)*2**cols.filter(x=>x!=t&&!p[x].length).length)return false
 if(!B.length)return v==0||v==6?rank(c)==13:true
 return rank(d)==rank(c)+1&&(v==1|| (v==7?suit(c)==suit(d):red(c)!=red(d)))
}
function canDraw(b){let {p,v}=b;return p.s.length?v!==1||b.cols.every(a=>p[a].length):v===0&&p.w.length>0}
function move(b,a,i,t){
 let {p,v,cols,hidden}=b
 if(a=='s'){
 if(!canDraw(b))return false
 if(v==1)cols.forEach(x=>p[x].push(p.s.pop()))
 else if(!p.s.length){p.s=p.w.reverse();p.w=[];b.passes++}
 else for(let j=0;j<(v==0?b.draw:1)&&p.s.length;j++)p.w.push(p.s.pop())
 }else{
 if(!legal(b,a,i,t))return false
 if(v===3){p.done.push(p[a].pop());if(t!==a)p.done.push(p[t].pop())}
 else p[t].push(...p[a].splice(i))
 }
 for(let x of cols){
 let A=p[x]
 if(v==1&&A.length-hidden[x]>=13&&A.slice(-12).every((c,j)=>pair(b,A[A.length-13+j],c)))p.done.push(...A.splice(-13))
 if(A.length&&hidden[x]>=A.length)hidden[x]=A.length-1
 }
 b.moves++;return true
}
function won(b){return b.fs.length?b.fs.every(t=>b.p[t].length===13):b.cols.every(x=>!b.p[x].length)&&(!b.p.s.length||b.v!=1)}
function options(b){
 let {p,cols,cs,fs,v}=b,out=[]
 for(let a of [...cols,...cs,'w',...fs]){
 let A=p[a];for(let i=A.length-1;i>=((a[0]=='t'&&![5,7].includes(v))?b.hidden[a]:A.length-1)&&i>=0;i--){
 for(let t of (v==4||v==5?['w']:v==3?[...cols,'w']:[...fs,...cols,...cs])){
 if(!legal(b,a,i,t))continue
 let score=v>=3&&v<=5?10:t[0]=='f'?15:a[0]=='f'?-5:t[0]=='c'?0:!p[t].length&&i===0&&a[0]=='t'?-2:3+(i&&i==b.hidden[a]?6:0)+(v==1&&p[t].length&&ss(b,A[i])==ss(b,lastCard(p[t]))?4:0)
 out.push({a,i,t,score})
 }}}
 return out.sort((a,b)=>b.score-a.score)
}
function finishPath(b){
 if(!b.fs.length||Object.values(b.hidden).some(Boolean))return []
 let q=structuredClone(b),path=[]
 for(let n=0;n<104;n++){if(won(q))return path;let m=options(q).find(x=>x.t[0]=='f');if(!m)return [];move(q,m.a,m.i,m.t);path.push(m)}
 return won(q)?path:[]
}
