const $=id=>document.getElementById(id),port=$('scroll'),decks=['Character portraits','Manhwa covers','Painted suits'],skins=['Jade felt','Walnut','Plum blossom','Midnight'],patterns=['','repeating-linear-gradient(92deg,#ffffff05 0px,#30120521 3px,transparent 6px 13px),repeating-linear-gradient(#0003 0px,transparent 3px 85px,#251307 86px),linear-gradient(110deg,#542f20,#925939,#532f23)','radial-gradient(circle at 10% 12%,#fcabbe44,transparent 34%),repeating-radial-gradient(circle at 100% 100%,#ffc6cf20 0 1px,transparent 2px 17px),#65334d','radial-gradient(#f7e6bd33 1px,transparent 1px) 0 0/21px 21px,radial-gradient(ellipse,#303d63,#10162b)']
let state={deck:0,skin:0,dim:1,done:{},total:0},g,G,selected=-1,tips=[],scale=1,available,match,historyBack=[],forward=[],catalog=[]
boards.forEach((list,m)=>list.forEach(seed=>catalog.push([sizes[m],seed])))
try{Object.assign(state,JSON.parse(localStorage.getItem('oki55')))}catch{}
function save(){state.game=g;try{localStorage.setItem('oki55',JSON.stringify(state))}catch{}}
function shuffle(a,r){for(let i=a.length-1;i;i--){let j=r(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function start(index,mode='Campaign',size=36){
 let [n,seed]=mode=='Campaign'?catalog[index]:[size,index],a=layout(n,seed),r=rng(seed+737),alive=a.map(()=>true)
 G=graph(a)
 let solution=peel(G,alive,r),faces=[],pool=shuffle(Array.from({length:Math.min(30,Math.ceil(n/4))},(_,i)=>i),r)
 let bag=shuffle(solution.map((_,i)=>pool[i%pool.length]),r)
 solution.forEach(([i,j],k)=>faces[i]=faces[j]=bag[k])
 g={index,mode,n,seed,a,alive,faces,help:0}
 scale=1;historyBack=[];forward=[];box.close();refresh(true)
}
function face(k){
 let id=(g.seed*17+31*k)
 if(state.deck==2){
 let m=k%9+1,t=Math.floor(k/9),color=['#11634d','#b23836','#25427e','#ac7627'][t],svg=''
 for(let i=0;i<m;i++){
 let cols=m<4?1:m<7?2:3,rows=Math.ceil(m/cols),x=45+((i%cols)-(Math.min(cols,m-Math.floor(i/cols)*cols)-1)/2)*26,y=55+(Math.floor(i/cols)-(rows-1)/2)*29
 svg+='<g transform="translate('+x+' '+y+')" fill="'+color+'">'+['<circle r="11"/><circle r="5" fill="#ffedba"/>','<path d="M0 -13L12 0 0 13 -12 0Z"/>','<rect x="-6" y="-12" width="12" height="24" rx="4"/><path d="M-8 0H8" stroke="#c29a48" stroke-width="3"/>','<path d="M0 -14L5 -4 14 0 5 4 0 14 -5 4 -14 0 -5 -4Z"/>'][t]+'</g>'
 }
 return ['<svg viewBox="0 0 90 110">'+svg+'</svg>',m+' '+['circles','diamonds','bamboo','stars'][t]]
 }
 let pack=state.deck?covers:cast,[num,name,series]=pack[id%pack.length],src=(state.deck?'../reveal/covers/':'../snakes/')+num+'.webp'
 return ['<img draggable=false src="'+src+'" alt="">',name+(series?' · '+series:''),src]
}
function refresh(center=false){
 G=graph(g.a);selected=-1;tips=[];save();draw()
 if(center){port.scrollLeft=(port.scrollWidth-port.clientWidth)/2;port.scrollTop=(port.scrollHeight-port.clientHeight)/2}
}
function draw(){
 let w=Math.max(...g.a.map(p=>p[0]))+1,h=Math.max(...g.a.map(p=>p[1]))+1
 let u=Math.min(port.clientWidth/(w+.7),port.clientHeight/(h*1.23+.9),114)*scale
 let bw=(w+.7)*u,bh=(h*1.23+.9)*u
 board.style.cssText='--u:'+u+'px;width:'+bw+'px;height:'+bh+'px;top:'+Math.max(0,(port.clientHeight-bh)/2)+'px'
 available=free(G,g.alive);let pairs=[]
 available.forEach((i,k)=>available.slice(k+1).forEach(j=>{if(g.faces[i]==g.faces[j])pairs.push([i,j])}))
 match=pairs[0]
 let left=g.alive.filter(Boolean).length
 titlebar.textContent=g.mode=='Campaign'?'Board '+(g.index+1):g.mode
 remaining.textContent=left/2+' pairs left';moves.textContent=pairs.length+' moves'
 hint.disabled=!match;mix.disabled=!left;undo.disabled=!historyBack.length;redo.disabled=!forward.length
 table.style.background=patterns[state.skin]
 document.body.style.setProperty('--edge',['#178162','#754426','#96385a','#364171'][state.skin])
 board.innerHTML=g.a.map(([x,y,z],i)=>{
 if(!g.alive[i])return ''
 let [html,name]=face(g.faces[i]),blocked=!available.includes(i)
 return `<button aria-label="${name}${blocked?' blocked':''}" class="tile ${blocked&&state.dim?'dim':''} ${selected==i?'mark':tips.includes(i)?'tip':''}" style="left:${(x+.48-z*.095)*u}px;top:${(y*1.23+.55-z*.155)*u}px;width:${u*.987}px;height:${1.21*u}px;z-index:${z*1000+y*30+x}" id="t${i}" onclick="tap(${i})">${html}</button>`
 }).join('')
 preview.disabled=selected<0;preview.innerHTML=selected<0?'ⓘ':face(g.faces[selected])[2]?face(g.faces[selected])[0]:'ⓘ'
 info.textContent=!left?'Board cleared':!match?'No pairs available. Undo or shuffle.':selected>=0?face(g.faces[selected])[1]:tips.length?'Highlighted pair':'Match two free tiles'
}
function snapshot(){historyBack.push(structuredClone(g));forward=[]}
function tap(i){
 if(!available.includes(i)){info.textContent=g.alive[G[i][0]]?'Covered from above':'Blocked on both sides';return}
 tips=[]
 if(selected==i)selected=-1
 else if(selected<0||g.faces[selected]!=g.faces[i])selected=i
 else{
 snapshot();g.alive[selected]=g.alive[i]=false;selected=-1
 if(!g.alive.some(Boolean)){
 let k=g.mode+g.index
 if(g.mode!='Endless'&&!(k in state.done))state.done[k]=g.help
 else if(g.mode!='Endless')state.done[k]=Math.min(state.done[k],g.help)
 state.total++
 modal('Board cleared','<p>'+g.n/2+' pairs · '+g.help+' assists</p><div class=row><button onclick="restart.click()">Replay</button><button class=primary onclick="next.click()">Next →</button></div>')
 }
 save()
 }
 draw()
}
undo.onclick=()=>{forward.push(g);g=historyBack.pop();refresh()}
redo.onclick=()=>{historyBack.push(g);g=forward.pop();refresh()}
hint.onclick=()=>{selected=-1;tips=match;g.help++;save();draw();if(scale>1)$('t'+tips[0]).scrollIntoView({block:'nearest',inline:'nearest'})}
mix.onclick=()=>{
 snapshot();let r=rng(Math.random()*4294967296),pairs=peel(G,g.alive,r)
 let bag=g.faces.filter((_,i)=>g.alive[i]).sort((a,b)=>a-b).filter((_,i)=>i%2==0)
 if(!pairs){
 let n=bag.length*2,w=Math.ceil(Math.sqrt(n))
 g.a=Array.from({length:n},(_,i)=>[i%w,Math.floor(i/w),0]);g.alive=g.a.map(()=>true);g.faces=[]
 pairs=Array.from({length:n/2},(_,i)=>[i,n-i-1])
 }
 shuffle(bag,r);pairs.forEach(([i,j],k)=>g.faces[i]=g.faces[j]=bag[k]);g.help++;refresh(true)
}
restart.onclick=()=>start(g.index,g.mode,g.n)
function endless(n){start(Math.floor(Math.random()*1e8),'Endless',n)}
next.onclick=()=>g.mode=='Campaign'?start((g.index+1)%catalog.length):endless(g.n)
function zoom(d){scale=d?Math.min(4,Math.max(1,scale+d*.5)):1;draw();port.scrollLeft=(port.scrollWidth-port.clientWidth)/2;port.scrollTop=(port.scrollHeight-port.clientHeight)/2}
window.onresize=draw
full.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{window.open(location.href,'_blank')}}
function modal(title,html){
 box.innerHTML='<nav><h2>'+title+'</h2><button onclick="box.close()">Close</button></nav>'+html
 if(!box.open)box.showModal()
}
function inspect(){
 if(selected<0)return
 let [html,name,src]=face(g.faces[selected])
 modal('Tile','<p>'+name+'</p>'+(src?'<img id=sample src="'+src+'">':''))
}
function sel(label,id,opts,value,event){
 return '<label>'+label+'<select id="'+id+'" onchange="'+event+'">'+opts.map((s,i)=>'<option '+(i==value?'selected':'')+'>'+s+'</option>').join('')+'</select></label>'
}
function options(){
 modal('Table style',sel('Tile faces','deck',decks,state.deck,'state.deck=this.selectedIndex;save();draw()')+sel('Table','skin',skins,state.skin,'state.skin=this.selectedIndex;save();draw()')+sel('Dim blocked tiles','dim',['Off','On'],state.dim,'state.dim=this.selectedIndex;save();draw()'))
}
function help(){modal('Solitaire','<p>Remove two identical tiles at a time. A tile is free when nothing sits on top of it and at least one side, left or right, is open.</p><p>Select a free tile, then tap its thumbnail below the board to inspect it. Tap another copy to remove the pair.</p><p>Hint highlights a legal pair. If you get stuck, undo or shuffle. Shuffle deals a solvable position and may rearrange the remaining tiles.</p><p>Use + to enlarge and drag to pan. Fit returns to the whole board. This browser saves your position. Starting a board replaces it and clears undo history.</p>')}
function library(){
 modal('Boards','<p>'+Object.keys(state.done).filter(k=>k.startsWith('Campaign')).length+' / 10,000 campaign boards cleared</p>'+sel('Board size','size',sizes.map(n=>n+' tiles'),sizes.indexOf(g.n),'page(catalog.findIndex(a=>a[0]==sizes[this.selectedIndex]))')+'<div class=row><button onclick="start(Math.floor(Date.now()/86400000),\'Daily\',72)">Daily • 72</button><button class=primary onclick="endless(sizes[$(\'size\').selectedIndex])">Endless →</button></div><div class=row><input id=jump min=1 max=10000 type=number placeholder="1–10000"><button onclick="start(Math.min(9999,Math.max(0,Math.floor(+jump.value||1)-1)))">Go to board</button></div><div id=pages></div><nav id=pager></nav>')
 page(g.mode=='Campaign'?g.index:catalog.findIndex(a=>a[0]==g.n))
}
function page(k){
 let n=catalog[k][0],base=catalog.findIndex(a=>a[0]==n),first=base+Math.floor((k-base)/12)*12,last=Math.min(first+12,base+boards[sizes.indexOf(n)].length)
 $('size').selectedIndex=sizes.indexOf(n)
 pages.innerHTML=catalog.slice(first,last).map(([n,s],i)=>{
 let a=layout(n,s),w=Math.max(...a.map(p=>p[0]))+1,h=Math.max(...a.map(p=>p[1]))+1,j=first+i
 return `<button onclick="start(${j})"><svg viewBox="0 0 ${w} ${h}">${a.map(([x,y,z])=>'<rect width=".92" height=".92" x="'+x+'" y="'+y+'" fill="'+['#72ae98','#fff2bd','#eba84d','#f08479'][z]+'"/>').join('')}</svg>${'Campaign'+j in state.done?'✓ ':''}${j+1}</button>`
 }).join('')
 pager.innerHTML=`<button onclick="page(${first-1})" ${first?'':'disabled'}>←</button><small>${first+1} – ${last}</small><button onclick="page(${last})" ${last==10000?'disabled':''}>→</button>`
}
if(state.game){g=state.game;refresh(true)}else start(506)
