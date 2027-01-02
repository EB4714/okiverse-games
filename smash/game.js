'use strict'
const $=i=>document.getElementById(i),app=$('app'),box=$('box'),P=i=>profiles[i],seq=n=>Array.from({length:n},(_,i)=>i),day=()=>Math.floor(Date.now()/86400000)
const modes=split('Classic|Smash, Marry, Pass|Smash, Marry, Kill|Blind Date|Looks Only|Red Flag Roulette|Green Flags Only|Black Flag Special|Dealbreaker|Speed Dating|The Gauntlet|Loyalty Test|Dating on a Budget|Mystery Match|Second Chances|Daily Lineup|Multiplayer|Custom')
const rules=split('Swipe right to smash, left to pass or up for a super like.|Marriage is on the table. So is a quick exit.|Assign one verdict to each of three people. No repeats.|Vote on a fictional bio, then see who wrote it.|Just the portrait. Names appear in your report.|Commit first. Read the fine print afterwards.|Only our green-flag picks.|A small pool of high-risk favourites. Fictional taste only.|The catch is made up. Your answer is final-ish.|Decide before the clock runs out. Timeouts count as skips.|A knockout bracket. Pick a winner in every matchup.|Keep your favourite or trade him for the next challenger.|Build your lineup before the coins run out. Prices are fictional.|Reveal clues individually. Decide whenever you’re ready.|Revisit people you passed on in previous sessions.|Today’s shared order changes at midnight UTC.|Pass this device. Private votes, then compare your tastes.|Handpick your own dating pool in the gallery.')
const styles=['Dating app','Luxury agency','Manhwa cards'],sizes=[10,20,30,50,75,100],groups=['Compare tastes','Predict my pick','Unanimous favourites'],alternates=[5,26,37,68,136]
const flags=['All flags','Green','Yellow','Red','Black'],tags=['All interests',...new Set(ids.flatMap(i=>P(i).tags).sort())],btn=(t,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+t+'</button>',field=(k,t,list)=>'<label>'+t+'<select id="'+k+'" onchange="change(this)">'+list.map((x,j)=>'<option '+(j===db[k]?'selected':'')+'>'+x+'</option>').join('')+'</select></label>'
let db={mode:0,count:0,num:12,style:0,tag:0,flag:0,filter:0,speed:1,players:0,group:0,still:0,bio:0,tone:1,fav:[],custom:[],history:[],seen:[],days:[],sessions:0},s,screenName,accepted=false,stamp,alt=false,drag,reportLog,reportMode
try{Object.assign(db,JSON.parse(localStorage.smash52||'{}'))}catch{}
function save(){try{localStorage.smash52=JSON.stringify(db)}catch{$('warning').textContent='Storage unavailable. Progress is temporary.'}}
const src=(i,a=false)=>a&&alternates.includes(i)?i+'.webp':'data:image/webp;base64,'+portraits[i],pic=(i,c='',a=false)=>'<img class="'+c+'" draggable=false alt="" src="'+src(i,a)+'">'
function shuffle(a,r=Math.random){a=a.slice();for(let j=a.length-1;j>0;j--){let k=Math.floor(r()*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a}
function show(name,h){screenName=name;app.innerHTML=h;window.scrollTo(0,0);document.body.scrollTop=0}
function modal(t,h){box.innerHTML='<div class=row><small>'+t+'</small>'+btn('Close','box.close()')+'</div>'+h;if(!box.open)box.showModal();box.scrollTop=0}
function style(){document.body.dataset.s=db.style;document.body.classList.toggle('still',!!db.still)}
function settings(){modal('Design',field('style','Interface',styles)+field('still','Movement',['Animated','Reduced'])+field('bio','Dating bios',['Show','Hide except in blind mode'])+'<p class=note>Silent in every mode. Filter and content changes apply to new sessions.</p>')}
function change(e){db[e.id]=e.selectedIndex;save();style();if(screenName==='menu')menu();if(box.open)settings()}
function gate(){
 show('gate','<small>18+　·　Fictional dating game</small><h1>Smash <span>or</span> Pass</h1><h2>BL Edition</h2><div class=fan>'+[26,37,23].map(i=>pic(i)).join('')+'</div><article><h3>Before you swipe</h3><p>For adults only. Includes mature jokes, fictional crime, unhealthy relationships and possible story hints.</p><p class=note>We use adult characters in their adult storylines. Bios, warnings and flag colours are playful interpretations. Choices stay in this browser unless you share them.</p>'+btn('I’m 18 or older　→','accepted=true;menu()','go wide')+'</article><a style="color:inherit" href="../collection/">Return to the collection</a>')
}
function eligible(){
 let m=db.mode
 if(m===15)return ids.slice()
 return ids.filter(i=>(m===6?P(i).flag==='Green':m===7?P(i).flag==='Black':!db.flag||P(i).flag===flags[db.flag])&&(!db.tag||P(i).tags.includes(tags[db.tag]))&&(!db.filter||(db.filter===1?db.fav.includes(i):!db.seen.includes(i)))&&(m!==14||db.history.some(x=>x.i===i&&x.v==='Pass'))&&(m!==17||db.custom.includes(i)))
}
function menu(){
 box.close();let m=db.mode,p=eligible(),min=m===2?3:[10,11].includes(m)?2:1
 show('menu','<small>BL EDITION　/　18+</small><h1>Smash <span>or</span> Pass</h1><div class=fan>'+[26,37,23].map(i=>pic(i)).join('')+'</div>'+
 (db.session?btn('Resume · '+modes[db.session.m]+' →','resume()','wide'):'')+
 '<div class=grid>'+field('mode','Play',modes)+field('count','Session',[...sizes.map(n=>n+' profiles'),'Whole pool','Custom','Endless'])+(db.count===7?'<label>Profiles<input type=number id=num min=1 max=500 value="'+db.num+'" onchange="db.num=Math.max(1,Math.min(500,Math.floor(+this.value)||1));save();menu()"></label>':'')+
 field('style','Interface',styles)+field('tone','Wording',['Date or Pass','Smash or Pass','Unhinged'])+(m===9?field('speed','Per card',['3 seconds','5 seconds','10 seconds','15 seconds']):'')+(m===16?field('group','Party game',groups)+field('players','Players',[2,3,4,5,6]):'')+'</div>'+
 (m===15?'':'<details><summary>Filters · '+p.length+' eligible</summary>'+(m===6||m===7?'':field('flag','Flag',flags))+field('tag','Interest or role',tags)+field('filter','Pool',['Everyone','Favourites','Unseen'])+btn('Clear filters','db.flag=db.tag=db.filter=0;save();menu()')+'</details>')+
 ([14,17].includes(m)?btn('Choose profiles · '+db.custom.length,'gallery(true)'):'')+
 '<p>'+rules[m].replace('smash',db.tone?'smash':'date')+'</p><p class=note>'+p.length+' eligible · '+(m===2?'Complete trios only. ':m===10?'One bracket per pool. ':'')+'Long sessions reshuffle after the pool runs out.</p>'+
 (p.length>=min?btn('Start '+modes[m]+' →','start()','wide go'):'<article>'+(m===14?'Pass on someone in another round first.':m===17?'Select profiles to build your lineup.':'Too few profiles. Clear filters or try another pool.')+'</article>')+
 '<nav>'+btn('Favourites','gallery(false,true)')+btn('My stats','stats()')+btn('Compare','compare()')+'</nav>')
}
function library(){if(!accepted)return;if(screenName==='pass'||screenName==='play'&&s.m===16)return modal('Private round','Finish the group session before opening your library.');modal('Library','<nav>'+btn('All profiles','gallery()')+btn('Favourites','gallery(false,true)')+btn('Custom pool','gallery(true)')+btn('My stats','stats()')+btn('Voting history','archive()')+btn('Pass archive','archive(true)')+'</nav><p>Numbers come from your completed sessions on this device. No community votes.</p>'+btn('Clear local data','wipe()'))}
function wipe(){if(confirm('Permanently clear your votes, settings and saves on this device?')){localStorage.removeItem('smash52');location.reload()}}
let customView,favView
function gallery(c=false,f=false){customView=c;favView=f;modal(c?'Select your pool':f?'Favourites':'Gallery','<input placeholder="Search name or series" id=find oninput="list()">'+(c?btn('Select all','db.custom=ids.slice();save();list();syncMenu()')+btn('Clear','db.custom=[];save();list();syncMenu()')+btn('Use pool','db.mode=17;db.tag=db.flag=db.filter=0;save();menu()'):'')+'<div class=gallery id=list></div>');list()}
function list(){$('list').innerHTML=ids.filter(i=>(!favView||db.fav.includes(i))&&(P(i).name+' '+P(i).book).toLowerCase().includes($('find').value.toLowerCase())).map(i=>btn(pic(i)+(customView&&db.custom.includes(i)?'✓ ':'')+P(i).name,(customView?'toggle':'detail')+'('+i+')',customView&&db.custom.includes(i)?'on':'')).join('')||'<p>No matches yet.</p>'}
function syncMenu(){if(screenName==='menu'){let value=$('find')?.value||'',pos=box.scrollTop;menu();gallery(true);$('find').value=value;list();box.scrollTop=pos}}
function toggle(i){db.custom=db.custom.includes(i)?db.custom.filter(x=>x!==i):db.custom.concat(i);save();list();if(screenName==='menu')syncMenu()}
function star(i){db.fav=db.fav.includes(i)?db.fav.filter(x=>x!==i):db.fav.concat(i);save();if($('heart'))$('heart').textContent=db.fav.includes(i)?'♥':'♡'}
function detail(i,a=false){let p=P(i);modal('Profile','<div class=picture>'+pic(i,'',a)+'</div><h2>'+p.name+'</h2><p>'+p.book+'</p><small>'+p.flag+' flag · '+p.trait+'</small><p>'+p.tags.join(' · ')+'</p>'+(db.bio?'':'<p>“'+p.bio+'”</p>')+'<p class=note>Fictional fine print · '+p.risk+'</p>'+btn(db.fav.includes(i)?'♥ Saved':'♡ Save','star('+i+');detail('+i+')')+(alternates.includes(i)?btn('Switch photo','detail('+i+','+!a+')'):'')+btn('Gallery','gallery()'))}
function start(){
 if(db.session&&!confirm('Replace the unfinished session?'))return
 let m=db.mode,p=eligible(),n=sizes[db.count]??(db.count===7?db.num:db.count===8?0:p.length)
 if(m===2&&n)n=Math.max(3,n-n%3)
 if(m===10||m===11)if(n)n=Math.max(2,n)
 if(m===10&&n)n=Math.min(n,p.length)
 let seed=day(),deck=shuffle(p,m===15?()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296):Math.random)
 if(m!==15)deck.sort((x,y)=>Number(db.seen.includes(x))-Number(db.seen.includes(y)))
 s=db.session={m,n,p,deck,tone:db.tone,players:m===16?db.players+2:1,group:db.group,seconds:[3,5,10,15][db.speed],cash:n?Math.max(5,Math.ceil(n*1.7)):24,log:[],undo:[],deal:shuffle(deals),k:0,player:0,clue:0,used:[],bracket:[],winner:null}
 prepare()
}
function draw(ex=[]){
 if(!s.deck.length){s.deck=shuffle(s.p);if(s.deck.length>1&&s.deck[0]===s.log.at(-1)?.i)s.deck.reverse()}
 let j=s.deck.findIndex(i=>!ex.includes(i));if(j<0){s.deck=shuffle(s.p);j=s.deck.findIndex(i=>!ex.includes(i))}
 return s.deck.splice(j,1)[0]
}
function prepare(){
 let m=s.m
 if(m===10){
 if(!s.bracket.length&&!s.next?.length){s.bracket=s.deck.splice(0,s.n||s.p.length);s.next=[]}
 if(s.bracket.length===1)s.next.push(s.bracket.shift())
 if(!s.bracket.length){s.bracket=s.next;s.next=[]}
 s.cards=s.bracket.splice(0,2)
 }else if(m===11){let i=s.winner??draw();s.cards=[i,draw([i])]}
 else if(m===2){s.cards=[];while(s.cards.length<3)s.cards.push(draw(s.cards));s.used=[]}
 else s.cards=[draw()]
 s.clue=0;s.player=0;s.phase='play';s.left=s.seconds;alt=false;save();play()
}
function resume(){s=db.session;if(s.phase==='pass')passScreen();else if(s.phase==='reveal')reveal();else if(s.phase==='round')bracketEnd();else play()}
const positive=v=>['Smash','Date','Super like','Marry','Pick','Keep','Select'].includes(v),yes=()=>s.tone?'Smash':'Date',price=i=>1+i%5
function play(){
 let {m,cards,k,n}=s,i=cards[0],p=P(i),blind=m===3||m===13&&s.clue<3,looks=m===4,duel=m===10||m===11,party=m===16
 let top='<div class=row>'+btn('‹ Save & exit','save();menu()')+'<small>'+modes[m]+'</small>'+btn('Finish','end()')+'</div><p class=note>'+(party?'Player '+(s.player+1)+' of '+s.players+' · ':'')+(m===10?'Bracket · '+(s.bracket.length+2)+' left in round':(k+1)+(n?' / '+n:''))+(m===9?' · <b id=tick>'+s.left+'s</b>':'')+(m===12?' · '+s.cash+' coins left':'')+'</p>'
 let body=''
 let flavour=s.tone===2?['My standards are on annual leave.','The group chat has requested evidence.','Your therapist is out of office.','Screenshot responsibly.','The bar is in the basement. He owns the building.','Someone hide the joint bank account.'][s.k%6]:''
 if(duel)body='<h2>'+(m===11?'Stay or stray?':'Who goes through?')+'</h2><div class=duo>'+cards.map((x,j)=>btn(pic(x)+P(x).name+'<p class=note>'+P(x).book+'</p><small>'+(m===10?'Pick':j?'Trade':'Keep')+'</small>','duel('+j+')')).join('')+'</div>'
 else if(m===2)body='<p>Use each verdict once.</p>'+cards.map((x,j)=>'<article class=entry>'+pic(x,'thumb')+'<div>'+P(x).name+'<nav>'+[yes(),'Marry',s.tone?'Kill':'Pass'].map(v=>btn(v,"assign("+j+",'"+v+"')",s.used[j]===v?'on':'')).join('')+'</nav></div></article>').join('')+(s.used.filter(Boolean).length===3?btn('Lock in trio','trio()','go wide'):'')
 else{
 let full=!blind&&!looks
 body=(party&&s.group===1&&s.player?'<h3>What did player 1 choose?</h3>':'')+
 '<article class=profile id=card><div class=picture id=photo>'+(blind?'<div class=mask>?</div>':pic(i,'',alt))+'</div>'+
 (full?'<h2>'+p.name+'</h2><p class=note>'+p.book+'</p>':'')+
 (m===13?'<p>'+(s.clue>=1?p.trait:'Start with a clue or trust your luck.')+(s.clue>=2?' · '+p.tags[0]:'')+'</p>'+(s.clue<3?btn('Reveal clue '+(s.clue+1),'s.clue++;save();play()'):''):'')+
 (m===3||full&&!db.bio&&m!==5?'<p>“'+p.bio+'”</p><small>Fictional bio</small>':'')+
 (m===8?'<p><b>The catch</b> · '+s.deal[k%s.deal.length]+'</p>':'')+
 (m===12?'<p>Price · '+price(i)+' coins</p>':'')+'</article>'+
 '<nav class=vote>'+btn('✕ Pass',"vote('Pass')")+(m===1?btn('Marry',"vote('Marry')"):m!==12&&m!==9&&!(party&&s.group===1)?btn('★ Super',"vote('Super like')"):'')+(m===12&&price(i)>s.cash?'<button disabled>Too pricey</button>':btn(m===12?'Select':'♥ '+yes(),'affirm()','go'))+'</nav><nav>'+
 (full&&m!==5&&!party?btn('Profile','detail('+i+')')+'<button id=heart onclick="star('+i+')">'+(db.fav.includes(i)?'♥':'♡')+'</button>':'')+
 (alternates.includes(i)&&!blind?btn('Photo ↻','photo()'):'')+(party&&s.group===1?'':btn('Skip',"vote('Skip')"))+'</nav>'
 }
 show('play',top+body+(flavour?'<p class=note>'+flavour+'</p>':'')+'<nav>'+(s.undo.length&&!party?btn('↶ Undo','undo()'):'')+btn('Rules','help()')+'</nav>')
 stamp=Date.now()
}
function photo(){alt=!alt;$('photo').innerHTML=pic(s.cards[0],'',alt)}
function help(){modal(modes[s.m],'<p>'+rules[s.m]+'</p><p>On single cards, swipe or use ← to pass and → to accept. ↑ gives a super like where available. Tap the portrait to change photos when a second picture exists.</p><p>Finishing saves completed votes. Skips never count as passes. Head-to-head results count decisions, including repeated appearances.</p>')}
function checkpoint(){
 let {log,undo,p,deal,...snap}=s
 undo.push([structuredClone(snap),log.length]);if(undo.length>30)undo.shift()
}
function undo(){if(!s.undo.length)return;let [snap,l]=s.undo.pop();Object.assign(s,snap);s.log.length=l;s.phase='play';alt=false;save();play()}
function record(i,v){s.log.push({i,v,p:s.player,ms:Math.max(0,Date.now()-stamp)})}
function assign(j,v){s.used=s.used.map(x=>x===v?null:x);s.used[j]=v;save();play()}
function trio(){checkpoint();s.cards.forEach((i,j)=>record(i,s.used[j]));s.k+=3;advance()}
function duel(j){
 checkpoint()
 let chosen=s.cards[j];s.winner=chosen;record(chosen,s.m===11?'Keep':'Pick');record(s.cards[1-j],'Pass')
 if(s.m===10){
 s.next.push(chosen)
 if(!s.bracket.length&&s.next.length===1)return bracketEnd()
 }else s.k+=s.k?1:2
 advance()
}
function bracketEnd(){
 s.phase='round';save()
 show('round','<h2>Your champion</h2><div class=picture>'+pic(s.winner)+'</div><h2>'+P(s.winner).name+'</h2>'+(!s.n?btn('Another bracket','s.next=[];s.deck=shuffle(s.p);prepare()','go wide'):'')+'<nav>'+btn('Results','end()')+btn('Undo','undo()')+'</nav>')
}
function affirm(){vote(s.m===12?'Select':yes())}
function vote(v){
 if(screenName!=='play'||s.cards.length!==1||box.open)return
 let i=s.cards[0]
 if(s.m===12&&v==='Select'&&s.cash<price(i))return
 checkpoint();record(i,v)
 if(v==='Select')s.cash-=price(i)
 if(s.m===16){
 s.player++;if(s.player===s.players){s.k++;s.player=0}
 if(s.n&&s.k>=s.n)return end()
 return passScreen()
 }
 s.k++
 if([3,5,13].includes(s.m)&&v!=='Skip')return reveal()
 advance()
}
function reveal(){
 s.phase='reveal';save()
 let i=s.cards[0],p=P(i)
 show('reveal','<small>You chose '+s.log.at(-1).v+'</small><article><div class=picture>'+pic(i)+'</div><h2>'+p.name+'</h2><p>'+p.book+'</p><small>'+p.flag+' flag · fictional fine print</small><p>'+p.risk+'</p></article>'+btn(s.k===s.n?'My results':'Next profile →','advance()','go wide')+'<nav>'+btn('Undo','undo()')+btn('Save & exit','menu()')+'</nav>')
}
function passScreen(){
 s.phase='pass';save();show('pass','<h2>Pass to player '+(s.player+1)+'</h2><p>Previous votes are hidden.</p>'+btn('Ready','ready()','go wide'))
}
function ready(){if(!s.player)prepare();else{s.phase='play';alt=false;save();play()}}
function advance(){if(s.n&&s.k>=s.n||s.m===12&&s.cash===0)end();else prepare()}
function superOK(){return ![1,9,12].includes(s.m)&&!(s.m===16&&s.group===1)}
app.onpointerdown=e=>{
 let el=e.target.closest('#card');if(!el||e.target.closest('button'))return
 drag={x:e.clientX,y:e.clientY,el,photo:!!e.target.closest('#photo')};el.setPointerCapture(e.pointerId)
}
app.onpointermove=e=>{if(!drag||db.still)return;let x=e.clientX-drag.x;drag.el.style.transform='translateX('+x*.32+'px) rotate('+x*.04+'deg)'}
app.onpointercancel=()=>{if(drag)drag.el.style.transform='';drag=null}
app.onpointerup=e=>{
 if(!drag)return
 let {x,y,el,photo:hit}=drag;app.onpointercancel();if(!el.isConnected)return
 x=e.clientX-x;y=e.clientY-y
 if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y))x>0?affirm():vote('Pass')
 else if(y< -55&&superOK())vote('Super like')
 else if(hit&&Math.hypot(x,y)<9&&alternates.includes(s.cards[0])&&$('photo').querySelector('img'))photo()
}
document.onkeydown=e=>{
 if(box.open||screenName!=='play'||e.repeat||s.cards.length!==1)return
 if(['ArrowRight','ArrowLeft','ArrowUp'].includes(e.key))e.preventDefault()
 if(e.key==='ArrowRight')affirm()
 if(e.key==='ArrowLeft')vote('Pass')
 if(e.key==='ArrowUp'&&superOK())vote('Super like')
}
setInterval(()=>{if(screenName==='play'&&s.m===9&&!box.open&&!document.hidden){$('tick').textContent=--s.left+'s';if(!s.left)vote('Skip');else save()}},1000)
const pct=(n,d)=>d?Math.round(100*n/d)+'%':'—',count=(l,v)=>l.filter(x=>x.v===v).length
function frequent(list){let z=new Map;for(let k of list)z.set(k,(z.get(k)||0)+1);return [...z].sort((a,b)=>b[1]-a[1])[0]?.[0]}
function end(){
 let log=s.log.slice()
 if(s.m===16&&log.length%s.players)log.length-=log.length%s.players
 delete db.session
 if(log.length){
 db.sessions++
 db.seen=[...new Set(db.seen.concat(log.map(x=>x.i)))]
 if(s.m===15&&!db.days.includes(day()))db.days.push(day())
 db.history.push(...log.filter(x=>!x.p).map(x=>({...x,m:s.m})))
 }
 save()
 if(!log.length){menu();return modal('Round closed','No complete decisions to report.')}
 if(s.m===16)return party(log)
 results(log,s.m)
}
function party(log){
 let rounds=seq(log.length/s.players).map(j=>log.slice(j*s.players,(j+1)*s.players)),actual=rounds.filter(row=>row.every(x=>x.v!=='Skip')),same=actual.filter(row=>row.every(x=>positive(x.v)===positive(row[0].v))),all=actual.filter(row=>row.every(x=>positive(x.v)))
 let h='<h2>'+groups[s.group]+'</h2>'
 if(s.group===1)h+=seq(s.players-1).map(j=>'<p>Player '+(j+2)+' guessed '+rounds.filter(row=>row[0].v===row[j+1].v).length+' / '+rounds.length+' correctly.</p>').join('')
 else h+='<p>'+pct(same.length,actual.length)+' agreement on '+actual.length+' complete votes.</p><h3>Everyone picked</h3>'+ (all.map(row=>entry(row[0].i,'♥')).join('')||'<p>No unanimous crushes.</p>')
 h+='<details><summary>Compare votes</summary>'+rounds.map(row=>entry(row[0].i,row.map(x=>x.v).join(' / '))).join('')+'</details><p class=note>Only Player 1’s choices go into this device’s history.</p><nav>'+btn('My report','results(s.log.filter(x=>!x.p),16)')+btn('Menu','menu()')+'</nav>'
 show('party',h)
}
function entry(i,v){return '<div class=entry>'+pic(i,'thumb')+'<div><b>'+P(i).name+'</b><br><span class=note>'+v+'</span></div>'+btn('↗','detail('+i+')')+'</div>'}
const names=split('Red Flag Collector|Green Flag Appreciator|Black Flag Enthusiast|Financial Opportunist|Emotionally Unavailable Enthusiast|Hopeless Romantic|Professional Homewrecker|Mafia Enthusiast|CEO Collector|Walking HR Violation|Supernatural Enthusiast|Omegaverse Resident|Golden Retriever Appreciator|Villain Apologist|Equal Opportunity Menace|Extremely Selective Reader|Open Door Policy|I Can Fix Him Specialist|He Can Make Me Worse Specialist|Fictional Husband Hunter|Commitment Avoider|Appearance-First Voter|Personality-First Voter|Surprisingly Sensible One|Reason We Have Content Warnings|Slow Burn Specialist|Spotlight Chaser|Gym Membership Justifier|Loyalty Programme Member|Main Character Energy')
function analyse(log,m){
 let a=log.filter(x=>x.v!=='Skip'),y=a.filter(x=>positive(x.v)),n=y.length,no=a.length-n,r=n/a.length,tags=y.flatMap(x=>P(x.i).tags),tag=frequent(tags),flag=frequent(y.map(x=>P(x.i).flag)),trait=frequent(y.map(x=>P(x.i).trait)),bad=y.filter(x=>['Red','Black'].includes(P(x.i).flag)).length
 let kind=!n?15:m===4?21:m===3?22:m===11?28:m===6?1:m===7?2:m!==2&&count(y,'Marry')>0?19:r===1&&n>=3?16:r<.22?15:m===2&&count(y,'Marry')>1?6:m===10?29:m===1?20:m===5&&bad?17:m===8&&bad?18:m===12?3:m===14?25:m===13?4:tag==='Wealth'?8:tag==='Office'?9:tag==='Crime'?7:tag==='Supernatural'?10:tag==='Omegaverse'?11:tag==='Spotlight'?26:tag==='Sport'?27:tag==='Romance'?5:trait==='Enthusiastic'?12:bad>=5&&bad===n?24:flag==='Black'?13:flag==='Red'?0:flag==='Green'?23:flag==='Yellow'?25:14
 return {a,y,n,no,r,tag,flag,trait,bad,kind}
}
function results(log,m){
 reportLog=log;reportMode=m
 let {a,y,n,no,tag,flag,trait,bad,kind}=analyse(log,m),fast=a.filter(x=>!positive(x.v)).sort((a,b)=>a.ms-b.ms)[0],slow=a.slice().sort((a,b)=>b.ms-a.ms)[0]
 let fav=frequent(y.map(x=>x.i)),books=[...new Set(y.concat(a).map(x=>P(x.i).book).concat(ids.map(i=>P(i).book)))].slice(0,5)
 let winner=[10,11].includes(m)?y.at(-1)?.i:null
 let line=!n?'Nobody got a yes. The group chat can stand down.':db.tone===0?'Your first yes was '+P(y[0].i).name+'.':bad?'You picked '+bad+' red or black flag'+(bad===1?'':'s')+' in '+n+' yes votes. '+(db.tone===2?'Your guardian angel just submitted an expense claim.':'Somebody check on the group chat.'):'No red or black flags in your yes pile. A quiet weekend might actually happen.'
 let h='<small>OkiVerse · Dating standards report</small><h2>'+(a.length?'The '+names[kind]:'No verdicts yet')+'</h2>'+
 (n?'<div class=fan>'+[...new Set(y.map(x=>x.i))].slice(0,3).map(i=>pic(i)).join('')+'</div>':'')+
 (winner!=null?'<h3>Winner · '+P(winner).name+'</h3>':'')+
 '<article><h2>'+pct(n,a.length)+' yes</h2><p>'+n+' yes · '+no+' pass or kill · '+(log.length-a.length)+' skipped</p><p>'+line+'</p><p>'+count(y,'Super like')+' super likes · '+count(y,'Marry')+' marriage picks</p></article>'+
 (n?'<article><small>In your yes pile</small><h3>'+tag+' · '+flag+' flags</h3><p>Most frequent trait · '+trait+'</p><p>Top series · '+frequent(y.map(x=>P(x.i).book))+'</p><p class=note>Ties use the earliest pick. These are fictional preferences.</p>'+flags.slice(1).map(f=>{let l=a.filter(x=>P(x.i).flag===f);return l.length?'<p>'+f+' flags · '+l.filter(x=>positive(x.v)).length+' of '+l.length+' accepted</p>':''}).join('')+'</article>':'')+
 (fast?entry(fast.i,'Quickest rejection · '+(fast.ms/1000).toFixed(1)+'s'):'')+(slow?entry(slow.i,'Longest decision · '+(slow.ms/1000).toFixed(1)+'s'):'')+
 extras(log,m)+'<details><summary>Review decisions</summary>'+log.map(x=>entry(x.i,x.v)).join('')+'</details><details><summary>Five series to explore</summary><p>From this session and the wider library. Check individual content warnings.</p>'+books.map(t=>'<p>'+t+'</p>').join('')+'</details><nav>'+btn('Save card','downloadCard()')+btn('Compare','compare()')+btn('Play again','menu()','go')+'</nav>'
 show('report',h)
}
function archive(p=false){modal(p?'Pass archive':'Voting history',db.history.slice().reverse().filter(x=>!p||x.v==='Pass').map(x=>entry(x.i,x.v+' · '+modes[x.m])).join('')||'No votes yet.')}
function stats(){
 let n=day(),streak=0;if(!db.days.includes(n))n--;while(db.days.includes(n--))streak++
 modal('Personal statistics','<h2>'+db.sessions+' sessions</h2><p>'+db.seen.length+' of '+ids.length+' profiles seen · '+db.fav.length+' saved</p><p>Daily streak · '+streak+'</p><p>'+[db.sessions?'★ First date':'',db.seen.length===ids.length?'★ Met everyone':'',db.fav.length>=5?'★ Shortlist':'',streak>=3?'★ Regular':'',db.history.some(x=>x.v==='Marry')?'★ Wedding bells':''].filter(Boolean).join(' · ')+'</p><nav>'+(db.history.length?btn('All-time report','box.close();results(db.history,0)'):'')+btn('History','archive()')+'</nav>')
}
function votes(log){
 let v={};for(let x of log)if(x.v!=='Skip')v[x.i]=positive(x.v)?'Y':'N'
 return ids.map(i=>v[i]||'-').join('')
}
function compare(){
 let log=screenName==='report'?reportLog:db.history
 if(!log.length)return modal('Compare','Finish a session to create a comparison code.')
 modal('Compare tastes','<p>Each code contains your latest yes or no per character. Only share it with people you trust.</p><label>Your code<textarea id=mine readonly>'+votes(log)+'</textarea></label>'+btn('Copy code','copyCode()')+'<label>Friend’s code<textarea id=theirs></textarea></label>'+btn('Compare','match()','go')+'<div id=match></div>')
}
async function copyCode(){$('mine').select();try{await navigator.clipboard.writeText($('mine').value)}catch{}}
function match(){
 let a=$('mine').value,b=$('theirs').value.trim(),common=seq(ids.length).filter(j=>a[j]!=='-'&&b[j]!=='-')
 if(b.length!==ids.length||/[^YN-]/.test(b))return $('match').textContent='That code looks incomplete.'
 $('match').innerHTML=common.length?'<h3>'+pct(common.filter(j=>a[j]===b[j]).length,common.length)+' agreement</h3><p>'+common.length+' shared decisions</p>'+common.filter(j=>a[j]==='Y'&&b[j]==='Y').map(j=>entry(ids[j],'Mutual yes')).join(''):'No shared decisions yet.'
}
async function downloadCard(){
 let {a,y,n,kind}=analyse(reportLog,reportMode),c=document.createElement('canvas');c.width=840;c.height=720;let x=c.getContext('2d')
 x.fillStyle='#ffece7';x.fillRect(0,0,840,720);x.textAlign='center';x.fillStyle='#a31249'
 function text(v,z,h){x.font='bold italic '+z+'px Georgia';x.fillText(v,420,h,760)}
 text('OKIVERSE  /  BL EDITION',25,80);text('Smash or Pass',76,185)
 let pool=[...new Set(y.map(r=>r.i))].slice(0,3)
 for(let [j,i] of pool.entries()){let im=new Image;im.src=src(i);await im.decode();x.drawImage(im,420-pool.length*105+j*210,245,192,192)}
 text(a.length?'The '+names[kind]:'No verdicts yet',42,540);text(n+' yes votes in '+a.length+' decisions',30,622)
 let l=document.createElement('a');l.href=c.toDataURL();l.download='OkiVerse-Dating-Report.png';l.click()
}
async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.body.requestFullscreen()}catch{window.open(location.href,'_blank')}}
style();gate()
function extras(log,m){
 let a=log.filter(x=>x.v!=='Skip'),y=a.filter(x=>positive(x.v))
 if(!a.length)return ''
 let liked=[...new Set(y.map(x=>x.i))],passed=[...new Set(a.filter(x=>!positive(x.v)&&!liked.includes(x.i)).map(x=>x.i))]
 function score(i){
 let p=P(i)
 return y.reduce((n,x)=>n+(x.i===i?(x.v==='Marry'?10:x.v==='Super like'?7:4):0)+(P(x.i).flag===p.flag?1:0)+P(x.i).tags.filter(t=>p.tags.includes(t)).length,0)
 }
 let rank=ids.slice().sort((i,j)=>score(j)-score(i)),danger=rank.filter(i=>['Black','Red'].includes(P(i).flag)),ideal=rank.filter(i=>!passed.includes(i)&&!danger.slice(0,5).includes(i)&&score(i)>0)
 let husband=y.find(x=>x.v==='Marry')?.i??rank.find(i=>liked.includes(i)&&P(i).flag==='Green')
 let revisit=rank.find(i=>passed.includes(i)&&score(i)>0)
 return '<details><summary>More about your picks</summary><p class=note>For fun. Suggestions favour your yes votes, shared tags and similar flags. They can include people outside your selected pool.</p>'+
 (husband!==undefined?entry(husband,'Husband pick'):'')+
 (revisit!==undefined?entry(revisit,'A pass with something in common with your picks'):'')+
 (ideal.length?'<h3>Your shortlist</h3>'+ideal.slice(0,5).map(i=>entry(i,P(i).trait)).join(''):'')+
 (y.length?'<h3>Proceed with caution</h3>'+danger.slice(0,5).map(i=>entry(i,P(i).flag+' flag · '+P(i).risk)).join(''):'')+'</details>'
}
box.addEventListener('close',()=>{if(screenName==='menu'&&!box.open&&$('mode')&&db.mode!==$('mode').selectedIndex)menu()})
