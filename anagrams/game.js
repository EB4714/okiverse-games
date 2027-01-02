'use strict'
const $=id=>document.getElementById(id),app=$('app'),dlg=$('dlg'),split=s=>s.split('|'),letters=s=>s.toUpperCase().replace(/[^A-Z0-9]/g,''),esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),pick=a=>a[Math.floor(Math.random()*a.length)],day=()=>Math.floor(Date.now()/86400000)
const cats=split('Mixed|Series titles|Character names|Surnames|Couples|Authors & artists|BL tropes|Omegaverse|Guideverse|Beastverse|Historical|Fantasy|Mafia|Office romance|University|Green flags|Red flags|BL terminology|Fandom slang|Occupations|Iconic objects|Supernatural|Relationships|Mature terms')
const modes=split('Classic|Campaign|Endless|Time Attack|Survival|Sudden Death|Daily Anagram|Picture Perfect|Blind Date|Missing Letters|Impostor|Double Trouble|Couple Match|Multiplayer|Custom|Zen')
const rules=split('Solve at your own pace.|Work through the library from short answers to long ones, ten per chapter.|Play until you choose to finish.|Solve as many as possible in 90 seconds.|Three lives. A wrong answer or skip costs one.|One wrong answer or skip ends the run.|A shared answer that changes at midnight UTC.|Identify a title or character from the picture.|No category or picture until the reveal.|Use the keyboard or tap ? to supply a missing letter.|Three extra tiles have sneaked into the rack.|Two answers share a rack. Solve in picture order.|Name both leads in picture order.|Pass the device each turn. Highest score wins.|Set your own timer, lives and round length.|No timer, no penalties. Hints are free.')
const themes=split('Vintage bookshop|Cherry blossom|Neon arcade|Dark academia|Manhwa studio|Strawberry milk|Midnight library|Luxury casino|University notebook|Korean lattice|Minimalist|Custom')
const colors=split('f8edd5 fff9eb 42251b 8c3023|ffe6eb fff6fc 4a1d37 a21e51|10122c 222445 fff5ee 66ffea|0e3029 1b443a ffeeda efc075|ededed ffffff 141414 a52339|ffd9e4 fff9ef 552236 9a2d49|101933 202e53 f2eeff b6ccff|360e21 541d32 fff6e3 f9ca65|eff6ff ffffff 142757 184eae|eedabb fff4df 402024 175754|fafafa ffffff 242424 333333|fff8ef ffffff 292133 664177')
let db={mode:0,cat:0,diff:0,count:1,art:0,theme:0,size:1,check:1,still:0,limit:0,life:0,chapter:0,fav:[],miss:[],seen:[],done:[],stats:{},best:0,days:[],last:{},color:'#664177'},s,active=false,drag=null
try{Object.assign(db,JSON.parse(localStorage.okiAna49||'{}'))}catch{}
function save(){try{localStorage.okiAna49=JSON.stringify(db)}catch{if(!$('warn'))document.body.insertAdjacentHTML('afterbegin','<p id=warn>Storage full or blocked. Progress is temporary.</p>')}}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function scramble(word,id){
 let last=db.last[id],r=word
 for(let i=0;i<20&&(r===word||r===last);i++)r=shuffle(word).join('')
 if(r===word||r===last)for(let i=1;i<word.length;i++){r=word.slice(i)+word.slice(0,i);if(r!==word&&r!==last)break}
 if(r===word)r=word.slice(1)+word[0]
 db.last[id]=r;return r
}
const btn=(v,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+v+'</button>',field=(k,t,l)=>'<label>'+t+'<select id="'+k+'" onchange="change(this)">'+l.map((v,i)=>'<option '+(i===db[k]?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'
function src(k){let i=+k.slice(1);return k[0]==='p'?'data:image/webp;base64,'+portraits[i]:k[0]==='m'?'../reveal/panels/'+i+'.webp':([74,253,283].includes(i)?'':'../reveal/covers/')+i+'.webp'}
function design(){
 let st=document.body.style,c=colors[db.theme].split(' ').map(x=>'#'+x)
 if(db.theme===11)c[3]=db.color
 ;['bg','card','ink','a'].forEach((x,i)=>st.setProperty('--'+x,c[i]))
 let line=(d,n)=>'repeating-linear-gradient('+d+'deg,transparent 0 '+(n-1)+'px,var(--a) '+n+'px)',dots=n=>'radial-gradient(var(--a) 1px,transparent 2px) 0 0/'+n+'px '+n+'px'
 st.setProperty('--pattern',[line(92,13),dots(28),line(0,27)+','+line(90,27),line(45,50),dots(7),dots(15),dots(38),line(45,36)+','+line(-45,36),line(0,24),line(0,38)+','+line(90,19),'none',db.photo?'url('+db.photo+') center/cover':'none'][db.theme])
 st.setProperty('--size',[16,20,24][db.size]+'px');document.body.classList.toggle('still',!!db.still)
}
function modal(t,h){dlg.innerHTML='<div class=row><strong>'+t+'</strong>'+btn('Close','dlg.close()')+'</div>'+h;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function change(e){db[e.id]=e.selectedIndex;save();design();if(dlg.open)options();if(active)play();else menu()}
function options(){modal('Reading room',field('theme','Theme',themes)+(db.theme===11?'<input type=color value="'+db.color+'" onchange="db.color=this.value;design();save()"><label>Background<input type=file accept="image/*" onchange="photo(this.files[0])"></label>'+btn('Remove photo',"db.photo='';design();save()"):'')+field('size','Letter size',['Small','Medium','Large'])+field('art','Artwork',['Always visible','Gradual reveal'])+field('check','Feedback',['Live highlights','After submission','No highlights'])+field('still','Motion',['Standard','Reduced'])+'<p>Gradual reveal uncovers the image as you place correct letters. Blind Date hides it until the end.</p>')}
async function photo(f){if(!f)return;try{let im=await createImageBitmap(f),c=document.createElement('canvas'),r=Math.min(1,1200/Math.max(im.width,im.height));c.width=im.width*r;c.height=im.height*r;c.getContext('2d').drawImage(im,0,0,c.width,c.height);db.photo=c.toDataURL('image/webp',.85);save();design()}catch{alert('Choose a readable picture.')}}
async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{window.open(location.href,'_blank')}}
const ids=deck.map((_,i)=>i),len=i=>letters(deck[i][0]).length,ordered=ids.slice().sort((a,b)=>len(a)-len(b)),fixed=m=>[1,6,7,12].includes(m)
function pool(m){
 if(m===1)return ordered.slice(db.chapter*10,db.chapter*10+10)
 if(m===6)return [ids[day()%ids.length]]
 if(m===7)return ids.filter(i=>deck[i][1]<=2)
 if(m===12)return ids.filter(i=>deck[i][1]===4)
 return ids.filter(i=>(!db.cat||deck[i][1]===db.cat)&&(!db.diff||db.diff===7||len(i)<=[0,5,8,11,15,22,100][db.diff]&&len(i)>[0,0,5,8,11,15,22][db.diff]))
}
function menu(){
 cancel();active=false;let m=db.mode,p=pool(m),n=p.length
 app.innerHTML='<div class=logo><img src="'+src('p46')+'"><div>'+[...'VERSE'].map(x=>'<span class=tile>'+x+'</span>').join('')+'</div><img src="'+src('p47')+'"></div><small>✦　OKIVERSE　✦</small><h1>Anagrams</h1><p>'+deck.length+' puzzles · Mature terms & fandom humour</p>'+
 (db.session?btn('Resume '+modes[db.session.m]+' →','resume()','wide'):'')+
 '<div class=grid>'+field('mode','Play',modes)+(fixed(m)?m===1?field('chapter','Chapter',Array.from({length:Math.ceil(deck.length/10)},(_,i)=>'Chapter '+(i+1))):'':field('cat','Category',cats)+field('diff','Letters',['Any length','Beginner · ≤5','Easy · 6–8','Normal · 9–11','Hard · 12–15','Expert · 16–22','Nightmare · 23+','Adaptive']))+
 (![1,2,3,4,5,6,15].includes(m)?field('count','Puzzles',['6','10','20','50','Whole deck']):'')+(m===14?field('limit','Time',['Unlimited','60s','180s','300s'])+field('life','Lives',['Unlimited','1','2','3']):'')+
 (m===8?'':field('art','Artwork',['Always visible','Gradual reveal']))+field('theme','Theme',themes)+'</div><p>'+rules[m]+'</p>'+
 (n<(m===11||m===13?2:1)?'<p>Too few answers. Try another length or category.</p>':btn('Start '+modes[m]+' →','start()','go wide'))+
 '<p class=tiny>'+n+' eligible answers · Local saves · Silent</p><nav>'+btn('My library','library()')+btn('Create','creator()')+btn('How to play','help()')+'</nav>'
}
function help(){modal('How to play','<p>Tap letters or drag them into a slot. Tap a filled slot to return its tile, or drag it onto another to swap. Tap a blank to target it. Type directly with a keyboard or use the typing field. Spaces and punctuation are supplied.</p><p>Earn 100 points plus 5 per letter and a streak bonus. Hints cost 15 and wrong submissions cost 10. Zen has no penalties. Rounds end early if your selection runs out. Surnames follow the library spelling.</p><p>Pictures for vocabulary are category illustrations. Titles and people use their own artwork. Progress stays in this browser.</p>')}
function queue(){
 if(s.pool.every(i=>db.seen.includes(i)))db.seen=db.seen.filter(i=>!s.pool.includes(i));let used=new Set(db.seen),a=shuffle(s.pool)
 if(s.m!==1)a.sort((x,y)=>used.has(x)-used.has(y))
 else a=s.pool.slice()
 if(s.adapt)a.sort((x,y)=>Math.abs(len(x)-s.skill)-Math.abs(len(y)-s.skill))
 return a
}
function start(list=null,custom=null){
 if(db.session&&!confirm('Replace the unfinished round?'))return
 dlg.close();let m=list||custom?0:db.mode,p=custom?[-1]:list||pool(m),n=p.length
 let limit=[2,3,4,5,15].includes(m)?0:m===1||list||custom?n:Math.min([6,10,20,50,n][db.count],m===11?Math.floor(n/2):n)
 if(m===13)limit-=limit%2
 s=db.session={m,custom,pool:p,limit,left:m===3?90:m===14?[0,60,180,300][db.limit]:0,lives:m===4?3:m===5?1:m===14?db.life:0,score:[0,0],combo:[0,0],turn:0,skill:7,adapt:!list&&!custom&&!fixed(m)&&db.diff===7,log:[],queue:[]}
 active=true;next()
}
const item=i=>i<0?s.custom:deck[i]
function next(){
 if(s.finished||s.limit&&s.log.length>=s.limit)return end()
 if(!s.queue.length)s.queue=queue()
 if(s.adapt)s.queue.sort((a,b)=>Number(db.seen.includes(a))-Number(db.seen.includes(b))||Math.abs(len(a)-s.skill)-Math.abs(len(b)-s.skill))
 s.ids=s.queue.splice(0,s.m===11?2:1)
 s.text=s.ids.map(i=>item(i)[0]).join(' / ');s.answer=letters(s.text)
 let rack=scramble(s.answer,s.ids.join(','))
 if(s.m===9)rack='?'+rack.slice(1)
 if(s.m===10)rack=shuffle(rack+Array.from({length:3},()=>pick('ABCDEFGHIJKLMNOPQRSTUVWXYZ')).join('')).join('')
 Object.assign(s,{rack:[...rack],slots:Array(s.answer.length).fill(''),cursor:0,hints:0,bad:0,feedback:[],notice:'',result:'',turn:s.m===13?s.log.length%2:0})
 save();play();window.scrollTo(0,0)
}
function resume(){s=db.session;active=true;play()}
function play(){
 let r=s.result,p=s.turn,blind=s.m===8&&!r
 let art=s.ids.flatMap(i=>item(i)[2].split(' ')).filter(Boolean)
 app.innerHTML='<div class=row>'+btn('‹ Menu','menu()')+'<small>'+(s.m===13?'Player '+(p+1):modes[s.m])+' · '+(s.log.length+(r?0:1))+(s.limit?' / '+s.limit:'')+'</small><strong>'+s.score[p]+' pts</strong></div>'+
 '<p>'+(s.left?'<b id=clock>'+s.left+'s</b>　':'')+(s.lives?'♥ '+s.lives+'　':'')+(blind?'Mystery':s.ids.map(i=>i<0?'Custom':cats[item(i)[1]]).join(' + '))+(s.ids[0]<0?'':btn(db.fav.includes(s.ids[0])?'♥':'♡','star()'))+'</p>'+
 (blind?'':'<div class=art>'+art.map(k=>'<figure><img alt="" src="'+src(k)+'"><i>✦</i></figure>').join('')+'</div>')+
 (s.ids.some(i=>item(i)[1]>5)&&!blind?'<small class=tiny>Category artwork</small>':'')+(r?'<h2>'+esc(s.text)+'</h2><p>'+r+'</p>'+btn(s.finished||s.log.length===s.limit?'Results →':s.m===13?'Pass to player '+(2-p)+' →':'Next →','next()','go wide')+s.ids.map(i=>i>=0?btn('Share puzzle','share('+i+')'):'').join(''):
 '<div id=slots class=slots></div><div id=rack class=rack></div><input id=typing autocomplete=off autocapitalize=characters placeholder="Type here or use the tiles" aria-label="Type letters"><div id=msg role=status></div><nav>'+btn('Shuffle','mix()')+btn('Clear','reset()')+btn('Hints','hints()')+btn('Skip','resolveRound(false)')+'</nav>'+btn('Check answer →','submitGuess()','go wide')+'<p class=tiny>'+rules[s.m]+'</p>')+
 (!s.limit||s.m===1?'<nav>'+btn('Finish round','end()')+'</nav>':'')
 if(!r){
 $('typing').oninput=e=>{let v=e.target.value;e.target.value='';for(let x of letters(v))typeChar(x)}
 $('typing').onbeforeinput=e=>{if(e.inputType==='deleteContentBackward'){e.preventDefault();back()}}
 draw()
 }else reveal(1)
}
function reveal(f){app.querySelectorAll('figure i').forEach(x=>x.style.clipPath='inset(0 0 0 '+(f*100)+'%)')}
function draw(){
 let j=0,right=0
 $('slots').innerHTML=s.text.split(' ').map(w=>'<span class=word>'+[...w].map(x=>{
 if(!letters(x))return esc(x)
 let i=j++,v=s.slots[i],ok=v===s.answer[i];if(ok)right++
 return '<button data-slot="'+i+'" aria-label="Slot '+(i+1)+' '+v+'" class="tile slot '+(s.cursor===i?'target ':'')+(ok&&(db.check===0||db.check===1&&s.feedback[i]===v)?'correct':'')+'">'+v+'</button>'
 }).join('')+'</span>').join('')
 $('rack').innerHTML=s.rack.map((x,i)=>'<button class=tile data-rack="'+i+'">'+x+'</button>').join('')
 $('msg').textContent=s.notice;reveal(db.art?right/j:1);save()
}
function advance(i){s.cursor=s.slots.indexOf('',i+1);if(s.cursor<0)s.cursor=s.slots.indexOf('')}
function place(i,j=s.cursor,v=''){
 if(j<0||i<0)return
 if(s.rack[i]==='?'&&!v){v=letters(prompt('Supply a letter or number')||'')[0];if(!v)return}
 let x=s.rack.splice(i,1)[0]
 if(s.slots[j])s.rack.push(s.slots[j])
 s.slots[j]=x==='?'?v:x;if(s.m===9)restoreWild();advance(j);s.notice='';draw()
}
function removeAt(i){if(s.slots[i])s.rack.push(s.slots[i]);s.slots[i]='';if(s.m===9)restoreWild();s.cursor=i;s.notice='';draw()}
function back(){let i=s.cursor<0?s.slots.length:s.cursor;while(i&&!s.slots[i-1])i--;if(i)removeAt(i-1)}
function typeChar(v){let i=s.rack.indexOf(v);if(i<0)i=s.rack.indexOf('?');if(i>=0)place(i,s.cursor,v);else{$('msg').textContent='That tile isn’t in the rack.'}}
function reset(){s.rack=shuffle(s.rack.concat(s.slots.filter(Boolean)));s.slots.fill('');if(s.m===9)restoreWild();s.cursor=0;s.notice='';s.feedback=[];draw()}
function restoreWild(){
 let a=[...s.answer]
 for(let x of s.slots.concat(s.rack).filter(Boolean)){let i=a.indexOf(x);if(i>=0)a.splice(i,1);else if(x!=='?'){let j=s.rack.indexOf(x);if(j>=0)s.rack[j]='?'}}
}
function mix(){if(s.rack.length>1)s.rack=shuffle(s.rack);draw()}
app.addEventListener('pointerdown',e=>{
 let b=e.target.closest('button.tile');if(!b||e.button!==0)return
 drag={b,x:e.clientX,y:e.clientY,id:e.pointerId};b.setPointerCapture(e.pointerId)
})
app.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(!drag.el&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>7){
 let el=drag.el=drag.b.cloneNode(true);el.className='tile float';document.body.append(el)}
 if(drag.el){drag.el.style.left=e.clientX+'px';drag.el.style.top=e.clientY+'px'}
})
function cancel(){drag?.el?.remove();drag=null}
app.onpointercancel=cancel
app.onpointerup=e=>{
 if(!drag)return
 let {b,el}=drag,t=document.elementFromPoint(e.clientX,e.clientY)?.closest('.tile');cancel()
 if(!active||s.result||!b.isConnected)return
 let i=+b.dataset.slot,j=+t?.dataset.slot,k=+b.dataset.rack
 if(!el)return
 if(j>=0&&k>=0)place(k,j)
 else if(i>=0&&j>=0){[s.slots[i],s.slots[j]]=[s.slots[j],s.slots[i]];advance(j);draw()}
 else if(i>=0)removeAt(i)
 else if(k>=0&&t?.dataset.rack!=null){let z=+t.dataset.rack;[s.rack[k],s.rack[z]]=[s.rack[z],s.rack[k]];draw()}
}
app.onclick=e=>{let d=e.target.dataset;if(!active||s.result)return;if(d.rack!=null)place(+d.rack);if(d.slot!=null)removeAt(+d.slot)}
document.onkeydown=e=>{
 if(!active||dlg.open||s.result||e.ctrlKey||e.metaKey||e.altKey)return
 if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();submitGuess()}
 else if(e.key==='Backspace'){e.preventDefault();back()}
 else if(e.key.length===1&&letters(e.key)){e.preventDefault();typeChar(e.key.toUpperCase())}
}
function hints(){
 modal('Clues · '+(s.m===15?'free':'−15 points each'),'<nav>'+['Place a letter','First letters','Complete a word','Remove wrong letters','Show correct letters','Written clue','Show artwork'].map((x,i)=>btn(x,'hint('+i+')')).join('')+'</nav>')
}
function hint(k){
 dlg.close();s.hints++;s.notice=''
 if(k===5)s.notice=s.ids.map(i=>item(i)[3].startsWith('Think of')||item(i)[3].startsWith('Look for')?'Starts with '+letters(item(i)[0])[0]+' · '+letters(item(i)[0]).replace(/[^AEIOU]/g,'').length+' vowels':item(i)[3]).join(' / ')
 else if(k===6){if(s.m===8)s.notice='Blind Date keeps artwork hidden.';else{draw();reveal(1);return}}
 else{
 let wrong=s.slots.map((x,i)=>x!==s.answer[i]?i:-1).filter(i=>i>=0)
 if(k===4)s.feedback=s.slots.slice()
 else{
 let words=[],n=0
 for(let w of s.text.split(' ')){let a=[...letters(w)].map(()=>n++);if(a.length)words.push(a)}
 let fill=k===0?wrong.slice(0,1):k===1?words.map(a=>a[0]):k===2?words.find(a=>a.some(i=>wrong.includes(i)))||[]:[]
 for(let i of wrong)if(s.slots[i]&&(k===3||fill.includes(i)||fill.some(j=>s.answer[j]===s.slots[i]))){s.rack.push(s.slots[i]);s.slots[i]=''}
 if(s.m===9)restoreWild()
 for(let i of fill)if(!s.slots[i])typeInto(i)
 advance(-1)
 }}
 draw()
}
function typeInto(i){let v=s.answer[i],j=s.rack.indexOf(v);if(j<0)j=s.rack.indexOf('?');if(j>=0){s.rack.splice(j,1);s.slots[i]=v}}
function submitGuess(){
 if(s.slots.includes('')){$('msg').textContent='Fill the remaining spaces first.';return}
 if(s.answer===s.slots.join(''))return resolveRound(true)
 s.bad++;s.feedback=s.slots.slice()
 if(s.lives&&!--s.lives){s.finished=true;return resolveRound(false)}
 s.notice=pick(['Plot twist. Try swapping a few.','That spelling needs a redemption arc.','Close the group chat. Try again.'])
 draw()
}
function resolveRound(ok){
 if(s.result)return
 cancel();let p=s.turn,m=s.m
 if(!ok&&s.lives&&!--s.lives)s.finished=true
 let points=ok?Math.max(5,100+s.answer.length*5+10*Math.min(10,s.combo[p])-(m===15?0:15*s.hints+10*s.bad)):0
 s.score[p]+=points;s.combo[p]=ok?s.combo[p]+1:0;db.best=Math.max(db.best,s.combo[p]);s.skill=Math.max(3,Math.min(40,s.skill+(ok&&!s.bad?1:-2)))
 for(let i of s.ids)if(i>=0){
 let a=db.stats[deck[i][1]]??=[0,0];a[0]+=+ok;a[1]++
 if(!db.seen.includes(i))db.seen.push(i)
 if(ok&&!db.done.includes(i))db.done.push(i)
 db.miss=db.miss.filter(x=>x!==i);if(!ok||s.bad)db.miss.push(i)
 }
 if(ok&&m===6&&!db.days.includes(day()))db.days.push(day())
 s.log.push([s.text,points,p,s.bad]);s.result=ok?'Solved · +'+points+' points · streak '+s.combo[p]:'Answer revealed'
 save();play();window.scrollTo(0,0)
}
function star(){let i=s.ids[0];db.fav=db.fav.includes(i)?db.fav.filter(x=>x!==i):db.fav.concat(i);save();play()}
setInterval(()=>{if(active&&s.left&&!s.finished&&!dlg.open){s.left--;if($('clock'))$('clock').textContent=s.left+'s';if(!s.left){s.finished=true;if(!s.result)resolveRound(false);end()}else save()}},1000)
function end(){
 active=false;cancel();dlg.close();delete db.session;save()
 let [a,b]=s.score
 app.innerHTML='<small>✦ '+modes[s.m]+' ✦</small><h2>'+(s.m===13?a===b?'Tie game':'Player '+(a>b?1:2)+' wins':a+' points')+'</h2><p>'+(s.m===13?a+' vs '+b+' · ':'')+s.log.filter(x=>x[1]).length+' / '+s.log.length+' solved</p><nav>'+btn('Menu','menu()','go')+btn('Download results','download()')+(s.m===1&&db.chapter+1<Math.ceil(deck.length/10)?btn('Next chapter','db.chapter++;start()'):'')+'</nav>'+s.log.map(([v,z,p,e])=>'<article>'+esc(v)+' · '+z+' pts'+(e?' · '+e+' misses':'')+'</article>').join('')
}
function download(){let a=document.createElement('a');a.download='Anagrams.txt';a.href=URL.createObjectURL(new Blob([app.innerText]));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function library(){
 let n=day(),streak=0;if(!db.days.includes(n))n--;while(db.days.includes(n--))streak++
 modal('My library','<h2>'+db.done.length+' solved</h2><p>Best combo '+db.best+' · Daily streak '+streak+'</p><p>'+[db.done.length&&'✦ First solve',db.best>=5&&'✦ Five in a row',db.done.length>=100&&'✦ Century club',streak>=7&&'✦ Seven days'].filter(Boolean).join(' ')+'</p><nav>'+(db.miss.length?btn('Practise misses · '+db.miss.length,'start(db.miss.slice())'):'')+(db.fav.length?btn('Favourites · '+db.fav.length,'start(db.fav.slice())'):'')+btn('Art gallery','gallery(0)')+'</nav>'+Object.entries(db.stats).map(([i,[x,y]])=>'<p>'+cats[i]+' · '+x+' / '+y+'</p>').join(''))
}
function gallery(n){
 modal('Gallery · '+(n+1),'<nav>'+(n?btn('Previous','gallery('+(n-1)+')'):'')+(n*12+12<deck.length?btn('Next','gallery('+(n+1)+')'):'')+'</nav>'+deck.slice(n*12,n*12+12).map(([v,c,k],i)=>'<article>'+k.split(' ').map(x=>'<img class=thumb alt="" src="'+src(x)+'">').join('')+'<p>'+esc(v)+'</p>'+btn('Play','start(['+(n*12+i)+'])')+'</article>').join(''))
}
function creator(){modal('Custom puzzle','<input id=custom maxlength=60 placeholder="Answer · English letters and numbers"><input id=clue maxlength=110 placeholder="Optional clue"><p>Custom answers are included in the link. Use public text only.</p><nav>'+btn('Play','make(false)')+btn('Share','make(true)')+'</nav>')}
function valid(a){return Array.isArray(a)&&a.length===4&&typeof a[0]==='string'&&a[0].length<=60&&new Set(letters(a[0])).size>1&&/^[ -~]+$/.test(a[0])&&a[1]===0&&a[2]===''&&typeof a[3]==='string'&&a[3].length<=110}
function make(link){let a=[$('custom').value.trim(),0,'',$('clue').value||'No clue supplied'];if(!valid(a))return alert('Enter at least two different letters or digits. Use plain English characters.');if(link)share(a);else start(null,a)}
function share(i){modal('Send a challenge','<input readonly id=url><p>Copy this link to challenge a friend.</p>');$('url').value=location.href.split('#')[0]+'#'+encodeURIComponent(JSON.stringify(i));$('url').select()}
design();menu()
if(location.hash)try{let a=JSON.parse(decodeURIComponent(location.hash.slice(1)));if(valid(a))start(null,a);else if(ids.includes(a))start([a])}catch{}
