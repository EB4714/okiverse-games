const $=id=>document.getElementById(id),v=$('view'),m=$('modal'),seq=n=>Array.from({length:n},(_,i)=>i),day=()=>new Date().toISOString().slice(0,10),key='oki.tile.1'
let P={coins:60,owned:[0,9],bg:0,rim:9,stars:{},wins:0,sets:0,best:0,deck:0,days:0,perfect:0,undos:0,seen:[],...JSON.parse(localStorage.getItem(key)||'{}')}
const themes=['Rose dusk 271731 944964','Jade garden 072932 247b69','Midnight ink 111531 36458e','Autumn tea 381b16 ac5627','Lilac moon 231d45 815ea6','Ocean mist 0b2439 1e7186','Plum blossom 490e34 bc5078','Espresso 291812 885034','Pine forest 122718 517746','Ivory #fff0cd','Turquoise #75ffe9','Gold #ffbf44','Sakura #ff98c1','Lavender #c8abff']
function save(){try{localStorage.setItem(key,JSON.stringify(P))}catch{$('wallet').title='Session only'}$('wallet').textContent='◈ '+P.coins;let a=themes[P.bg].split(' ');for(let [k,c] of [['ink','#'+a.at(-2)],['rose','#'+a.at(-1)],['rim',themes[P.rim].split(' ').at(-1)]])document.body.style.setProperty('--'+k,c)}
const art=labels.map((x,i)=>[x.join(' · '),pics[i]]),pair=[],por=[],covers=seq(286),eyes=[4,7,8,9,11,13,16,17].map(i=>286+i)
okiFaces.forEach(([n,t,p],i)=>{por.push(art.push([n+' · '+t,p])-1);if(i%2)pair.push(art.push([okiFaces[i-1][0]+' & '+n+' · '+t,okiFaces[i-1][2],p])-1)})
let faces=seq(84).map(i=>i+286).filter(i=>!eyes.includes(i)),decks=[covers,faces,pair,[2,14,15,19,26,27,28,29,42,43,44,49,55,56,57,65,68,71,76,82].map(i=>286+i),eyes,[...covers,...faces,...pair]],names=['Manhwa covers','Portraits','Couples','Reactions','Eyes','Mixed bag']
const modes=['Classic','Zen','Time Attack','Endless','Daily Challenge','Custom'],tools=['Undo','Shuffle','Hint','Letter','Armour','Store'],cost=[2,6,3,9,7,6]
let G,clock,press,block=false,R=Math.random
const mix=a=>{a=a.slice();for(let i=a.length-1;i;i--){let j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function card(id,tag='div',extra=''){return '<'+tag+' class="card '+(art[id].length===3?'duo':'')+'" '+extra+'>'+art[id].slice(1).map(p=>'<img draggable=false src="data:image/webp;base64,'+p+'">').join('')+'</'+tag+'>'}
function popup(html){m.innerHTML=html+'<p><button onclick="m.close()">Close</button></p>';m.showModal()}
function help(){popup('<h2>How to play</h2><p>Tap bright tiles. Three identical pictures clear automatically. Seven unmatched tiles fill the tray and end the game. Hold a tile to discover its title.</p><p>Each aid is free once per board. Undo restores your last move. Shuffle redeals the board. Hint lights up a useful tile. Letter finishes one set. Armour adds a slot. Store sets aside up to three tiles that still count toward matches.</p><p>Earn a star for clearing, another for using no aids, and another for keeping the tray below six after matches. Daily boards and gifts refresh at midnight UTC. Your rewards save in this browser.</p>')}
function menu(){if(G&&!G.done)return popup('<h2>Leave this board?</h2><p>Your current round will end.</p><button onclick="G.done=true;m.close();home()">Leave round</button>');home()}
function home(){G=null;clearInterval(clock);save()
v.innerHTML='<div class=fan>'+[21,289,0,324,5].map((n,i)=>card(n,'div','style="--i:'+(i-2)+'"')).join('')+'</div><h1>BL Tile Match</h1><p>Pick three alike. Clear the layers. Keep a space free.</p><label>Artwork　<select onchange="P.deck=+this.value;save()">'+names.map((n,i)=>'<option value='+i+' '+(P.deck===i?'selected':'')+'>'+n+' · '+decks[i].length+'</option>').join('')+'</select></label><nav><button class=gold onclick="start(0,next())">Classic · Level '+next()+'　▶</button><button onclick="map()">Level map</button></nav><div class=modes>'+modes.map((n,i)=>i?'<button onclick="'+(i===5?'custom()':'start('+i+',1)')+'"><b>'+['','❀','◷','∞','☀','⚙'][i]+'</b>'+n+'<span>'+['','Unlimited tray','Beat 90 seconds','How far can you go?','Same board for everyone','Build your board'][i]+'</span></button>':'').join('')+'<button onclick="gift()"><b>♢</b>Daily gift<span>'+(P.gift===day()?'Collected':'Claim 30 coins')+'</span></button></div><nav><button onclick="shop()">Cosmetic shop</button><button onclick="stats()">Stats & achievements</button></nav><small>200 levels　✦　Silent play</small>';scrollTo(0,0)}
function gift(){if(P.gift!==day()){P.coins+=30;P.days++;P.gift=day();home();popup('<h2>+30 coins</h2>Enjoy your daily gift!')}else popup('Come back after midnight UTC.')}
function next(){return Math.min(200,Object.keys(P.stars).length+1)}
function custom(){popup('<h2>Custom board</h2><p>'+names[P.deck]+'</p><select id=size>'+[18,36,60,90,120,150].map(n=>'<option value='+n+'>'+n+' tiles</option>').join('')+'</select> <select id=depth><option value=2>Easy</option><option value=4>Medium</option><option value=6>Hard</option></select><p><button onclick="start(5,1,+$(\'size\').value,+$(\'depth\').value)">Play</button></p>')}
function stats(){let t=Object.keys(P.stars).length;v.innerHTML='<h2>My album</h2><p>'+t+'/200 classic levels · '+Object.values(P.stars).reduce((a,b)=>a+b,0)+' stars<br>'+P.wins+' wins · '+P.sets+' triples · Best endless run '+P.best+'</p><div class=grid>'+[['First chapter',P.wins,1],['Binge reader',t,10],['No spoilers',P.perfect,5],['Night owl',t,50],['Serial collector',P.sets,500],['Daily ritual',P.days,7],['Overthinker',P.undos,20],['Marathon',P.best,5],['Full shelf',t,200],['Collector',P.owned.length,14],['Gallery tour',P.seen.length,6]].map(([n,x,y])=>'<div class=panel>'+(x>=y?'🏆':'◇')+' '+n+'<p>'+Math.min(x,y)+' / '+y+'</p></div>').join('')+'</div><button onclick="home()">Home</button>'}
function shop(){v.innerHTML='<h2>Cosmetic shop</h2>Backgrounds & tile trims<div class=grid>'+themes.map((n,i)=>'<button style="background:'+(i<9?'linear-gradient(140deg,#'+n.split(' ').slice(-2).join(',#')+')':'#291b31;border:4px solid '+n.split(' ')[1])+'" onclick="buy('+i+')">'+n.split(' ').slice(0,i<9?-2:-1).join(' ')+'<span>'+(P.owned.includes(i)?[P.bg,P.rim].includes(i)?'✓ Equipped':'Equip':'◈ '+(i<9?50:35))+'</span></button>').join('')+'</div><button onclick="home()">Home</button>'}
function buy(i){if(!P.owned.includes(i)){let price=i<9?50:35;if(P.coins<price)return popup('Earn more coins by clearing boards.');P.coins-=price;P.owned.push(i)}P[i<9?'bg':'rim']=i;save();shop()}
function map(page=Math.floor((next()-1)/10)){let points=seq(10).map(i=>[200+125*Math.sin(i*1.34),33+i*43]);v.innerHTML='<h2>Chapter '+(page+1)+' / 20</h2><small>'+names[P.deck]+' · Bonus coins every tenth level</small><div class=path><svg viewBox="0 0 400 460" preserveAspectRatio="none"><polyline points="'+points.join(' ')+'" fill="none" stroke="#ffdfad" stroke-dasharray="4 8" stroke-width="5"/></svg>'+points.map(([x,y],i)=>{let n=page*10+i+1;return '<button style="left:'+x/4+'%;top:'+y+'px" '+(n>next()?'disabled':n===next()?'class=chosen':'')+' onclick="start(0,'+n+')">'+n+'<span>'+('★'.repeat(P.stars[n]||0)|| (n>next()?'◆':'PLAY'))+'</span></button>'}).join('')+'</div><nav><button '+(!page?'disabled':'')+' onclick="map('+(page-1)+')">‹ Prev</button><button onclick="home()">Home</button><button '+(page===19?'disabled':'')+' onclick="map('+(page+1)+')">Next ›</button></nav>'}
function deal(n,l,d,seed){
 R=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 let cols=Math.min(7,Math.max(4,Math.ceil(Math.sqrt(n/l))+1)),rows=Math.ceil(n/l/cols)+1,spots=[],pool=mix(decks[d]),ids=[]
 while(ids.length<n){let group=[];for(let i=0;i<(l<3?2:3)&&ids.length+group.length<n;i++){let a=pool[(ids.length+group.length)/3%pool.length];group.push(a,a,a)}ids.push(...mix(group))}
 for(let z=0;spots.length<n;z++){let layer=seq(cols*rows).map(i=>({x:i%cols+(z%2)*.35,y:Math.floor(i/cols)+(z%2)*.34,z}));let count=Math.ceil((n-spots.length)/(l-z));let pattern=seed%5
 function distance(a){let x=Math.abs(a.x-(cols-1)/2),y=Math.abs(a.y-(rows-1)/2);return [x+y,Math.abs(x-y),Math.abs(x+y-rows/2),Math.min(x,y),Math.hypot(x,y)][pattern]}
 spots.push(...mix(layer).sort((a,b)=>distance(a)-distance(b)).slice(0,count))}
 let left=spots.slice(),path=[]
 while(left.length){let options=left.filter(a=>!left.some(b=>above(b,a)));let a=options[Math.floor(R()*options.length)];a.id=ids[path.length];a.rank=path.length;path.push(a);left.splice(left.indexOf(a),1)}
 return {spots,cols,rows}
}
function above(b,a){return b.z>a.z&&Math.abs(b.x-a.x)<.98&&Math.abs(b.y-a.y)<.98}
function start(mode,k,n,l){
 m.close();clearInterval(clock)
 let d=mode===4?0:P.deck,level=[k,36,18,Math.min(200,k*9),55,1][mode]
 n=n||18+3*Math.floor((level-1)*44/199);l=l||Math.min(7,2+Math.floor(level/32))
 let seed=mode===4?Number(day().replaceAll('-','')):mode===0?k*981+d:Math.floor(Math.random()*1e9)
 G={mode,k,d,n,l,seed,...deal(n,l,d,seed),tray:[],store:[],cap:mode===1?Infinity:7,used:[],history:[],peak:0,seconds:90}
 v.innerHTML='<nav><button onclick="menu()">‹ Home</button><b>'+modes[mode]+' · '+(mode===0?'Level '+k:mode===3?'Board '+k:names[d])+'</b><span id=count></span><span id=time></span></nav><div id=board></div><div class=tray id=tray></div><div id=held></div><div class=tools id=tools></div><div class=toast id=msg></div><button onclick="retry()">Restart</button>'
 if(mode===2){$('time').textContent='90s';clock=setInterval(()=>{if(!m.open&&!document.hidden&&!G.done){$('time').textContent=--G.seconds+'s';if(!G.seconds)finish(false)}},1000)}
 draw('Tap an uncovered tile · Hold to inspect');scrollTo(0,0)
}
function retry(){let g=G;start(g.mode,g.k,g.n,g.l)}
function openTiles(){return G.spots.filter(a=>!G.spots.some(b=>above(b,a)))}
function draw(msg='',hint){
 let g=G,board=$('board'),open=openTiles(),ratio=[1.32,1,.86,1,.57,1.1][g.d],w=g.cols+.35,h=g.rows+.34
 board.style.aspectRatio=w+'/'+(h*ratio)
 board.innerHTML=g.spots.map(a=>card(a.id,'button',(open.includes(a)?'':'disabled ')+'aria-label="Tile '+a.rank+'" style="left:'+100*a.x/w+'%;top:'+100*a.y/h+'%;width:'+96/w+'%;height:'+94/h+'%" data-r="'+a.rank+'"')).join('')
 for(let b of board.children){b.classList.add('piece');let a=g.spots.find(a=>a.rank==b.dataset.r);if(a===hint)b.classList.add('hint')
 b.oncontextmenu=e=>e.preventDefault()
 b.onpointerdown=()=>{block=false;clearTimeout(press);press=setTimeout(()=>{block=true;popup('<div style="width:135px;margin:auto">'+card(a.id)+'</div><p id=title></p>');$('title').textContent=art[a.id][0]},500)}
 b.onpointercancel=b.onpointerup=b.onpointerleave=()=>clearTimeout(press)
 b.onclick=()=>{if(!block)take(a);block=false}}
 $('count').textContent=g.spots.length+' left'
 const slots=(a,n)=>seq(n).map(i=>'<div class=slot>'+(i<a.length?card(a[i]):'')+'</div>').join('')
 $('tray').innerHTML=slots(g.tray,g.mode===1?Math.max(7,g.tray.length):g.cap)
 $('held').innerHTML=g.store.length?'<div class=tray>Stored '+slots(g.store,g.store.length)+'</div>':''
 $('tools').innerHTML=tools.map((t,i)=>'<button onclick="aid('+i+')" '+((!i&&!g.history.length||i===4&&g.cap>=8||i===5&&(!g.tray.length||g.store.length===3))?'disabled':'')+'>'+t+'<small>'+(g.used.includes(i)?'◈ '+cost[i]:'Free')+'</small></button>').join('')
 $('msg').textContent=msg
}
function snap(){let g=G;g.history.push(structuredClone({spots:g.spots,tray:g.tray,store:g.store}))}
function take(a){let g=G;if(g.done||!openTiles().includes(a))return;snap();g.spots.splice(g.spots.indexOf(a),1);g.tray.push(a.id);g.tray.sort((a,b)=>a-b)
 let match=[...g.tray,...g.store].filter(x=>x===a.id).length===3
 if(match){g.tray=g.tray.filter(x=>x!==a.id);g.store=g.store.filter(x=>x!==a.id)}
 g.peak=Math.max(g.peak,g.tray.length);draw(match?'✦ Triple! ✦':'')
 if(!match){let target=$('tray').children[g.tray.indexOf(a.id)],r=target.getBoundingClientRect(),b=$('board').getBoundingClientRect();target.animate([{transform:'translate('+(b.left+b.width*a.x/(g.cols+.35)-r.left)+'px,'+(b.top+b.height*a.y/(g.rows+.34)-r.top)+'px)'},{transform:'none'}],180)}
 if(match)$('tray').animate([{boxShadow:'0 0 22px gold'},{boxShadow:'none'}],350)
 check()
}
function check(){if(!G.spots.length)finish(true);else if(G.tray.length>=G.cap)finish(false)}
function aid(i){let g=G;if(g.done)return
 let c=g.used.includes(i)?cost[i]:0;if(P.coins<c)return popup('You need more coins.');P.coins-=c;g.used.push(i);save()
 let txt='',hint
 if(i===0){Object.assign(g,g.history.pop());P.undos++;save()}
 if(i===1){snap();let ids=mix(g.spots.map(a=>a.id));g.spots.forEach((a,j)=>a.id=ids[j]);txt='Tiles shuffled'}
 if(i===2){let have=[...g.tray,...g.store],open=openTiles(),score=a=>have.filter(x=>x===a.id).length*5+open.filter(x=>x.id===a.id).length;hint=open.sort((a,b)=>score(b)-score(a)||a.rank-b.rank)[0];txt='Try the mint outline'}
 if(i===3){snap();let id=g.tray[0]??g.store[0]??openTiles()[0].id;let need=3-[...g.tray,...g.store].filter(x=>x===id).length;g.spots=g.spots.filter(a=>a.id!==id||need--<=0);g.tray=g.tray.filter(x=>x!==id);g.store=g.store.filter(x=>x!==id);txt='Love letter · Triple cleared'}
 if(i===4)g.cap++
 if(i===5){snap();g.store.push(...g.tray.splice(0,3-g.store.length))}
 draw(txt,hint);check()
}
function finish(win){
 let g=G;clearInterval(clock);g.done=true
 let stars=1+Number(!g.used.length)+Number(g.peak<6),reward=0
 if(win){
 P.wins++;P.sets+=g.n/3;if(!g.used.length)P.perfect++;if(!P.seen.includes(g.d))P.seen.push(g.d)
 reward=5+stars*2
 if(!g.mode){if(g.k%10===0&&!P.stars[g.k])reward+=30;P.stars[g.k]=Math.max(P.stars[g.k]||0,stars)}
 if(g.mode===3)P.best=Math.max(P.best,g.k)
 if(g.mode===4){if(P.daily!==day())reward+=25;P.daily=day()}
 P.coins+=reward;save()
 }
 v.innerHTML='<div class=panel><h2>'+(win?'Board cleared!':g.seconds?'Tray full':'Time’s up')+'</h2><p>'+(win?'★'.repeat(stars)+'☆'.repeat(3-stars)+'　+'+reward+' coins':g.mode===3?'Cleared '+(g.k-1)+' boards':'Try clearing pairs before opening a new set.')+'</p><nav>'+(win&&(g.mode===3||!g.mode&&g.k<200)?'<button class=gold onclick="start('+g.mode+','+(g.k+1)+')">Next board ›</button>':'')+'<button onclick="retry()">Play again</button><button onclick="map()">Map</button><button onclick="home()">Home</button></nav></div>'
}
home()
