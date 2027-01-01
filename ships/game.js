const $=id=>document.getElementById(id),seq=n=>Array.from({length:n},(_,i)=>i),split=s=>s.split('|'),ids=Object.keys(people).map(Number),nm=i=>people[i][0],face=i=>'<img alt="" src="data:image/webp;base64,'+portraits[i]+'">',esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),btn=(s,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+s+'</button>',opts=(l,v)=>l.map((s,i)=>'<option value="'+i+'" '+(i==v?'selected':'')+'>'+esc(s)+'</option>').join(''),pick=(k,title,l,v,fn='')=>'<label>'+title+'<select onchange="'+k+'=+this.value;save();'+fn+'">'+opts(l,v)+'</select></label>',rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),shuffle=(l,r=Math.random)=>{l=l.slice();for(let i=l.length-1;i;i--){let j=Math.floor(r()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l}
const modes=split("Classic|Captain’s Battle|Campaign|Survival|Blitz|Salvo|Fog of War|Boss Battle|Couples Battle|Daily Challenge|Local Multiplayer|Custom Battle"),rules=split("One shot per turn. No powers or bonuses.|Each officer has a single charge. Field a couple for an extra scan.|Endless operations with changing maps, goals and fleets.|Face fresh fleets with only two repairs between victories.|Fire within 15 seconds or lose the turn.|One shot per surviving ship. Queue and launch together.|Misses fade after your turn. Use sonar to track contacts.|The flagship fires twice every third turn. Sink it to win.|Bring three pairs. Earn a bonus scan and partner retaliation.|A shared daily fleet and layout. Beat the same deal today.|Pass one device. Only reveal your board when alone.|Set fleet size, salvo, clock and abilities."),levels=split('Beginner|Easy|Medium|Hard|Expert|Nightmare'),sizes=[8,10,12,15,20],lens=[5,4,3,3,2,2,3,2],names=split('Carrier|Battleship|Cruiser|Submarine|Destroyer|Escort|Frigate|Patrol'),teams=split('Green Flags|Red Flags|Black Flags|Rich CEOs|Mafia|Omegaverse|Guideverse|Beastverse|Historical|Fantasy|Athletes|Canon Couples|Tops|Bottoms|Fan Favourites|Random Fleet|Custom Fleet'),skills=split('Sonar|Double strike|Reinforce|Repair|Torpedo|Precision|Disappear|Disrupt|Air raid|Devotion|Decoy|Revenge'),tips=split('Ping a 3×3 region. Returns a contact count.|Pick two targets.|Shield one friendly vessel against the next hit.|Restore one hit on an afloat ship.|Strike three cells horizontally.|Hit a random unhit hull square.|Move an intact ship to random untested waters.|Fire once and skip the next enemy turn.|Hit a 2×2 block extending down and right.|Restore one spent officer other than Devotion.|Plant a false sonar contact automatically.|Two shots after a loss.'),pairs=[[122,123],[120,121],[118,119],[134,135],[124,125],[136,137],[132,133],[130,131],[128,129],[0,1],[2,3],[12,13],[20,21],[28,29],[30,31],[35,36],[93,94],[96,97],[98,99],[100,101],[104,105],[106,107],[108,116],[110,117]],allPairs=pairs.flat(),pools=teams.map((_,i)=>ids.filter(k=>({0:people[k][3].includes('Green flags'),1:people[k][3].includes('Red flags'),2:[6,9,77,91,5].includes(k),3:[85,136,35,117,94].includes(k),4:[5,19,22,26,54,87,134].includes(k),5:people[k][3].some(t=>/Alphas|Omegas/.test(t)),6:[74,75].includes(k),7:[61,62].includes(k),8:[2,3,67,68,69,106,107,122,123].includes(k),9:[32,33,48,49,79,80,81,82,122,123].includes(k),10:[0,44,45,108,116].includes(k),11:allPairs.includes(k),12:people[k][3].includes('Tops'),13:people[k][3].includes('Bottoms'),14:[0,1,2,3,4,5,6,9,20,21,118,119].includes(k),15:true,16:true})[i]))
const power=i=>({0:1,1:3,2:10,3:7,4:0,5:8,6:6,7:5,8:2,9:4,12:2,13:9,20:7,21:0,26:6,32:5,33:8,77:10,122:11,123:9}[i]??(people[i][3].includes('Green flags')?2+i%2:i%12))
const flags=['⚓','♕','✧','☾','♥','♠'],colors=['#26a49d','#ca7951','#8c77d3','#66778f','#cf456c'],shots=['✦','✹','⚡','♡'],cross=['◎','✚','◇'],banners=['Admiral of hearts','High tide','Hull of fame','Still afloat'],day=()=>Math.floor(Date.now()/86400000),prefix='okiFleet1'
let d={mode:1,n:1,count:5,diff:2,sea:0,local:0,clock:0,salvo:0,powers:1,stage:1,motion:matchMedia('(prefers-reduced-motion: reduce)').matches?1:0,cash:0,history:[],cards:{},rewards:{},profiles:[0,1].map(i=>({name:'Player '+(i+1),fleet:i?'Orchid':'Tempest',crew:i?[5,4,6,7,8,9]:[0,1,2,3,12,13],team:16,color:i,flag:i,style:0,shot:0,aim:0,banner:0,w:0,l:0,h:0,s:0,streak:0}))},game,p,idx=0,ship=0,vertical=false,aim=-1,queue=[],scan=[],timer,zoom=false,selected=0,flash=[],view='',notice=''
try{Object.assign(d,JSON.parse(localStorage[prefix]||'{}'));game=d.match}catch{}
function save(){try{d.match=game;localStorage[prefix]=JSON.stringify(d)}catch{$('warn').textContent='Browser storage unavailable.'}}
function page(s,v='menu'){
clearInterval(timer);view=v;document.body.className=d.motion?'still':'';$('nav').innerHTML=v==='veil'?'':'<a href="../collection/">‹ OKIVERSE</a>'+btn('Port','home()')+(v==='menu'?btn('Waters','waters()')+btn('Logbook','stats()'):btn('Rules','guide()'))
$('app').innerHTML=s;document.querySelectorAll('canvas').forEach(cv=>paint(cv,+cv.dataset.sea));save();scrollTo(0,0)}
function hero(title,t,s=d.sea){return '<div class=hero><canvas data-sea='+s+'></canvas><span class=tag>'+t+'</span><h1>'+title+'</h1></div>'}
function home(){let m=d.mode
page(hero('Sink My Ship','OkiVerse · Naval club / 34')+`<div class=box>${game?btn('Resume match','resume()','go')+' '+btn('Discard match','discard()')+'<hr>':''}<div class=grid>
${pick('d.mode','Operation',modes,m,'home()')}${[2,3,7,9,10].includes(m)?'':pick('d.local','Opponent',['Computer','Pass & play'],d.local,'home()')}
${!local()&&m!==9?pick('d.diff','Computer level',levels,d.diff):''}
${m===9||m===2?'':pick('d.n','Waters',sizes.map(n=>n+' × '+n),d.n)+ (m===8?'':pick('d.count','Ships',seq(9),d.count,'d.count=Math.max(2,d.count);home()'))}
${m===11?pick('d.clock','Turn limit',['Off','15 sec','30 sec'],d.clock)+pick('d.salvo','Salvo',['Off','On'],d.salvo)+pick('d.powers','Powers',['Off','On'],d.powers):''}
${pick('d.motion','Motion',['Full','Reduced'],d.motion,'home()')}</div>
<p>${rules[m]} ${m===2?'Operation '+d.stage:m===9?'10 × 10 · Medium · 5 ships':''}</p><div class=row>${btn('Assemble fleet →','begin()','go')} ${btn(seas[d.sea],'waters()')} ${btn('How to play','guide()')}</div></div>
<div class=grid>${modes.map((m,i)=>btn(m+'<small>'+rules[i]+'</small>','d.mode='+i+';home()',i===d.mode?'active':'')).join('')}</div>`)}
function guide(){alert('Choose your officers and place each ship by tapping its first square. Ships may touch. During battle select targets on Enemy Waters and fire. A dot is a miss, × is a hit, and a dark red star is a wreck. Destroy all enemy ships unless your mission says otherwise. Powers replace a turn. Select the officer, then a target if needed. Sunk captains stand down. A pair earns one free sonar charge and a bonus shot when a partner sinks. All matches autosave on this device.')}
function waters(){page('<h2>Select waters</h2><div class="grid gallery">'+seas.map((s,i)=>btn('<canvas data-sea='+i+'></canvas>'+s,'d.sea='+i+';home()',d.sea===i?'active':'')).join('')+'</div>')}
function local(){return d.mode===10||!!d.local&&![2,3,7,9].includes(d.mode)}
function discard(){if(confirm('Discard the saved match?')){game=null;home()}}
function line(x,n,v,N){if(x<0||x>=N*N||(v?Math.floor(x/N):x%N)+n>N)return [];return seq(n).map(i=>x+i*(v?N:1))}
function possible(n,N,used){let a=[];for(let i=0;i<N*N;i++)for(let v of [false,true]){let l=line(i,n,v,N);if(l.length&&l.every(x=>!used.has(x)))a.push(l)}return a}
function place(N,count,r=Math.random){let used=new Set();return lens.slice(0,count).map(n=>{let a=possible(n,N,used),l=a[Math.floor(r()*a.length)];l.forEach(x=>used.add(x));return l})}
function crew(team,k,r=Math.random){let base=team===11?shuffle(pairs,r).flat():shuffle(pools[team],r);return [...new Set([...base,...shuffle(ids,r)])].slice(0,k+1)}
function side(profile,ships){return {p:structuredClone(profile),ships,marks:{},used:[],shields:[],bonus:0,sonar:0,hits:0,fired:0,decoy:-1,turns:0}}
function begin(){
if(game&&!confirm('Replace the current match?'))return
let m=d.mode,l=d.stage,r=rng(m===9?day():l*7919),N=m===9?10:m===2?sizes[Math.floor(r()*Math.min(5,2+Math.floor(l/4)))]:sizes[d.n],k=m===9||m===8?5:m===2?3+Math.floor(r()*5):d.count
game={m,N,k,sea:m===2||m===9?Math.floor(r()*15):d.sea,local:local(),diff:m===9?2:d.diff,powers:m!==0&&(m!==11||d.powers),salvo:m===5||m===11&&d.salvo,limit:m===4?15:m===11?15*d.clock:0,t:0,phase:'setup',sides:[],round:1,log:[],objective:m===7?1:m===2?l%5:0,stage:l}
if(!game.local){let bot=side({...d.profiles[1],name:'Admiral',crew:crew(m===8?11:15,k,m===9||m===2?r:Math.random)},place(N,k,m===9||m===2?r:Math.random));game.sides[1]=bot}
prepare(0)}
function prepare(i){flash=[];idx=i;p=structuredClone(d.profiles[i]);if(game.m===8)p.team=11
if(p.team!==16||p.crew.length!==game.k+1)p.crew=crew(p.team,game.k)
game.sides[i]=side(p,place(game.N,game.k));game.t=i;ship=0;vertical=false;notice='';game.local?veil():setup()}
function veil(){page('<div class=veil><span class=tag>Private waters</span><h2>Pass to Player '+(game.t+1)+'</h2><p>Other player, look away.</p>'+btn('Reveal my fleet','reveal()','go')+btn('Save & exit','home()')+'</div>','veil')}
function reveal(){idx=game.t;p=game.sides[idx].p;if(game.phase==='setup')setup();else battle()}
function resume(){flash=[];queue=[];aim=-1;scan=[];notice='';ship=0;game.local?veil():reveal()}
function setTeam(i){p.team=i;p.crew=crew(i,game.k);setup()}
function change(j,k){let q=p.crew.indexOf(k);if(q>=0)p.crew[q]=p.crew[j];p.crew[j]=k;p.team=16;setup()}
function setup(){let a=game.sides[idx];a.p=p
let custom=(k,t,l)=>pick('p.'+k,t,l,p[k],'setup()')
page(`<span class=tag>Player ${idx+1} / ${seas[game.sea]}</span><h2>Commission your fleet</h2><div class=grid>
${['name','fleet'].map(k=>'<label>'+ (k==='name'?'Captain name':'Fleet name')+'<input maxlength=25 value="'+esc(p[k])+'" onchange="p.'+k+'=this.value;save()"></label>').join('')}
${game.m===8?btn('Shuffle couples','setTeam(11)'):pick('p.team','Crew preset',teams,p.team,'setTeam(p.team)')}
${custom('color','Hull',['Teal','Coral','Lilac','Steel','Rose'])+custom('style','Ship design',['Solid','Dazzle stripes','Stealth'])+custom('flag','Emblem',flags)+custom('shot','Impact',shots)+custom('aim','Crosshair',cross)+custom('banner','Victory banner',banners)}
</div><small>The commander doubles as your profile portrait. Presets are themed suggestions. Smaller groups have guest officers. Powers are original game roles.</small>
<div class=grid>${p.crew.map((k,j)=>'<div>'+face(k)+'<small>'+(j?names[j-1]:'Commander')+(pools[p.team].includes(k)?'':' · Guest')+'</small><b>'+skills[power(k)]+'</b>'+(game.m===8?nm(k):'<select aria-label="Officer '+j+'" onchange="change('+j+',+this.value)">'+ids.map(i=>'<option value='+i+' '+(i===k?'selected':'')+'>'+esc(nm(i)+' · '+people[i][1])+'</option>').join('')+'</select>')+'<small>'+tips[power(k)]+'</small></div>').join('')}</div>
<div class=duo><div>${board(a,true,true)}</div><div><h2>Deployment</h2><p>Select a ship and tap its starting square. Rotate switches the direction of your next placement.</p><div class=row>${a.ships.map((l,i)=>btn(names[i]+' '+l.length,'ship='+i+';deployUI()',ship===i?'active':'')).join('')}</div><p class=row>${btn(vertical?'↓ Vertical':'→ Horizontal','vertical=!vertical;deployUI()')} ${btn('Shuffle','game.sides[idx].ships=place(game.N,game.k);deployUI()')}</p><p class=msg>${notice}</p>${btn('Lock fleet →','lock()','go')}</div></div>`,'setup')}
function deployUI(){let y=scrollY;setup();scrollTo(0,y)}
function lock(){let a=game.sides[idx];a.sonar=+hasPair(a);d.profiles[idx]=structuredClone(p);if(game.local&&!idx)return prepare(1)
game.sides[1].sonar=+hasPair(game.sides[1]);game.t=0;game.phase='play';notice='';resume()}
function hasPair(a){return game.powers&&pairs.some(pair=>pair.every(k=>a.p.crew.includes(k)))}
const sunk=(a,l)=>l.every(x=>a.marks[x]==='h'),afloat=a=>a.ships.filter(l=>!sunk(a,l)),coord=x=>String.fromCharCode(65+Math.floor(x/game.N))+(x%game.N+1),other=()=>game.sides[1-game.t],me=()=>game.sides[game.t]
function board(a,own,setup=false){
let n=game.N,rows='',z=a.p,hull=colors[z.color],cam=z.style===1?'repeating-linear-gradient(45deg,'+hull+' 0 6px,#142039 6px 11px)':z.style===2?'#4a5660':hull
for(let y=-1;y<n;y++)for(let x=-1;x<n;x++){
if(x<0||y<0){rows+='<span>'+(x>=0?x+1:y>=0?String.fromCharCode(65+y):'')+'</span>';continue}
let i=y*n+x,m=a.marks[i],j=own||m==='h'?a.ships.findIndex(l=>l.includes(i)):-1,l=a.ships[j],wreck=l&&sunk(a,l),hide=!own&&game.m===6&&m==='m',sel=!own&&queue.includes(i),cl=hide?'':wreck?'wreck':m==='h'?'mark':m?'miss':l?'ship'+(l[1]-l[0]>1?' vert':''):''
rows+='<button aria-label="'+coord(i)+'" class="'+cl+(sel||setup&&j===ship?' pick':'')+(!own&&scan.includes(i)?' scan':'')+(!setup&&flash.includes(i)&&own?' flash':'')+'" onclick="cell('+i+','+own+')" '+(own&&!setup||!own&&m&&!hide?'disabled':'')+'>'+(sel?cross[me().p.aim]:wreck?'✸':m==='h'?'×':m&&!hide?'•':'')+'</button>'}
return '<div class="water '+(zoom?'wide':'')+'"><canvas data-sea='+game.sea+'></canvas><h3>'+(own?'Your fleet':'Enemy waters')+' · '+afloat(a).length+'</h3><div class=map style="--n:'+(n+1)+';--hull:'+cam+';--boom:\''+shots[own?other()?.p.shot||0:z.shot]+'\'">'+rows+'</div></div>'}
function adjacent(x){return [x-1,x+1,x-game.N,x+game.N].filter(y=>y>=0&&y<game.N**2&&(Math.abs(y-x)>1||Math.floor(y/game.N)===Math.floor(x/game.N)))}
function around(x){return seq(game.N**2).filter(y=>Math.abs(x%game.N-y%game.N)<=1&&Math.abs(Math.floor(x/game.N)-Math.floor(y/game.N))<=1)}
function cell(x,own){
if(view==='setup'){let a=game.sides[idx],l=line(x,lens[ship],vertical,game.N);if(l.length&&l.every(i=>!a.ships.some((q,j)=>ship!==j&&q.includes(i)))){a.ships[ship]=l;notice=names[ship]+' at '+coord(x)}else notice='Outside the board or overlapping. Try again.';return deployUI()}
if(own||view!=='battle'||other().marks[x]&&skill()!==0)return
let j=queue.indexOf(x);if(j>=0)queue.splice(j,1);else{if(queue.length>=quota())queue.shift();queue.push(x)}render()}
function skill(){return aim===-2?0:aim<0?-1:power(me().p.crew[aim])}
function quota(){return Math.min(game.N**2-Object.keys(other().marks).length,skill()===1||skill()===11?2:aim!==-1?1:game.salvo?afloat(me()).length:1)}
function enabled(a,j){if(j<0||a.used.includes(j)||j&&sunk(a,a.ships[j-1]))return false
let k=power(a.p.crew[j]);return k===2?afloat(a).some(l=>!a.shields.includes(a.ships.indexOf(l))):k===3?afloat(a).some(l=>l.some(x=>a.marks[x])):k===6?a.ships.some(l=>l.every(x=>!a.marks[x])):k===9?a.used.some(i=>power(a.p.crew[i])!==9):k===11?afloat(a).length<a.ships.length:true}
function selectPower(i){aim=aim===i?-1:i;queue=[];render()}
function objective(){let g=game;return ['Sink every enemy ship.','Sink the enemy carrier first.','Win without losing your carrier.','Survive '+Math.floor(g.N*g.k*.65)+' enemy turns.','Win within '+Math.ceil(g.N**2*.77)+' turns.'][g.objective]}
function battle(){
game.remaining=game.remaining??game.limit
render(true)
if(game.limit){clearInterval(timer);timer=setInterval(()=>{if(view!=='battle')return;if(--game.remaining<=0){aim=-1;queue=[];act(true)}else{$('time').textContent=game.remaining+'s';save()}},1000)}}
function render(fresh=false){
let y=scrollY,a=me(),b=other(),k=skill(),auto=[2,3,5,6,7,9,10].includes(k)&&k!==7
let saved=[...document.querySelectorAll('.water')].map(el=>el.scrollLeft)
view='battle';$('nav').innerHTML=btn('Save & exit','home()')+btn('Rules','guide()')+btn(zoom?'Fit grid':'Enlarge','zoom=!zoom;render()')+'<b id=time>'+(game.limit?game.remaining+'s':'')+'</b>'
$('app').innerHTML=`<div class=battle><div class=row>${face(a.p.crew[0])}<div class=bar><b>${flags[a.p.flag]} ${esc(a.p.name)} · ${esc(a.p.fleet)}</b><small>${modes[game.m]} · Turn ${a.turns+1} · ${objective()}</small></div></div>
<div class="box msg" role=status>${notice||game.log.slice(-2).join(' / ')||'Tap an enemy square, then fire.'}</div>
<div class=row>${btn(aim===-1?'Fire '+queue.length+'/'+quota():skills[k],'act()','go')}<small>${aim!==-1?tips[k]:queue.map(coord).join(', ')||'• miss · × hit · ✸ sunk'}</small>${aim!==-1?btn('Cancel','selectPower(aim)'):''}</div>
<div class=duo>${board(b,false)}${board(a,true)}</div>
${game.powers?'<b>Officers · one use each</b><div class=grid>'+a.p.crew.map((i,j)=>'<button '+(enabled(a,j)?'':'disabled')+' class="'+(aim===j?'active':'')+'" onclick="selectPower('+j+')">'+face(i)+esc(nm(i))+'<small>'+(j?names[j-1]:'Commander')+' · '+skills[power(i)]+'</small></button>').join('')+(a.sonar?btn('♥ Pair sonar','selectPower(-2)'):'')+'</div>':''}
<div class="box log">${game.log.slice().reverse().join('<br>')}</div></div>`
document.querySelectorAll('canvas').forEach(cv=>paint(cv,game.sea))
document.querySelectorAll('.water').forEach((el,i)=>el.scrollLeft=saved[i]||0);scrollTo(0,fresh?0:y);save()}
function shot(a,b,x){
if(b.marks[x])return ''
let j=b.ships.findIndex(l=>l.includes(x)),l=b.ships[j];a.fired++
if(b.shields.includes(j)){b.shields.splice(b.shields.indexOf(j),1);return coord(x)+' blocked'}
b.marks[x]=l?'h':'m';if(!l)return coord(x)+' miss'
a.hits++
if(sunk(b,l)){
if(game.powers&&pairs.some(pair=>pair.includes(b.p.crew[j+1])&&pair.every(i=>b.p.crew.includes(i))))b.bonus=1
return coord(x)+' sank '+names[j]}
return coord(x)+' hit'}
function resolve(a,b,j,q,skip=false){
let k=j===-2?0:j<0?-1:power(a.p.crew[j]),x=q[0],note='',bonus=false
if([2,3,6,9,10].includes(k))q=[];if(skip){q=[];note='Time expired'}
if(j>=0)a.used.push(j);if(j===-2)a.sonar--
if(k===0){scan=around(x);note='Sonar '+coord(x)+' · '+scan.filter(y=>!b.marks[y]&&(b.ships.flat().includes(y)||b.decoy===y)).length+' contacts';q=[]}
if(k===2){let l=afloat(a).find(l=>!a.shields.includes(a.ships.indexOf(l)));if(l)a.shields.push(a.ships.indexOf(l));note='Shielded '+names[a.ships.indexOf(l)]}
if(k===3){let y=afloat(a).flat().find(i=>a.marks[i]);delete a.marks[y];note='Repaired '+coord(y)}
if(k===4)q=[x-1,x,x+1].filter(v=>Math.floor(v/game.N)===Math.floor(x/game.N))
if(k===5)q=[shuffle(b.ships.flat().filter(i=>!b.marks[i]))[0]]
if(k===6){let l=a.ships.find(l=>l.every(y=>!a.marks[y])),loc=possible(l.length,game.N,new Set([...Object.keys(a.marks).map(Number),...a.ships.flat()]));if(!loc.length){a.used.pop();return 'No room to move'}a.ships[a.ships.indexOf(l)]=shuffle(loc)[0];note='Relocated'}
if(k===7){b.skip=true}
if(k===8)q=around(x).filter(y=>y>=x&&y%game.N>=x%game.N)
if(k===9){let i=a.used.findIndex(i=>power(a.p.crew[i])!==9);a.used.splice(i,1);note='Charge restored'}
if(k===10){a.decoy=shuffle(seq(game.N**2).filter(i=>!a.marks[i]&&!a.ships.flat().includes(i)))[0];note='Decoy deployed'}
if(a.bonus&&k===-1&&!skip){q.push(shuffle(seq(game.N**2).filter(i=>!b.marks[i]&&!q.includes(i)))[0]);a.bonus=0;note='Partner revenge · '}
flash=q.filter(i=>i!=null&&!b.marks[i]);let report=flash.map(i=>shot(a,b,i)).join(', ')
a.turns++
if(report&&Math.random()<.18)report+=' · '+esc(nm(a.p.crew[0]))+' — '+(report.includes('hit')||report.includes('sank')?shuffle(["“Good with your hands, Captain.”","“That’s my ex’s boat!”","“Oh, he felt that.”","“Right through the hull!”"])[0]:shuffle(["“The ocean sends its thanks.”","“Try flirting with him instead.”","“Somewhere, a fish is furious.”","“I won’t put that in the report.”"])[0])
game.log.push('P'+(game.t+1)+' · '+note+report);game.log=game.log.slice(-35)
}
function act(timeout=false){
let k=skill(),strict=![2,3,5,6,9,10].includes(k)
if(!timeout&&strict&&queue.length!==quota()){$('app').querySelector('.msg').textContent='Select '+quota()+' target(s).';return}
let err=resolve(me(),other(),aim,queue,timeout);if(err){notice=err;render();return}
clearInterval(timer);let survey=k===0?game.log.at(-1):'';aim=-1;queue=[];notice='';if(k!==0)scan=[]
if(ended())return
if(game.local){let summary=game.log.at(-1);flash=[];scan=[];switchSide();overlayResult(summary);return}
switchSide()
while(game.t===1){bot();if(ended())return;switchSide()}
notice=survey?survey+' / '+game.log.at(-1):'';battle()}
function switchSide(){game.t=1-game.t;if(me().skip){me().skip=false;game.log.push('P'+(game.t+1)+' disrupted');game.t=1-game.t}game.remaining=game.limit}
function overlayResult(s){page('<div class=veil><h2>Strike report</h2><p>'+s+'</p>'+btn('Conceal & pass','veil()','go')+'</div>','veil')}
function target(N,marks,lengths,wreck,difficulty,r=Math.random){
let pool=seq(N*N).filter(i=>!marks[i]),score=Array(N*N).fill(0),hits=seq(N*N).filter(i=>marks[i]==='h'&&!wreck.includes(i))
if(difficulty===0)return pool[Math.floor(r()*pool.length)]
for(let x of hits)for(let y of [x-1,x+1,x-N,x+N])if(y>=0&&y<N*N&&(Math.abs(x-y)>1||Math.floor(x/N)===Math.floor(y/N)))score[y]+=difficulty===1?4:100
if(difficulty>=2&&!hits.length)for(let x of pool)if((x+Math.floor(x/N))%2===0)score[x]+=difficulty===2?5:1
if(difficulty>=3){
let used=new Set([...wreck,...seq(N*N).filter(i=>marks[i]==='m')])
for(let len of lengths)for(let l of possible(len,N,used)){let h=l.filter(x=>marks[x]==='h').length;for(let x of l)score[x]+=1+h*h*(difficulty-2)*18}}
return pool.map(i=>[i,score[i]+r()*(difficulty===1?7:difficulty===5?.1:3)]).sort((a,b)=>b[1]-a[1])[0][0]}
function bot(){
let a=me(),b=other(),D=game.diff,j=-1
if(game.powers&&D>=2&&a.turns%(D>=4?2:4)===0)j=a.p.crew.findIndex((i,j)=>enabled(a,j)&&[1,3,4,5,8,11,...(D>=4?[2,7]:[])].includes(power(i)))
let wreck=b.ships.filter(l=>sunk(b,l)).flat(),sizes=afloat(b).map(l=>l.length),marks={...b.marks},q=[],k=j<0?-1:power(a.p.crew[j])
let n=[2,3,5].includes(k)?0:[1,11].includes(k)||game.m===7&&a.turns%3===2?2:game.salvo?afloat(a).length:1
for(let i=0;i<n;i++){let x=target(game.N,marks,sizes,wreck,D);if(x==null)break;q.push(x);marks[x]='m'}
resolve(a,b,j,q)}
function ended(){
let [a,b]=game.sides,o=game.objective
if(!afloat(b).length||o===1&&sunk(b,b.ships[0]))return end(0)
if(!afloat(a).length||o===2&&sunk(a,a.ships[0])||o===4&&a.turns>=Math.ceil(game.N**2*.77))return end(1)
if(o===3&&b.turns>=Math.floor(game.N*game.k*.65))return end(0)
return false}
function end(w){
let g=game,win=g.sides[w],reward=w===0||g.local?40:10
g.sides.forEach((a,i)=>{if(i&&!g.local)return;let x=d.profiles[i];x[i===w?'w':'l']++;x.streak=i===w?x.streak+1:0;x.s+=a.fired;x.h+=a.hits;for(let k of a.p.crew)d.cards[k]=1})
d.cash+=reward;d.history.unshift([day(),modes[g.m],win.p.name,g.sides[0].turns,w]);d.history=d.history.slice(0,100)
if(!w&&g.m===2)d.stage++
let more=''
if(!w&&g.m===3){
let a=g.sides[0];for(let x of Object.keys(a.marks).filter(x=>a.marks[x]==='h').slice(0,2))delete a.marks[x]
for(let x of Object.keys(a.marks))if(a.marks[x]==='m')delete a.marks[x]
a.hits=a.fired=0;g.round++;g.t=0;g.sides[1]=side({...g.sides[1].p,crew:crew(15,g.k)},place(g.N,g.k));g.log=[];more=btn('Continue · wave '+g.round,'resume()','go')
}else game=null
page('<div class=veil>'+face(win.p.crew[0])+'<span class=tag>'+banners[win.p.banner]+'</span><h2>'+esc(win.p.name)+' wins</h2><p>'+modes[g.m]+' · +'+reward+' coins</p>'+g.sides.map(a=>'<p>'+esc(a.p.name)+' · '+a.hits+' hits / '+a.fired+' shots</p>').join('')+more+btn('Port','home()')+'</div>','veil');return true}
function stats(){
let t=day(),weekly=d.history.filter(x=>x[0]>=t-(t+3)%7).length,goals=[['Visit',1,'login'+t],['Play today',d.history.some(x=>x[0]===t),'play'+t],['Five this week',weekly>=5,'week'+Math.floor((t+3)/7)],['First victory',d.profiles[0].w,'win'],['Fleet collector',Object.keys(d.cards).length>=20,'cards'],['Navigator',d.stage>5,'stage']]
page('<h2>Captain’s log</h2><div class=grid>'+d.profiles.map(x=>'<div class=box>'+face(x.crew[0])+'<b>'+esc(x.name)+'</b><small>'+['Cadet','Lieutenant','Commander','Captain','Admiral'][Math.min(4,Math.floor(x.w/3))]+' · '+x.w+' wins · '+x.l+' losses<br>'+x.streak+' streak · '+x.h+'/'+x.s+' hits</small></div>').join('')+'</div><h3>◈ '+d.cash+' · Rewards</h3>'+goals.map(([n,v,k])=>'<p>'+n+' · '+(d.rewards[k]?'★ Claimed':v?btn('Collect 25',"d.rewards[\'"+k+"\']=1;d.cash+=25;stats()"):'Pending')+'</p>').join('')+'<h3>Cosmetic shop</h3><p>All looks are free. Spend 20 coins to pin a foil captain card.</p><div class=grid>'+ids.map(i=>btn(face(i)+esc(nm(i))+'<small>'+skills[power(i)]+' · '+(d.cards[i]?'Served':'Available')+'</small>','pin('+i+')',d.rewards['p'+i]?'active':'')).join('')+'</div><h3>Recent matches</h3>'+d.history.map(([t,m,n,k])=>'<p>'+new Date(t*86400000).toISOString().slice(0,10)+' · '+m+' · '+esc(n)+' won in '+k+' rounds</p>').join(''))}
function pin(i){if(d.rewards['p'+i])return;if(d.cash<20)return alert('Earn 20 coins first.');d.cash-=20;d.rewards['p'+i]=1;let y=scrollY;stats();scrollTo(0,y)}
home()
