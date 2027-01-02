const $=id=>document.getElementById(id),app=$('app'),d=$('d'),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(t,a,c='')=>`<button class="${c}" onclick="${a}">${t}</button>`,go=(t,a)=>btn(t,a,'go'),pick=a=>a[Math.floor(Math.random()*a.length)],shuffle=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),sum=a=>a.reduce((s,n)=>s+n,0),opts=(a,v)=>a.map((x,i)=>`<option value="${i}" ${v==i?'selected':''}>${x}</option>`).join('')
const modes=['Family Life','Agency Director','Sandbox','Survival Parenting','Red Flag Daycare','Mystery Adoption','Foster Care','Challenge Mode']
const rules=['Raise your family at your own pace.','Keep three or more happy for daily agency grants.','Unlimited coins. Needs never decay.','Make 35 coins last seven days. Keep every need above zero.','Three spirited guests each day. Settle their behaviour before pickup.','Choose a sealed envelope and meet your new arrival.','Care for each child for three days, then choose a matching home.','Finish a new care assignment each day to build a streak.']
const needs=['Food','Hygiene','Joy','Energy','Love','Learning','Health','Manners'],activities=['Feeding time','Bath time','Dress up','Bedtime','Toy cleanup','Hide & seek','Playground peace','Shopping day','School run','Doctor visit','Birthday party','Family photos'],effect=[0,1,4,3,7,2,7,0,5,6,2,4],locations=[[2,10],[3],[8],[0],[11,9],[4,5],[1],[10,5],[6],[7,2]]
const traits=['Bookworm','Cuddle bug','Little chef','Explorer','Sleepyhead','Neat freak','Prankster','Daydreamer'],likes=[5,4,0,2,3,1,7,6],foods=['🍙','🥞','🍓','🍜','🥟','🍞'],stages=['Baby','Toddler','Child','Teen','Independent adult'],suits=['#c85554','#428679','#956bb6','#d88931','#477aad','#ba6283'],looks=['Bear cub','Kitten','Bunny','Mini','Baby bonnet'],tags=['All arrivals','Green flags','Red flags','Omegaverse','Fantasy','Historical','Campus','Office','Beast friends','Mystery']
const ids=Object.keys(people).map(Number).filter(i=>portraits[i]&&![2,3,7,8,11,15,17,38,71,97,98,115].includes(i))
function matches(i,t){
 const [,title,,labels]=people[i]
 return [true,labels.includes(tags[1]),labels.includes(tags[2]),labels.some(x=>['Alphas','Omegas'].includes(x))||/twilight|illusion|honey trouble|smyrna|love shuttle/i.test(title),/dokkaebi|dear door|ennead|ghost’s|lotus|smyrna/i.test(title),/lotus|steel under|king’s|painter|ennead|ghost’s/i.test(title),/semantic|one-room|nerd project|think straight|love so pure/i.test(title),/recruit|punch drunk|love for sale/i.test(title),/wolf|dog|dokkaebi/i.test(title),true][t]
}
let slot=0,s,k,game,filter=0,notice='',timer
const key=()=> 'agency42.'+slot,read=()=>{try{return JSON.parse(localStorage.getItem(key()))}catch{return null}}
function save(){try{localStorage.setItem(key(),JSON.stringify(s))}catch{notice='Storage unavailable. Keep this tab open.'}}
function modal(title,html){d.innerHTML=btn('✕','d.close()','close')+'<h2>'+title+'</h2><br>'+html;if(!d.open)d.showModal();d.scrollTop=0}
function say(t){clearTimeout(timer);$('note').textContent=t;timer=setTimeout(()=>$('note').textContent='',3300)}
function face(i){return 'data:image/webp;base64,'+portraits[i]}
function doll(c,sel=false){
 let look=c.look??c.id%5
 return `<span style="--s:${suits[c.color??c.id%6]}" class="doll ${['','cat','bun','',''][look]} ${sel?'selected':''}"><em>♥</em><img alt="" src="${face(c.id)}" style="${look===3?'border-width:1px':''}"><span>${c.n&&Math.min(...c.n)<20?'💧':(c.age===3?'🎧':c.age===2?'🧢':['🐻','🐾','🥕','✦','🎀'][look])}</span></span>`
}
function load(n){
 slot=n;s=read();d.close()
 if(s){notice='Welcome home, '+esc(s.name)+'!';render();return}
 $('nav').innerHTML=''
 app.innerHTML='<div class="bar row"><h1>Find your little family</h1>'+slots()+'</div><section><div class="scene">'+house(true)+'</div><aside><h2>New household</h2><p>Family name</p><input id="family" maxlength="28" value="Oki"><p>Choose your first story below.</p>'+[90,63,105].map(id=>doll({id})).join('')+'<p>Up to six little ones. Time moves when you end the day. Each save lives in this browser.</p><small>Pick any mode or decoration from day one. No sound or offline penalties.</small></aside></section><div class="grid">'+modes.map((m,i)=>btn(m+'<small>'+rules[i]+'</small>','begin('+i+')')).join('')+'</div>'
}
function slots(){return '<nav>'+repeat(5,i=>btn('Save '+(i+1),'load('+i+')',i===slot?'on':''))+'</nav>'}
function begin(mode){
 s={mode,name:$('family').value.trim()||'Oki',day:1,cash:mode===3?35:125,kids:[],past:[],photos:[],decor:{},count:Array(12).fill(0),sel:0,streak:0,events:[],done:0,goal:0}
 if(mode===4)daycare()
 render();if(!s.kids.length)agency()
}
function house(demo=false){
 return '<div class="roof"><strong>✿ '+(demo?'OkiVerse':esc(s.name))+' House ✿</strong></div><div class="house">'+repeat(9,i=>{
 const c=demo?[90,62,42,133,89,105,104,92,120][i]:s.kids.find(x=>x.room===i)
 return btn(scene(i,demo?{}:s.decor)+'<b>'+rooms[i]+'</b>'+(demo?doll({id:c}):c?doll(c,c===k):''),demo?"$('family').focus()":'room('+i+')','room')
 })+'</div>'
}
function create(id,t){
 let trait=pick([0,1,2,3,4,5,6,7]),room=Array.from({length:9},(_,i)=>i).find(i=>!s.kids.some(x=>x.room===i))
 let c={id,room,name:people[id][0],trait,color:id%6,look:t===8?id%3:t===4?2:t===5?3:t===3?4:id%5,n:[56,68,64,77,70,55,78,s.mode===4?20:68],age:0,xp:0,today:0,day:s.day,log:['Arrived on day '+s.day],friends:{}}
 s.kids.push(c);if(s.kids.length===6)s.full=true;s.sel=s.kids.length-1
}
function daycare(){shuffle(ids.filter(i=>matches(i,2))).slice(0,3).forEach(i=>create(i,2))}
function agency(){
 if(s.mode===4)return say('Daycare fills at opening time.')
 if(s.kids.length>=6)return say('All six places are filled.')
 filter=s.mode===5?9:0
 modal('New arrivals','<div class="row">'+(s.mode===5?'Open an envelope to adopt.':'<input placeholder="Name or series" id="search" oninput="catalog()"><select onchange="filter=+this.value;catalog()">'+opts(tags,filter)+'</select>')+'</div><p id="total"></p><div class="grid" id="list"></div>');catalog()
}
function catalog(){
 let a=ids.filter(i=>!s.kids.some(c=>c.id===i)&&matches(i,filter)&&people[i].slice(0,2).join(' ').toLowerCase().includes(($('search')?.value||'').toLowerCase()))
 if(filter===9)a=shuffle(a).slice(0,6)
 $('total').textContent=a.length+' available · Pick one to welcome home'
 $('list').innerHTML=a.map((id,j)=>btn(filter===9?'💌 Envelope '+(j+1):doll({id})+esc(people[id][0])+'<small>'+esc(people[id][1])+'</small>','adopt('+id+')')).join('')
}
function adopt(id){create(id,filter);notice='Welcome home, '+esc(people[id][0])+'!';render();profile()}
function render(){
 d.close();k=s.kids[s.sel];save()
 $('nav').innerHTML=btn('Album','album()')+btn('Journal','journal()')+btn('Saves & help','settings()')
 let goal=s.mode===7?' · '+activities[s.goal]+' '+s.done+'/'+(1+Math.floor(s.day/4)):''
 app.innerHTML='<div class="row bar"><div><h2>'+modes[s.mode]+' · Day '+s.day+'</h2><small>'+rules[s.mode]+goal+'</small></div><nav><b class="chip">🪙 '+(s.mode===2?'∞':s.cash)+'</b>'+(k?btn('Outing','outing()'):'')+btn('Market','room(9)')+go('End day ☾','endDay()')+'</nav></div><section><div class="scene">'+house()+'</div><aside>'+(k?doll(k)+'<h2>'+esc(k.name)+'</h2><small>'+stages[k.age]+' · '+traits[k.trait]+' · '+k.xp+'/6 growth</small><p class="quote">'+(notice||'Can we do '+activities[effect.indexOf(k.n.indexOf(Math.min(...k.n)))].toLowerCase()+'?')+'</p>'+btn('Profile & diary','profile()')+'<div class="needs">'+needs.map((x,i)=>btn(x+' '+k.n[i]+'<meter min=0 max=100 low=30 high=65 optimum=95 value='+k.n[i]+'></meter>','play('+effect.indexOf(i)+')')).join('')+'</div><p>'+go('All activities','actions()')+'</p><small>Tap a need or a room. Growth takes six activities across at least two days per stage.</small>':'<h2>Ready for company?</h2><p>'+notice+'</p>'+go('Meet the children','agency()'))+'</aside></section><footer>'+s.kids.map((c,i)=>btn(esc(c.name)+(Math.min(...c.n)<30?' ⚠':''),'selectKid('+i+')',k===c?'on':'')).join('')+(s.kids.length<6&&s.mode!==4?go('＋ Adopt','agency()'):'')+'</footer>'
}
function selectKid(i){s.sel=i;notice='';render()}
function actions(){modal('Play with '+esc(k.name),'<div class="grid">'+activities.map((a,i)=>btn(a+'<small>+ '+needs[effect[i]]+'</small>','play('+i+')')).join('')+'</div>')}
function room(i){
 let c=s.kids.find(x=>x.room===i)
 modal(rooms[i],'<div class="card">'+scene(i,s.decor)+'<p>'+(c?btn('Select '+esc(c.name),'selectKid('+s.kids.indexOf(c)+')'):'')+(k&&i<9&&k!==c?btn('Move '+esc(k.name)+' here','move('+i+')'):'')+'</p>'+btn('Decorate','decorate('+i+')')+'</div>'+(k?'<p>With '+esc(k.name)+'</p><nav>'+locations[i].map(j=>go(activities[j],'play('+j+')')).join('')+'</nav>':'')+(i===9?'<p>Supply shop · +25 for the entire household</p>'+needs.map((n,j)=>btn(n+' · 12 🪙','buy('+j+')')).join(''):''))
}
function buy(i){if(!k||s.mode!==2&&s.cash<12)return modal('Supplies','Choose a child and bring 12 coins. Activities are always free.');if(s.mode!==2)s.cash-=12;s.kids.forEach(c=>boost(c,i,25));notice='Supplies shared!';render()}
function move(i){let c=s.kids.find(x=>x.room===i);if(c)c.room=k.room;k.room=i;render()}
function decorate(i){
 let a=s.decor[i]??=[i,0,0,0,0]
 modal('Room studio','<div class="card">'+scene(i,s.decor)+'</div><div class="grid">'+['Wallpaper','Floor','Furniture','Layout','Decoration'].map((x,j)=>btn(x+' ↻','s.decor['+i+']['+j+']=(s.decor['+i+']['+j+']+1)%'+[10,4,4,2,5][j]+';decorate('+i+');save()')).join('')+go('Done','render()')+'</div>');save()
}
function play(i){
 game={i,j:0,points:0,order:s.kids.map(x=>({...x})),bg:4}
 let f=foods[k.id%6],a=shuffle(foods.filter(x=>x!==f)),z=pick([0,1,2,3,4,5])
 game.tasks=[
 [['Pack my lunch in this order', [f,...a.slice(0,2)],foods]],
 [['Pop every bubble',Array(6).fill('🫧'),Array(6).fill('🫧')]],
 [],
 [['Watch the bedtime routine',shuffle(['🪥','📖','🧸','🌙']),['🪥','📖','🧸','🌙']]],
 shuffle(['🚂','🧸','⚽']).map((x,j)=>['Put '+x+' away',[{'🚂':'Vehicles','🧸':'Plushies','⚽':'Sports'}[x]],['Vehicles','Plushies','Sports']]),
 [['Where am I? Look behind the furniture.',[z],['🛏️','🛋️','🪴','🪑','📦','🧺']]],
 shuffle([['Two kids, one swing.',['Take turns'],['Take turns','Keep shouting','Hide it']],['Somebody scraped a knee.',['Get a plaster'],['Keep running','Get a plaster','Blame the slide']],['The new kid is all alone.',['Invite them'],['Invite them','Steal their hat','Walk away']]]),
 [['Choose three different items for exactly 10 coins',[],['🍞 2','🍎 3','🥛 5','🥚 4','🧀 7','🥕 1']]],
 [['Pack only school supplies',shuffle(['✏️','📓','📏']),['✏️','📓','📏','🍳','🛴','🛏️']]],
 [pick([['My teddy has a scrape.',['🩹'],['🩹','🧊','🌡️']],['Check teddy’s temperature.',['🌡️'],['🩹','🧊','🌡️']],['My teddy bumped his head.',['🧊'],['🩹','🧊','🌡️']]])],
 [['Decorate the party in this order',shuffle(['🎈','🎁','🎂','🕯️','🎉']),['🎈','🎁','🎂','🕯️','🎉']]],
 []
 ][i]
 if(i===2)return dress()
 if(i===11)return photo()
 step()
}
function dress(){modal('Dress up','<div class="card">'+doll(k)+'<p>'+looks[k.look]+'</p>'+looks.map((x,j)=>btn(x,'k.look='+j+';dress()')).join('')+'<p>Wardrobe · all outfits free</p>'+suits.map((x,j)=>btn('<span style="color:'+x+'">●</span>','k.color='+j+';dress()')).join('')+'</div><p>'+go('Wear it','win()')+'</p>')}
function step(){
 let g=game,[label,seq,pool]=g.tasks[g.j];g.seq=[...seq];g.pool=shuffle(pool);g.used=[];g.points=0
 modal(activities[g.i],'<div class="card">'+doll(k)+'<h2>'+label+'</h2><p id="hint"></p></div><div class="grid mini" id="choices"></div><p id="msg"></p>'+btn('Restart','play('+g.i+')'))
 draw()
 if(g.i===3){$('choices').innerHTML=go('I remember','game.hidden=true;draw()')}
}
function draw(){
 let g=game
 $('hint').textContent=g.i===7?g.points+' / 10':g.i===3&&g.hidden?'Repeat from memory · '+g.seq.length+' left':g.i===5?'Try a hiding place':g.seq.join(' ')
 $('choices').innerHTML=g.pool.map((x,i)=>g.used.includes(i)?'<span>✓</span>':btn(x,'choose('+i+')')).join('')
}
function choose(i){
 let g=game,x=g.pool[i]
 if(g.i===7){g.points+=+x.slice(-1);g.used.push(i);draw();if(g.used.length<3)return;if(g.points!==10){$('choices').innerHTML=go('Try again','step()');return}}
 else if(g.i===5){if(i!==g.seq[0]){g.used.push(i);draw();$('msg').textContent='Nope. I can hear giggling though…';return}}
 else{
 let j=g.i===8?g.seq.indexOf(x):x===g.seq[0]?0:-1
 if(j<0){$('msg').textContent='Try again.';if(g.i===3)step();return}
 g.seq.splice(j,1);g.used.push(i);draw();if(g.seq.length)return
 }
 if(++g.j<g.tasks.length)step();else win()
}
const boost=(c,i,n)=>c.n[i]=Math.max(0,Math.min(100,c.n[i]+n))
function win(){
 let i=game.i,j=effect[i],fav=likes[k.trait]===j
 boost(k,j,58);boost(k,4,6)
 if(i===10||i===11||i===6)s.kids.forEach(c=>{boost(c,j,20);if(c!==k){k.friends[c.id]=(k.friends[c.id]||0)+1;c.friends[k.id]=(c.friends[k.id]||0)+1}})
 if(i===11)s.photos.push({day:s.day,order:game.order.map(({name,id})=>({name,id})),bg:game.bg})
 s.count[i]++;if(i===s.goal)s.done++
 if(k.today<3){k.today++;k.xp++;if(s.mode!==3)s.cash+=fav?9:5}
 notice=fav?'Again! Can we do that again?':pick(['That was fun!','Can we tell everyone?','You’re my favourite grown-up.','I’m putting this in my diary.'])
 k.log.unshift('Day '+s.day+' · '+activities[i]+' · '+notice)
 if(k.xp===6){k.xp=0;k.age++;notice=esc(k.name)+' grew up! '+stages[k.age];k.log.unshift('Day '+s.day+' · '+stages[k.age]);if(k.age===4){let name=esc(k.name);leave('Graduated');render();return modal('Graduation day','<div class="card"><h1>🎓 '+name+'</h1><p>My own apartment! Can I still come over for dinner?</p>'+go('Open family album','album()')+'</div>')}}
 render();say(notice)
}
function leave(reason){s.past.push({...k,reason});s.kids.splice(s.sel,1);s.sel=0;k=s.kids[0]}
function endDay(){
 if(!k)return say('Welcome a child first.')
 if(s.mode===6&&s.kids.some(c=>s.day-c.day>=2))return placement()
 let log=[],avg=sum(s.kids.map(c=>sum(c.n)/8))/s.kids.length
 if(s.mode===1&&s.kids.length>=3&&avg>=65){s.cash+=45;log.push('Agency grant +45')}
 if(s.mode===7){let ok=s.done>=1+Math.floor(s.day/4);s.streak=ok?s.streak+1:0;if(ok)s.cash+=25;log.push(ok?'Assignment complete! +25 · Streak '+s.streak:'Assignment missed. New task tomorrow.');s.goal=(s.goal+1)%12;s.done=0}
 if(s.mode===4){let n=s.kids.filter(c=>c.n[7]>=60).length;s.cash+=10*n;log.push(n+' / 3 happy pickups');while(k)leave('Picked up')}
 if(s.mode!==2&&s.kids.length){
 for(let c of s.kids){c.today=0;c.n.forEach((_,i)=>boost(c,i,-(s.mode===3?19:12)-(i===likes[c.trait]?4:0)))}
 let c=pick(s.kids),[event,j,v]=pick([['hid peas in a sock. Again.',1,-10],['made a blanket fort.',2,12],['read a whole book backwards.',5,15],['drew our family as dinosaurs.',4,12],['called dibs on the entire sofa.',7,-10]])
 boost(c,j,v);log.push(c.name+' '+event+' '+needs[j]+' '+v);c.log.unshift('Day '+s.day+' · '+event)
 let b=pick(s.kids.filter(x=>x!==c))
 if(b){let v=pick([-1,1,1]);b.friends[c.id]=c.friends[b.id]=(c.friends[b.id]||0)+v;log.push(c.name+(v>0?' shared a snack with ':' fought over the TV remote with ')+b.name)}
 }else s.kids.forEach(c=>c.today=0)
 if(s.mode===3&&(s.kids.some(c=>Math.min(...c.n)===0)||s.day===7)){log.push(s.kids.some(c=>Math.min(...c.n)===0)?'A need hit zero. Survival run ended.':'Seven days survived!');s.mode=0;log.push('Continue in Family Life.')}
 s.day++;if(s.mode===4)daycare()
 if(s.day%5===0){let festival=["Spring picnic","Summer splash","Autumn harvest","Winter lights"][Math.floor(s.day/5-1)%4];log.push(festival+" · +15 joy");s.kids.forEach(c=>boost(c,2,15))}notice="A new day!";s.events.unshift(...log);render();modal('Day '+s.day+' · Morning',log.map(x=>'<p>'+esc(x)+'</p>').join('')+go('Start day','d.close()'))
}
function placement(){
 s.sel=s.kids.findIndex(c=>s.day-c.day>=2);k=s.kids[s.sel]
 modal('Find a foster home',doll(k)+'<p>'+esc(k.name)+' loves '+needs[likes[k.trait]].toLowerCase()+'. Choose a family that values the same thing.</p>'+shuffle([0,1,2,3,4,5,6,7]).map(i=>btn(needs[i],'place('+i+')')).join('')+'<p id="msg"></p>')
}
function place(i){if(i!==likes[k.trait])return $('msg').textContent='Keep looking for a closer match.';leave('Placed with family');s.cash+=30;render();if(k)endDay();else {s.day++;render();say('New home found! +30')}}
function profile(){
 modal(esc(k.name),'<div class="card">'+doll(k)+'<p>'+esc(people[k.id][1])+' · '+traits[k.trait]+' · Loves '+needs[likes[k.trait]]+' · '+foods[k.id%6]+'</p>Growth today '+k.today+'/3 · '+stages[k.age]+' '+k.xp+'/6<p>'+btn('Adoption certificate','certificate(k)')+btn('Change outfit','play(2)')+'</p>'+s.kids.filter(c=>c!==k).map(c=>esc(c.name)+' · '+((k.friends[c.id]||0)<0?'Rivals':k.friends[c.id]>2?'Best friends':'Family')).join('<br>')+'</div>'+k.log.map(x=>'<p>'+esc(x)+'</p>').join(''))
}
function photo(a){
 if(a)game={...s.photos[a-1],view:true}
 modal('Family portrait','<canvas width="1000" height="620" id="print"></canvas><nav>'+(!game.view?btn('Swap places','game.order=shuffle(game.order);photo()')+btn('Backdrop','game.bg=(game.bg+1)%10;photo()')+go('Add to album','win()'):'')+btn('Download PNG','download()')+'</nav>')
 picture(game.order,game.bg,game.day||s.day)
}
function certificate(c){modal('Family record','<canvas width="1000" height="620" id="print"></canvas>'+go('Download PNG','download()'));picture([c],c.color,c.day,c.reason||'Adoption certificate')}
async function picture(a,bg,day,title){
 let cv=$('print'),ctx=cv.getContext('2d')
 cv.dataset.ready=''
 ctx.fillStyle=colors[bg];ctx.fillRect(0,0,1000,620);ctx.fillStyle='#fff9e8';ctx.fillRect(25,25,950,570)
 ctx.textAlign='center';ctx.fillStyle='#88473e';ctx.font='bold 54px Georgia';ctx.fillText(title||s.name+' family',500,110,900)
 ctx.font='30px Georgia';ctx.fillText('OkiVerse Adoption Agency  •  '+s.name+'  •  Day '+day,500,551,920)
 let spacing=Math.min(310,900/a.length),w=spacing-10
 await Promise.all(a.map(async(c,i)=>{
 let x=500+(i-(a.length-1)/2)*spacing,im=new Image;im.src=face(c.id);await im.decode()
 ctx.save();ctx.beginPath();ctx.arc(x,295,w/2,0,7);ctx.clip();let scale=w/Math.min(im.width,im.height);ctx.drawImage(im,x-im.width*scale/2,295-im.height*scale/2,im.width*scale,im.height*scale);ctx.restore()
 ctx.fillText(c.name,x,478,spacing-6)
 }));cv.dataset.ready='1'
}
function download(){let a=document.createElement('a');if(!$('print').dataset.ready)return;a.href=$('print').toDataURL();a.download='OkiVerse-family.png';a.click()}
function album(){
 let a=[...s.kids,...s.past]
 modal('Family album','<p>'+new Set(a.map(c=>c.id)).size+' / '+ids.length+' met · Tap a portrait for a certificate</p><nav>'+s.photos.map((p,i)=>btn('Photo '+(i+1)+' · Day '+p.day,'photo('+(i+1)+')')).join('')+'</nav><div class="grid">'+a.map((c,i)=>btn(doll(c)+esc(c.name)+'<small>'+esc(c.reason||stages[c.age])+'</small>','certificate([...s.kids,...s.past]['+i+'])')).join('')+'</div>')
}
const today=()=>new Date().toDateString()
function journal(){
 let medals=[['First hello',s.kids.length+s.past.length],['Full house',s.kids.length===6||s.full],['Scrapbook',s.photos.length],['Tried everything',s.count.every(Boolean)],['Off to college',s.past.some(c=>c.age===4)],['Helping hand',sum(s.count)>=25]]
 modal('House journal','<p>'+sum(s.count)+' activities · '+s.past.filter(c=>c.age===4).length+' graduates · '+s.past.length+' departures</p>'+medals.map(([m,v])=>'<p>'+(v?'🏅':'○')+' '+m+'</p>').join('')+(s.claim===today()?'Daily parcel collected':go('Collect daily parcel · 15 coins','s.claim=today();s.cash+=15;render()'))+'<p>'+activities.map((a,i)=>a+' × '+s.count[i]).join(' · ')+'</p>'+s.events.slice(0,25).map(x=>'<p>'+esc(x)+'</p>').join(''))
}
function settings(){
 modal('Your households',slots()+'<p>Save '+(slot+1)+' · Autosaved on this device. Choose another slot for a different mode.</p><p>Choose a family member, then tap a need or visit a room. The first three activities per child each day earn growth. Every six growth points advances one stage. After four stages, they graduate.</p><p>Ending a day reduces needs. Play as much as you like before bedtime. Shared activities build friendships. Visit the journal for rewards.</p><p>'+rules[s.mode]+'</p>'+btn('Rename family','renameHouse()')+btn('Clear this save','clearSave()'))
}
function renameHouse(){let name=prompt('Family name',s.name);if(name?.trim()){s.name=name.trim().slice(0,28);render()}}
function clearSave(){if(confirm('Erase this household and its album?')){localStorage.removeItem(key());load(slot)}}
load(0)
function outing(){
 modal('Family outing','<p>Everyone comes along. Pick one trip per day.</p><div class="grid">'+['Picnic · Food','Aquarium · Learning','Kite festival · Joy','Story circle · Love'].map((x,i)=>btn(x+'<small>10 coins</small>','trip('+i+')')).join('')+'</div>')
}
function trip(i){
 if(s.trip===s.day||s.cash<10&&s.mode!==2)return modal('Family outing',s.trip===s.day?'Another trip tomorrow!':'Save 10 coins for the next outing.')
 if(s.mode!==2)s.cash-=10;s.trip=s.day
 notice=['Someone packed six forks and no spoons.','We found a fish that looks exactly like Grandpa.','Our kite is in a tree. Best day ever!','We voted to give the dragon a happy ending.'][i]
 s.kids.forEach(c=>{boost(c,[0,5,2,4][i],35);c.log.unshift('Day '+s.day+' · '+notice)})
 render()
}
