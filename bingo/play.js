const $=id=>document.getElementById(id),range=n=>Array.from({length:n},(_,i)=>i),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const modes=['Personal','Caller','Daily card','Bot race','Pass & play','Visual quiz','Custom text'],tips=['Mark the ones you’ve read, recognised or spotted. Tap again to undo.','Draw a call, then find it on your card. Some calls belong to other cards.','Same personal card for everyone today in this collection. Resets at midnight UTC.','You and the computer share a caller. Mark before you draw again. Both can win on the same call.','Two different cards on one device. Each player marks the same call in turn.','Match each name to its picture. Mark missed calls later if you remember them.','Write one square per line. Mark your own card or download it for friends.'],goals=['Any line','Two lines','Four corners','X pattern','Outer frame','Blackout'],themes=['Cherry soda','Mint tea','Lilac club'],stamps=['♥','✓','★','✿','×'],keys=Object.keys(people),art={}
let db={wins:0,saves:{},theme:0,stamp:0},g,opts=[0,0,2,0],temp='',free=true
try{db=JSON.parse(localStorage.bingo36)||db}catch{}
function save(){try{localStorage.bingo36=JSON.stringify(db)}catch{$('notice').textContent='Storage unavailable. Download before leaving.'}}
function display(html){$('app').innerHTML=html;$('notice').textContent='';scrollTo(0,0)}
function theme(){document.body.className=['','mint','lilac'][db.theme]}
function select(id,label,list,i){return '<label>'+label+'<select id="'+id+'" onchange="configure()">'+list.map((s,j)=>'<option '+(i===j?'selected':'')+'>'+s+'</option>').join('')+'</select></label>'}
async function src(c,i){if(c===1)return 'data:image/webp;base64,'+portraits[keys[i]]
let k=Math.floor(i/24);art[k]??=import('../higher/art'+k+'.js');return 'data:image/webp;base64,'+(await art[k]).default[i%24]}
function pictures(c){document.querySelectorAll('img[data-id]').forEach(async el=>{try{el.src=await src(c,+el.dataset.id)}catch{el.alt='Reload to see art'}})}
const image=i=>'<img alt="" data-id="'+i+'">'
function home(){g=null;theme();display('<header><small>✦ OkiVerse Social Club ✦</small><h1>'+[...'BINGO!'].map(x=>'<i>'+x+'</i>').join('')+'</h1><h2>The BL Edition</h2></header><form onsubmit="start();return false">'+select('collection','Collection',sets,opts[0])+select('mode','Game',modes,opts[1])+select('size','Card size',['3 × 3','4 × 4','5 × 5'],opts[2])+select('goal','Win with',goals,opts[3])+select('styleChoice','Paper',themes,db.theme)+select('stamp','Stamp',stamps,db.stamp)+'<label class=full id=freeLabel><input type=checkbox id=free '+(free?'checked':'')+'> Free centre</label><textarea class=full id=custom placeholder="One prompt per line, up to 60 characters each">'+esc(temp)+'</textarea><div class=full><div id=preview></div><p id=help></p><button class=go id=deal>Deal my card →</button></div></form><small>'+db.wins+' bingos · Saved on this device</small><div class=row>'+Object.entries(db.saves).reverse().map(([id,x])=>'<button class=plain onclick="resume('+id+')">'+title(x)+' · '+modes[x.m]+' · '+x.n+'×'+x.n+'</button>').join('')+'</div>');configure()}
function configure(){let c=$('collection').selectedIndex,m=$('mode').selectedIndex
if(m===5&&c>1){c=0;$('collection').selectedIndex=0}
$('collection').disabled=m===6;Array.from($('collection').options).forEach((o,i)=>o.disabled=m===5&&i>1)
db.theme=$('styleChoice').selectedIndex;db.stamp=$('stamp').selectedIndex;theme()
$('custom').hidden=m!==6;$('size').disabled=$('goal').disabled=m===2;$('freeLabel').hidden=m===2||$('size').selectedIndex===1
$('help').textContent=tips[m]+(m===2?' 5 × 5 · Any line · Free centre.':'')
$('preview').innerHTML=m===6?'':(c===0?[42,285,89]:c===1?[20,13,3]:[0,1,2]).map(i=>'<div>'+(c<2?image(i):esc(pools[c][i]))+'</div>').join('');pictures(c)}
function shuffle(list,seed){let a=list.slice();for(let i=a.length-1;i;i--){seed=Math.imul(seed,1664525)+1013904223>>>0;let j=Math.floor(seed/4294967296*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function start(){opts=['collection','mode','size','goal'].map(id=>$(id).selectedIndex);free=$('free').checked;temp=$('custom').value;let [c,m,s,w]=opts,n=s+3,f=free&&n%2===1,seed=Math.random()*4294967296>>>0
if(m===2){n=5;w=0;f=true;seed=Math.floor(Date.now()/86400000)*101+c}
let custom=m===6?[...new Set(temp.split('\n').map(x=>x.trim()).filter(Boolean))]:null
if(custom&&(custom.length<n*n-Number(f)||custom.length>200||custom.some(x=>x.length>60))){$('help').textContent='Enter '+(n*n-Number(f))+'–200 unique lines of up to 60 characters.';return}
if(m===2){let old=Object.values(db.saves).find(x=>x.m===2&&x.seed===seed);if(old)return resume(old.id)}
create(c,m,n,w,f,seed,custom)}
function create(c,m,n,w,f,seed,custom=null){let list=shuffle(range((custom||pools[c]).length),seed),deck=list.slice(0,n*n+Math.ceil(n*n*.4)),cards=[0,1].map(i=>{let a=shuffle(deck,seed^(i?192725:875227)).slice(0,n*n-Number(f));if(f)a.splice(Math.floor(n*n/2),0,-1);return a})
g={id:Date.now(),c,m,n,w,f,seed,custom,cards,deck:shuffle(deck,seed^67551),marks:[[-1],[-1]],p:0,count:0,done:'',auto:false,veil:m===4}
render()}
function keep(){db.saves[g.id]=g;let ids=Object.keys(db.saves);while(ids.length>12)delete db.saves[ids.shift()];save()}
function resume(id){g=db.saves[id];if(g.m===4&&!g.done)g.veil=true;render()}
function lines(n){let a=range(n);return [...a.map(y=>a.map(x=>y*n+x)),...a.map(x=>a.map(y=>y*n+x)),a.map(i=>i*n+i),a.map(i=>i*n+n-1-i)]}
function won(p){let {n,w,cards,marks}=g,l=lines(n),all=range(n*n),has=i=>marks[p].includes(cards[p][i]),ok=l.filter(line=>line.every(has));if(w<2)return ok.length>w?ok.flat():[]
let a=[[],[],[0,n-1,n*n-n,n*n-1],l.slice(-2).flat(),all.filter(i=>i<n||i>=n*n-n||i%n===0||i%n===n-1),all][w];return a.every(has)?a:[]}
const title=x=>x.custom?'Custom Bingo':sets[x.c]+' Bingo',nameOf=i=>i===-1?'FREE':(g.custom||pools[g.c])[i],called=()=>g.deck.slice(0,g.count),manual=()=>[0,2,6].includes(g.m),visual=()=>!g.custom&&g.c<2
function toggle(i){if((g.done&&!manual())||i===-1)return
let a=g.marks[g.p];if(!manual()&&!called().includes(i)){$('status').textContent='That one hasn’t been called yet.';return}
if(a.includes(i))a.splice(a.indexOf(i),1);else a.push(i)
if(manual()&&g.done&&!won(0).length){g.done='';keep();return render()}
if(!g.done&&![3,4].includes(g.m))judge()
keep();paint()}
function judge(){let a=won(0).length,b=[3,4].includes(g.m)&&won(1).length
if(a||b){g.done=a&&b?'Double bingo! A tie.':b?g.m===3?'The bot wins!':'Player 2 wins!':g.m===4?'Player 1 wins!':'BINGO!';if((a||g.m===4)&&!g.recorded){db.wins++;g.recorded=true}}}
function next(){if(g.done)return
if(g.m===4&&g.count){g.veil=true;if(!g.p){g.p=1;return render()}judge();g.p=0;if(g.done){g.veil=false;return render()}}
if(g.m===3&&g.count){judge();if(g.done)return render()}
if(g.m===4&&g.count===g.deck.length)g.veil=true; if(g.count<g.deck.length){let i=g.deck[g.count++];if(g.m===3&&g.cards[1].includes(i))g.marks[1].push(i);if(g.auto&&g.cards[0].includes(i))g.marks[0].push(i);if(g.auto)judge()}
render()}
function paint(){let {p,m,cards,marks,done}=g,win=won(p)
$('status').textContent=done||marks[p].filter(x=>x!==-1).length+' marked · '+goals[g.w]+(m===3?' · Bot '+(marks[1].length-1):'')
$('board').querySelectorAll('button').forEach((el,j)=>{let on=marks[p].includes(cards[p][j]);el.className=(on?'marked':'')+(win.includes(j)?' win':'');el.setAttribute('aria-pressed',on)})
if(done&&!$('finish'))render()}
function render(){keep();let {m,n,p,c,count,deck,cards,done}=g
if(g.veil){display('<header><small>Private card</small><h2>Pass to Player '+(p+1)+'</h2><button class=go onclick="g.veil=false;render()">Reveal card</button></header>');return}
let call=count?esc(nameOf(deck[count-1])):'Ready for the first call?',last=count===deck.length
display('<h2>'+title(g)+'</h2><small>'+modes[m]+' · '+(m===4?'Player '+(p+1):n+' × '+n)+'</small>'+
(done?'<header id=finish><h2>'+done+'</h2>'+(manual()?'<p>Keep marking or tap a stamp to undo.</p>':'')+'<button onclick="home()">Play another</button></header>':manual()?'<p>'+tips[m]+'</p>':'<div class=caller><div id=call>'+call+'</div><div class=row><small>'+count+' / '+deck.length+'</small>'+(last&&![3,4].includes(m)?'All called': '<button class=go onclick="next()">'+(m===4&&count?'End turn':m===3&&count?'Check & draw':'Draw next')+'</button>')+(m===1?'<button class=plain onclick="g.auto=!g.auto;keep();render()">Auto '+(g.auto?'on':'off')+'</button>':'')+'</div></div>')+
'<div id=status role=status></div><div id=board style="--n:'+n+'">'+cards[p].map(i=>'<button data-stamp="'+stamps[db.stamp]+'" onclick="toggle('+i+')">'+(i!==-1&&visual()?image(i):'')+(i!==-1&&m===5&&!done?'':esc(nameOf(i)))+'</button>').join('')+'</div>'+
(!manual()?'<details><summary>Caller history</summary>'+called().reverse().map(i=>esc(nameOf(i))).join(' · ')+'</details>':'')+
'<div class=row><button class=plain onclick="downloadCard(false)">Save PNG</button><button class=plain onclick="downloadCard(true)">Blank PNG</button>'+(g.custom?'':'<button class=plain onclick="share()">Share challenge</button>')+(done&&m===4?'<button onclick="g.p=1-g.p;render()">Other card</button>':'')+'</div><input hidden readonly id=link><p><small>OkiVerse ♡ · Last 12 cards saved locally</small></p>')
pictures(c);paint()}
function share(){let {c,m,n,w,f,seed}=g;let x=$('link');x.hidden=false;x.value=location.href.split('#')[0]+'#'+[c,m,n,w,+f,seed].join('-');x.select();$('notice').textContent='Share this link for the same fresh card and draw order.';navigator.clipboard?.writeText(x.value).catch(()=>{})}
async function downloadCard(blank){
let {p,n,c,cards,marks}=g,card=cards[p],canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),style=getComputedStyle(document.body),color=k=>style.getPropertyValue('--'+k)
canvas.width=n*256+32;canvas.height=n*296+160
function rect(x,y,w,h,col){ctx.fillStyle=color(col);ctx.fillRect(x,y,w,h)}
function text(s,x,y,size,col,max=220){ctx.fillStyle=color(col);ctx.font='bold '+size+'px sans-serif';ctx.textAlign='center';ctx.fillText(s,x,y,max)}
rect(0,0,canvas.width,canvas.height,'ink');text(title(g),canvas.width/2,69,48,'paper',canvas.width-40)
try{await Promise.all(card.map(async(i,j)=>{let x=16+j%n*256,y=102+Math.floor(j/n)*296,on=!blank&&marks[p].includes(i),pic=i!==-1&&visual(),s=nameOf(i)
rect(x,y,248,288,on?'accent':'paper')
if(pic){let im=new Image();im.src=await src(c,i);await im.decode();let scale=Math.min(1,228/im.width,188/im.height),w=im.width*scale,h=im.height*scale;ctx.drawImage(im,x+(248-w)/2,y+8+(188-h)/2,w,h)}
let words=s.split(' '),rows=[''];ctx.font='bold '+(pic?19:25)+'px sans-serif'
for(let word of words){let label=(rows.at(-1)+' '+word).trim();if(rows.at(-1)&&ctx.measureText(label).width>222)rows.push(word);else rows[rows.length-1]=label}
let step=pic?Math.min(22,84/rows.length):Math.min(31,230/rows.length)
rows.forEach((r,k)=>text(r,x+124,y+(pic?246:151)+(k-(rows.length-1)/2)*step,Math.min(step-1,pic?19:25),'ink'))
if(on||i===-1){rect(x+194,y,54,54,'hot');text(stamps[db.stamp],x+221,y+39,34,'paper')}
}));text('OkiVerse  /  BINGO! The BL Edition  •  '+goals[g.w],canvas.width/2,canvas.height-23,21,'paper',canvas.width-20)
let a=document.createElement('a');a.download='OkiVerse-'+title(g)+'.png';a.href=canvas.toDataURL();a.click()}catch{$('notice').textContent='Could not load all the artwork. Please retry.'}}
theme()
let match=location.hash.match(/^#(\d+)-(\d)-(\d)-(\d)-([01])-(\d{1,10})$/)
if(match&&+match[1]<14&&+match[2]<6&&+match[3]>=3&&+match[3]<=5&&+match[4]<6&&(+match[2]!==5||+match[1]<2))create(...match.slice(1).map(Number))
else home()
