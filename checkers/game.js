const $=i=>document.getElementById(i),ids=Object.keys(cast).map(Number),modal=$('modal')
const photo=i=>'data:image/webp;base64,'+cast[i][3]
function shuffle(list){let a=list.slice();for(let j=a.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a}
const coord=i=>'abcdefgh'[i%8]+(8-(i>>3)),notation=m=>m.map(coord).join(capture(m)?'×':'–')
let game={rotate:true,remaining:null,team:shuffle(ids).slice(0,24),mode:0,level:2,theme:0,style:0,flip:false,log:[],pos:0,stats:[0,0,0,0,0,0]}
try{Object.assign(game,JSON.parse(localStorage.okiCheckers||'{}'))}catch{}
function save(){try{localStorage.okiCheckers=JSON.stringify(game)}catch{}}
let b,s,legal,path=[],hint=[],worker,timer,finished='',busy=false,anim=false,comment=''
const cpu=()=>!game.mode&&s<0
function name(side){return side>0?'Rose':game.mode?'Sky':'Computer'}
function cancel(){worker?.terminate();clearTimeout(timer);busy=false;anim=false}
function restore(record=false){
 cancel();path=[];hint=[];finished='';comment=''
 b=opening(game.team);s=1
 let repeated=new Map([[key(b,s),1]]),dry=0
 for(let j=0;j<game.pos;j++){
  let m=game.log[j];dry=king(b[m[0]])&&!capture(m)?dry+1:0
  b=applyMove(b,m);s=-s
  let k=key(b,s);repeated.set(k,(repeated.get(k)||0)+1)
 }
 legal=moves(b,s)
 if(!legal.length)finished=name(-s)+' wins!'
 else if(repeated.get(key(b,s))>=3||dry>=80)finished='Draw'
 if(finished&&record&&!game.counted){
  game.stats[game.mode*3+(finished==='Draw'?2:s===1?1:0)]++;game.counted=true
 }
 render();save()
 if(cpu()&&!finished)think(false)
}
function matches(m){return path.every((v,i)=>v===m[i])}
function render(){
 let side=game.flip?1:-1,last=game.log[game.pos-1]||[],options=legal.filter(matches)
 document.body.dataset.style=$('style').value;document.body.dataset.theme=game.theme
 for(let [where,q] of [['topper',side],['bottom',-side]]){
  let men=b.filter(v=>v*q>0)
  $(where).innerHTML='<span style="color:var(--'+(q>0?'a':'b')+')">'+(q>0?'◆ ':'● ')+name(q)+(s===q&&!finished?'　‹ Turn':'')+'</span><span>'+men.length+' pieces　♛ '+men.filter(king).length+'</span>'
 }
 let board=$('board');board.replaceChildren()
 for(let j=0;j<64;j++){
  let i=game.flip?63-j:j,p=b[i],sq=document.createElement('button'),title=coord(i)
  sq.className=((i>>3)+i)%2?'play':''
  if(last.includes(i))sq.classList.add('last')
  if(p){
   let token=document.createElement('div'),pic=new Image()
   token.className='piece';token.style.setProperty('--side',p>0?'var(--a)':'var(--b)')
   pic.alt='';pic.src=photo(id(p));token.append(pic)
   token.insertAdjacentHTML('beforeend','<b>'+(p>0?'◆':'●')+'</b>'+(king(p)?'<em>♛</em>':''))
   sq.append(token);title+=' '+name(Math.sign(p))+' '+cast[id(p)][0]+(king(p)?' king':'')
  }
  if(!finished&&!cpu()){
   if(i===path.at(-1)||hint[0]===i)sq.classList.add('chosen')
   if(path.length&&options.some(m=>m[path.length]===i)||hint[1]===i)sq.classList.add('target')
   if(!path.length&&legal.some(m=>m[0]===i))sq.classList.add('legal')
  }
  sq.title=title;sq.setAttribute('aria-label',title);sq.dataset.i=i;sq.onclick=()=>select(i);board.append(sq)
 }
 $('level').disabled=!!game.mode
 $('mode').textContent=(game.mode?'LOCAL • TWO PLAYERS':'VS COMPUTER • '+$('level').value.toUpperCase())
 $('turn').textContent=finished||(cpu()?'Computer thinking…':name(s)+' to move')
 $('status').textContent=finished?(finished==='Draw'?'Repeated position or 40 quiet turns each.':'No legal moves left. Start a new game to play again.'):comment||(path.length>1?'Keep jumping with the same piece.':capture(legal[0])?'Capture required. Choose a highlighted piece.':path.length?cast[id(b[path.at(-1)])][0]+' • Choose a gold dot.':'Choose a highlighted piece to see its moves.')
 $('hint').disabled=!!finished||busy||cpu()||path.length>1
 $('undo').disabled=!game.pos&&!path.length
 $('redo').disabled=game.pos===game.log.length||busy||path.length>1
 $('history').innerHTML=game.log.slice(0,game.pos).map((m,i)=>'<span>'+(i%2?'● ':((i>>1)+1)+'. ◆ ')+notation(m)+'</span>').join('')||'No moves yet'
 $('history').scrollTop=$('history').scrollHeight
 let [a,d,e,f,g,h]=game.stats
 $('records').innerText='Computer games • '+a+' wins, '+d+' losses, '+e+' draws\nLocal • Rose '+f+', Sky '+g+', draws '+h
}
function select(i){
 if(finished||busy||cpu())return
 hint=[];comment=''
 if(path.length<2&&legal.some(m=>m[0]===i)){path=path[0]===i?[]:[i];render();return}
 if(!path.length||!legal.some(m=>matches(m)&&m[path.length]===i))return
 advance(i)
}
function advance(i){
 let from=path.at(-1),old=$('board').querySelector('[data-i="'+from+'"]').getBoundingClientRect()
 b=step(b,from,i);path.push(i)
 let done=legal.some(m=>matches(m)&&m.length===path.length)
 if(done){
  let m=path
  game.log.splice(game.pos++);game.log.push(m);restore(true)
 }else render()
 let token=$("board").querySelector('[data-i="'+i+'"] .piece'),dest=token.parentElement.getBoundingClientRect()
  token.style.zIndex=2; if(!matchMedia('(prefers-reduced-motion: reduce)').matches)token.animate([{transform:'translate('+(old.x-dest.x)+'px,'+(old.y-dest.y)+'px)'},{transform:'none'}],{duration:185,easing:'ease-out'})
 return done
}
function think(tip){
 busy=true;render()
 function result(m){
  if(tip){busy=false;path=[];hint=m;comment='Try '+notation(m)+(capture(m)?' • Capture '+(m.length-1):'');render();return}
  path=[m[0]]
  function next(){if(!advance(m[path.length]))timer=setTimeout(next,330)}
  timer=setTimeout(next,380)
 }
 let data=[b,s,tip?3:game.level]
 worker=new Worker('bot.js')
 worker.onmessage=e=>{worker.terminate();result(e.data)}
 worker.onerror=()=>{worker.terminate();result(search(b,s,Math.min(3,data[2])))}
 worker.postMessage(data)
}
function dialog(title,html){
 modal.innerHTML='<button class="close" aria-label="Close">×</button><h2>'+title+'</h2>'+html
 modal.firstChild.onclick=()=>modal.close();modal.showModal()
}
// Keep the current 24 out of the next lineup, even at a cycle boundary.
function unused(team){return shuffle(ids.filter(i=>!team.includes(i)))}
if(!game.remaining)game.remaining=unused(game.team)
$('rotate').checked=game.rotate
$('rotate').onchange=()=>{game.rotate=$('rotate').checked;save()}
function restart(mode=game.mode,team){
 if(team){
  game.remaining=unused(team)
  game.rotate=$('rotate').checked=false
 }else if(game.rotate){
  if(!game.remaining.length){
   const fresh=unused(game.team)
   game.remaining=fresh.splice(0,24).concat(shuffle(fresh.concat(game.team)))
  }
  team=game.remaining.splice(0,24)
 }else team=game.team

 game.team=team;game.mode=mode;game.pos=0;game.log=[];game.counted=false
 $('opponent').selectedIndex=mode;modal.close();restore()
}
function request(mode){
 if(!game.pos&&path.length<2||finished)return restart(mode)
 dialog('Start a new game?', '<p>This replaces the current match. Your teams and records stay saved.</p><button class=primary id=yes>Start fresh</button>')
 $('yes').onclick=()=>restart(mode)
}
$('new').onclick=()=>request(game.mode)
$('help').onclick=()=>dialog('English draughts','<p>Rose ◆ moves first, towards Sky ●. Men move one dark square diagonally forwards. Kings ♛ move one step either way.</p><p>If any capture is possible, you must take one. Jump diagonally over an opponent into an empty square. Men only jump forwards. Choose any legal route and continue jumping until there are no captures for that piece. Reaching the far edge crowns a man and ends the turn.</p><p>Win by leaving your opponent without a move. Three occurrences of the same position or 40 moves each without a capture or a man moving gives a draw.</p><p>With rotation enabled, new games cycle through all 120 portraits in five matches. Turn it off to keep both teams. Matches resume automatically in this browser when storage is available. Undo during a jump cancels that turn.</p>')
$('undo').onclick=()=>{
 if(path.length&&!cpu())return restore()
 game.pos=Math.max(0,game.pos-(game.mode||game.pos%2?1:2));restore()
}
$('redo').onclick=()=>{game.pos=Math.min(game.log.length,game.pos+(game.mode?1:2));restore()}
$('hint').onclick=()=>think(true)
$('flip').onclick=()=>{game.flip=!game.flip;render();save()}
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})
if(!document.fullscreenEnabled)$('full').hidden=true
for(let k of ['style','theme','level','opponent']){
 let select=$(k);select.selectedIndex=game[k==='opponent'?'mode':k]
 select.onchange=()=>{
  if(k==='opponent'){let v=select.selectedIndex;select.selectedIndex=game.mode;return request(v)}
  game[k]=select.selectedIndex
  if(k==='level'&&cpu())restore();else{render();save()}
 }
}
$('teams').onclick=()=>{
 let team=game.team.slice(),slot=12
 dialog('Team studio','<p>Applying custom teams turns off rotation. You can switch it back on below the board.</p><p>Select a slot, then choose a portrait. Picking a player already on the board swaps places.</p><div class=row><button id=sky>● Sky</button><button id=rose>◆ Rose</button><button id=mix>Shuffle</button></div><div class=grid id=slots></div><input id=find placeholder="Search name, series or tag"><div class=grid id=library></div><button id=use class=primary>Keep teams & start new game</button>')
 function card(p,fn,on){
  let t=document.createElement('button'),im=new Image()
  im.src=photo(p);im.alt='';t.append(im,cast[p][0]);t.title=cast[p][1];t.onclick=fn;if(on)t.className='on';return t
 }
 function show(){
  let base=slot>=12?12:0
  $('sky').className=base?'':'on';$('rose').className=base?'on':''
  $('slots').replaceChildren(...team.slice(base,base+12).map((p,i)=>card(p,()=>{slot=base+i;show()},slot===base+i)))
  $('library').replaceChildren(...ids.filter(i=>cast[i].slice(0,3).join(' ').toLowerCase().includes($('find').value.toLowerCase())).map(p=>card(p,()=>{
   let j=team.indexOf(p);if(j>=0)team[j]=team[slot];team[slot]=p;show()
  },team.includes(p))))
 }
 $('sky').onclick=()=>{slot=0;show()};$('rose').onclick=()=>{slot=12;show()}
 $('mix').onclick=()=>{let base=slot>=12?12:0,others=team.slice(12-base,24-base);team.splice(base,12,...shuffle(ids.filter(i=>!others.includes(i))).slice(0,12));show()}
 $('find').oninput=show;$('use').onclick=()=>restart(game.mode,team);show()
}
restore()
