const library={},decks={},data=x=>'data:image/webp;base64,'+x,normalize=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'')
function add(k,n,t,p){library[k]={n,t,p:data(p)}}
labels.forEach(([n,t],i)=>add('t'+i,n,t||'Manhwa cover',pics[i]))
for(let [i,[n,t]] of Object.entries(people))add('p'+i,n,t,portraits[i])
okiFaces.forEach(([n,t,p],i)=>add('a'+i,n,t,p))
const art=Object.values(library),$=id=>document.getElementById(id),split=s=>s.split('|'),bookshelf=split('Romance|Everyday BL|Office Romance|University|Red Flag Central|Rich CEO|Sports BL|Omegaverse|Historical|Beastverse|Supernatural|Fruity Edition|Manhwa Lovers|Character Silhouettes|Manhwa Portraits|Manhwa Covers|Seasonal|Mixed Chaos'),sizes=[5,10,15,20,25,30,40,50],modes=split('Classic|Zen|Arcade|Time Attack|Daily Puzzle|Campaign|Colour Nonograms|Endless|Mystery|Local multiplayer|Custom|Puzzle Creator'),about=split('Take your time. Mistakes show only on Check.|Hide the clock and play without penalties.|A Check with errors costs one life.|Beat the timer. Larger boards get extra time.|One shared puzzle each UTC day.|Follow your book in order, starting with an unfinished grid.|Different colours can touch.|Fresh random boards after every win.|Unwrap the title after you solve it.|Two players take turns on the same board. Fastest adjusted time wins.|Pick a book, size, ink and lives.|Draw, import an image or open a puzzle code.'),
themes=split('Cosy stationery|Midnight library|Cherry blossom|Luxury black & gold|Strawberry milk|Ocean blue|Botanical garden|Dark academia|Neon city|Cat café|Uploaded background'),
tones=split('ead3b2 fff9eb 39314b 983653|15152a 262742 ffeecd f4bb76|dfa2b6 fff1f5 602642 b12b61|080808 1b191b fff0cd eab859|ffafac fff6f0 703147 cb284f|1c6786 e2fafc 183854 006881|829e77 f6f8dd 1d4329 357256|291d19 392a24 f9e7c9 f7b076|100931 231447 edfbff 4ae2ec|af7960 f9ecdf 462823 98441b|c5aa97 fff9eb 39314b 983653'),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),btn=(s,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+s+'</button>',opts=(l,v)=>l.map((s,i)=>'<option value="'+i+'" '+(v==i?'selected':'')+'>'+s+'</option>').join(''),day=()=>Math.floor(Date.now()/86400000),key='okiNonograms1',today=day()
let d={m:0,b:17,size:0,col:0,lives:3,slot:0,slots:[],wins:{},gallery:{},days:{},coins:0,hints:0,miss:0,moves:0,seconds:0,theme:0,frame:0,owned:[0],claims:{},left:0,accessible:0,reduced:0,zoom:26},bg='',G,historyList=[],redoList=[],drag,tool=1,marks=[],focusCell=0,L,C,locked,editor=false,uploadImage,printData
try{Object.assign(d,JSON.parse(localStorage[key]||'{}'));bg=localStorage.ngBG||''}catch{}
const count=()=>Object.keys(d.wins).length,fortune=()=>Object.keys(d.gallery).length,sel=(k,s,l,fn='home()')=>'<label>'+s+'<select onchange="d.'+k+'=+this.value;'+fn+'">'+opts(l,d[k])+'</select></label>',ink=v=>v===1?(d.accessible?'#003667':'#292645'):(d.accessible?'#a84a00':'#b32657')
function save(){try{localStorage[key]=JSON.stringify(d)}catch{$('warn').textContent='Storage unavailable. Your progress might not persist.'}}
function style(){
let [desk,paper,txt,a]=tones[d.theme].split(' ').map(x=>'#'+x),r=document.body.style
for(let [k,v] of Object.entries({desk,paper,ink:txt,accent:a,frame:['transparent','#cc9751','#ad80d7','#34bea9'][d.frame]}))r.setProperty('--'+k,v)
let motif=['✎','☾','✿','◇','♡','≈','❧','✒','✧','🐾',''][d.theme]
document.body.className=d.reduced?'':'motion'
r.backgroundImage=d.theme===10&&bg?'url('+bg+')':'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="74" height="74"><text x="9" y="39" font-size="28" fill="'+a+'" opacity=".35">'+motif+'</text></svg>')+'")'
r.backgroundSize=d.theme===10?'cover':'74px';r.backgroundAttachment='fixed'}
function page(s,playing=false){drag=null;if(!playing){G=null;editor=false}save();style();$('app').innerHTML='<section>'+s+'</section>';scrollTo(0,0)}

function solution(p){return [...p[3]].flatMap(x=>{let v='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'.indexOf(x);return [v>>4,v>>2&3,v&3]}).slice(0,p[2]**2)}
function choices(){return books.flatMap((p,i)=>(d.b===17||p[1]===d.b)&&(!d.size||p[2]===sizes[d.size-1])&&(!(d.m===6?2:d.col)||p[6]===(d.m===6?2:d.col))?[i]:[])}
function home(offset=0){
let ids=choices(),daily=d.m===4,m=d.m,portrait=art[286+today%85]
if(daily)ids=[(today*79)%books.length]
let next=ids.find(i=>!d.wins[i])??ids[0]
page(`<div class=hero><div><span class=tag>OKIVERSE ♡ PUZZLE CLUB / 33</span><h1>OkiVerse<br><em>Nonograms</em></h1><p>${count()} / ${books.length} solved · ${fortune()} illustrations · ◈ ${d.coins}</p>${btn('Learn in 5 × 5','start(0,0,true)','on')} ${btn('Surprise me','randomPuzzle()')}</div><figure><img src="${portrait.p}"></figure></div>
<div class=panel><div class=grid>${sel('m','Game mode',modes,'if(d.m===11){d.m=0;creator()}else home()')}${sel('slot','Autosave',seq(5).map(i=>'Slot '+(i+1)+(d.slots[i]?' · '+modes[d.slots[i].m]: ' · empty')))}${[2,10].includes(m)?sel('lives','Lives',['Unlimited',1,2,3,4,5]):''}</div>
${d.slots[d.slot]?btn('Resume slot '+(d.slot+1),'resume()','on'):''}
<p>${about[m]}</p>${daily?'':'<div class=grid>'+sel('b','Puzzle book',bookshelf)+sel('size','Grid',['All sizes',...sizes.map(n=>n+' × '+n)])+(m===6?'':sel('col','Ink',['Mixed','Monochrome','Colour']))+'</div>'}
${ids.length?btn(daily?'Daily puzzle':m===5?'Continue campaign':m===9?'Start match':m===8?'Reveal a mystery':'Play now',m===5||daily?'start('+next+')':'randomPuzzle()','on'):'No match. Try another size or ink.'} ${btn('Reset filters','d.b=17;d.size=d.col=0;home()')}</div>
<div class=row><b>${ids.length} puzzles</b> ${offset?btn('← Previous','home('+(offset-36)+')'):''} ${offset+36<ids.length?btn('Next →','home('+(offset+36)+')'):''}</div>
<div class=grid>${ids.slice(offset,offset+36).map(i=>{let p=books[i];return btn((d.wins[i]?'✓ ':'')+(m===8?'Mystery':esc(p[0]))+'<small>#'+(i+1)+' · '+p[2]+' × '+p[2]+' · '+(p[6]===1?'Mono':'Colour')+'</small>','start('+i+')')}).join('')}</div><small>Pixel motifs adapted from Google Noto Color Emoji. Portraits and covers from the OkiVerse collection. All progress stays in this browser.</small>`)
}
function randomPuzzle(){let a=choices();if(d.m===4)return start(today*79%books.length);if(!a.length)return home();let fresh=a.filter(i=>!d.wins[i]);if(fresh.length)a=fresh;start(a[Math.floor(Math.random()*a.length)])}
function start(i,m=d.m,tut=false,second=0,custom=null){
if(d.slots[d.slot]&&!second&&!confirm('Replace the unfinished puzzle in slot '+(d.slot+1)+'? Choose another slot to keep it.'))return
let p=custom||books[i],a=custom?p.a:solution(p),n=Math.sqrt(a.length)
G={i,m,tut,second,n,a,given:custom?[]:p[5],title:custom?'Your design':p[0],t:0,life:[2,10].includes(m)?d.lives:0,h:0,bad:0,cells:a.map(()=>0)}
G.given.forEach(j=>G.cells[j]=a[j]||-1);editor=false;play()}
function resume(){G=d.slots[d.slot];editor=false;play()}
function stash(){if(G&&!editor){d.slots[d.slot]=G;save()}}
function play(){
historyList=[];redoList=[];marks=[];tool=1;focusCell=0;locked=new Set(G.given);L=lines(G.n);C=L.map(l=>runs(l.map(i=>G.a[i])))
let {n,m}=G
page(`<div class=row><b>${editor?'Draw a puzzle':modes[m]+' · '+(G.i<0?'Custom':('#'+(G.i+1)))}</b><span id=clock></span></div>
${G.tut?'<p id=tutor class=panel></p>':''}
<div class="row ${d.left?'left':''}" id=tools></div>
<div id=scroll><div id=board oncontextmenu="return false"></div></div><div id=status role=status></div><div id=readout></div>
<div class=row>${btn('Undo','undo(false)')}${btn('Redo','undo(true)')}${btn('−','zoom(-4)')}${btn('+','zoom(4)')}${editor?'':btn('Check','check()','on')+btn('Hint','hint(0)')+btn('Row','hint(1)')+btn('Column','hint(2)')+btn('Save & exit','stash();home()')}</div>
<small>Drag to draw. Pan moves the board. Hints use the last touched square or its line. Gold corners mark locked starters. Matching colours need a gap between runs. Different colours may touch.</small>
${editor?editorUI():btn('Print blank puzzle','printGrid()')}`,true)
tools();layout();stash();clock()}
function tools(){$('tools').innerHTML=[[1,'Ink A'],...(editor||G.a.includes(2)?[[2,'Rose B']]:[]),[-1,'×'],[0,'Erase'],[3,'Pan']].map(([i,s])=>btn(s,'choose('+i+')',tool===i?'on':'')).join('')}
function choose(i){tool=i;tools();$('board').classList.toggle('pan',i===3)}
function zoom(z){d.zoom=Math.min(50,Math.max(18,d.zoom+z));layout();save()}
function layout(){
let n=G.n,b=$('board'),z=d.zoom,max=a=>Math.max(1,...a.map(l=>l.length)),rw=editor?0:Math.min(max(C.slice(0,n))*22+6,Math.floor($('app').clientWidth*.43)),ch=editor?0:Math.min(max(C.slice(n))*18+6,innerHeight*.27)
b.style.cssText='grid-template-columns:'+rw+'px repeat('+n+','+z+'px);grid-template-rows:'+ch+'px repeat('+n+','+z+'px);--fs:'+Math.floor(z*.53)+'px'
function clue(i,cls){return '<div id=l'+i+' class="cl '+cls+'">'+(C[i].length?C[i].map(([v,k])=>'<i style="background:'+ink(v)+'">'+k+(d.accessible?(v===1?'A':'B'):'')+'</i>').join(''):'0')+'</div>'}
b.innerHTML='<div class="cl corner">'+(editor?'':n+'²')+'</div>'+seq(n).map(i=>editor?'<div></div>':clue(i+n,'down')).join('')+seq(n).map(y=>(editor?'<div></div>':clue(y,'across'))+seq(n).map(x=>'<div data-i="'+(y*n+x)+'" class=sq style="'+(x%5===4?'border-right:2px solid #48485b;':'')+(y%5===4?'border-bottom:2px solid #48485b':'')+'"></div>').join('')).join('')
b.querySelectorAll('.cl:not(.corner)').forEach(el=>{let down=el.classList.contains('down'),k=el.childElementCount;if(!k)return;let space=(down?ch:rw)-4;let scale=Math.min(1,space/(down?k*18:[...el.children].reduce((t,a)=>t+a.offsetWidth+2,0)));if(scale<1){let t=document.createElement('div');t.style.cssText='display:flex;gap:2px;flex-direction:'+(down?'column':'row')+';zoom:'+scale;while(el.firstChild)t.append(el.firstChild);el.append(t)}})
nodes=[...b.querySelectorAll('.sq')];redraw()
b.onpointerdown=e=>{if(tool===3||drag||!e.target.dataset.i)return;e.preventDefault();let i=+e.target.dataset.i;drag={old:G.cells.slice(),v:e.button===2?-1:tool,last:i,p:e.pointerId};b.setPointerCapture(e.pointerId);put(i)}
b.onpointermove=e=>{if(!drag||drag.p!==e.pointerId)return;let el=document.elementFromPoint(e.clientX,e.clientY);if(!el?.dataset.i)return;let i=+el.dataset.i,x=drag.last%n,y=Math.floor(drag.last/n),dx=i%n-x,dy=Math.floor(i/n)-y,k=Math.max(Math.abs(dx),Math.abs(dy));for(let j=1;j<=k;j++)put(Math.round(y+dy*j/k)*n+Math.round(x+dx*j/k));drag.last=i}
b.onlostpointercapture=b.onpointerup=b.onpointercancel=()=>{if(!drag)return;let old=drag.old;drag=null;commit(old)}
}
let nodes
function put(i){focusCell=i;readout();if(!locked.has(i)){G.cells[i]=drag.v;paint(i);nodes[i].classList.add('pop')}}
function paint(i){let x=nodes[i],v=G.cells[i];x.style.background=v>0?ink(v):'white';x.style.color=v>0?'white':'#756e83';x.textContent=v===-1?'×':v&&d.accessible?v===1?'A':'B':'';x.className='sq'+(locked.has(i)?' lock':'')+(marks.includes(i)?' wrong':'')+(i===focusCell?' focus':'')}
function readout(){
 if(editor)return
 let x=focusCell%G.n,y=Math.floor(focusCell/G.n)
 $('readout').innerHTML=[y,G.n+x].map((j,k)=>(k?'Col '+(x+1):'Row '+(y+1))+' '+(C[j].map(([v,n])=>'<b style="background:'+ink(v)+'">'+n+(d.accessible?(v===1?'A':'B'):'')+'</b>').join(' ')||'0')).join(' · ')
}
function redraw(){readout();G.cells.forEach((_,i)=>paint(i));if(editor)return
L.forEach((l,j)=>$('l'+j).classList.toggle('done',JSON.stringify(runs(l.map(i=>G.cells[i])))===JSON.stringify(C[j])))
if(G.tut)$('tutor').textContent=G.cells.slice(5,10).some(v=>v!==1)?'1 · Choose Ink A and drag across the entire second row. Its clue is 5.':G.cells[0]!==-1?'2 · Choose × and mark the upper left corner empty. The first column’s two filled squares are in rows two and three.':'3 · Fill row three, then use the column clues. The top row has two separate single squares. Finish the heart!'}
function commit(old){marks=[];$('status').textContent='';if(old.some((v,i)=>G.cells[i]!==v)){historyList.push(old);if(historyList.length>100)historyList.shift();redoList=[];if(!editor)d.moves++;else $('report').textContent=''}refresh()}
function refresh(){redraw();stash();if(!editor&&G.cells.every((v,i)=>Math.max(v,0)===G.a[i]))finish(true)}
function undo(r){let a=r?redoList:historyList;if(!a.length)return;(r?historyList:redoList).push(G.cells);G.cells=a.pop();marks=[];$('status').textContent='';refresh()}
function check(){marks=seq(G.cells.length).filter(i=>G.cells[i]&&Math.max(0,G.cells[i])!==G.a[i]);if(marks.length){G.bad++;d.miss+=marks.length;if(G.life&&!--G.life)return finish(false)}
$('status').textContent=marks.length?marks.length+' incorrect marks highlighted.':'No incorrect marks so far.';redraw();clock();stash()}
function hint(k){let old=G.cells.slice(),i=focusCell,n=G.n,a=k?L[k===1?Math.floor(i/n):i%n+n]:[i];if(!k&&old[i]===(G.a[i]||-1))a=[old.findIndex((x,j)=>x!==(G.a[j]||-1))]
if(a[0]<0)return;for(let j of a)G.cells[j]=G.a[j]||-1
focusCell=a[0];if(!k)nodes[a[0]].scrollIntoView({block:'center',inline:'center'})
if(a.some(j=>old[j]!==G.cells[j])){G.h+=a.length;d.hints++}commit(old)}
function clock(){if(!G||editor)return;let t=G.m===3?60+G.n**2*4-G.t:G.t;if(G.m===3&&t<=0)return finish(false);$('clock').textContent=(G.second?'Player 2 · ':G.m===9?'Player 1 · ':'')+(G.life?'♥ '+G.life+' · ':'')+(G.m===1?'':Math.floor(t/60)+':'+String(t%60).padStart(2,'0'))}
setInterval(()=>{if(G&&!editor&&!document.hidden){G.t++;d.seconds++;clock();if(G&&G.t%5===0)stash()}},1000)
window.addEventListener('pagehide',stash);window.addEventListener('resize',()=>{if(G&&!drag)layout()})
function pixel(a){let n=Math.sqrt(a.length),cv=document.createElement('canvas');cv.width=cv.height=n*16;let c=cv.getContext('2d');a.forEach((v,i)=>{c.fillStyle=v>0?ink(v):'#fff';c.fillRect(i%n*16,Math.floor(i/n)*16,16,16)});return cv.toDataURL()}
function finish(ok){
let {m,i,title,t,h,bad,second,n,a}=G,pts=t+1+5*h+10*bad,bonus=0,action='',msg=''
d.slots[d.slot]=null
if(ok&&m===9&&!second)return page('<h2>Pass the device</h2>Player 1 finished. Player 2 gets the same puzzle. Each hinted cell adds 5 seconds and each failed Check adds 10.<p>'+btn('Player 2 →','start('+i+',9,false,'+pts+')','on')+'</p>')
if(ok&&i>=0){
 if(m===9)msg='Adjusted seconds · P1 '+second+' / P2 '+pts+' · '+(second===pts?'Tie':second<pts?'Player 1 wins':'Player 2 wins')
 let j=books[i][4],z=art[j];bonus=d.wins[i]?2:n+5;d.coins+=bonus;d.wins[i]=Math.min(d.wins[i]||Infinity,t+1);d.gallery[j]=i;d.days[day()]=(d.days[day()]||0)+1
 let pool=choices(),next=pool.find(k=>!d.wins[k])
 if(m===5&&next!=null)action=btn('Next chapter','start('+next+',5)','on')
 if(m===7)action=btn('Next puzzle','randomPuzzle()','on')
 msg+='<div class=panel><img src="'+z.p+'"><b>'+esc(z.n)+'</b> · '+esc(z.t)+'<small>In your gallery · +'+bonus+' coins</small></div>'
}
page('<h2>'+(ok?esc(title):m===3?'Time’s up':'Out of lives')+'</h2>'+(ok?'<img class=mini src="'+pixel(a)+'"><p>'+['That took less time than his apology arc.','Excellent hands. We’ll leave it there.','A satisfying finish before chapter 90.','Even your situationship looks simple now.'][Math.abs(i)%4]+'</p>'+msg:i>=0?btn('Try again','start('+i+','+m+')'):'')+'<div class=row>'+action+btn('Books','home()')+btn('Gallery','album()')+'</div>')}
function album(){
let ids=Object.keys(d.gallery)
let sets={}
art.forEach((x,j)=>{if(x.t!=='Manhwa cover')(sets[x.t]??=[]).push(j)})
let complete=Object.entries(sets).filter(([n,js])=>js.length>1&&js.every(j=>d.gallery[j]!=null))
page('<h2>My collection</h2>'+complete.map(([n])=>'<b>★ '+esc(n)+'</b> ').join('')+'<p>'+ids.length+' / '+art.length+' illustrations · Select a card for the full image.<input placeholder="Search by series or name" oninput="document.querySelectorAll(\'.album button\').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(this.value.toLowerCase()))"><div class="grid album">'+ids.map(j=>btn('<img loading=lazy src="'+art[j].p+'">'+esc(art[j].n)+'<small>'+esc(art[j].t)+'</small>','cardView('+j+')')).join('')+'</div><h2>Solved puzzles</h2><div class=grid>'+Object.keys(d.wins).map(i=>btn(esc(books[i][0])+' · '+books[i][2]+'² · '+d.wins[i]+'s','start('+i+',0)')).join('')+'</div>')}
function cardView(j){let i=d.gallery[j],x=art[j];page('<h2>'+esc(x.n)+'</h2>'+esc(x.t)+'<div class="panel grid"><img class=mini src="'+pixel(solution(books[i]))+'"><img src="'+x.p+'"></div>'+btn('Back','album()')+btn('Play again','start('+i+',0)'))}
function records(){
let t=day(),w=Math.floor((t+3)/7)*7-3,st=0,k=d.days[t]?t:t-1;while(d.days[k--])st++
let week=seq(7).reduce((v,i)=>v+(d.days[w+i]||0),0),goals=[['Daily visit','visit'+t,1,10],['Solve two today','today'+t,(d.days[t]||0)>=2,25],['Solve ten this week','week'+w,week>=10,80],['First kiss','first',count(),20],['Bookworm','ten',count()>=10,50],['Fifty shades of ink','fifty',count()>=50,100],['Big grid energy','large',Object.keys(d.wins).some(i=>books[i][2]===50),60],['One of each','range',seq(17).every(j=>books.some((p,i)=>p[1]===j&&d.wins[i])),120]]
let rewards=goals.map(([s,id,met,v])=>'<p>'+s+' · '+(d.claims[id]?'★ Claimed':met?btn('Claim '+v,"claim('"+id+"',"+v+")"):'Locked')+'</p>').join('')
page(`<h2>Rewards & records</h2><b>Level ${1+Math.floor(count()/5)} · ${count()*20} XP · ◈ ${d.coins}</b><p>${count()} solved · ${d.moves} moves · ${d.hints} hints · ${d.miss} incorrect marks checked · ${Math.floor(d.seconds/60)} min played</p><p>${st} day streak · ${d.days[t]||0} today · ${week} this week</p><div class=panel>${rewards}</div><h2>Gallery frame shop</h2>${['Paper','Gilt','Lavender foil','Sea glass'].map((s,i)=>btn(s+(d.owned.includes(i)?'':' · '+i*50+' coins'),'buy('+i+')',d.frame===i?'on':'')).join(' ')}<p id=shop></p><h2>Completion calendar · UTC</h2><div class=grid>${Object.keys(d.days).reverse().map(j=>'<div>'+new Date(j*86400000).toISOString().slice(0,10)+' · '+d.days[j]+' ✓</div>').join('')}</div>`)}
function claim(k,v){if(!d.claims[k]){d.claims[k]=1;d.coins+=v;records()}}
function buy(i){if(!d.owned.includes(i)){if(d.coins<i*50)return $('shop').textContent='Earn more coins by solving puzzles.';d.coins-=i*50;d.owned.push(i)}d.frame=i;records()}
function stylePage(){page('<h2>Your desk</h2><div class=grid>'+sel('theme','Theme',themes,'stylePage()')+['left','accessible','reduced'].map((k,i)=>sel(k,['Left-handed toolbar','Letters on colour clues','Reduced motion'][i],['Off','On'],'stylePage()')).join('')+'</div><label>Desk background <input type=file accept="image/*" onchange="loadImage(this,true)"></label><p>OkiVerse Nonograms is silent.</p>')}
function creator(n=10,a=null){
uploadImage=null;editor=true;G={n,given:[],a:Array(n*n).fill(0),cells:a||Array(n*n).fill(0)};play()}
function editorUI(){return `<div class=panel><label>New canvas <select onchange="if(confirm('Clear drawing?'))creator(sizes[this.value])">${opts(sizes,sizes.indexOf(G.n))}</select></label><p>Draw above or upload an image. Conversion stays on your device.</p><input type=file accept="image/*" onchange="loadImage(this,false)"><div class=grid><label>Contrast<input type=range id=contrast min=30 max=220 value=100 onchange="convert()"></label><label>Brightness<input type=range id=bright min=-120 max=120 value=0 onchange="convert()"></label><select aria-label="Conversion ink" id=colour onchange="convert()"><option>Mono</option><option>Colour</option></select></div>${btn('Verify & play','testCustom()','on')} ${btn('Print clues','printGrid()')} ${btn('Save PNG','download()')}<p id=report></p><textarea id=code rows=3 placeholder="Paste puzzle code here"></textarea><div class=row>${btn('Generate code','encode()')}${btn('Open code','decodePuzzle()')}</div></div>`}
async function loadImage(el,desk){
try{let im=await createImageBitmap(el.files[0]);if(!desk){uploadImage=im;convert();return}
let c=document.createElement('canvas'),r=Math.min(1,1200/Math.max(im.width,im.height));c.width=im.width*r;c.height=im.height*r;c.getContext('2d').drawImage(im,0,0,c.width,c.height);bg=localStorage.ngBG=c.toDataURL('image/jpeg',.77);d.theme=10;stylePage()}catch{$('warn').textContent='Try a smaller PNG or JPG.'}}
function convert(){if(!uploadImage)return;let n=G.n,cv=document.createElement('canvas');cv.width=cv.height=n;let c=cv.getContext('2d');c.fillStyle='white';c.fillRect(0,0,n,n);c.drawImage(uploadImage,0,0,n,n);let p=c.getImageData(0,0,n,n).data,old=G.cells;G.cells=seq(n*n).map(i=>{let x=(p[i*4]*.3+p[i*4+1]*.59+p[i*4+2]*.11-128)*$('contrast').value/100+128+(+$('bright').value);return $('colour').selectedIndex?x<92?1:x<182?2:0:x<128?1:0});commit(old)}
const design=()=>G.cells.map(x=>Math.max(0,x))
function encode(){$('code').value='OKI1-'+btoa(design().join(''));$('code').select();$('report').textContent='Copy the selected code to share your grid.'}
function decodePuzzle(){try{let a=atob($('code').value.trim().replace(/^OKI1-/,'')),n=Math.sqrt(a.length);if(!sizes.includes(n)||/[^012]/.test(a))throw Error();creator(n,[...a].map(Number))}catch{$('report').textContent='Invalid puzzle code.'}}
function testCustom(){
let a=design();if(!a.some(Boolean))return $('report').textContent='Draw something first.'
let result=verify(a).count
if(result===1){if(confirm('Unique solution verified. Play now?'))start(-1,0,false,0,{a})}
else $('report').textContent=result===2?'More than one solution. Edit the drawing.':'The verification limit was reached. Try a simpler design.'}
function download(){let link=document.createElement('a');link.href=pixel(design());link.download='oki-pixels.png';link.click()}
function printGrid(){
let n=G.n,r=lines(n).map(l=>runs(l.map(i=>(editor?G.cells:G.a)[i]))),w=Math.max(...r.slice(0,n).map(a=>a.length),1),h=Math.max(...r.slice(n).map(a=>a.length),1),cv=document.createElement('canvas');cv.width=(n+w)*34+4;cv.height=(n+h)*34+4;let c=cv.getContext('2d');c.font='bold 17px sans-serif';c.textAlign='center'
for(let y=-h;y<n;y++)for(let x=-w;x<n;x++){
let X=(x+w)*34+2,Y=(y+h)*34+2;if(x<0&&y<0)continue
if(x<0||y<0){let a=x<0?r[y]:r[x+n],p=a[a.length+(x<0?x:y)];if(p){c.fillStyle=ink(p[0]);c.fillText(p[1]+(p[0]===2?'B':'A'),X+17,Y+24)}}else{c.strokeRect(X,Y,34,34);if(!editor&&locked.has(y*n+x)){let v=G.a[y*n+x];c.fillStyle=ink(v);c.fillText(['×','A','B'][v],X+17,Y+24)}}}
let el=document.createElement('div');el.id='paper';el.innerHTML='<style>@media screen{#paper{display:none}}@media print{main{display:none}body{background:white!important}#paper{color:black}#paper img{max-height:88vh}}</style><b>OkiVerse Nonograms · '+n+' × '+n+' · Blank clues are zero. Different inks may touch.</b><img src="'+cv.toDataURL()+'">';document.body.append(el);el.querySelector('img').decode().then(()=>{print();el.remove()})}
home()
