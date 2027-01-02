const $=id=>document.getElementById(id),app=$('app'),box=$('dlg'),split=s=>s.split('|'),ids=Object.keys(people).map(Number)
let db={mode:0,vs:0,diff:2,theme:1,piece:1,symbol:0,power:0,n:5,k:4,series:0,rotate:1,talk:1,still:0,chars:[120,121],cat:0,fav:[],history:[],wins:0,loss:0,draw:0,run:0,record:0,stats:{},color:'#742347',paper:''}
try{Object.assign(db,JSON.parse(localStorage.xoxo48||'{}'))}catch{}
function save(){try{localStorage.xoxo48=JSON.stringify(db)}catch{if(!$('warning'))document.body.insertAdjacentHTML('afterbegin','<p id=warning>Storage unavailable. Changes are temporary.</p>')}}
const modes=split('Classic|Extended|Five in a Row|Ultimate|Disappearing|Reverse|Timed|Blind|Blocked|Gravity|Tournament|Daily Challenge|Puzzle|Endless|Custom')
const rules=split('Line up three marks horizontally, vertically or diagonally.|Four in a row on a 4 × 4 board.|Make five in a row on a 9 × 9 board.|Your square sends the next player to the matching little board. Win three little boards in a row. Closed destination? Choose any open board.|Three marks each. Your faded mark disappears when you place your fourth. Draw after 120 turns.|Make three in a row and you lose.|You have eight seconds per turn. Run out and lose the round.|Marks hide after a moment. Remember what’s taken. A repeat costs your turn.|Three closed squares. Make three in a row on the remaining tiles.|Choose a column. Marks fall to the bottom. Connect four.|Beat six computer opponents in order. Draw to retry, lose to restart.|One puzzle per UTC day. Find X’s winning move in one.|Find X’s winning move in one. Fresh board each time.|Keep winning to build your streak. A draw or loss ends it.|Choose your board size and winning length.')
const levels=split('Beginner|Easy|Medium|Hard|Expert|Impossible'),pieces=split('X and O|Portraits|Symbols'),symbols=['♥✿','♛⚔','⚑★','☀☾'],themes=split('Black marble & gold|Cherry blossom|Imperial jade|Carved walnut|Neon arcade|Manhwa panels|University notebook|Moonlit palace|Gothic romance|Frosted glass|Strawberry milk|Underwater kingdom|Infernal|Celestial|Luxury casino|Dark academia|Pastel paws|Custom')
const colors=split('15151a 292730 ffeecf f5bf64|ffebe4 fff9ed 46162b b42149|083833 12574a fff6da 85e8ac|45271b 673e29 fff1d2 f3be80|110d31 271750 fbeaff 51ffef|eeeae1 ffffff 191820 961b36|f1f5ff ffffff 162655 305fc3|191934 302c50 ffeecd ffca82|230d1f 43162a fce6ef ff88ae|d6edfa f5fbff 133150 10638c|ffcfde fff4fa 572339 a42b53|06314c 104e6b e0ffff 6ef6e5|260e13 4c1817 ffecc5 ff8342|201840 382957 fcedff c4aafa|063327 12513b fff2d3 ffce65|2d201c 45322a f7e7cc e8b479|eee1ff fff9fa 40305b 7353ae|fff5ec ffffff 21162a 742347')
function theme(){
 let c=colors[db.theme].split(' ').map(x=>'#'+x),s=document.body.style
 if(db.theme===17){c[3]=db.color;if(db.paper)c[0]='#fff8f4'}
 ;['bg','panel','ink','accent'].forEach((v,i)=>s.setProperty('--'+v,c[i]))
 let a=c[3]+'66',g='transparent',line=(deg,size)=>'repeating-linear-gradient('+deg+'deg,'+g+' 0 '+(size-1)+'px,'+a+' '+size+'px)',dot=(x,y,r,w)=>'radial-gradient(circle at '+x+'px '+y+'px,'+a+' '+r+'px,transparent '+(r+1)+'px) 0 0/'+w+'px '+w+'px'
 s.setProperty('--paper',[line(123,93)+','+line(129,146),dot(18,11,5,66)+','+dot(25,18,5,66)+','+dot(11,18,5,66)+','+dot(18,25,5,66),line(45,32)+','+line(-45,32),line(92,8)+','+line(89,20),line(0,30)+','+line(90,30),dot(3,3,1,6),line(0,29),dot(55,55,38,240),line(60,48)+','+line(-60,48),'linear-gradient(145deg,#ffffff,transparent 60%,#8abada)',dot(8,8,4,29),'repeating-radial-gradient(ellipse at bottom,transparent 0 24px,'+a+' 26px 28px)','linear-gradient(to top,#fc4512,transparent 60%)',dot(9,6,1,27)+','+dot(28,16,2,63),line(45,60)+','+line(-45,60)+','+dot(0,0,4,85),line(0,52)+','+line(90,52),dot(22,26,7,62)+','+[12,22,32].map(x=>dot(x,x===22?10:14,3,62)).join(','),db.paper?'url('+db.paper+') center/cover':'none'][db.theme])
 document.body.classList.toggle('still',!!db.still)
}
const cats=split('Mixed characters|Green flags|Red flags|Black flags|Alphas|Omegas|Guides|Espers|Beastverse|Historical|Fantasy|Mafia|Office romance|University|Athletes|Supernatural|Canon couples|Rivals|Custom favourites')
;['Guiding Light','His Perfect Guide','Howling Under the Moonlight','King of Wolves','The Fox’s Love Refresher'].forEach((v,i)=>people[[200,247,172,207,232][i]]=[v,'Series cover'])
for(let [id,v] of Object.entries({319:'The S-Class Guide as Sweet as Honey',332:'Guiding Hazard',384:'A Guide Out to Succeed',397:'Special Guidance'}))people[id]=[v,'Series cover']
const pairs=[[12,13],[16,17],[20,21],[22,83],[23,37],[24,88],[28,29],[30,31],[32,33],[35,36],[44,45],[65,66],[81,82],[85,109],[97,98],[100,101],[108,116],[120,121],[122,123],[132,133]]
function pool(){return [ids,...[1,2].map(j=>ids.filter(i=>people[i][3].includes(cats[j]))),[5,9,25,91],...[4,5].map(j=>ids.filter(i=>people[i][3].includes(cats[j]))),[319,384,200],[332,397,247],[61,62,172,207,232],[2,3,60,67,68,69,81,82,122,123],[32,33,48,49,79,80,100,101],[4,5,18,19,26,54,134],[30,31,128,129,132,133],[20,21,65,66,76,89,90,120,121],[0,44,108],[32,33,48,49,79,80,122,123],pairs.flat(),[20,21,65,66,126,127],db.fav][db.cat]}
const pic=i=>'<img alt="" src="'+(i<0?db['img'+i]:'data:image/webp;base64,'+portraits[i])+'">',nameOf=i=>i<0?'Guest '+(-i):people[i][0]
const btn=(v,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+v+'</button>',field=(k,t,l)=>'<label>'+t+'<select id="'+k+'" onchange="change(this)">'+l.map((v,i)=>'<option '+(i===db[k]?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'
let state,stage=0,score=[0,0],round=0,bot,clock,hide,stack=[],armed='',hint=-1,side=0,elapsed,blind=false,chat='',replay=null
function change(el){
 db[el.id]=el.selectedIndex;if(el.id==='n0')db.k0=Math.min(db.n0,db.k0||0);save();theme()
 if(box.open){if(el.id==='cat')roster(side);else styleBox()}
 refresh()
}
function refresh(){if(state)render();else menu()}
function closeBox(){box.close()}
function modal(t,h){box.innerHTML='<div class=row><strong>'+t+'</strong>'+btn('Done','closeBox()')+'</div>'+h;if(!box.open)box.showModal()}
function styleBox(){
 modal('Design studio',field('theme','Board',themes)+(db.theme===17?'<input type=color value="'+db.color+'" onchange="db.color=this.value;theme();save()">'+upload(0)+btn('Clear photo',"db.paper='';theme();save()"):'')+field('piece','Pieces',pieces)+(db.piece===2?field('symbol','Symbol pair',symbols):'')+'<p>Changes apply immediately.</p>'+['rotate','talk','still'].map((k,i)=>'<label><input type=checkbox '+(db[k]?'checked':'')+' onchange="db.'+k+'=+this.checked;theme();save()">'+[' Rotate after each game',' Occasional reactions',' Reduce motion'][i]+'</label>').join('<br>'))
}
function upload(i){return '<label>Upload '+(i?'portrait':'background')+'<input type=file accept="image/*" onchange="loadFile(this.files[0],'+i+')"></label>'}
async function loadFile(f,i){if(!f)return;try{let im=await createImageBitmap(f),c=document.createElement('canvas'),r=Math.min(1,(i?420:1280)/Math.max(im.width,im.height));c.width=im.width*r;c.height=im.height*r;c.getContext('2d').drawImage(im,0,0,c.width,c.height);db[i?'img'+i:'paper']=c.toDataURL('image/webp',.9);if(i)choose(i);theme();save()}catch{alert('Please choose a readable image.')}}
function roster(j){
 side=j
 modal('Choose '+('XO'[j]),field('cat','Collection',cats)+(db.cat===6||db.cat===7?'<p>Guideverse series covers · play the '+(db.cat===6?'Guide':'Esper')+' role.</p>':'')+upload(-j-1)+'<input placeholder="Search names or series" oninput="filterList(this.value)"><div class=list id=list></div>')
 filterList('')
}
function filterList(v){$('list').innerHTML=pool().filter(i=>people[i].slice(0,2).join(' ').toLowerCase().includes(v.toLowerCase())).map(i=>'<div>'+btn(pic(i)+nameOf(i)+'<em>'+people[i][1]+'</em>','choose('+i+')',i===db.chars[side]?'on':'')+btn(db.fav.includes(i)?'♥':'♡','fav('+i+')')+'</div>').join('')||'<p>Try another collection or tap ♡ to add favourites.</p>'}
function fav(i){db.fav=db.fav.includes(i)?db.fav.filter(x=>x!==i):db.fav.concat(i);save();filterList(box.querySelector('input[placeholder]').value)}
function choose(i){
 if(db.cat===16&&i>=0){let pair=pairs.find(p=>p.includes(i));db.chars=[...pair];if(pair[side]!==i)db.chars.reverse()}
 else{if(db.chars[1-side]===i)db.chars.reverse();db.chars[side]=i}
 db.piece=1;save();closeBox();refresh()
}
function rotate(){
 let p=pool();if(p.length<2)p=ids
 if(db.cat===16)db.chars=[...pick(pairs.filter(a=>!a.includes(db.chars[0])))]
 else{let avail=p.filter(i=>!db.chars.includes(i));if(avail.length<2)avail=p;let x=pick(avail.filter(i=>i!==db.chars[0]));db.chars=[x,pick(avail.filter(i=>i!==x))]}
 save()
}
const puzzle=()=>[11,12].includes(db.mode),multi=()=>!!db.vs&&!puzzle()&&db.mode!==10,special=()=>db.power&&![3,4,7,9,11,12].includes(db.mode),series=()=>![10,11,12,13].includes(db.mode)&&db.series
function menu(){
 let m=db.mode
 app.innerHTML='<div class=hero>'+btn(pic(db.chars[0]),'roster(0)')+'<div><small>✦ BL EDITION ✦</small><h1>XOXO</h1><small>NOUGHTS & CROSSES</small></div>'+btn(pic(db.chars[1]),'roster(1)')+'</div><div class=row>'+btn(nameOf(db.chars[0]),'roster(0)')+btn('Shuffle ↻','rotate();menu()')+btn(nameOf(db.chars[1]),'roster(1)')+'</div><div class=grid>'+field('mode','Game',modes)+(puzzle()||m===10?'':field('vs','Opponent',['Computer','Local player'])+(db.vs?'':field('diff','Computer',levels)))+field('piece','Pieces',pieces)+field('theme','Board',themes)+(![3,4,7,9,11,12].includes(m)?field('power','Rules',['Traditional','Special abilities']):'')+(![10,11,12,13].includes(m)?field('series','Match',['Single round','Best of 3','Best of 5','Best of 7']):'')+(m===14?field('n0','Board size',seq(7).map(i=>(i+3)+' × '+(i+3)))+field('k0','In a row',seq((db.n0||0)+1).map(i=>i+3)):'')+'</div><p>'+rules[m]+(special()?' Once each, freeze a square for one turn or relocate your oldest mark instead of placing.':'')+'</p>'+btn('Play '+modes[m]+' →','newMatch()','cta')+'<nav>'+btn('My stats','stats()')+btn('Randomise','randomise()')+btn('Options','styleBox()')+'</nav><small>Tap a portrait to change players</small>'
}
function randomise(){db.mode=pick(seq(15));db.theme=pick(seq(17));db.piece=pick(seq(3));db.cat=0;rotate();theme();menu()}
function clear(){clearTimeout(bot);clearInterval(clock);clearTimeout(hide)}
function home(){clear();state=null;replay=null;menu()}
function newMatch(){score=[0,0];stage=round=0;start()}
function start(){
 clear();if(round&&db.rotate)rotate()
 let m=db.mode,n=({1:4,2:9,3:9,8:4,9:6,14:(db.n0||0)+3})[m]||3,k=({1:4,2:5,9:4,14:Math.min(n,(db.k0||0)+3)})[m]||3
 state=init(m,n,k);stack=[];chat='';replay=null;armed='';hint=-1
 if(round%2&&!puzzle()&&db.mode!==10)state.turn='O'
 round++;schedule();window.scrollTo(0,0)
}
function schedule(){
 clear();blind=false;elapsed=8;render()
 if(state.result)return
 if(state.m===6)clock=setInterval(()=>{if(box.open)return;if(!--elapsed){state.result=other(state.turn);chat='Time’s up.';finish()}else $('time').textContent=elapsed+'s'},1000)
 if(state.m===7)hide=setTimeout(()=>{blind=true;render()},700)
 if(!multi()&&state.turn==='O')bot=setTimeout(cpu,550)
}
function cpu(){
 if(box.open){bot=setTimeout(cpu,200);return}
 let d=state.m===10?stage:db.diff
 let i=best(state,d)
 if(special()&&!state.spent.O&&state.order.length>2&&Math.random()<.24&&!step(state,i).result&&legal(state).length>1)armed='freeze'
 play(i,true)
}
function play(i,auto=false){
 let s=state
 if(s.result||replay||(!multi()&&s.turn==='O'&&!auto))return
 if(s.m===9)i=legal(s).find(j=>j%6===i%6)
 if(!legal(s).includes(i)){
 if(s.m!==7)return
 stack.push(s);state={...s,turn:other(s.turn)};chat='Taken! Turn passed.'
 }else{
 stack.push(s);state=step(s,i,armed);chat=''
 if(puzzle()&&!state.result)state.result='O'
 if(db.talk&&!multi()&&auto&&Math.random()<.2)chat=pick(['“Don’t even look at that corner.”','“You’ve gone very quiet.”','“I saw that coming. Mostly.”'])
 }
 armed='';hint=-1
 if(state.result)finish();else schedule()
}
function finish(){
 clear()
 let r=state.result,j='XO'.indexOf(r)
 if(j>=0)score[j]++
 db[j===0?'wins':j===1?'loss':'draw']++
 db.run=j===0?db.run+1:0;db.record=Math.max(db.record,db.run)
 db.chars.forEach((id,i)=>{let a=db.stats[id]??=[0,0];a[0]+=Number(i===j);a[1]++})
 db.history.unshift({m:db.mode,r,chars:db.chars.slice(),frames:[...stack,state].map(s=>({b:s.b,zone:s.zone,last:s.last,freeze:s.freeze,line:s.line}))});db.history.length=Math.min(12,db.history.length)
 save();render()
}
function again(){
 if(db.mode===10&&state.result==='X')stage++
 if(db.mode===10&&(stage===6||state.result==='O'))stage=0
 if(db.mode===13&&state.result!=='X'||series()&&Math.max(...score)>db.series||!series()&&![10,13].includes(db.mode))score=[0,0]
 start()
}
function undo(){
 if(!stack.length)return
 do{state=stack.pop()}while(!multi()&&state.turn==='O'&&stack.length)
 hint=-1;armed='';chat='';schedule()
}
function arm(a){armed=armed===a?'':a;hint=-1;render()}
function cell(s,i,allowed){
 let {b,n,m,turn:p}=s,v=b[i],j=v?'XO'.indexOf(v):-1,hidden=blind&&m===7&&!s.result&&!replay,owner=m===3?s.zone[group(i)]:'',locked=!allowed.includes(i),classes=[]
 if(m===3){if(i%3===2&&i%9!==8)classes.push('edge');if(Math.floor(i/9)%3===2&&i<72)classes.push('bottom');if(owner)classes.push('big',owner);else if(locked&&!v)classes.push('dim')}
 if(i===hint)classes.push('hint')
 if(s.line?.includes(i))classes.push('won')
 if(m===4&&s.order.length===6&&i===s.order[0])classes.push('faint')
 let id=(replay||db).chars[j],mark=hidden?'':i===s.freeze?'❄':v==='#'?'▧':j<0?'':'<span class="mark '+v+(i===s.last?' fresh':'')+'">'+(db.piece===1?pic(id)+'<b>'+v+'</b>':db.piece===2?symbols[db.symbol][j]:v)+'</span>'
 return '<button aria-label="Square '+(i+1)+' '+(hidden?'':v)+'" data-owner="'+owner+'" class="'+classes.join(' ')+'" '+(replay||s.result||!multi()&&p==='O'||locked&&m!==9&&!hidden?'disabled':'')+' onclick="play('+i+')">'+mark+'</button>'
}
function render(){
 let s=state,m=s.m,r=s.result,p=s.turn,allowed=legal(s),human=multi()||p==='X',level=m===10?stage:db.diff
 let info=m===10?'Stage '+(stage+1)+' / 6 · '+levels[level]:puzzle()?'One move':m===13?'Streak '+score[0]:series()?'Best of '+(2*db.series+1):multi()?'Local':levels[level]
 let status=r?(puzzle()?r==='X'?'Solved!':'Missed it!':r==='Draw'?'Draw':r+' wins'+(series()&&Math.max(...score)>db.series?' the match!':m===10&&stage===5&&r==='X'?' the tournament!':'!')):human?p+' to play':'O is thinking…'
 app.innerHTML='<div class=row>'+btn('‹ Menu','home()')+'<small>'+modes[m]+' · '+info+'</small></div><div class=row>'+[0,1].map(j=>'<div class="score '+('XO'[j])+(p==='XO'[j]?' active':'')+'">'+pic(db.chars[j])+'XO'[j]+' · '+nameOf(db.chars[j])+' · '+score[j]+'</div>').join('<strong>vs</strong>')+'</div><h2 aria-live=polite>'+status+' <span id=time>'+(m===6&&!r?elapsed+'s':'')+'</span></h2>'+board(s,allowed)+'<p>'+(chat||rules[m])+'</p>'+
 (r?btn(m===10&&r==='X'&&stage<5?'Next stage →':puzzle()&&m===12?'New puzzle':'Play again','again()','cta')+btn('Replay','watch(0)'):
 human?'<nav>'+(special()&&!s.spent[p]?(allowed.length>1?btn('❄ Freeze',"arm('freeze')",armed==='freeze'?'on':''):'')+(s.b.includes(p)?btn('↝ Relocate',"arm('move')",armed==='move'?'on':''):''):'')+(![6,7].includes(m)?btn('Hint','hint=best(state);render()')+(stack.length?btn('Undo','undo()'):''):'')+'</nav>'+(armed?'<p>Tap an empty square to '+(armed==='move'?'move your oldest mark there.':'freeze it for one turn.')+'</p>':''):'')
}
function board(s,a){return '<div id=board style="--n:'+s.n+';grid-template:repeat('+s.n+',1fr)/repeat('+s.n+',1fr)">'+s.b.map((v,i)=>cell(s,i,a)).join('')+'</div>'}
function stats(){
 let total=db.wins+db.draw+db.loss
 modal('Match book','<h2>'+db.wins+' W · '+db.loss+' L · '+db.draw+' D</h2><p>Player X · '+Math.round(db.wins*100/(total||1))+'% wins · best streak '+db.record+'</p><p>'+[total&&'First match',db.record>=3&&'Hat trick',db.wins>=10&&'Double digits'].filter(Boolean).join(' ✦ ')+'</p>'+Object.entries(db.stats).map(([i,a])=>'<p>'+nameOf(+i)+' · '+a[0]+' wins in '+a[1]+'</p>').join('')+'<h2>Recent games</h2>'+db.history.map((h,i)=>btn(modes[h.m]+' · '+h.r+' ▷','watch('+i+')')).join(' '))
}
function watch(i,j=0){
 replay=db.history[i]
 let f=replay.frames,n=Math.sqrt(f[j].b.length)
 modal('Replay · '+j+' / '+(f.length-1),board({...f[j],n,m:replay.m},[])+'<nav>'+(j?btn('← Back','watch('+i+','+(j-1)+')'):'')+(j<f.length-1?btn('Next →','watch('+i+','+(j+1)+')'):'')+'</nav>')
}
box.onclose=()=>{replay=null}
async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{window.open(location.href,'_blank')}}
theme();menu()
