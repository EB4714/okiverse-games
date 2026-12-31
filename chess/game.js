const $=id=>document.getElementById(id),idx=id=>$(id).selectedIndex,
themes=[['Green Flags','Red Flags','#155347','#832936','#427166','#ebdac1'],['Omegas','Alphas','#633e91','#122556','#7874a1','#e4dcf5'],['Tops','Bottoms','#661635','#382431','#975b68','#f7dfc6'],['Red Flags','Black Flags','#ad2439','#15161b','#54535c','#d1c6bf']],
roles={k:'King',q:'Queen',b:'Bishop',n:'Knight',r:'Rook',p:'Pawn'},
tips={k:'One square in any direction, out of danger.',q:'Any distance in a straight line or diagonally.',b:'Any distance diagonally. Each bishop stays on its own colour.',n:'Two squares one way, then one sideways. Can jump over pieces.',r:'Any distance along a row or column.',p:'Advance one square, or two on your first move. Capture diagonally forward.'},
icons={w:'♔♕♗♘♖♙',b:'♚♛♝♞♜♟'},files='abcdefgh',squares=new Chess().SQUARES,
slots=squares.filter(s=>'1278'.includes(s[1])),presets=[
[[22,36,29,13,12,28,35,83],[86,16,27,85,0,6,9,87]],
[[17,14],[16,15,23,37]],
[[22,36,29,12,0,27,9,6,20,31,10,26,33,19],[83,35,28,13,1,21,8,7,30,11,78,32,18]],
[[86,16,27,85,0,87],[5,6,9,77]]]
let g=new Chess(),map={},draft={},teams,started=false,reverse=false,classic=false,sel,legal=[],past=[],lost=[],suggest=[],computer,over='',worker,times,mark,thinking=false
const side=c=>c==='w'?0:1,team=c=>teams[side(c)],icon=p=>icons[p.color]['kqbnrp'.indexOf(p.type)],person=s=>cast[map[s]],pic=r=>r?.[2]?'<img alt="" src="data:image/webp;base64,'+r[2]+'">':'',botTurn=()=>started&&!over&&computer===g.turn()
function preset(){
 const i=idx('theme'),custom=i===4,pal=themes[custom?idx('skin'):i]
 ;['--a','--b','--dark','--light'].forEach((x,n)=>document.body.style.setProperty(x,pal[n+2]))
 $('custom').hidden=!custom;$('edit').hidden=custom
 teams=custom?[$('white').value.trim()||'White',$('black').value.trim()||'Black']:pal.slice(0,2)
 map=custom?draft:{}
 if(!custom)presets[i].forEach((arr,n)=>arr.forEach((v,j)=>map[files[j%8]+(n?(j<8?8:7):(j<8?1:2))]=v))
 render()
}
function render(){
 const turn=g.turn(),check=g.in_check(),last=past.at(-1)?.move
 $('board').innerHTML=''
 for(let s of reverse?[...squares].reverse():squares){
 let p=g.get(s),r=person(s),b=document.createElement('button'),target=legal.find(m=>m.to===s),title=s+(p?' • '+roles[p.type]+' • '+team(p.color)+(r?' • '+r[0]+' · '+r[1]:''):'')
 b.className='sq '+(g.square_color(s)==='dark'?'dark ':'')+(last&&[last.from,last.to].includes(s)?'last ':'')+(sel===s?'sel ':'')+(suggest.includes(s)?'hint ':'')+(target?'legal '+(target.captured?'take ':''):'')+(p?.type==='k'&&p.color===turn&&check?'check':'')
 b.dataset.square=s;b.title=title;b.setAttribute('aria-label',title)
 b.innerHTML='<em>'+s+'</em>'+(p?'<span class="piece" style="--side:var(--'+(p.color==='w'?'a':'b')+')">'+(classic?'':pic(r))+'<strong>'+icon(p)+'</strong></span>':'')
 if([4,7,8,9,11,13,16,17].includes(map[s]))b.querySelector('img')?.classList.add('strip');b.onclick=()=>clickSquare(s);$('board').append(b)
 }
 for(let c of ['w','b']){
 let el=$((c==='w')!==reverse?'bottom':'top')
 el.className='seat'+(started&&!over&&turn===c?' active':'')
 el.innerHTML='<span style="--side:var(--'+(c==='w'?'a':'b')+')"></span><b id="time'+c+'"></b>'
 el.firstChild.textContent=team(c)+' · '+(c==='w'?'White':'Black')
 }
 $('status').textContent=over||(!started?'Choose a battle or build your teams.':team(turn)+(check?' • Check!':'')+(botTurn()?' is thinking…':' to move'))
 $('guide').textContent=!started?(idx('theme')===4?'Tap any starting piece to cast it. Picking someone already on the board swaps their places.':'Tap a piece to inspect its character, or start a match.'):over|| (sel?describe(sel):suggest.length?'Try '+suggest.join(' → '):botTurn()?'Waiting for the computer…':'Choose a piece to move.')
 $('undo').disabled=!past.length||past.length===1&&computer==='w'
 $('hint').disabled=!started||!!over||botTurn()||thinking
 $('lost').innerHTML=lost.length?'Captured　'+lost.map(([r,p])=>'<span title="'+(r?.[0]||roles[p.type])+'">'+(pic(r)||icon(p))+'</span>').join(''):''
 $('log').textContent=past.map(({move:m},j)=>(j%2?'':(j/2+1)+'. ')+m.san).join(' ');$('log').scrollTop=99999
 $('start').textContent=!started?'Start match →':over?'Back to setup':'End match'
 clockText()
}
function describe(s){let p=g.get(s),r=person(s);return (r?r[0]+' · '+r[1]+' • ':'')+roles[p.type]+($('help').checked?' • '+tips[p.type]:'')}
function clickSquare(s){
 const p=g.get(s)
 if(!started){if(p&&idx('theme')===4)pick(s);else if(p)$('guide').textContent=describe(s);return}
 if(over||botTurn()||thinking)return
 let move=legal.find(m=>m.to===s)
 if(move){
 if(move.promotion){let modal=$('picker');modal.innerHTML='<h2>Promote your pawn</h2>';for(let type of 'qrbn'){let b=document.createElement('button');b.textContent=roles[type];b.onclick=()=>{modal.close();play({from:sel,to:s,promotion:type})};modal.append(b)}modal.showModal()}
 else play(move);return}
 sel=p?.color===g.turn()&&sel!==s?s:null;legal=sel?g.moves({square:sel,verbose:true}):[];suggest=[];render()
 if(!sel&&p)$('guide').textContent=describe(s)
}
function clearChoice(){sel=null;legal=[];suggest=[]}
function play(input){
 tick();if(over||!started)return
 const m=g.move(input);if(!m)return
 past.push({move:m,map:{...map},lost:[...lost],times:[...times]})
 const to=m.to,rank=m.from[1],victim=m.flags.includes('e')?to[0]+rank:to
 if(m.captured){lost.push([person(victim),{type:m.captured,color:g.turn()}]);delete map[victim]}
 function shift(x,y){map[y]=map[x];delete map[x]}
 shift(m.from,to)
 if(m.flags.includes('k'))shift('h'+rank,'f'+rank)
 if(m.flags.includes('q'))shift('a'+rank,'d'+rank)
 clearChoice();mark=performance.now()
 if(g.in_checkmate())over='Checkmate! The crown goes to '+team(m.color)+'.'
 else if(g.in_draw())over=g.in_stalemate()?'Stalemate • Draw':g.in_threefold_repetition()?'Threefold repetition • Draw':g.insufficient_material()?'Insufficient material • Draw':'Fifty moves • Draw'
 render();if(botTurn())think(false)
}
function stop(){worker?.terminate();worker=null;thinking=false}
function think(hint){
 stop();thinking=true;$('hint').disabled=true
 const w=worker=new Worker('bot.js')
 function apply(m){if(w!==worker)return;stop();if(hint){clearChoice();suggest=[m.from,m.to];render()}else play(m)}
 w.onmessage=e=>apply(e.data)
 w.onerror=()=>apply(g.moves({verbose:true})[0])
 w.postMessage([g.fen(),hint?2:idx('level')])
}
function clockText(){if(!started||!+$('clock').value)return
 for(let c of ['w','b']){let t=Math.ceil(times[side(c)]/1000);$('time'+c).textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}}
function tick(){if(!started||over||!+$('clock').value)return
 let now=performance.now(),i=side(g.turn());times[i]=Math.max(0,times[i]-(now-mark));mark=now;clockText()
 if(!times[i]){over='Time! '+teams[1-i]+' wins.';stop();$('picker').close();render()}}
setInterval(tick,150)
$('undo').onclick=()=>{stop();do{let z=past.pop();g.undo();map=z.map;lost=z.lost;times=z.times}while(past.length&&computer===g.turn());mark=performance.now();over='';clearChoice();render()}
$('start').onclick=()=>{
 if(started&&!over&&!confirm('End this match and return to setup?'))return
 stop();started=!started;$('setup').hidden=started;g.reset();past=[];lost=[];over='';clearChoice()
 computer=started&&!idx('mode')?(idx('side')?'w':'b'):null;reverse=computer==='w'
 if(!started){preset();return}
 window.scrollTo(0,0)
 map={...map};times=[1,1].map(()=>+$('clock').value*1000);mark=performance.now();render();if(botTurn())think(false)
}
$('hint').onclick=()=>think(true)
$('flip').onclick=()=>{reverse=!reverse;render()}
$('classic').onclick=()=>{classic=!classic;$('classic').textContent=classic?'Show portraits':'Classic pieces';render()}
$('help').onchange=render
$('mode').onchange=()=>$('bot').hidden=!!idx('mode')
$('theme').onchange=$('skin').onchange=$('white').oninput=$('black').oninput=preset
$('edit').onclick=()=>{draft={...map};$('white').value=teams[0];$('black').value=teams[1];$('skin').selectedIndex=idx('theme');$('theme').selectedIndex=4;preset()}
function pick(s){
 const modal=$('picker');modal.innerHTML='<div class=row><h2>'+roles[g.get(s).type]+' · '+s+'</h2><button id=cancel>Close ×</button></div><input id=search placeholder="Search names or series" aria-label="Find character"><div class=library id=library></div><button id=remove>Use chess symbol</button>'
 $('cancel').onclick=()=>modal.close();$('remove').onclick=()=>{delete draft[s];modal.close();preset()}
 function list(){
 $('library').innerHTML=''
 for(const id of Object.keys(cast).map(Number).sort((x,y)=>cast[x][0].localeCompare(cast[y][0]))){
 let r=cast[id];if(!r.slice(0,2).join(' ').toLowerCase().includes($('search').value.toLowerCase()))continue
 let old=slots.find(x=>draft[x]===id),btn=document.createElement('button')
 btn.innerHTML=pic(r).replace('<img','<img class=face')+'<span>'+r[0]+'<i>'+r[1]+(old?' · '+old:'')+'</i></span>'
 btn.onclick=()=>{if(old)draft[old]=draft[s];draft[s]=id;modal.close();preset()};$('library').append(btn)
 }
 }
 $('search').oninput=list;list();modal.showModal()
}
function fill(){let ids=Object.keys(cast).map(Number).filter(i=>cast[i][2]&&!Object.values(draft).includes(i));for(let s of slots)if(draft[s]==null)draft[s]=ids.splice(Math.floor(Math.random()*ids.length),1)[0];preset()}
$('fill').onclick=fill;$('shuffle').onclick=()=>{draft={};fill()}
$('save').onclick=()=>{try{localStorage.setItem('okiChess1',JSON.stringify([draft,teams,idx('skin')]));$('guide').textContent='Saved on this device.'}catch{alert('Storage is unavailable in this browser.')}}
$('load').onclick=()=>{try{let [data,names,skin]=JSON.parse(localStorage.getItem('okiChess1'));draft=data;$('white').value=names[0];$('black').value=names[1];$('skin').selectedIndex=skin;preset()}catch{alert('No saved lineup found here.')}}
preset()
document.querySelectorAll('select').forEach(menu=>{
 const wrap=document.createElement('div'),caption=document.createElement('span')
 wrap.style='position:relative;margin:5px 0 12px'
 menu.before(wrap);wrap.append(menu,caption)
 menu.style='margin:0;color:transparent'
 caption.style='position:absolute;inset:0 24px 0 9px;pointer-events:none;display:flex;align-items:center;color:ivory'
 const sync=()=>caption.textContent=menu.selectedOptions[0].textContent
 sync();menu.addEventListener('change',sync);document.addEventListener('click',sync)
})
