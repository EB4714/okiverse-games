const $=id=>document.getElementById(id),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),all=bank.map((x,i)=>i),unique=a=>[...new Set(a)].sort(),modes=['Classic','Three lives','Sudden death','Speed round','Daily ten','Pass & play','Missed questions','Bookmarks'],rules=['One point per correct answer.','Your third wrong answer closes the file.','One wrong call ends your run.','Eight seconds per question. Take your time reading the reveal.','The same ten questions for everyone in this setting today (UTC).','Take turns on one device. Each player gets the same number of questions.','Only questions you last answered incorrectly.','Revisit the questions you starred.'],levels=['SFW','Mature · 18+ only','Mixed · 18+'],lengths=[10,20,30,50,'All'],portrait=k=>'<img class=pic alt="Portrait" src="data:image/webp;base64,'+portraits[k]+'">'
let db={book:[],wrong:[],total:0,right:0,best:0,by:{}},pref=[0,0,0,'All categories','All titles'],timer,deadline,session=null,queue=[],amount=0
try{db=JSON.parse(localStorage.okiFacts38)||db}catch{}
function save(){try{localStorage.okiFacts38=JSON.stringify(db)}catch{$('warning').textContent='Storage unavailable. Scores and bookmarks will last for this visit only.'}}
function show(s){clearInterval(timer);$('app').innerHTML=s;window.scrollTo(0,0)}
function field(id,label,list,full=false){return '<label class="'+(full?'full':'')+'">'+label+'<select id='+id+' onchange="configure(this.id)">'+list.map(x=>'<option>'+esc(x)+'</option>').join('')+'</select></label>'}
function leave(){if(session&&!session.over&&session.i<session.q.length&&!confirm('End this run? Your answers so far will stay in your record.'))return false;session=null;return true}
function home(){if(!leave())return
show('<article><span class=stamp>BL EDITION</span><h1>Fact <i>or</i> <em>Fiction?</em></h1><div class=spread>'+[21,13,20].map(portrait).join('')+'</div><b>'+bank.length+' questions · '+unique(bank.map(x=>x[0])).length+' titles</b><form onsubmit="start();return false">'+field('mode','Game',modes)+field('rating','Content',levels)+field('topic','Category',[])+field('len','Questions',lengths)+field('series','Series',[],true)+'</form><p id=rule></p><p class=warn><strong>Possible spoilers in every mode.</strong> Questions and answers can reveal plot points and relationships. <span id=adult></span>Source links may lead to mature pages.</p><p id=pool></p><button class=go id=start onclick="start()">Open the file →</button></article><small>OkiVerse · Trivia desk</small>')
;['mode','rating','len'].forEach((x,i)=>$(x).selectedIndex=pref[i]);configure()}
function options(id,first,values,current){$(id).innerHTML=[first,...unique(values)].map(x=>'<option>'+esc(x)+'</option>').join('');if(values.includes(current))$(id).value=current}
function configure(id){
let m=$('mode').selectedIndex,r=$('rating').selectedIndex,d=m===4
let pool=all.filter(i=>(r===2||Number(bank[i][5])===r)&&(m<6||(m===6?db.wrong:db.book).includes(i)))
let topic=id?$('topic').value:pref[3],series=id?$('series').value:pref[4]
options('topic','All categories',pool.map(i=>bank[i][4]),topic)
if(!d&&$('topic').selectedIndex)pool=pool.filter(i=>bank[i][4]===$('topic').value)
options('series','All titles',pool.map(i=>bank[i][0]),series)
if(!d&&$('series').selectedIndex)pool=pool.filter(i=>bank[i][0]===$('series').value)
for(let x of ['series','topic','len'])$(x).disabled=d
pref=[m,r,$('len').selectedIndex,$('topic').value,$('series').value];queue=pool;amount=Math.min(pool.length,d?10:Number($('len').value)||pool.length)
if(m===5)amount-=amount%2
$('rule').textContent=rules[m];$('pool').textContent=amount?amount+' this round · '+pool.length+' available':m===5?'Choose at least two questions.':'No matching questions yet. Try another setting.'
$('adult').textContent=r?'Adults only. Includes sexual themes and coercion. ':'';$('start').disabled=!amount}
function deal(pool,n,seed){
function mix(a){for(let i=a.length-1;i>0;i--){seed=Math.imul(seed,1664525)+1013904223>>>0;let j=Math.floor(seed/4294967296*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let groups={},out=[]
for(let i of mix(pool.slice()))(groups[bank[i][4]]??=[]).push(i)
while(out.length<n){let cats=mix(Object.keys(groups));if(groups.Story&&cats.length>2&&groups.Story.length>1)cats.splice(3,0,'Story');for(let c of cats){let a=groups[c],i=a.findIndex(x=>!out.slice(-5).some(y=>bank[y][0]===bank[x][0]));out.push(a.splice(Math.max(0,i),1)[0]);if(!a.length)delete groups[c];if(out.length===n)break}}
return out}
function start(){if(!amount)return;let m=pref[0];session={m,q:deal(queue,amount,m===4?Math.floor(Date.now()/86400000):Math.random()*4294967296),i:0,score:[0,0],log:[],streak:0};ask()}
function ask(){let s=session,i=s.q[s.i],x=bank[i];s.lock=false
show('<div class=row><b>'+modes[s.m]+' · '+(s.i+1)+' / '+s.q.length+'</b><b id=time>'+(s.m===5?'Player '+(1+s.i%2):s.m===1?'Lives '+(3-s.i+s.score[0]):'')+'</b></div><progress value="'+s.i+'" max="'+s.q.length+'"></progress><article><div class=type>'+x[4]+(x[5]?' · 18+':'')+'</div><div class=case>'+(x[7]!=null?portrait(x[7]):esc(x[0]))+'</div><h2 id=stmt>'+esc(x[1])+'</h2><div id=answer aria-live=polite><div id=ans class=row><button class=yes onclick="vote(true)">✓ Fact</button><button class=no onclick="vote(false)">× Fiction</button></div></div></article><div class=row><button class=alt id=star onclick="star()"></button><button class=alt onclick="finish()">Finish round</button></div><footer>F for Fact · X for Fiction · Enter to continue</footer>')
star(false)
if(s.m===3){deadline=Date.now()+8000;function tick(){let t=deadline-Date.now();$('time').textContent=Math.max(0,Math.ceil(t/1000))+'s';if(t<=0)vote(null)}tick();timer=setInterval(tick,100)}}
function mark(key,i,yes){db[key]=db[key].filter(j=>j!==i);if(yes)db[key].push(i)}
function star(change=true){let i=session.q[session.i];if(change){mark('book',i,!db.book.includes(i));save()}$('star').textContent=db.book.includes(i)?'★ Saved':'☆ Bookmark'}
function link(x){return '<a target=_blank rel="noopener noreferrer" href="'+x[6]+'">'+(x[7]!=null?'OkiVerse portrait library':new URL(x[6]).hostname.replace('www.',''))+' ↗</a>'}
function vote(v){let s=session;if(!s||s.lock)return;s.lock=true;clearInterval(timer);if(s.m===3){if(Date.now()>=deadline)v=null;$('time').textContent=''}
let i=s.q[s.i],x=bank[i],ok=v===x[2],p=s.m===5?s.i%2:0
s.log.push([i,ok]);s.score[p]+=+ok;s.streak=ok?s.streak+1:0
if(s.m!==5){db.total++;db.right+=+ok;db.best=Math.max(db.best,s.streak);let cat=db.by[x[4]]??=[0,0];cat[0]+=+ok;cat[1]++;mark('wrong',i,!ok);save()}
s.over=s.i+1===s.q.length||s.m===1&&s.log.length-s.score[0]>=3||s.m===2&&!ok
$('answer').innerHTML='<div class="stamp '+(ok?'right':'')+'">'+(v===null?'TIME UP':ok?'CORRECT':'MISSED')+' · '+(x[2]?'FACT':'FICTION')+'</div><p id=why>'+esc(x[3])+'</p><p>'+link(x)+'</p><button class=go onclick="next()">'+(s.over?'Results':s.m===5?'Pass to Player '+(2-p):'Next →')+'</button>'
$('answer').scrollIntoView({block:'nearest'})}
function next(){if(!session?.lock)return;if(session.over)return finish();session.i++;ask()}
function finish(){let s=session;if(!s)return;session=null;let n=s.log.length,r=s.score[0],bad=s.log.filter(x=>!x[1]),pct=Math.round(100*r/(n||1))
show('<article><b>'+modes[s.m]+' · '+n+' answered</b><h2>'+(s.m===5?'Player 1 · '+r+' vs '+s.score[1]+' · Player 2':r+' / '+n)+'</h2><p>'+(s.m===5?'Shared games don’t affect your solo record.':!n?'No answers yet':pct+'% · '+(pct===100?'Are you the author?':pct>=85?'Unpaid manhwa historian':pct>=65?'Dedicated reader':pct>=45?'Professional guesser':'Here for the pictures'))+'</p><button class=go onclick="home()">New round</button>'+bad.map(([i])=>{let x=bank[i];return '<div class=entry><b>'+esc(x[0])+' · '+(x[2]?'Fact':'Fiction')+'</b><p>'+esc(x[1])+'</p>'+esc(x[3])+' '+link(x)+'</div>'}).join('')+'</article>')}
function stats(){if(!leave())return;show('<article><h2>Solo record</h2><p>'+db.right+' correct in '+db.total+' answers · Best streak '+db.best+'</p>'+Object.entries(db.by).map(([k,v])=>'<p>'+k+' · '+v.join(' / ')+'</p>').join('')+'<p>'+db.wrong.length+' to revisit · '+db.book.length+' saved</p><button onclick="home()">Back</button></article>')}
document.addEventListener('keydown',e=>{if(!session||e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;let k=e.key.toLowerCase();if(k==='enter'&&session.lock&&document.activeElement===document.body){e.preventDefault();next()}else if(k==='f'||k==='x')vote(k==='f')})
home()
