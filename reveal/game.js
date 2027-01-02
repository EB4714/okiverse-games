'use strict'
const $=id=>document.getElementById(id),app=$('app'),box=$('modal'),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),range=n=>Array.from({length:n},(_,i)=>i)
const collections=['Manhwa covers','Characters','Panels','Mixed'],styles=['Shuffle','Mosaic','Extreme zoom','Blur','Pixelation','Spotlight','Scratch card','Silhouette','Blinds','Peepholes','Paintbrush','Frosted glass','Spiral'],themes=['Tokyo arcade','Mint soda','Sakura pop','Midnight console'],modes=['Classic','Endless','Survival','Sudden death','Daily 10','Time attack','One glimpse','Speed reveal','Practice','Two players','Completionist'],desc=['Choose a set length. Build a streak for bonus points.','Play until you cash out.','Three wrong answers and you’re out.','One mistake ends the run.','Same ten mixed images for everyone today. One score per day, then play for practice.','60 seconds of guessing. The clock stops between images.','One peek per image. No extra reveals.','Reveals get faster each round.','Take your time. No points or records.','Pass the device after each turn. Highest score wins.','One round per image. Resume your run on this device.'],levels=['Beginner','Easy','Normal','Hard','Expert','Nightmare','Seek Help'],medals=['','Bronze','Silver','Gold','Diamond','Legendary']
const sets=[covers.map((title,i)=>({title,i,k:0})),Object.keys(people).filter(i=>portraits[i]).map(i=>({title:people[i][1],name:people[i][0],i,k:1})),panels.map((title,i)=>({title,i,k:2}))]
sets.push(sets.flat());const all=sets[3],key=o=>o.k+'-'+o.i,byId=Object.fromEntries(all.map(o=>[key(o),o])),packs={}
async function src(o,preview=false){
 if(!preview && o.k===2)return 'panels/'+o.i+'.webp'
 if(!preview && o.k===0 && ![74,253,283].includes(o.i))return 'covers/'+o.i+'.webp'
 if(o.k===1)return 'data:image/webp;base64,'+portraits[o.i]
 let size=o.k?92:24,url=(o.k?'./':'../higher/')+'art'+Math.floor(o.i/size)+'.js'
 packs[url]??=import(url)
 return 'data:image/webp;base64,'+(await packs[url]).default[o.i%size]
}
let db={theme:0,set:3,mode:0,style:0,diff:2,manual:0,seconds:18,length:10,stats:[0,0,0],album:{},best:{},fav:[],miss:[]}
try{Object.assign(db,JSON.parse(localStorage.uncover41||'{}'))}catch{}
function save(){try{localStorage.uncover41=JSON.stringify(db)}catch{}}
let random=Math.random
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function select(id,label,options,values=false){return '<label>'+label+'<select id="'+id+'" onchange="update(this)">'+options.map((s,i)=>'<option value="'+(values?s:i)+'" '+(db[id]===(values?s:i)?'selected':'')+'>'+s+'</option>').join('')+'</select></label>'}
function update(e){db[e.id]=+e.value;save();if(['mode','theme'].includes(e.id))home()}
function choose(i){db.set=i;save();home()}
let run,round,raf,seq=0,scoreFrame,shown=0
function stop(){cancelAnimationFrame(raf);cancelAnimationFrame(scoreFrame);seq++}
function home(){
 stop();run=round=null;box.close();document.body.dataset.t=db.theme
 let daily=db.mode===4
 app.innerHTML=`<header><a href="../collection/">◀ OkiVerse / 41</a><button onclick="album()">★ My gallery · ${Object.keys(db.album).length}</button></header>
 <section><div><img id="hero" src="cover.svg" alt="The Slowly Revealing Cover"><article><small>01 ・ SELECT ARTWORK</small><h2>What’s the series?</h2><p>Pick the title before the picture gives it away. The earlier you guess, the more you score.</p>
 <div class="grid">${collections.map((x,i)=>`<button ${daily?'disabled':''} class="${i===(daily?3:db.set)?'active':''}" onclick="choose(${i})">${x}<span>${sets[i].length} images</span></button>`).join('')}</div></article></div>
 <article><small>02 ・ GAME SETTINGS</small><h1>Ready to play?</h1>${select('mode','Mode',modes)}<p>${desc[db.mode]}</p>
 ${daily?'<p>Mixed · Normal · Mosaic · Automatic</p>':`<div class="grid">${select('style','Reveal',styles)}${select('diff','Difficulty',levels)}
 ${[5,6,7].includes(db.mode)?'':select('manual','Controls',['Automatic','Manual'])}
 ${[0,6,7,9].includes(db.mode)?select('length','Rounds',[6,10,16,20,30,50],true):''}
 ${[5,6,7].includes(db.mode)?'':select('seconds','Auto seconds',[8,12,18,25,40],true)}</div>`}
 ${select('theme','Arcade theme',themes)}
 <button class="go" onclick="start()">▶ Start game</button>
 ${db.resume?'<button onclick="start(true)">Resume completionist · '+db.resume.n+' played</button>':''}
 ${db.miss.length?'<button onclick="start(false,true)">Retry misses · '+db.miss.length+'</button>':''}
 <p>Manual mode waits for you to reveal more. Scratch cards always use touch or mouse.</p></article></section>`
}
function start(resume=false,retry=false){
 if(!resume&&db.mode===10&&db.resume&&!retry&&!confirm('Replace your saved completionist run?'))return
 let day=new Date().toISOString().slice(0,10),m=retry?8:db.mode,daily=m===4,seed=+day.replaceAll('-','')
 random=daily?()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296):Math.random
 let set=daily?3:db.set,deck=shuffle(retry?db.miss:sets[set].map(key))
 run=resume?structuredClone(db.resume):{m,set,deck,day,n:0,d:daily?2:db.diff,style:daily?1:db.style,manual:![4,5,7].includes(m)&&db.manual,seconds:daily?18:db.seconds,limit:retry||m===10?deck.length:[0,6,7,9].includes(m)?db.length:daily?10:0,lives:3,left:60,scores:[0,0],streak:[0,0],right:0,wrong:[],practice:m===8||daily&&db.day===day}
 next()
}
function saveRun(){if(run.m===10){db.resume=run.n>=run.limit?null:structuredClone(run);save()}}
const norm=x=>x.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'')
function choices(o,d){
 let opts=new Map()
 for(let t of sets[o.k])if(norm(t.title)!==norm(o.title))opts.set(norm(t.title),t.title)
 return shuffle([o.title,...shuffle(opts.values()).slice(0,[2,3,4,5,7,9,11][d])])
}
async function next(){
 stop();let ticket=seq;round=null
 let r=run;if((r.limit&&r.n>=r.limit)||r.lives<=0||r.left<=0)return result()
 if(!r.deck.length)r.deck=shuffle(sets[r.set].map(key))
 let o=byId[r.deck.at(-1)],img=new Image()
 app.innerHTML='<article>Loading artwork…</article>';scrollTo(0,0)
 try{try{img.src=await src(o);await img.decode()}catch{img.src=await src(o,true);await img.decode()}}catch{if(ticket===seq)app.innerHTML='<article>Couldn’t load the artwork. <button onclick="location.reload()">Reload</button> <button onclick="home()">Menu</button></article>';return}
 if(ticket!==seq)return
 let turn=r.m===9?r.n%2:0,style=r.style||1+Math.floor(random()*12)
 if([6,7].includes(r.m)&&style===6)style=1
 let p=[.35,.25,.15,.1,.05,.02,.01][r.d]
 let q=round={o,img,style,p,turn,opts:choices(o,r.d),cost:0,done:false,hints:0,manual:r.manual||style===6||r.m===6,duration:r.m===7?Math.max(3,12-r.n*.65):r.seconds,order:shuffle(range(100)),brush:new Set(),last:performance.now()}
 shown=r.scores[turn]
 app.innerHTML=`<header id="hud"><button onclick="leave()">✕ End</button><span>${r.m===9?'P'+(turn+1)+' · ':''}${r.n+1}${r.limit?' / '+r.limit:''} <span id="life"></span></span><output id="score">${String(shown).padStart(6,'0')}</output><button onclick="pause()">Ⅱ</button></header>
 <section id="play"><div id="frame"><div id="mat"><canvas id="art" aria-label="Partially revealed artwork"></canvas></div></div><article>
 <div class="row"><small>${collections[o.k]} / ${styles[style]}</small><b id="value"></b></div>
 <p id="status">${style===6?'Scratch the picture to uncover it.':r.m===6?'One glimpse. Make it count.':'Which series is this?'}</p>
 <div id="meter"><div></div></div>
 <div id="answers">${q.opts.map((t,i)=>`<button onclick="answer(${i})">${esc(t)}</button>`).join('')}</div>
 <div class="row" id="extras">${r.m===6?'':`<button onclick="more()">+10% reveal</button>`}<button id="letter" onclick="hint(0)">Initial −50</button><button id="cut" onclick="hint(1)">Cut one −100</button><button onclick="answer(-1)">Pass</button></div>
 <div id="after"></div></article></section>`
 // Size the frame independently of the bitmap. Keep detail for high-DPI screens.
 let canvas=$('art'),scale=Math.min(1,1200/img.width,1500/img.height)
 canvas.style.setProperty('--ratio',img.width/img.height)
 canvas.style.setProperty('--ideal',Math.min(img.width*1.15,520,570*img.width/img.height)+'px')
 canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale)
 // Downsample once before animating the masks.
 const surface=document.createElement('canvas')
 surface.width=canvas.width;surface.height=canvas.height
 const ctx=surface.getContext('2d')
 ctx.imageSmoothingQuality='high'
 ctx.drawImage(img,0,0,surface.width,surface.height)
 q.img=surface
 q.c=canvas.getContext('2d');q.temp=document.createElement('canvas')
 q.order.slice(0,Math.round(p*100)).forEach(i=>q.brush.add(i))
 function scratch(e){if(style!==6||q.done||!e.buttons&&e.type!=='pointerdown')return
 let a=canvas.getBoundingClientRect(),x=Math.floor(10*(e.clientX-a.left)/a.width),y=Math.floor(10*(e.clientY-a.top)/a.height)
 if(x>=0&&x<10&&y>=0&&y<10){q.brush.add(y*10+x);q.p=q.brush.size/100;paint()}}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);scratch(e)};canvas.onpointermove=scratch
 if(r.practice){$('letter').textContent='Initial';$('cut').textContent='Cut one'}
 
 q.last=performance.now();paint();tick()
}
function paint(){
 const q=round,{img,c,style:s,p,temp}=q,w=c.canvas.width,h=c.canvas.height
 c.save();c.fillStyle='#201740';c.fillRect(0,0,w,h)
 const show=()=>c.drawImage(img,0,0,w,h)
 if(q.done||p>=1){show();c.restore();return}
 let count=Math.round(p*100)
 if(s===2){let f=.09+.91*p;c.drawImage(img,img.width*(1-f)*.5,img.height*(1-f)*.36,img.width*f,img.height*f,0,0,w,h)}
 else if(s===3){c.filter='blur('+Math.min(w,h)*.09*(1-p)**3+'px)';show()}
 else if(s===4||s===11){
 temp.width=Math.max(3,Math.round(w/(1+Math.min(w,h)*.2*(1-p)**5)));temp.height=Math.ceil(temp.width*h/w)
 temp.getContext('2d').drawImage(img,0,0,temp.width,temp.height)
 c.imageSmoothingEnabled=s===11;c.drawImage(temp,0,0,w,h)
 if(s===11){c.fillStyle='rgba(220,245,255,'+(.58*(1-p))+')';c.fillRect(0,0,w,h);for(let i=0;i<70;i++)c.fillRect(w*(i*.618%1),h*(i*.73%1),2,h*.11)}
 }else if(s===7){c.filter='grayscale('+(1-p)+') contrast('+(1+18*(1-p)**4)+') brightness('+(.22+.78*p)+')';show()}
 else if(s===5||s===9||s===10){
 c.beginPath()
 if(s===5){let radius=Math.hypot(w,h)*(.06+.55*p);c.arc(w*(.5+.25*Math.sin(14*p)*(1-p)),h*(.5+.3*Math.cos(10*p)*(1-p)),radius,0,7)}
 if(s===9)for(let i of q.order.slice(0,12)){let x=(i%10+.5)*w/10,y=(Math.floor(i/10)+.5)*h/10;c.moveTo(x,y);c.arc(x,y,Math.min(w,h)*(.02+p*.34),0,7)}
 if(s===10)for(let i=0;i<7;i++){let x=i%2?w:0,y=h*(i+.5)/7;c.moveTo(x,y-h*.08);for(let j=0;j<=18;j++)c.lineTo(x+(i%2?-1:1)*w*(p+.025*Math.sin(i*87+j*92)),y+h*(j/18-.5)*.16);c.lineTo(x,y+h*.08);c.closePath()}
 c.clip();show()
 }else if(s===8){c.beginPath();for(let i=0;i<12;i++)c.rect(0,i*h/12,w,h*p/12);c.clip();show()}
 else{
 if(s===12&&!q.spiral){q.spiral=[];let x=4,y=4,dir=0,n=1;while(q.spiral.length<100){for(let j=0;j<2;j++){for(let k=0;k<n;k++){if(x>=0&&y>=0&&x<10&&y<10)q.spiral.push(y*10+x);x+=[1,0,-1,0][dir];y+=[0,1,0,-1][dir]}dir=(dir+1)%4}n++}}
 show();let visible=s===6?q.brush:new Set((s===12?q.spiral:q.order).slice(0,count))
 for(let i=0;i<100;i++)if(!visible.has(i)){
 let x=i%10*w/10,y=Math.floor(i/10)*h/10
 c.fillStyle='#171131';c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w/10)+1,Math.ceil(h/10)+1)
 c.fillStyle=['#4d35ac','#5e42c6','#7857e0','#493392'][(i*7+Math.floor(i/10)*3)%4];c.fillRect(x+1,y+1,w/10-2,h/10-2)
 c.fillStyle='#ffffff30';c.fillRect(x+2,y+2,w/10-4,2)}
 }
 c.restore()
}
function value(){return run.practice?0:Math.max(0,Math.round(1000*(1-round.p))-round.cost)}
function tick(){
 let q=round;if(!q||q.done||box.open)return
 let now=performance.now(),dt=(now-q.last)/1000;q.last=now
 if(!q.manual&&q.p<1){q.p=Math.min(1,q.p+dt/q.duration);if(q.p>=1||!q.drawn||now-q.drawn>=32){paint();q.drawn=now}}
 let r=run
 if(r.m===5){r.left=Math.max(0,r.left-dt);if(!r.left)return answer(-1)}
 $('life').textContent=r.m===5?' · '+Math.ceil(r.left)+'s':r.m===2?'♥'.repeat(r.lives):' · ×'+r.streak[q.turn]
 $('value').textContent=r.practice?'Practice':value()+' pts'
 $('meter').firstChild.style.width=q.p*100+'%'
 raf=requestAnimationFrame(tick)
}
function more(){
 let q=round;q.p=Math.min(1,q.p+.1)
 if(q.style===6){q.order.filter(i=>!q.brush.has(i)).slice(0,10).forEach(i=>q.brush.add(i));q.p=q.brush.size/100}
 paint()
}
function hint(cut){
 let q=round;q.hints++;q.cost+=cut?100:50;$(cut?'cut':'letter').disabled=true
 if(cut){let i=shuffle(range(q.opts.length).filter(i=>q.opts[i]!==q.o.title))[0];$('answers').children[i].disabled=true}
 else $('status').textContent='Starts with “'+q.o.title[0]+'” · '+q.o.title.length+' characters'
}
function counter(to){
 let from=shown,start=performance.now(),speed=matchMedia('(prefers-reduced-motion:reduce)').matches?1:480
 function step(t){shown=Math.round(from+(to-from)*Math.min(1,(t-start)/speed));$('score').textContent=String(shown).padStart(6,'0');if(shown!==to)scoreFrame=requestAnimationFrame(step)}
 scoreFrame=requestAnimationFrame(step)
}
function answer(i){
 let q=round,r=run;if(!q||q.done||box.open)return
 q.done=true;cancelAnimationFrame(raf);paint()
 let ok=q.opts[i]===q.o.title,k=key(q.o),t=q.turn,points=0
 r.n++;r.deck.pop()
 if(ok){
 r.right++;r.streak[t]++
 points=run.practice?0:value()+Math.min(250,(r.streak[t]-1)*25);r.scores[t]+=points
 db.miss=db.miss.filter(x=>x!==k)
 
 if(!r.practice){let v=db.album[k]??={count:0,rank:0};v.count++;v.rank=Math.max(v.rank,v.count>=3?2:1,q.hints?0:q.p<.03?5:q.p<.1?4:3)}
 }else{
 r.streak[t]=0;if(r.m===2||r.m===3)r.lives=r.m===3?0:r.lives-1
 r.wrong.push(k);if(!db.miss.includes(k))db.miss.push(k)
 }
 if(!r.practice){db.stats[0]++;db.stats[1]+=Number(ok);db.stats[2]=Math.max(db.stats[2],r.streak[t])}
 saveRun();save()
 Array.from($('answers').children).forEach((b,j)=>{b.disabled=true;if(q.opts[j]===q.o.title)b.className='yes';else if(i===j)b.className='no'})
 $('status').textContent=(ok?'Correct! ':i<0?'Passed · ':'It was ')+q.o.title+(q.o.name?' · '+q.o.name:'')
 $('value').textContent=ok?'+'+points:'Miss'
 $('extras').innerHTML='';counter(r.scores[t])
 let last=r.n===r.limit||!r.lives||!r.left
 $('after').innerHTML='<button class="go" onclick="next()">'+(last?'See results':r.m===9?'Pass to player '+(2-t):'Next image →')+'</button>'
}
function pause(){
 if(!round||round.done||box.open)return
 cancelAnimationFrame(raf);$('art').style.visibility='hidden'
 box.innerHTML='<h2>Paused</h2><button onclick="modal.close()">Resume</button> <button onclick="leave()">End game</button>';box.showModal()
}
box.onclose=()=>{if(round&&!round.done&&$('art')){$('art').style.visibility='visible';round.last=performance.now();cancelAnimationFrame(raf);tick()}}
document.onvisibilitychange=()=>{if(document.hidden&&!box.open)pause()}
function leave(){if(run.n)result(true);else home()}
function result(early=false){
 stop();round=null;box.close()
 let r=run,id=[r.m,r.set,r.d,r.limit,r.manual,r.style,r.seconds].join('/'),total=r.scores[0]
 if(!r.practice&&r.m!==9&&(!early||[1,2].includes(r.m))){db.best[id]=Math.max(total,db.best[id]||0);if(r.m===4)db.day=r.day;save()}
 app.innerHTML=`<article><small>${modes[r.m]} · ${collections[r.set]}</small>
 <h1>${r.m===9?'Player 1 · '+total+' / Player 2 · '+r.scores[1]:r.practice?'Practice complete':total.toLocaleString()+' points'}</h1>
 <p>${r.right} / ${r.n} correct · ${Math.round(100*r.right/r.n)}% ${db.best[id]!=null?'· Best '+db.best[id]:''}</p>
 <h2>${r.right===r.n?'You ARE the database.':r.right/r.n>.7?'Professional binge reader':'“I swear I’ve read this.”'}</h2>
 <div id="review">${r.wrong.length?'Missed series': ''}${r.wrong.map(k=>'<p>'+esc(byId[k].title)+'</p>').join('')}</div>
 <button class="go" onclick="home()">Back to arcade</button>${db.miss.length?'<button onclick="start(false,true)">Retry misses</button>':''}</article>`
 scrollTo(0,0)
}
function favourite(k){db.fav=db.fav.includes(k)?db.fav.filter(i=>i!==k):db.fav.concat(k);save();album()}
function album(only=false){
 let a=Object.keys(db.album).reverse().filter(k=>!only||db.fav.includes(k))
 box.innerHTML=`<div class="row"><h2>My gallery</h2><button onclick="box.close()">Close</button></div><p>${db.stats[1]} / ${db.stats[0]} correct · Best streak ${db.stats[2]}</p><p>Earn cards outside practice. Win without hints for Gold, below 10% for Diamond or below 3% for Legendary.</p><button onclick="album(${!only})">${only?'Show all':'♥ Favourites'}</button><p>${a.length} cards</p><div id="shelf"></div>`
 if(!box.open)box.showModal()
 let observer=new IntersectionObserver(entries=>entries.forEach(async e=>{if(e.isIntersecting){let im=e.target;observer.unobserve(im);im.src=await src(byId[im.dataset.id])}}))
 for(let k of a){let o=byId[k],div=document.createElement('div')
 div.innerHTML='<img data-id="'+k+'"><b>'+medals[db.album[k].rank]+'</b><br>'+esc(o.title)+'<br><button onclick="favourite(\''+k+'\')">'+(db.fav.includes(k)?'♥ Saved':'♡ Save')+'</button>';$('shelf').append(div);observer.observe(div.firstChild)}
}
home()
