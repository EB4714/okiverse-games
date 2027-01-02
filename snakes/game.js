const $=id=>document.getElementById(id),rand=n=>Math.floor(Math.random()*n),pick=a=>a[rand(a.length)],colors=['#fa6459','#4cacff','#efb033','#ae86fc','#43c582','#ef86ca'],powers=['Shield','Double roll','Second wind'],themes=[['Jade garden','#fff1cb','#b5d9bc','#164942','#e55848'],['Cherry blossom','#ffebda','#eeb6ba','#63264c','#973e76'],['Moonlight','#edf1ff','#aebfe0','#1e315a','#cf505f'],['Honey café','#fff4d9','#e5bc8a','#583831','#178578']]
let g, busy=false,token=0,fast=false,ids=[],key='oki53-v1',saved
try{saved=JSON.parse(localStorage.getItem(key))}catch{}
function store(v){saved=v;try{localStorage.setItem(key,JSON.stringify(v))}catch{}}
function modal(html){pop.innerHTML='<div style="text-align:right"><button onclick="pop.close()">Close ×</button></div>'+html;pop.showModal()}
function rules(){modal(`<h2>How to play</h2><p>Start off the board. Follow the numbers, climbing ladders and sliding from snake heads to tails. Reach the last square to win. Exact finish makes an overshoot stay put.</p><p>In BL Edition, hearts trigger a story. Bonus moves land safely without triggering more squares. Each power can be used once before a roll. Shield stops the next snake, Double roll adds a second die and Second wind moves you three extra spaces.</p><p>Teams take turns by seat. Both partners must finish. Solo gives you one roll per two squares, rounded up. Computer players roll automatically.</p><p>Tap a square to inspect it. Games save on this device after each completed turn.</p>`)}
function xy(k){let r=Math.floor((k-1)/g.n),c=(k-1)%g.n;return [(r%2?g.n-1-c:c)+.5,g.n-r-.5]}
function generate(n,bl,t){
 g={n,bl,t,N:n*n,links:{},events:[],players:[],turn:0,round:0,log:[]}
 let used=new Set(),lines=[]
 for(let i=0;i<n;i++)for(let j=0;j<400;j++){
 let a=2+rand(g.N-2),b=2+rand(g.N-2),[x,y]=xy(a),[u,v]=xy(b)
 if(used.has(a)||used.has(b)||y<=v||y-v>Math.ceil(n*.48)||Math.abs(x-u)>2||b-a<3)continue
 let dots=Array.from({length:16},(_,k)=>[x+(u-x)*k/15,y+(v-y)*k/15])
 if(lines.some(([p,q])=>dots.some(([r,s])=>(p-r)**2+(q-s)**2<.56)))continue
 lines.push(...dots);used.add(a);used.add(b);if(i%2)[a,b]=[b,a];g.links[a]=b;break
 }
 if(bl)for(let k=2;k<g.N;k++){let [x,y]=xy(k);if(!used.has(k)&&!lines.some(([a,b])=>(a-x)**2+(b-y)**2<.21)&&rand(4)==0)g.events.push(k)}
 if(bl&&!g.events.length)g.events.push(Array.from({length:g.N-2},(_,i)=>i+2).find(k=>!used.has(k)))
}
function board(){
 let [title,a,b,ink,red]=themes[g.t],s='',n=g.n
 for(let k=1;k<=g.N;k++){
 let [x,y]=xy(k),end=k==g.N
 s+=`<rect x="${x-.492}" y="${y-.492}" width=".984" height=".984" rx=".065" fill="${end?'#ffc45c':(x+y)%2?a:b}"/><text x="${x-.42}" y="${y-.22}" font-size=".245" font-weight="bold" fill="${ink}">${k}</text>`
 if(end||g.events.includes(k)||k==1)s+=`<text text-anchor="middle" x="${x}" y="${y+.26}" font-size=".55" fill="${end?ink:red}">${end?'♛':k==1?'➜':'♥'}</text>`
 }
 for(let [k,to] of Object.entries(g.links)){
 let [x,y]=xy(+k),[u,v]=xy(to),d=Math.hypot(u-x,v-y),m=Math.ceil(d/.35)
 s+=`<g transform="translate(${x} ${y}) rotate(${Math.atan2(v-y,u-x)*180/Math.PI})" stroke-linecap="round">`
 if(k<to){
 let path='M0 -.16H'+d+'M0 .16H'+d
 for(let j=1;j<m;j++)path+='M'+j*d/m+' -.16v.32'
 s+=`<path d="${path}" stroke="#542e24" stroke-width=".11"/><path d="${path}" stroke="#d68734" stroke-width=".062"/><path d="${path}" stroke="#ffdf8d" stroke-width=".023" transform="translate(0 -.02)"/>`
 }else{
 let path='M0 0';for(let j=0;j<m/2;j++){let l=d/Math.ceil(m/2);path+=' q'+l/2+' '+(j%2?-.33:.33)+' '+l+' 0'}
 s+=`<path d="${path}" fill="none" stroke="#492330" stroke-width=".225"/><path d="${path}" fill="none" stroke="${red}" stroke-width=".177"/><path d="${path}" fill="none" stroke="#ffe599" stroke-width=".09" stroke-dasharray=".012 .32"/><ellipse rx=".245" ry=".205" fill="${red}" stroke="#492330" stroke-width=".04"/>`
 for(let q of [-.097,.097])s+=`<circle cx="-.08" cy="${q}" r=".065" fill="white"/><circle cx="-.1" cy="${q}" r=".039" fill="#251634"/>`
 }
 s+='</g>'
 }
 art.innerHTML=`<svg viewBox="0 0 ${n} ${n}">${s}</svg>`
 legend.innerHTML='<b>'+title+' &nbsp; ✦ &nbsp; '+n+' × '+n+' &nbsp; ✦ &nbsp; '+(g.bl?'♥ Story squares':'Classic')+'</b>'
 draw()
}
map.onclick=e=>{let r=art.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)*g.n/r.width),y=g.n-1-Math.floor((e.clientY-r.top)*g.n/r.height),k=y*g.n+(y%2?g.n-x:x+1);if(k>0&&k<=g.N&&!busy)modal('<h2>Square '+k+'</h2><p>'+(g.links[k]?(k<g.links[k]?'Climb to ':'Slide to ')+g.links[k]:g.events.includes(k)?'♥ Story event':k==g.N?'Finish':'Safe landing')+'</p>'+g.players.filter(p=>p.pos==k).map(p=>p.name).join(', '))}
function draw(){
 pieces.innerHTML=g.players.map((p,i)=>{
 if(!p.pos)return ''
 let [x,y]=p.at||xy(p.pos),group=g.players.filter(q=>q.pos==p.pos),j=group.indexOf(p),m=group.length
 if(m>1&&!p.at){x+=(j%3-(Math.min(m,3)-1)/2)*.29;y+=m>3?(j<3?-.16:.16):0}
 return `<div class=piece style="--c:${colors[i]};left:${100*x/g.n}%;top:${100*y/g.n}%;width:${(m>1?47:77)/g.n}%;background:${colors[i]} ${g.plain?'':'url('+p.id+'.webp) center/cover'};z-index:${g.turn==i?9:1};font-size:${28/g.n}vmin">${g.plain?i+1:''}</div>`
 }).join('')
}
function select(id,title,opts,index=0){return `<label>${title}<select id="${id}">${opts.map((o,i)=>`<option ${i==index?'selected':''}>${o}</option>`).join('')}</select></label>`}
const idx=id=>$(id).selectedIndex,sizes=[5,6,8,10,12,15,20],types=['Vs computer','Pass & play','Mixed table','Couples • teams','Solo challenge']
function setup(){
 token++;busy=false;stage.className='setup';home.hidden=true
 panel.innerHTML=`<small>✦ BL Edition</small><h1>Snakes <i>&</i> Ladders</h1>
 ${saved?'<button class=cta id=resume>Continue · Roll '+(saved.round+1)+'</button>':''}
 <div class=pair style="margin:16px 0"><button id=classic>Classic</button><button id=story>BL Edition</button></div>
 <div class=pair>${select('kind','Table',types)}<div id=countbox></div></div>
 <div class=pair>${select('size','Board',sizes.map(n=>n+' × '+n),2)}${select('theme','Theme',themes.map(t=>t[0]))}</div>
 <div id=extras>${select('tone','Humour',['SFW','Mature · 18+','Absolutely unhinged · 18+'])}<label><input type=checkbox id=powersOn checked> Character abilities</label></div>
 <div class=line><b>Pick your pieces</b><button id=mix>Shuffle ↻</button></div><div class=strip id=seats></div>
 <details><summary>Table options</summary><label><input type=checkbox id=exact> Exact finish</label><label><input type=checkbox id=plain> Numbered pieces</label><button id=newboard>New layout</button></details>
 <button class=cta id=start>Play →</button>`
 if(saved)$('resume').onclick=()=>{g=structuredClone(saved);play()}
 let bl=true
 function preview(){classic.className=bl?'':'on';story.className=bl?'on':'';extras.hidden=!bl;generate(sizes[idx('size')],bl,idx('theme'));board();if($('qty')&&idx('kind')==4)roster()}
 classic.onclick=()=>{bl=false;preview()};story.onclick=()=>{bl=true;preview()};size.onchange=newboard.onclick=preview;theme.onchange=()=>{g.t=idx('theme');board()}
 kind.onchange=()=>{let t=idx('kind');countbox.innerHTML=select('qty','Players',t==4?[1]:t==3?[4,6]:t==2?[3,4,5,6]:[2,3,4,5,6]);$('qty').onchange=roster;roster()}
 mix.onclick=()=>{ids=[];while(ids.length<6){let c=pick(cast);if(!ids.includes(c))ids.push(c)}if($("qty"))roster();else kind.onchange()}
 start.onclick=()=>{
 let t=idx('kind'),n=+$('qty').value
 if(saved&&!confirm('Replace your saved game?'))return
 Object.assign(g,{type:t,tone:idx('tone'),exact:exact.checked,plain:plain.checked,ability:bl&&powersOn.checked,players:ids.slice(0,n).map(([id,name],i)=>({name,id,pos:0,bot:t==0&&i>0||t==2&&i>=2||t==3&&!!$('bot'+i)?.checked,power:+id%3,team:i%(n/2)}))})
 play()
 }
 preview();mix.click()
}
function roster(){
 let n=+$('qty').value,t=idx('kind')
 seats.innerHTML=(t==2?"<small>First two seats are human</small>":t==3?"<small>Matching hearts are partners</small>":t==4?"<small>Finish in "+Math.ceil(g.N/2)+" rolls</small>":"")+ids.slice(0,n).map(([id,name],i)=>`<div><button onclick="choose(${i})"><img style="--c:${colors[i]}" src="${id}.webp">${t==3?'♥'+(1+i%(n/2))+' ':''}${name}${t==0&&i||t==2&&i>=2?' · CPU':''}</button>${t==3&&i?'<label><input type=checkbox id=bot'+i+'> CPU</label>':''}</div>`).join('')
}
function choose(i){
 modal('<h2>Choose a character</h2><input placeholder="Name or series" id=find><div id=grid></div>')
 $('find').oninput=()=>{grid.innerHTML=cast.filter(c=>c.join(' ').toLowerCase().includes($('find').value.toLowerCase())).map(c=>`<button onclick="swap(${i},${cast.indexOf(c)})"><img loading=lazy src="${c[0]}.webp">${c[1]}<br><small>${powers[c[0]%3]}</small></button>`).join('')}
 $('find').oninput()
}
function swap(i,k){let j=ids.indexOf(cast[k]);if(j>=0)ids[j]=ids[i];ids[i]=cast[k];pop.close();let bots=[...seats.querySelectorAll('input')].map(e=>e.checked);roster();seats.querySelectorAll('input').forEach((e,j)=>e.checked=bots[j])}
home.onclick=setup
function play(){
 window.scrollTo(0,0)
 stage.className='';home.hidden=false;board()
 panel.innerHTML=`<div class=line><b id=info></b><button id=speed></button></div><div class=strip id=seats></div><div class=line><h2 style="font-size:26px" id=who></h2><span id=die>⚄</span></div><p id=msg aria-live=polite></p><button id=power></button><button class=cta id=roll>Roll dice</button><details><summary>Turn history</summary><div id=log></div></details>`
 speed.onclick=()=>{fast=!fast;speed.textContent=fast?'Fast »':'Normal ›'};fast=!fast;speed.click()
 roll.onclick=()=>go();power.onclick=()=>go(true);turn()
}
function turn(){
 busy=false;store(structuredClone(g))
 let p=g.players[g.turn]
 draw()
 info.textContent=(g.bl?'BL':'Classic')+' · '+(g.type==4?Math.ceil(g.N/2)-g.round+' rolls left':'Roll '+(g.round+1))
 who.textContent=p.name+(p.bot?' · CPU':'')
 seats.innerHTML=g.players.map((q,i)=>`<button title="${q.name}" onclick="modal('<h2>'+g.players[${i}].name+'</h2>'+g.players[${i}].pos+' / '+g.N) " style="border-color:${p==q?colors[i]:'transparent'}"><img src="${q.id}.webp" style="--c:${colors[i]}">${g.type==3?'♥'+(q.team+1)+' · ':''}${q.pos}${q.shield?' 🛡':''}</button>`).join('')
 msg.textContent=g.log[0]||'Climb the ladders. Watch for snake heads.';log.innerText=g.log.join('\n')
 power.hidden=!g.ability||p.used||p.bot;power.textContent='✦ '+powers[p.power]+' & roll'
 roll.disabled=p.bot;roll.textContent=p.bot?'Computer rolling…':'Roll dice'
 let stamp=token;if(p.bot)setTimeout(()=>{if(stamp==token)go(g.ability&&!p.used&&rand(3)==0)},fast?200:950)
}
const stories=[
[['He saved you the last dumpling.',4],['You waved back. He was waving at the guy behind you.',-3],['One umbrella. A suspiciously long way home.',3],['His mum asked if you were single. He dropped a plate.',2],['He saw his contact name on your phone. “Group Project 2”.',-4],['You finally asked what he meant. That saved us twelve chapters.',6]],
[['Your one-night stand is leading orientation.',-3],['He booked a hotel with two beds. You pushed them together.',4],['You sent the thirst trap to the building chat.',-5],['He asked before biting. Excellent manners.',3],['Your ex wants his hoodie back. You’re wearing it on a date.',-2],['He took the hint and locked the door.',5]],
[['You took his virginity. His lawyer would like it back.',-4],['The bed broke. The downstairs neighbour gave you a 9.6.',4],['Your fake boyfriend hired a fake mistress. You’re over budget.',-5],['You sued the author for emotional distress and won.',6],['The pheromone detector was a vape alarm.',-3],['The duke cancelled the war to come pick you up.',5]]
]
const choices=[
['He’s asleep on your shoulder. This is your stop.','Wake him','Stay on the train'],
['Your date left an earring in your bed. He doesn’t have pierced ears.','Ask him','Inspect the other pillow'],
['Both your exes are at the same singles mixer.','Introduce them','Fake your death']
]
async function go(use=false){
 if(busy)return
 busy=true;roll.disabled=power.disabled=true
 const stamp=token,p=g.players[g.turn],wait=async ms=>{await new Promise(r=>setTimeout(r,fast?ms*.17:ms));if(stamp!=token)throw 'cancel'}
 try{
 let d=rand(6)+1,b=use&&p.power==1?rand(6)+1:0,steps=d+b+(use&&p.power==2?3:0)
 if(use){p.used=true;if(!p.power)p.shield=true}
 for(let i=0;i<5;i++){die.textContent='⚀⚁⚂⚃⚄⚅'[rand(6)];await wait(54)}
 die.textContent='⚀⚁⚂⚃⚄⚅'[d-1]+(b?'⚀⚁⚂⚃⚄⚅'[b-1]:'')
 let line=p.name+' rolled '+d+(use?' · '+powers[p.power]+' ('+steps+')':'')
 msg.textContent=line;g.round++
 async function walk(dest){while(p.pos!=dest){p.pos+=Math.sign(dest-p.pos);draw();await wait(91)}}
 if(g.exact&&steps+p.pos>g.N)line+=' · Overshot!'
 else{
 await walk(Math.min(g.N,p.pos+steps))
 let to=g.links[p.pos]
 if(to){
 if(to<p.pos&&p.shield){line+=' · Shield saved you!';p.shield=false}
 else{
 line+=to<p.pos?' · Snake!':' · Ladder!';msg.textContent=line
 let [x,y]=xy(p.pos),[u,v]=xy(to),d=Math.hypot(u-x,v-y),m=Math.ceil(Math.ceil(d/.35)/2)
 for(let j=0;j<24;j++){let f=j/24,w=to<p.pos?.162*Math.sin(f*m*Math.PI):0;p.at=[x+(u-x)*f-w*(v-y)/d,y+(v-y)*f+w*(u-x)/d];draw();await wait(24)}
 delete p.at;p.pos=to
 }}
 else if(g.events.includes(p.pos)){
 let [text,delta]=pick(stories[g.tone])
 if(!rand(3)&&!p.bot){
 let [q,a,b]=choices[g.tone]
 let ans=await new Promise(resolve=>{pop.innerHTML='<h2>Plot twist</h2><p>'+q+'</p><div class=pair><button>'+a+'</button><button>'+b+'</button></div>';pop.oncancel=e=>e.preventDefault();pop.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{pop.oncancel=null;pop.close();resolve(i)});pop.showModal()})
 text=ans?b:a;delta=ans?(rand(2)?7:-4):2
 }
 line+=' · '+text+' '+(delta>0?'+':'')+delta;msg.textContent=line;await wait(450);await walk(Math.max(1,Math.min(g.N,p.pos+delta)))
 }}
 draw();g.log.unshift(line+' → '+p.pos);g.log.length=Math.min(50,g.log.length)
 let win=p.pos==g.N&&(g.type!=3||g.players.every(q=>q.team!=p.team||q.pos==g.N))
 if(win||g.type==4&&g.round>=Math.ceil(g.N/2)){
 store(null);panel.innerHTML='<b>'+g.round+' rolls · '+p.pos+' / '+g.N+'</b><h2>'+(win?(g.type==3?'Team '+(p.team+1):p.name)+' wins!':'Out of rolls')+'</h2><p>'+g.log[0]+'</p><button class=cta id=again>Rematch</button><button onclick="setup()">New table</button>'
 again.onclick=()=>{for(let q of g.players){q.pos=0;q.shield=q.used=false}g.log=[];g.turn=g.round=0;play()};return
 }
 do{g.turn=(g.turn+1)%g.players.length}while(g.players[g.turn].pos==g.N)
 power.disabled=false;turn()
 }catch(e){if(e!=='cancel')throw e}
}
setup()
