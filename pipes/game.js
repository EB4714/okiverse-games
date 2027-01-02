let s,view='menu',selected=-1,zoom=1,layer=0,draft=[],page=0,preview=false,previewTimer
const today=()=>Math.floor(Date.now()/86400000),randomSeed=()=>Math.floor(Math.random()*2147483646)+1
const modeText=split('Rotate the pieces at your own pace.|20 worlds, 50 levels each. All levels open.|A new challenge after every connection.|One shared board per UTC day.|Finish before the timer runs out.|Solve within the move allowance.|Three lives. Going over budget costs one.|Race through five boards against one stopwatch.|A different canon pair each round.|Pick your own leads below.|A surprise mechanic and size every round.|12 × 12 with a tight move allowance.|No penalties. Use as many hints as you like.|Pass the device. Same puzzle, fewest moves wins. Time breaks ties.|Draw the solution and share a scrambled puzzle.|Choose your own rules and limits.')
const jokes=[
 ['Connection made!','That took fewer chapters than expected.','The long-distance era is over.'],
 ['The pipes are laid. Finally.','Excellent pressure. Very professional.','One bed, two leads, zero leaks.'],
 ['The plumber just got a spin-off.','HR has requested the plumbing diagrams.','A miracle. Nobody had to reincarnate.']]
function refresh(){if(view==='play')render();else if(view==='create')creator(false);else menu()}
function menu(){
 view='menu';preview=false;clearTimeout(previewTimer);box.close()
 let m=db.mode,config=[2,4,6,7,8,9,12,13,15].includes(m)
 app.innerHTML='<small>✧　BL EDITION　✧</small><h1>Pipe Dreams</h1><div class=emblem>'+pic(db.chars[0])+'<svg viewBox="0 0 200 100"><g transform="translate(0 0)">'+tube(10,1)+'</g><g transform="translate(100 0)">'+tube(10,1)+'</g></svg>'+pic(db.chars[1])+'</div><p>Connect the leads. Leave no leaks.</p>'+
 (db.session?btn('Resume · '+modes[db.session.m]+' · '+db.session.hist.length+' moves','resume()'):'')+
 '<div class=grid>'+field('mode','Mode',modes)+(![1,3,10,11].includes(m)?field('size','Grid',sizes.map(n=>n+' × '+n)):'')+(config?field('kind','Mechanic',mechanics):'')+field('cat','Characters',cats)+field('tone','Humour',['SFW','Mature','Unhinged'])+field('auto','Pair selection',['Keep my pair','Rotate each puzzle'])+(m===15?field('time','Time',['Unlimited','60 seconds','3 minutes','10 minutes'])+field('budget','Moves',['Unlimited','Standard','Tight']):'')+'</div>'+
 '<nav>'+btn(nameOf(db.chars[0]),'gallery(0)')+btn('⇄','db.chars=choosePair(false,db.chars);db.auto=0;save();menu()')+btn(nameOf(db.chars[1]),'gallery(1)')+'</nav><p class=mini>'+modeText[m]+'</p>'+
 btn(m===1?'Choose a level →':m===14?'Draw a route →':'Play '+modes[m]+' →',m===1?'map(db.world)':m===14?'creator(true)':'start()','go')+
 '<nav>'+btn('How to play','help()')+btn('Records','stats()')+btn('Saved levels','saved()')+'</nav>'
}
function map(w){
 db.world=w;save()
 modal('World '+(w+1)+' / 20','<h2>'+themes[w]+'</h2><div class=row>'+btn('←','map('+(w+19)%20+')')+'<select aria-label="World" onchange="map(this.selectedIndex)">'+themes.slice(0,20).map((t,i)=>'<option '+(w===i?'selected':'')+'>'+(i+1)+' · '+t+'</option>').join('')+'</select>'+btn('→','map('+(w+1)%20+')')+'</div><p>'+ (mechanics[w]||'Mixed challenges')+'</p><div class=tiles>'+seq(50).map(i=>{let l=w*50+i+1;return btn(l+'<small>'+('★'.repeat(db.stars[l]||0)||'·')+'</small>','start('+l+')')}).join('')+'</div>')
}
function help(){
 modal('Plumbing manual','<p>Trace the glowing line from › to ♥. Match A to A and B to B. Every outlet carrying flow must connect. Dry spare pipes can stay loose.</p><p>Tap to rotate unless the puzzle calls for sliding or swapping. Use + to zoom, then drag to pan. Hints show one tested route. Other solutions count too.</p><p>Three stars for a clean solve at or below par, two for finishing within twice par, one for a solve with automatic help. Par is the length of a known solution.</p>'+mechanics.map((x,i)=>'<details><summary>'+x+'</summary>'+rules[i]+'</details>').join('')+'<p>Guide and Esper collections use series covers. Customs and records stay in this browser.</p>')
}
function saved(){modal('Saved levels',db.liked.map((d,i)=>btn(d.l?'Level '+d.l:mechanics[d.k]+' · '+d.n+'×'+d.n,'start(0,db.liked['+i+'])')).join('')||'<p>Use ♡ on a puzzle to save it here.</p>')}
function stats(){
 let n=today(),streak=0;if(!db.days.includes(n))n--;while(db.days.includes(n--))streak++
 modal('Records','<h2>'+db.wins+' solved</h2><p>'+Object.keys(db.stars).length+' / 1,000 levels · '+Object.values(db.stars).reduce((a,b)=>a+b,0)+' stars</p><p>Daily streak · '+streak+'</p><p>'+[db.wins?'✦ First connection':'',db.wins>=10?'✦ Ten down':'',Object.values(db.stars).includes(3)?'✦ Flawless':'',db.wins>=100?'✦ Master plumber':'',streak>=7?'✦ Seven days':''].filter(Boolean).join(' · ')+'</p><h3>Best records</h3>'+Object.entries(db.records).slice(-50).reverse().map(([k,v])=>'<p>'+k+' · '+v[0]+' moves · '+v[1]+'s</p>').join(''))
}
function start(l=0,d=null,carry=null){
 if(!carry&&db.session&&!confirm('Replace your unfinished puzzle?'))return
 let m=d?15:l?1:db.mode,n=sizes[db.size],k=m===0?0:m===5?11:db.kind,seed=randomSeed()
 if(m===3){seed=today();n=sizes[seed%5+1];k=seed%18}
 if(m===10||m===11){n=m===11?12:pick(sizes);k=Math.floor(Math.random()*18)}
 if(d){({n,k,seed,l=0}=d);if(l)m=1}
 let puzzle=l?level(l):generate(n,k,seed,d?.path)
 ;({n,k,seed}=puzzle)
 if(l){db.world=Math.floor((l-1)/50);db.theme=Math.floor((l-1)/50);theme()}
 let par=puzzle.ops.length,cap=[5,6,11].includes(m)||k===11||m===15&&db.budget?par+([11].includes(m)||m===15&&db.budget===2?0:Math.max(2,Math.ceil(par*.25))):0
 s={...puzzle,initial:puzzle.b.slice(),cap,m,l,path:d?.path,par,hist:[],redo:[],elapsed:0,help:0,marks:{},limit:m===4?Math.max(30,par*4):m===15?[0,60,180,600][db.time]:0,round:carry?.round||1,lives:carry?.lives||3,total:carry?.total||0}
 let used=[]
 for(let i of seq(s.b.length))if(s.b[i].src){
 let c=s.b[i].src,pair=c===1&&(m===9||!db.auto&&m!==8)?db.chars:choosePair(m===8,used)
 s.marks[i]=pair[0];used.push(...pair)
 s.b.forEach((t,j)=>{if(t.end===c)s.marks[j]=pair[1]})
 }
 db.recent=used.concat(db.recent).slice(0,18)
 db.session=s;resume()
}
function resume(){
 s=db.session;view='play';layer=0;zoom=1;selected=-1;preview=false;clearTimeout(previewTimer);box.close();save();render();window.scrollTo(0,0)
}
function spec(){return {n:s.n,k:s.k,seed:s.seed,l:s.l,path:s.path}}
function key(x){return [x.n,x.k,x.seed,x.l||0,(x.path||[]).join('.')].join('/')}
function like(){let j=db.liked.findIndex(d=>key(d)===key(s));if(j<0)db.liked.push(spec());else db.liked.splice(j,1);save();render()}
function clock(){return (s.limit?Math.max(0,s.limit-s.elapsed):s.total+s.elapsed)+'s'}
function render(){
 let {m,k,n,l}=s,b=preview?s.target:s.b,f=flow(b,n),old=$('well'),x=old?.scrollLeft||0,y=old?.scrollTop||0
 let names=seq(b.length).filter(i=>b[i].src).map(i=>{let c=b[i].src,j=b.findIndex(t=>t.end===c);return '<span>'+pic(s.marks[i])+nameOf(s.marks[i])+' → '+nameOf(s.marks[j])+pic(s.marks[j])+'</span>'}).join('')
 let label=l?'Level '+l:m===13?'Player '+(s.p1?2:1):modes[m]+([2,6,7].includes(m)?' · '+s.round:'')
 app.innerHTML='<div class=row>'+btn('‹ Menu','menu()')+'<small>'+label+' / '+mechanics[k]+'</small>'+btn(db.liked.some(d=>key(d)===key(s))?'♥':'♡','like()')+'</div><div class=lineup>'+names+'</div><div class=row><span>'+s.hist.length+(s.cap?' / '+s.cap:'')+' moves</span><b class=count id=clock>'+clock()+'</b><span>'+(m===6?'♥ '+s.lives+' · ':'')+f.hits+'/'+f.need+' linked</span></div>'+
 '<p class=mini>'+(preview?'Solution preview':rules[k])+'</p><div class=well id=well><div id=board style="--n:'+n+';width:'+zoom*100+'%">'+seq(n*n).map(j=>{let i=layer*n*n+j;return tile(b[i],i,f.wet,s.marks,false,f.entry[i])}).join('')+'</div></div>'+
 '<div class=mini id=info>'+(preview?'Preview only':selected>=0?'Tile '+(selected+1)+' selected':f.hits===f.need&&f.bad.length?'All endpoints reached. Seal the leak!':'Par '+s.par+' · '+(s.cap?'Limited moves':'Tap a pipe'))+'</div>'+
 '<nav>'+btn('Undo','undo()')+btn('Redo','redo()')+btn('Hints','hints()')+btn('Reset','resetBoard()')+(k===15?btn(layer?'Surface ↑':'Below ↓','layer=1-layer;render()','active'):'')+'</nav><nav>'+btn('−','zoom=Math.max(1,zoom-.5);render()')+btn('+','zoom=Math.min(3,zoom+.5);render()')+btn('Rules','help()')+btn('Share','share(spec())')+'</nav>'
 $('well').scrollTo(x,y)
}
function tap(i){
 if(preview||s.over)return
 let t=s.b[i]
 if(fixed(t)){$('info').textContent=t.blank?'Slide a neighbour into this space.':t.src||t.end?nameOf(s.marks[i]):'Fixed tile';return}
 if(s.k===1){let j=adj(i,s.n).find(x=>s.b[x].blank);if(j===undefined){$('info').textContent='Select a neighbour of the empty space.';return}move([j,i])}
 else if(s.k===2){if(selected<0||selected===i){selected=selected===i?-1:i;render()}else move([selected,i])}
 else if(t.shut)move([i,'open'])
 else if(t.wild)modal('Wildcard · pick a shape','<div class=tiles>'+[3,6,9,12,5,10,7,11,13,14].map(v=>btn('<svg viewBox="0 0 100 100">'+tube(v,1)+'</svg>','box.close();move(['+i+','+v+'])')).join('')+'</div>')
 else move([i,'rotate'])
}
function move(op,redoing=false,batch=false){
 if(preview||s.over)return
 let [i,v]=op
 s.hist.push({op,old:s.b[i]});if(!redoing)s.redo=[]
 apply(s.b,op);selected=-1
 if(flow(s.b,s.n).won)return finish()
 if(s.cap&&s.hist.length>=s.cap)return fail()
 if(batch)return
 save();render()
}
function undo(){
 if(!s.hist.length||preview||s.over)return
 let {op,old}=s.hist.pop()
 if([1,2].includes(s.k))swap(s.b,...op);else s.b[op[0]]=old
 s.redo.push(op);selected=-1;save();render()
}
function redo(){if(s.redo.length&&!preview&&!s.over)move(s.redo.pop(),true)}
function resetBoard(){
 if(preview||s.over)return
 s.b=s.initial.slice();s.hist=[];s.redo=[];selected=-1;save();render()
}
function hints(){
 if(preview||s.over)return
 modal('Hints','<p>Hints affect your star rating. For sliding and swapping, hints retrace your moves to the tested solution.</p><nav>'+btn('Show next tile','guide(0)')+btn('One move','guide(1)')+btn('Complete section','guide(4)')+btn('Preview · 5s','guide(-1)')+btn('Solve board','guide(5000)')+'</nav>')
}
function guide(count){
 box.close();s.help++;save()
 if(count===-1){preview=true;render();previewTimer=setTimeout(()=>{preview=false;if(view==='play')render()},5000);return}
 let ops
 if([1,2].includes(s.k)){
 let a=s.hist.map(x=>x.op),j=0
 while(j<a.length&&s.ops[j]&&[...a[j]].sort().join() === [...s.ops[j]].sort().join())j++
 if(j<a.length){
 if(!count){selected=a.at(-1)[1];render();$('info').textContent='Undo your last move to return to the suggested route.';return}
 while(s.hist.length>j&&count>0){undo();count--}
 if(!count)return
 }
 ops=s.ops.slice(j)
 }else ops=solution(s.b,s.target)
 if(!ops.length)return
 layer=Math.floor(ops[0][0]/(s.n*s.n));selected=ops[0][0]
 if(!count){render();$('info').textContent=typeof ops[0][1]==='number'&&[1,2].includes(s.k)?'Move between tiles '+(ops[0][0]+1)+' and '+(ops[0][1]+1):'Try the highlighted tile.';return}
 for(let op of ops.slice(0,count)){if(s.over)break;move(op,false,count>4)}
}
function fail(){
 if(s.m===6&&--s.lives>0){resetBoard();modal('One life lost','<p>Try the same board again. '+s.lives+' lives left.</p>');return}
 s.over=true;delete db.session;save();render()
 app.insertAdjacentHTML('afterbegin','<article><h2>'+(s.limit&&s.elapsed>=s.limit?'Time’s up':'Out of moves')+'</h2>'+btn('Retry','retry()')+' '+btn('Menu','menu()')+'</article>');window.scrollTo(0,0)
}
function retry(){preview=false;s.over=false;s.elapsed=0;s.lives=3;s.p1=null;s.help=0;db.session=s;resetBoard();resume()}
function finish(){
 let moves=s.hist.length,m=s.m
 if(m===13&&!s.p1){
 s.p1=[moves+s.help*5,s.elapsed];s.elapsed=0;s.help=0;resetBoard();save();modal('Pass the device','<p>Player 2, solve the same puzzle. Each hint adds five moves. Time breaks ties.</p>'+btn('Ready','box.close()','go'));return
 }
 s.over=true;delete db.session;db.wins++
 let stars=s.help?1:moves<=s.par?3:moves<=s.par*2?2:1
 if(s.l)db.stars[s.l]=Math.max(db.stars[s.l]||0,stars)
 let id=s.l?'Level '+s.l:m===3?'Daily '+s.seed:mechanics[s.k]+' '+s.n+'×'+s.n
 if(!s.help){let v=db.records[id]||[Infinity,Infinity];db.records[id]=[Math.min(v[0],moves),Math.min(v[1],s.elapsed)]}
 if(m===3&&!db.days.includes(s.seed))db.days.push(s.seed)
 let title='Connected!',extra=pick(jokes[db.tone])
 if(m===13){
 let p2=moves+5*s.help,delta=s.p1[0]-p2||s.p1[1]-s.elapsed
 title=delta===0?'Tie game':'Player '+(delta>0?'2':'1')+' wins'
 extra='Adjusted moves · '+s.p1[0]+' vs '+p2+' · '+s.p1[1]+'s vs '+s.elapsed+'s'
 }
 if(m===7&&s.round===5)title='Five boards · '+(s.total+s.elapsed)+'s'
 save();render()
 app.insertAdjacentHTML('afterbegin','<article class=victory><small>'+('★'.repeat(stars))+'</small><h2>'+title+'</h2><p>'+extra+'</p><nav>'+btn(s.l===1000?'Map':m===7&&s.round===5?'Race again':!s.l&&(m===3||s.path||m!==db.mode)?'Finish':'Next puzzle','nextGame()','go')+btn('Replay','retry()')+btn('Menu','menu()')+'</nav></article>');window.scrollTo(0,0)
}
function nextGame(){
 if(s.l===1000){menu();map(0);return}
 if(s.m===3||s.path||s.m!==db.mode){menu();return}
 start(s.l?s.l+1:0,null,[2,6,7].includes(s.m)&&!(s.m===7&&s.round===5)?{round:s.round+1,total:s.total+s.elapsed,lives:s.lives}:null)
}
setInterval(()=>{if(view==='play'&&!s.over&&!box.open&&!document.hidden){
 s.elapsed++;$('clock').textContent=clock()
 if(s.limit&&s.elapsed>=s.limit)fail();else if(s.elapsed%5===0)save()
}},1000)
function creator(reset){
 if(reset)draft=[]
 view='create';let n=sizes[db.size],b=all(n).map(()=>({m:0}))
 draft.forEach((i,j)=>{for(let x of [draft[j-1],draft[j+1]])if(x!=null)b[i].m|=direction(i,x,n)})
 app.innerHTML='<h2>Route studio</h2><p>Tap a start and trace a continuous route, one neighbouring square at a time. Tap an earlier square to trim. Use at least four tiles.</p><div class=well><div id=board style="--n:'+n+'">'+b.map((t,i)=>tile(t,i,{[i]:{15:1}},{},true)).join('')+'</div></div><p>'+draft.length+' tiles</p><nav>'+btn('Clear','creator(true)')+btn('Menu','menu()')+(draft.length>=4?btn('Share','share(customSpec())')+btn('Scramble & play','start(0,customSpec())','go'):'')+'</nav>'
}
function paint(i){if(draft.includes(i))draft=draft.slice(0,draft.indexOf(i)+1);else if(!draft.length||adj(draft.at(-1),sizes[db.size]).includes(i))draft.push(i);creator(false)}
function customSpec(){return {n:sizes[db.size],k:0,seed:12345,path:draft.slice()}}
function share(d){modal('Challenge link','<p>Shares the initial layout without personal artwork.</p><textarea id=url readonly></textarea>'+btn('Copy','copyURL()'));$('url').value=location.href.split('#')[0]+'#'+btoa(JSON.stringify(d));$('url').select()}
async function copyURL(){try{await navigator.clipboard.writeText($('url').value);$('url').before('Copied')}catch{$('url').select()}}
async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.body.requestFullscreen()}catch{window.open(location.href,'_blank')}}
theme();menu()
if(location.hash)try{
 let {n,k,seed,l=0,path}=JSON.parse(atob(location.hash.slice(1)))
 if(!sizes.includes(n)||!seq(18).includes(k)||!Number.isSafeInteger(seed)||!Number.isInteger(l)||l<0||l>1000)throw Error()
 if(path&&(!Array.isArray(path)||k!==0||path.length<4||new Set(path).size!==path.length||!path.every((x,i)=>all(n).includes(x)&&(!i||adj(path[i-1],n).includes(x)))))throw Error()
 start(0,{n,k,seed,l,path})
}catch{modal('Invalid board','Check that the entire link was copied.')}
