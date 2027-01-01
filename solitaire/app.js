const $=id=>document.getElementById(id),app=$('app'),modal=$('modal'),key='oki.cards.1',day=()=>Math.floor(Date.now()/86400000),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),btn=(s,fn,c='',off=false)=>'<button class="'+c+'" onclick="'+fn+'" '+(off?'disabled':'')+'>'+s+'</button>',rand=()=>Math.floor(Math.random()*4294967295)
const styles=['Classic','Full artwork','Luxury','Vintage','Pastel','Minimalist'],skin=['','full','luxe','old','pink','mini'],tables=['Green felt','Burgundy velvet','Midnight blue','Black marble','Cherry blossom garden','Dark academia','Moonlit sky','Pink pastel','Royal purple','Luxury casino','Wooden tabletop','My background'],backs=['Monogram','Roses','Crowns','Celestial','Cherry blossoms','Suit symbols','Hearts','Manhwa art','My card back'],backIcon=['O','🌹','♛','☾','🌸','♠','♥'],backColor=['#832742','#672334','#332335','#172d56','#a95178','#143731','#9b2649'],victories=['Random','Cascading cards','Hearts','Confetti','Character shower','Off'],deckNames=[...Object.keys(decks),'My deck'],descriptions=['Seven columns · draw 1 or 3','One, two or four suits','Four spare cells · all face up','Pair cards to make 13','Climb three peaks','Seven columns · one pass','Move a whole tail','Two decks · same suit']
const rules=[
'Build down in alternating colours. Move any ordered tail. Only kings fill empty spaces. Turn the stock one or three at a time and tap the empty stack to recycle.',
'Build down in any suit. Move a sequence only if its suits match. Complete a suited king-to-ace run to remove it. Fill every column before dealing another row. Clear eight runs.',
'Build down in alternating colours. Cells hold one card each. Empty columns accept any card. Group moves are limited by your free cells and empty columns.',
'Tap two uncovered cards totalling 13, including the waste. Jack is 11, queen 12. Tap kings alone. Draw through the stock once. Clear the pyramid to win.',
'Tap an exposed card one rank above or below the waste. Aces connect kings and twos. Draw when stuck. Clear all peaks before you run out of plays.',
'Tap the bottom of a column one rank above or below the waste. This version wraps ace to king. Draw when stuck. Clear all seven columns in one pass.',
'Move any face-up card with everything below it, even if out of order. Place it on a card one higher in the opposite colour. Empty columns require kings.',
'Move one exposed card at a time, down in the same suit. Any available card can fill an empty space. Draw once through the stock. Build eight foundations.'
],modeInfo=['No restrictions.','No clock or score pressure.','Beat the countdown.','One shared deal worldwide per UTC day.','Win three consecutive deals for a combined score.','Two hints and three undos per deal.','Win under the displayed move limit.','Surprise variant, table and artwork.']
let db={v:0,mode:0,deck:0,table:0,back:0,style:0,victory:0,draw:1,diff:1,clock:true,counter:true,coins:0,earned:0,stars:[],pins:[],custom:characters.slice(0,16),variants:games.map(()=>({played:0,wins:0})),decks:{},streak:0,best:0,seconds:0,abandoned:0,days:[],tour:0,sound:false},g,b,active=false,selected=null,targets=[],audio,drag,inspect=false,uploaded={},hintIndex=0
try{Object.assign(db,JSON.parse(localStorage.getItem(key)));for(let k of ['table','back'])uploaded[k]=localStorage.getItem(key+k)}catch{}
g=db.game;b=g?.b
function save(){db.game=g;$('sound').textContent=db.sound?'Sound on':'Muted';try{localStorage.setItem(key,JSON.stringify(db))}catch{$('warning').textContent='Storage full or blocked. This session may not save.'}}
function tone(f=370){if(!db.sound)return;try{audio??=new AudioContext();audio.resume();let o=audio.createOscillator(),a=audio.createGain();o.frequency.value=f;a.gain.setValueAtTime(.06,audio.currentTime);a.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.07);o.connect(a).connect(audio.destination);o.start();o.stop(audio.currentTime+.08)}catch{}}
function page(s,cls=''){active=false;modal.close();app.className=cls;app.innerHTML=s;scrollTo(0,0);save()}
function popup(s){active=false;modal.innerHTML=s+'<br>'+btn('Close','dismiss()');if(!modal.open)modal.showModal()}
function dismiss(){modal.close();active=!!$('board')&&!!g}
modal.oncancel=e=>{e.preventDefault();if(g?.over)home();else dismiss()}
const select=(id,t,a,j)=>'<label>'+t+'<select id="'+id+'" onchange="refresh(this)">'+a.map((n,i)=>'<option value='+i+' '+(j==i?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select></label>'
function earn(n){db.earned+=n;db.coins+=n}
function reward(){if(db.claim!==day()){earn(30);db.claim=day();home()}}
function home(){
 if(g?.over){g=null;b=null}
 let art=arrangement(deckNames[db.deck],315)
 page(`<div class=hero><div class=fan>${[0,24,38].map((c,i)=>card(c,'','','transform:translateY(-50%) rotate('+((i-1)*25)+'deg)',false,art)).join('')}</div><span class=label>♠ &nbsp; OkiVerse &nbsp; • &nbsp; No. 30</span><h1>Solitaire</h1><p>Eight tables. Your favourite faces. One more deal?</p><div class=row>${g?btn('Resume '+games[b.v]+' →','play()','gold'):btn('Deal Klondike →','setup(0)','gold')}${btn('Random','randomGame()')}</div></div>
 <div class=row><b class=label>Choose a table</b><b class=push>◈ ${db.coins}</b>${btn(db.claim==day()?'Daily claimed':'+30 daily','reward()','',db.claim==day())}</div>
 <div class=grid>${games.map((x,i)=>btn('<i>'+symbols[i%4]+'</i><b>'+x+'</b><small>'+descriptions[i]+'</small>','setup('+i+')')).join('')}</div><div class=row>${btn('Deck builder','builder()')}${btn('Card designs & settings','studio()')}<small>All artwork and designs available immediately.</small></div>`)
}
function how(v){return rules[v]+([0,2,6,7].includes(v)?' Move aces to the matching suit at the top, then build up to kings.':'')}
function setup(v){db.v=v;if(db.mode===7)db.mode=0;page(`<section class=panel><span class=label>Table 0${v+1}</span><h2>${games[v]}</h2><p>${how(v)}</p><div class=fields>${select('mode','Mode',modes,db.mode)}${select('deck','Artwork',deckNames,db.deck)}${select('diff',v==1?'Suits':'Difficulty',v==1?['One suit','Two suits','Four suits']:['Guided','Standard','Hard'],db.diff)}${v==0?select('draw','Draw',['One','Three'],db.draw===3?1:0):''}</div><p id=details></p><small>${g?'Dealing replaces your saved game.':''}</small><br>${btn('Deal cards →','start()','gold')} ${btn('Lobby','home()')}</section>`,'wide');refresh()}
function refresh(el){if(el)db[el.id]=el.id==='draw'?(+el.value?3:1):+el.value
 if($('details')){let daily=db.mode===3;$('diff').disabled=daily;if($('draw'))$('draw').disabled=daily||db.diff==0
 $('details').textContent=modeInfo[db.mode]+(daily?' Today’s table is '+games[day()%8]+'. Standard settings.':db.v==1?'':db.diff===0?' A known solution exists. Klondike draws one.':db.diff==2?' No hints. Klondike draws three.':' Random deal. Solvability varies.')}
 else if($('preview')){preview();if(g){g.art=arrangement(deckNames[db.deck],g.seed);g.deck=db.deck}}
 save()}
function randomGame(){if(g&&!confirm('Replace your current deal?'))return;db.mode=7;start(true)}
function start(ok=false,round=1,sum=0){
 if(g&&!ok&&!confirm('Replace the current deal?'))return
 if(g&&!g.over&&!ok||g&&!g.over&&db.mode===7){db.streak=0;db.abandoned++}
 let m=db.mode,v=m==3?day()%8:m==7?rand()%8:db.v,seed=m==3?day()+98765:rand(),diff=m==3||m==7?1:db.diff,draw=m==3||m==7||diff==0?1:diff==2?3:db.draw
 if(m==7){db.deck=rand()%(deckNames.length-1);db.table=rand()%11}
 b=deal(v,seed,diff,draw)
 g={seed,b,mode:m,deck:db.deck,art:arrangement(deckNames[db.deck],seed),round,sum,hints:0,undos:0,restarts:0,time:0,past:[],future:[],day:day(),limit:[180,260,160,55,52,52,155,260][v],timer:[600,1200,720,180,180,180,720,1500][v]}
 db.variants[v].played++;db.decks[db.deck]=(db.decks[db.deck]||0)+1;play(true)
}
function play(fresh=false){if(!g||g.over)return home();b=g.b;selected=null;targets=[];inspect=false;page(`<div class=row><h3 style="margin:0">${games[b.v]}</h3><small>${modes[g.mode]}${g.mode==4?' '+g.round+'/3 · '+g.sum+' pts':''}</small><b class=push id=stats></b>${btn('Pause','pauseGame()')}${btn('⛶','full()')}</div>
<div class="row toolbar">${btn('Undo','undo()', '',false)}${btn('Redo','redo()')}${btn('Hint','hint()')}${b.fs.length?btn('Finish','complete()'):''}${btn('Inspect','look()')}${btn('Rules','help()')}${btn('Restart','restart()')}${btn('New','setup(b.v)')}</div>
<div id=board class="board ${fresh?'deal':''}"></div><div id=msg class=status aria-live=polite></div><small class=center>Tap a card then its destination, or drag. Right-click artwork to enlarge. ${g.mode==6?'Win in '+g.limit+' moves or fewer.':''}</small>`,'run');active=true;paint();message(g.mode==5?'Expert · 2 hints and 3 undos':b.v===3?'Pair to 13 · tap kings alone':b.v===1?'Complete suited K–A runs':b.v===4||b.v===5?'Play one higher or lower':'Tap stock to draw · double-tap to send home')}
function help(){popup('<h2>'+games[b.v]+'</h2><p>'+how(b.v)+'</p><p>'+modeInfo[g.mode]+'</p><small>Use Restart for the same shuffle. Undo reverses a move. Finish plays a verified route to the foundations when available.</small>')}
function pauseGame(){active=false;$('board').style.visibility='hidden';popup('<h2>Paused</h2>'+btn('Return to lobby','home()'));save()}
modal.addEventListener('close',()=>{if($('board'))$('board').style.visibility=''})
async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{message('Fullscreen is unavailable in this browser.')}}
function restart(){if(!confirm('Restart this deal?'))return;g.b=b=deal(b.v,g.seed,b.diff,b.draw);g.restarts++;g.past=[];g.future=[];g.time=0;play(true)}
function time(n){return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function clock(){if($('stats')&&g)$('stats').textContent=[db.counter||g.mode===6?b.moves+(g.mode===6?'/'+g.limit:'')+' moves':'',g.mode==2?time(g.timer-g.time):g.mode!=1&&db.clock?time(g.time):''].join('  ')}
setInterval(()=>{if(active&&g&&!document.hidden){g.time++;db.seconds++;clock();if(g.time%5==0)save();if(g.mode==2&&g.time>=g.timer)end(false,'Time’s up')}},1000)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)pauseGame()})
function settings(){return '<div class=row>'+[['left','Left-handed'],['clock','Timer'],['counter','Move count']].map(([k,t])=>`<label><input type=checkbox ${db[k]?'checked':''} onchange="db.${k}=this.checked;save()"> ${t}</label>`).join('')+'</div>'}
function bg(){return ['#115745','#6b2037','#14365c','repeating-linear-gradient(136deg,#232830 0%,#161c24 18%,#596068 18.3%,#22252c 19%,#131821 33%)','radial-gradient(ellipse at 10% 16%,#ffbdce 0 2%,transparent 3%),radial-gradient(ellipse at 68% 35%,#f8c2df 0 3%,transparent 4%),linear-gradient(130deg,#7b4663,#bc818f,#426259)','repeating-linear-gradient(90deg,#412c22 0 48px,#53371e 50px,#2d1d18 52px)','radial-gradient(circle at 78% 24%,#fff6cc 0 6%,#3b5483 6.3%,#111834 40%)','#d99cba','#4b2666','radial-gradient(ellipse,#247b5d,#07332b 75%,#b48635 76%,#302214 77%)','repeating-linear-gradient(3deg,#744828,#9f7047 6px,#84532c 10px,#6e412c 33px)',uploaded.table?'url('+uploaded.table+') center/cover':'#185741'][db.table]}
function artKey(c,art=g?.art){return art?.[suit(c)*4+[1,11,12,13].indexOf(rank(c))]}
function card(c,a='',i='',css='',down=false,art=g?.art){
 let s=b?.v===1&&a?ss(b,c):suit(c),r=rank(c),mark=symbols[s],v=value(c)+mark,tag='data-a="'+a+'" data-i="'+i+'"',cl=selected&&selected.a===a&&selected.i==i?' selected':targets.includes(a)?' target':''
 if(down){let pic=db.back===7?library[covers[(g?.seed||0)%286]].p:db.back==8?uploaded.back:null
 return `<div class="card back${cl}" ${tag} style="${css};--back:${backColor[db.back]||'#412b46'};${pic?'background:url('+pic+') center/cover':''}"><span>${pic?'':backIcon[db.back]||'O'}</span></div>`}
 let face=r==1||r>10,pip='',k=face?artKey(c,art):null
 if(!face){let n=Math.floor(r/2);pip=seq(r).map(j=>{let center=r%2&&j==r-1;let x=center||r<=3?50:j%2?73:27,y=center?50:25+50*(r<=3?j:n==1?.5:Math.floor(j/2)/(n-1));return '<span class=pip style="left:'+x+'%;top:'+y+'%;font-size:'+(n>=4?18:23)+'cqw">'+mark+'</span>'}).join('')}
 return `<div class="card ${skin[db.style]} ${s%2?'red':''}${cl}" ${tag} style="${css}" aria-label="${v}"><b>${v}</b>${k?'<img draggable=false alt="" src="'+library[k].p+'">':pip}<b>${v}</b></div>`
}
function paint(){
 let board=$('board');if(!board)return
 let {p,cols,fs,cs,v}=b,N=v==4?10:v==3?7:b.N,gap=innerWidth<700?3:8,w=Math.min(109,Math.floor((board.clientWidth-(innerWidth<=800?8:20)-(N-1)*gap)/N)),h=Math.round(w*1.4)
 board.style.cssText='--w:'+w+'px;--h:'+h+'px;--gap:'+gap+'px;background:'+bg()
 function pile(a,css=''){
 let A=p[a],s='',H=h,step=Math.max(Math.ceil(w*.29),15)
 if(a[0]=='t'&&!b.map){let y=0;for(let i=0;i<A.length;i++){s+=card(A[i],a,i,'top:'+y+'px',i<b.hidden[a]);H=y+h;y+=i<b.hidden[a]?Math.max(7,w*.14):step}}
 else if(A.length)s=card(lastCard(A),a,A.length-1,'',a==='s')
 else s=a=='s'?canDraw(b)?'↻':'–':a[0]=='f'?symbols[+a.slice(1)%4]:a[0]=='c'?'◇':''
 if(a=='s')s+='<span class=count>'+p.s.length+'</span>'
 return '<div data-a="'+a+'" class="pile '+(targets.includes(a)?'target':'')+'" style="height:'+H+'px;'+css+'">'+s+'</div>'
 }
 let row=v==2?[...cs,...fs]:v===6?fs:['s',...(v==1?[]:['w']),...fs]
 let first=row.map(a=>pile(a));if(v==1)first.push('<div style="align-self:center;background:#001c22aa;color:white;padding:7px;border-radius:9px">'+p.done.length/13+' / 8 runs · '+[1,2,4][b.diff]+' suit</div>')
 board.innerHTML='<div class=lane style="margin-bottom:14px;'+(db.left?'flex-direction:row-reverse':'')+'">'+first.join('')+'</div>'+(b.map?'<div class=map style="width:'+((w+gap)*N-gap)+'px;height:'+(h+(v==3?6:3)*h*.51)+'px">'+cols.map((a,i)=>p[a].length?pile(a,'left:'+b.map[i].x*(w+gap)+'px;top:'+b.map[i].y*h*.51+'px;'+(!exposed(b,a)?'filter:brightness(.77)':'')):'').join('')+'</div>':'<div class=lane>'+cols.map(a=>pile(a)).join('')+'</div>')
 clock()
}
function message(s){if($('msg'))$('msg').textContent=s}
function reset(){selected=null;targets=[];hintIndex=0;message('');paint();save()}
function snap(){let {p,hidden,moves,passes}=b;return JSON.stringify([p,hidden,moves,passes])}
function restore(s){[b.p,b.hidden,b.moves,b.passes]=JSON.parse(s);reset()}
function undo(){if(!active||!g.past.length)return message('No earlier move.');if(g.mode==5&&g.undos>=3)return message('Expert undo limit reached.');g.undos++;g.future.push(snap());restore(g.past.pop())}
function redo(){if(!active||!g.future.length)return message('No move to redo.');g.past.push(snap());restore(g.future.pop());checkEnd()}
function apply(a,i,t,silent=false){let old=snap();if(!move(b,a,i,t))return false;g.past.push(old);g.future=[];if(!silent){tone();reset();checkEnd()}return true}
function checkEnd(){if(won(b))return end(true);if(g.mode===6&&b.moves>=g.limit)return end(false,'Move limit reached');if(!canDraw(b)&&!options(b).length)message('No legal moves. Undo or restart to try another route.')}
function complete(){let path=finishPath(b);if(!path.length)return message('No complete foundation path yet.');for(let m of path){apply(m.a,m.i,m.t,true);if(g.mode===6&&b.moves>=g.limit)break}reset();checkEnd()}
function hint(){if(g.mode===5&&g.hints>=2||b.v!=1&&b.diff===2)return message('Hints unavailable for this deal.')
 let o=options(b).filter(x=>x.score>=0);if(canDraw(b))o.push({a:'s',score:1});o.sort((a,b)=>b.score-a.score)
 if(!o.length)return message('No forward move found. Try undoing a move.')
 g.hints++;let {a,i,t}=o[hintIndex++%o.length];selected=a==='s'?null:{a,i};targets=[t||a];paint();save();message(a==='s'?'Tap the stock.':nameOf(b.p[a][i])+(a==t?' · remove the king':' → '+(b.p[t].length?nameOf(lastCard(b.p[t])):t[0]=='f'?'foundation':t[0]=='c'?'free cell':'empty column')))}
function look(){inspect=!inspect;message(inspect?'Tap an ace, jack, queen or king to enlarge it.':'')}
function zoomCard(a,i){inspect=false;let c=b.p[a][i];if(c==null||!face(b,a,i)||a=='s'||![1,11,12,13].includes(rank(c)))return message('Only A, J, Q and K have artwork.');zoom(artKey(c))}
function tap(a,i,dbl=false){
 if(!active)return
 let A=b.p[a];if(!A)return
 if(inspect)return zoomCard(a,i)
 if(a=='s'){if(!apply('s'))message(b.v==1?'Fill every column before dealing.':'No cards left.');return}
 if(b.v==4||b.v==5){if(a!='w'&&!apply(a,i,'w'))message('Choose an exposed card one higher or lower.');return}
 if(b.v==3&&i>=0&&rank(A[i])==13&&apply(a,i,a))return
 if(selected&&selected.a!=a&&apply(selected.a,selected.i,a))return
 if(!A.length||i<0||!face(b,a,i)||!exposed(b,a)){selected=null;targets=[];paint();return}
 let opt=options(b).filter(m=>m.a===a&&m.i===i)
 if(dbl||selected?.a===a&&selected.i===i){let m=opt.find(x=>x.t[0]==='f')||opt[0];if(m)return apply(a,i,m.t);selected=null;targets=[]}
 else{selected={a,i};targets=opt.map(x=>x.t)}
 paint();message(opt.length?'Choose a highlighted destination.':'No legal move for that card.')
}
function locate(e){let a=e?.closest('[data-a]');if(!a||!a.dataset.a)return;return {a:a.dataset.a,i:a.dataset.i==null?b.p[a.dataset.a].length-1:+a.dataset.i,node:a}}
app.addEventListener('contextmenu',e=>{let hit=locate(e.target);if(active&&hit){e.preventDefault();zoomCard(hit.a,hit.i)}})
app.addEventListener('pointerdown',e=>{if(!active||e.button!==0)return;let hit=locate(e.target);if(!hit)return;e.preventDefault();drag={...hit,x:e.clientX,y:e.clientY,id:e.pointerId}})
window.addEventListener('pointermove',e=>{if(!drag||!active||drag.id!=e.pointerId||inspect||drag.a=='s'||drag.i<0||!face(b,drag.a,drag.i))return
 if(!drag.el&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>7){
 let r=drag.node.getBoundingClientRect(),el=document.createElement('div');el.className='ghostcard';el.style.cssText='width:'+r.width+'px;--h:'+r.height+'px;';el.innerHTML=b.p[drag.a].slice(drag.i).map((c,i)=>card(c,'','','top:'+i*r.width*.29+'px')).join('');document.body.append(el);drag.el=el}
 if(drag.el){drag.el.style.left=(e.clientX-drag.el.clientWidth/2)+'px';drag.el.style.top=(e.clientY-35)+'px'}})
window.addEventListener('pointercancel',()=>{drag?.el?.remove();drag=null})
window.addEventListener('pointerup',e=>{if(!drag||drag.id!=e.pointerId)return;let {a,i,el}=drag;drag=null;el?.remove();if(!active)return
 let dest=locate(document.elementFromPoint(e.clientX,e.clientY))
 if(el){if(!dest||!apply(a,i,dest.a))message('That move is not available.')}else if(dest?.a===a)tap(a,i)})
window.addEventListener('resize',()=>{if($('board'))paint()})
function end(win,reason=''){
 active=false;g.over=true;let s=db.variants[b.v],points=Math.max(10,2000-b.moves*3-g.time-g.hints*25),coins=0,bonus=[]
 if(win){s.wins++;db.streak++;db.best=Math.max(db.best,db.streak);db.abandoned=0;s.time=Math.min(s.time??Infinity,g.time);s.moves=Math.min(s.moves??Infinity,b.moves)
 coins=50+(!g.hints?25:0)+(!g.undos?25:0)+(db.streak%3===0?150:0)
 if(g.mode==3&&!db.days.includes(g.day)){coins+=100;db.days.push(g.day)}
 if(g.mode==4&&g.round==3){db.tour=Math.max(db.tour,g.sum+points);coins+=100}
 for(let [ok,n] of [[true,'First Date'],[!g.undos,'Green Flag Behaviour'],[g.restarts>=5,'I Can Fix Him'],[g.mode==5,'Against All Odds'],[g.mode==6,'On Target'],[g.mode==2,'Beat the Clock'],[db.streak>=3,'Hat Trick'],[db.variants.every(x=>x.wins),'Every Table'],[db.variants.reduce((s,x)=>s+x.wins,0)>=100,'Married to the Game'],[db.seconds>=18000,'Touch Grass']])if(ok&&!db.stars.includes(n)){db.stars.push(n);bonus.push(n);coins+=25}
 earn(coins);tone(850)
 }else db.streak=0
 save();modal.innerHTML='<h2>'+(win?'Beautifully played!':reason)+'</h2><p>'+games[b.v]+' · '+b.moves+' moves'+(g.mode==1?'':' · '+time(g.time))+'</p>'+(win?'<p>◈ +'+coins+' coins '+(g.mode==1?'':' · '+(points+g.sum)+' points')+'</p><p>'+bonus.join(' • ')+'</p>':'')+(win&&g.mode==4&&g.round<3?btn('Next table →','nextRound()','gold'):btn('New deal','home();setup(db.v)','gold'))+' '+btn('Lobby','home()');modal.showModal();if(win)celebrate()}
function nextRound(){db.mode=4;db.v=b.v;start(true,g.round+1,g.sum+Math.max(10,2000-b.moves*3-g.time-g.hints*25))}
function celebrate(){let k=db.victory||1+rand()%4;if(k==5)return
 for(let i=0;i<34;i++){let e=document.createElement('span');e.className='burst';e.style.cssText='left:'+rand()%96+'vw;animation-delay:'+Math.random()*1.6+'s;font-size:'+(22+rand()%35)+'px;color:'+['#ffbf75','#ef7391','#98d8cb'][i%3];e.innerHTML=k==4?'<img src="'+library[g.art[i%16]].p+'">':k==1?'🂡':k==2?'♥':'✦';modal.append(e);setTimeout(()=>e.remove(),5000)}}
function zoom(k){let a=library[k];popup('<img src="'+a.p+'"><h3>'+esc(a.n)+'</h3><p>'+esc(a.t)+'</p>')}
function gallery(slot=-1){page('<div class=row><h2>'+(slot<0?'Art gallery':'Choose '+['A','J','Q','K'][slot%4]+symbols[Math.floor(slot/4)])+'</h2>'+btn('Deck builder','builder()','push')+'</div><div class=row><input type=search placeholder="Name or series" id=query oninput="filterArt()"><select id=filter onchange="filterArt()"><option>All artwork</option>'+Object.keys(decks).map(k=>'<option>'+esc(k)+'</option>').join('')+'</select></div><div id=artList data-slot='+slot+' class=shelf></div>');filterArt()}
function filterArt(){let shelf=$('artList'),q=normalize($('query').value),slot=+shelf.dataset.slot
 shelf.innerHTML=(decks[$('filter').value]||all).filter(k=>normalize(library[k].n+' '+library[k].t).includes(q)).map(k=>btn('<img loading=lazy src="'+library[k].p+'">'+esc(library[k].n)+'<small>'+esc(library[k].t)+'</small>',slot<0?"zoom('"+k+"')":"assign("+slot+",'"+k+"')")).join('')||'No matching art.'}
function assign(i,k){db.custom[i]=k;builder()}
function builder(){page('<h2>My deck</h2><p>Choose an image for each court card and ace. Number cards keep their pips.</p>'+btn('Use my deck','useDeck()','gold')+' '+btn('Shuffle art','db.custom=mix(all).slice(0,16);builder()')+'<div class="grid builder">'+db.custom.map((k,i)=>btn('<b>'+['A','J','Q','K'][i%4]+symbols[Math.floor(i/4)]+'</b><img style="width:100%;height:125px;object-fit:cover;object-position:50% 22%" src="'+library[k].p+'"><small>'+esc(library[k].n)+'</small>','gallery('+i+')')).join('')+'</div>','wide')}
function useDeck(){db.deck=deckNames.length-1;if(g){g.deck=db.deck;g.art=[...db.custom]}home()}
function studio(){page(`<section class=panel><div class=row><h2>The velvet room</h2><b class=push>◈ ${db.coins}</b></div><small>Every design is free. Spend 25 coins to add a favourite combination to your collector’s shelf.</small><br><div id=preview class=board></div><div class=fields>${select('deck','Collection',deckNames,db.deck)}${select('style','Card face',styles,db.style)}${select('table','Playing surface',tables,db.table)}${select('back','Card back',backs,db.back)}${select('victory','Victory effect',victories,db.victory)}</div>${settings()}<br><div class=row>${btn('Collect look · 25','pin()','gold',db.coins<25)}${btn('Edit my deck','builder()')}${btn(g?'Resume':'Lobby',g?'play()':'home()')}</div><details><summary style="margin:20px 0;cursor:pointer">Upload background or card back</summary><small>Saved in this browser only. Uploads replace your last custom image of that type.</small><div class=fields>${['table','back'].map(k=>'<label>'+k+'<input type=file accept="image/jpeg,image/png,image/webp" onchange="upload(this,\''+k+'\')"></label>').join('')}</div></details></section><h3>Collector’s shelf</h3><div class=grid>${db.pins.map((x,i)=>btn(esc(deckNames[x.deck])+'<small>'+tables[x.table]+' · '+styles[x.style]+' · '+backs[x.back]+'</small>','equip('+i+')')).join('')||'<small>No saved looks yet.</small>'}</div>`,'wide');preview()}
function preview(){let el=$('preview'),w=Math.min(97,(el.clientWidth-65)/5);el.style.cssText='background:'+bg()+';--w:'+w+'px;--gap:5px;--h:'+w*1.4+'px'
 let a=arrangement(deckNames[db.deck],g?.seed||315);el.innerHTML='<div class=lane>'+[0,10,11,12,1].map((c,i)=>'<div class=pile>'+card(c,'','','',i===4,a)+'</div>').join('')+'</div>'}
function pin(){let {style,deck,back,table,victory}=db,o={style,deck,back,table,victory};if(db.pins.some(x=>JSON.stringify(x)==JSON.stringify(o)))return popup('Already collected.');if(db.coins<25)return;db.pins.push(o);db.coins-=25;studio()}
function equip(i){Object.assign(db,db.pins[i]);if(g){g.art=arrangement(deckNames[db.deck],g.seed);g.deck=db.deck}studio()}
async function upload(input,k){let file=input.files[0];if(!file)return
 try{let im=await createImageBitmap(file),c=document.createElement('canvas'),scale=Math.min(1,(k=='back'?480:1400)/Math.max(im.width,im.height));c.width=im.width*scale;c.height=im.height*scale;c.getContext('2d').drawImage(im,0,0,c.width,c.height);let src=c.toDataURL('image/jpeg',.8);localStorage.setItem(key+k,src);uploaded[k]=src;db[k]=k=='back'?8:11;studio()}catch{popup('Could not store this image. Try a smaller JPG or PNG.')}}
function records(){let n=db.variants.reduce((s,x)=>s+x.played,0),w=db.variants.reduce((s,x)=>s+x.wins,0),fav=Object.keys(db.decks).sort((a,b)=>db.decks[b]-db.decks[a])[0]
 page(`<h2>House records</h2><div class=panel><h3>${w} wins · ${n} deals · ${Math.round(100*w/(n||1))}%</h3><p>Streak ${db.streak} · Best ${db.best} · Played ${time(db.seconds)} · Lifetime ◈ ${db.earned}</p><p>Favourite table · ${n?games[db.variants.findIndex(x=>x.played===Math.max(...db.variants.map(y=>y.played)))]:'—'}<br>Favourite art · ${esc(deckNames[fav]||'—')}<br>Best tournament · ${db.tour} points · ${db.days.length} daily wins</p><h3>Achievements</h3>${db.stars.map(x=>'<span class=badge>★ '+x+'</span>').join('')||'Win a game to earn your first badge.'}</div><div class=grid>${db.variants.map((s,i)=>btn('<b>'+games[i]+'</b><small>'+s.wins+' wins / '+s.played+' played<br>Fastest '+(s.time!=null?time(s.time):'—')+'<br>Fewest moves '+(s.moves??'—')+'</small>','setup('+i+')')).join('')}</div>`)}
home()
