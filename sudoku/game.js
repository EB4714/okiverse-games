'use strict'
const $=id=>document.getElementById(id),dialog=$('dlg'),split=s=>s.split('|'),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const modes=split('Classic|Campaign|Daily Challenge|Endless|Time Attack|Sudden Death|Three Hearts|Zen|Mystery|Memory|Two Players|Puzzle Creator'),types=split('Standard|Diagonal|Jigsaw|Killer|Samurai|Odd & Even|Thermometer|Anti-Knight'),sizes=[4,6,9,12,16],diff=split('Gentle|Easy|Medium|Hard'),views=split('Pictures|Pictures + labels|Numbers + picture tray')
const rules=split('Fill every row, column and box once per symbol.|Both long diagonals must also have every symbol.|Follow the heavy outlines of the irregular regions.|Each dotted horizontal cage totals the gold clue. No repeats.|Five overlapping 9×9 boards. Shared squares count in both.|Gold O means odd. E means even.|Each horizontal pair increases from ● to tip in the arrow direction.|Matching values cannot be a chess knight’s move apart.')
const desc=split('Set your own pace.|5,000 numbered boards. Grid size and difficulty follow your level.|One shared 9×9 per UTC day.|Keep solving fresh boards.|Beat the countdown.|One wrong entry on Check ends the run.|Lose one heart per incorrect square on Check.|No clock or penalties.|Place a symbol to reveal its artwork.|Filled rows fade after 3 seconds. Tap a cell to peek.|Pass the device and race on the same board. Fastest finish wins.|Enter clues on a blank standard grid. Validate and share by code.')
const collections=split('Mixed characters|Manhwa covers|BL couples|Green flags|Red flags|Omegaverse|Alphas|Omegas|Guideverse|Beastverse|Historical BL|Fantasy BL|Supernatural BL|Mafia|Office romance|University BL|Fan favourites|Traditional numbers|Custom')
const ids=Object.keys(people).filter(i=>portraits[i]).map(Number),pool=t=>ids.filter(i=>people[i][3].includes(t)),covers=titles.map((_,i)=>'c'+i).filter(x=>!['c74','c253','c283'].includes(x)),pair=ids.filter(i=>!(i%2)&&people[i+1]&&portraits[i+1]&&people[i][1]===people[i+1][1]).map(i=>'p'+i)
const pickIds=(...a)=>a.flatMap(i=>[i,i+1]).filter(i=>ids.includes(i))
const pools=[ids,covers,pair,pool('Green flags'),pool('Red flags'),[...pool('Alphas'),...pool('Omegas')],pool('Alphas'),pool('Omegas'),[19,32,84,97,200,247].map(i=>'c'+i),[6,25,172,207,232].map(i=>'c'+i).concat([62,63]),pickIds(2,60,68,80,82,122),pickIds(32,48,60,80,82,100,122),pickIds(32,48,80,122),pickIds(4,18,26,54,134),pickIds(30,128,132),pickIds(20,66,76,90,120),pickIds(0,2,4,12,16,20,24,32,48,126),seq(16).map(i=>'n'+i)]
function nameOf(id){return /^c/.test(id)?titles[id.slice(1)]:/^p/.test(id)?people[id.slice(1)][1]:/^n/.test(id)?String(+id.slice(1)+1):people[id][0]}
const cache={}
function imageOf(id){if(/^c/.test(id))return '../reveal/covers/'+id.slice(1)+'.webp'
 return cache[id]??=URL.createObjectURL(new Blob([Uint8Array.from(atob(portraits[id]),ch=>ch.charCodeAt(0))],{type:'image/webp'}))}
function pic(id){
 if(/^n/.test(id))return nameOf(id)
 if(/^p/.test(id))return [0,1].map(j=>'<img alt="" style="width:50%;left:'+j*50+'%" src="'+imageOf(+id.slice(1)+j)+'">').join('')
 return '<img alt="" src="'+imageOf(id)+'">'
}
const btn=(label,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+label+'</button>',opts=(a,v)=>a.map((x,i)=>'<option value="'+i+'" '+(i===v?'selected':'')+'>'+x+'</option>').join(''),sel=(label,id,a,v)=>'<label>'+label+'<select id="'+id+'">'+opts(a,v)+'</select></label>'
let db={theme:1,frame:0,view:1,pack:0,custom:[],fav:[],won:0,seconds:0,streak:0,best:{},cleared:{},hints:0,checks:0,coins:0,players:[0,0],album:[],level:1},g,b,index=-1,pencil=false,zoom=1,checked=[],peek=-1,hidden=[],last=0
try{Object.assign(db,JSON.parse(localStorage.okiSudoku44||'{}'))}catch{}
function save(){try{localStorage.okiSudoku44=JSON.stringify(db)}catch{$('msg').textContent='Storage full or unavailable. Keep this tab open.'}}
function modal(t,s){dialog.innerHTML='<div class="row"><h2>'+t+'</h2>'+btn('Close','dialog.close()')+'</div>'+s;if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
const day=()=>Math.floor(Date.now()/86400000),clock=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0')
function setup(){
 modal('New game','<p>Starting a board replaces the current one.</p>'+sel('Mode','mode',modes,g.m)+'<p id="description"></p><div class="grid">'+sel('Grid','size',sizes.map(x=>x+' × '+x),sizes.indexOf(g.n))+sel('Difficulty','diff',diff,g.d)+sel('Variant · 9×9','variant',types,g.v)+'<label id="levels">Campaign level · 1–5000<input type=number min=1 max=5000 id="level" value="'+db.level+'"></label></div><p id="rule"></p><div id="import"><textarea id="code" placeholder="Optional puzzle code"></textarea></div><nav>'+btn('Start board','launch()','go')+btn('Choose artwork','studio()')+'</nav><p id="error"></p>')
 function update(){
 let m=+$('mode').value,v=+$('variant').value
 $('description').textContent=desc[m];$('levels').hidden=m!==1;$('import').hidden=m!==11
 $('variant').disabled=[1,2,11].includes(m);$('size').disabled=[1,2].includes(m)||m!==11&&!!v;$('diff').disabled=[1,2,11].includes(m)
 $('rule').textContent=rules[$('variant').disabled?0:v]
 }
 $('mode').onchange=$('variant').onchange=update;update()
}
function launch(){
 let m=+$('mode').value,v=m===11?0:+$('variant').value,n=v?9:sizes[+$('size').value],level=+$('level').value
 if(m===1){if(!Number.isInteger(level)||level<1||level>5000)return $('error').textContent='Choose a whole number from 1 to 5000.';db.level=level}
 let code=$('code').value.trim()
 if(m===11&&code){
 if(!sizes.some(x=>x*x===code.length)||!/^[0-9a-g]+$/i.test(code))return $('error').textContent='Invalid code. Paste the full string of clues.'
 n=Math.sqrt(code.length);let a=[...code].map(x=>parseInt(x,17))
 if(a.some(i=>i>n))return $('error').textContent='Symbol outside grid range.'
 return start(m,n,0,0,a)
 }
 start(m,n,v,+$('diff').value)
}
function start(m=0,n=9,v=0,d=1,custom){
 let seed=Math.floor(Math.random()*4294967296)
 if(m===1)({n,v,d,seed}=campaign(db.level))
 if(m===2){n=9;v=0;d=2;seed=day()}
 b=build(n,v,seed)
 let clues=m===11?Array(n*n).fill(0):generate(b,d,seed)
 db.game=g={m,n,v,d,seed,clues,a:custom||clues.slice(),notes:clues.map(()=>0),undo:[],redo:[],time:0,hp:m===5?1:3,editing:m===11,limit:b.active.filter(i=>!clues[i]).length*[35,25,18,12][d],hints:0}
 setPack(db.pack);resetUI()
}
function setPack(i){
 pools[18]=db.custom
 if(pools[i].length<g.n)i=0
 db.pack=i;g.art=(i===17?pools[i]:mix(pools[i],random(g.seed+379))).slice(0,g.n)
}
function resetUI(){
 dialog.close();index=b.active.find(i=>!g.clues[i])??0;checked=[];pencil=false;zoom=innerWidth<760&&b.L>9?Math.ceil(b.L*36/Math.max(260,innerWidth-34)*2)/2:1;hidden=[];peek=-1
 $('msg').textContent=desc[g.m];last=Date.now();draw();save()
}
function issues(){
 let out=new Set
 for(let i of b.active)if(g.a[i]&&!(mask(b,g.a,i)&1<<(g.a[i]-1)))out.add(i)
 return out
}
function symbol(i,board){
 if(!i)return ''
 let id=g.art[i-1]
 if(db.pack===17||board&&db.view===2||g.m===8&&!b.active.some(k=>!g.clues[k]&&g.a[k]===i))return i
 return pic(id)+(db.view?'<b>'+i+'</b>':'')
}
function draw(){
 let {n,v,a,clues,m}=g,L=b.L,bad=issues(),board=$('board'),freq=Array(n+1).fill(0)
 $('top').innerHTML='<strong>'+modes[m]+(m===1?' · '+db.level:m===10?' · P'+(g.first==null?1:2):'')+'</strong><span>'+a.filter(Boolean).length+' / '+b.active.length+'</span><span id="time"></span>'+btn('Ⅱ Pause','pause()')
 time()
 board.style.setProperty('--n',L);board.style.width=zoom*100+'%'
 let seen=new Set(b.peers[index]);let root=Math.ceil(Math.sqrt(n))
 board.innerHTML=a.map((x,i)=>{
 if(b.region[i]===undefined)return '<div></div>'
 if(x)freq[x]++
 let cell='cell'+(clues[i]?' given':'')+(seen.has(i)?' peer':'')+(x&&a[index]===x?' match':'')+(index===i?' chosen':'')+(bad.has(i)||checked.includes(i)?' bad':'')+(i>=L&&b.region[i]!==b.region[i-L]?' u':'')+(i%L&&b.region[i]!==b.region[i-1]?' l':'')
 let e=b.marks[i],mark=v===1&&(i%10===0||i%8===0&&i>0&&i<80)?'✦':v===5&&i in b.parity?b.parity[i]?'O':'E':v===3&&!e.j?e.total:v===6&&e&&!e.j?(e.a[0]<e.a[1]?'●→':'←●'):''
 let notes=seq(n).map(j=>(g.notes[i]&1<<j?(j+1).toString(17).toUpperCase():' ')+((j+1)%root?'':'\n')).join('')
 let content=hidden.includes(Math.floor(i/L))&&i!==peek?'·':x?symbol(x,true):'<span>'+notes+'</span>'
 return '<button aria-label="Row '+(1+Math.floor(i/L))+' column '+(i%L+1)+' value '+x+'" class="'+cell+'" onclick="focusCell('+i+')" style="'+(v===3&&e.j===0?'border-left:3px dashed #c5732c;':'')+'">'+content+(mark!==''?'<em>'+mark+'</em>':'')+'</button>'
 }).join('')
 $('tray').style.gridTemplateColumns='repeat('+root+',1fr)';$('tray').style.setProperty('--mobile',n<=6?n:Math.ceil(n/2))
 $('tray').innerHTML=g.art.map((id,j)=>btn(symbol(j+1,false)+'<small>'+((m===8&&!a.some((x,i)=>x===j+1&&!clues[i]))?'?':((v===4?41:n)-freq[j+1]))+'</small>','put('+(j+1)+')',freq[j+1]===n&&v!==4?'used':'')).join('')
 $('info').innerHTML='<small>'+types[v]+' · '+n+'×'+n+' · '+diff[g.d]+([5,6].includes(m)?' · '+'♥'.repeat(g.hp):'')+'</small><p>'+rules[v]+(v===4?' Counts show remaining placements across the five grids.':'')+'</p><select aria-label="Display" onchange="db.view=+this.value;save();draw()">'+opts(views,db.view)+'</select>'
 $('tools').innerHTML=btn('−','scale(-.5)')+btn('Zoom +','scale(.5)')+btn('Undo','undo(0)')+btn('Redo','undo(1)')+btn('Erase','put(0)')
 $('controls').innerHTML=g.editing?btn('Validate','validate()','go')+btn('Share code','share()'):btn('Notes','pencil=!pencil;draw()',pencil?'on':'')+btn('Auto notes','autoNotes()')+btn('Hint','hint()')+btn('Artwork','studio()')+btn('Check','check()','go')+btn('Guide','help()')
}
function scale(d){zoom=Math.min(4,Math.max(1,zoom+d));draw()}
function focusCell(i){index=i;peek=i;if(g.m===9)g.fade=Date.now()+3000;draw();$('msg').textContent=g.a[i]&&g.m!==8?nameOf(g.art[g.a[i]-1]):'Row '+(Math.floor(i/b.L)+1)+' · Column '+(i%b.L+1)}
function snap(){return [g.a.slice(),g.notes.slice(),index]}
function record(){g.undo.push(snap());if(g.undo.length>80)g.undo.shift();g.redo=[]}
function undo(redo){
 if(g.over||g.wait)return
 let src=redo?g.redo:g.undo;if(!src.length)return
 ;(redo?g.undo:g.redo).push(snap());[g.a,g.notes,index]=src.pop();changed()
}
function changed(){
 checked=[];hidden=[];peek=-1;g.fade=Date.now()+3000;save();draw()
 $('msg').textContent=issues().size?'Red cells conflict with a visible rule.':''
 if(!g.editing&&b.active.every(i=>g.a[i]===b.sol[i]))finish(true)
}
function put(x){
 if(g.over||g.wait||g.clues[index]||x>g.n)return
 record()
 if(pencil&&x&&!g.editing&&!g.a[index])g.notes[index]^=1<<(x-1)
 else{g.a[index]=x;g.notes[index]=0;if(x)for(let j of b.peers[index])g.notes[j]&=~(1<<(x-1))}
 changed()
}
function autoNotes(){if(g.over||g.editing)return;record();for(let i of b.active)g.notes[i]=g.a[i]?0:mask(b,g.a,i);changed()}
function check(){
 if(g.over||g.editing)return
 db.checks++;checked=b.active.filter(i=>g.a[i]&&g.a[i]!==b.sol[i])
 if(checked.length&&[5,6].includes(g.m)){
 g.hp=Math.max(0,g.hp-checked.length)
 if(!g.hp){draw();return finish(false)}
 for(let i of checked)g.a[i]=0
 }
 $('msg').textContent=checked.length?checked.length+' incorrect entries. Review the marked cells.':'All entries so far are correct.'
 save();draw()
}
function hint(){
 if(g.over||g.editing)return
 db.hints++;g.hints++;save()
 let cells=b.active.filter(i=>!g.a[i]),hintAt=(i,s)=>{focusCell(i);$('msg').textContent+= ' · '+s}
 if(issues().size||cells.some(i=>!mask(b,g.a,i)))return $('msg').textContent='A visible constraint blocks progress. Undo an entry or press Check.'
 for(let i of cells){let m=mask(b,g.a,i);if(m&&!(m&(m-1)))return hintAt(i,'Naked single. Cross out symbols excluded by the highlighted neighbours and special rules. Only one remains.')}
 for(let group of b.groups)for(let j=1;j<=g.n;j++){
 let a=group.filter(i=>!g.a[i]&&mask(b,g.a,i)&1<<(j-1))
 if(a.length===1)return hintAt(a[0],'Hidden single. Look for the only place for symbol '+j+' in '+(group.every(k=>Math.floor(k/b.L)===Math.floor(a[0]/b.L))?'this row':group.every(k=>k%b.L===a[0]%b.L)?'this column':'this outlined group')+'.')
 }
 cells.sort((i,j)=>mask(b,g.a,i).toString(2).split('1').length-mask(b,g.a,j).toString(2).split('1').length)
 if(cells.length)hintAt(cells[0],'Try Auto notes. Follow one candidate until a conflict appears, then undo your trial.')
}
function validate(){
 let s=solve(b,g.a)
 if(s.count!==1||!g.a.includes(0))return $('msg').textContent=s.count<0?'Search limit reached. Add more clues.':s.count===0?'Contradictory clues.':s.count===2?'More than one solution. Add a clue.':'Leave at least one blank.'
 g.solution=b.sol=s.answer;g.clues=g.a.slice();g.editing=false;g.undo=[];g.redo=[];g.time=0;resetUI();$('msg').textContent='Unique solution confirmed. Ready to play.'
}
function share(){modal('Puzzle code','<p>Paste into New game → Puzzle Creator. Zero means blank. A–G represent 10–16.</p><textarea readonly rows=6 onclick="this.select()">'+(g.editing?g.a:g.clues).map(x=>x.toString(17)).join('')+'</textarea>')}
function pause(){modal('Paused','<p>The clock is stopped.</p>'+btn('Resume','dialog.close()','go'));$('board').style.visibility='hidden'}
dialog.onclose=()=>{$('board').style.visibility='';last=Date.now();if(g.wait&&!dialog.open)handoff()}
function handoff(){modal('Pass the device','<p>Player one finished. Player two gets the same clues.</p>'+btn('Ready','g.wait=false;resetUI()','go'));$('board').style.visibility='hidden'}
function time(){$('time').textContent=g.m===7||g.editing?'':clock(g.m===4?Math.max(0,g.limit-g.time):g.time)}
setInterval(()=>{
 if(!g||document.hidden||dialog.open||g.over||g.editing||g.wait){last=Date.now();return}
 if(Date.now()-last>=1000){last+=1000;g.time++;time();if(g.time%5===0)save();if(g.m===4&&g.time>=g.limit)finish(false)}
 if(g.m===9&&g.fade&&Date.now()>g.fade){peek=-1;hidden=seq(b.L).filter(y=>b.active.filter(i=>Math.floor(i/b.L)===y).every(i=>g.a[i]));g.fade=0;draw()}
},250)
function finish(win){
 if(g.over)return
 if(g.m===10&&g.first==null){g.first=g.time;g.time=0;g.a=g.clues.slice();g.notes.fill(0);g.undo=[];g.redo=[];g.wait=true;save();return handoff()}
 let key=g.n+'×'+g.n+' '+types[g.v]+' '+diff[g.d],text=''
 if(win){
 db.won++;db.seconds+=g.time;db.streak++;db.coins+=g.n
 db.best[key]=Math.min(db.best[key]??Infinity,g.time)
 if(g.m===1)db.cleared[db.level]=true
 db.album=[...new Set([...db.album,...g.art.filter(x=>!/^n/.test(x))])]
 if(g.m===10){text='P1 '+clock(g.first)+' · P2 '+clock(g.time)+' · '+(g.first===g.time?'Draw':g.first<g.time?'Player one wins':'Player two wins');if(g.first!==g.time)db.players[+(g.first>g.time)]++}
 }else db.streak=0
 if(g.m===9){hidden=[];draw()}
 g.over=win?'Solved':'Run ended';g.text=text;save();summary()
}
function summary(){
 let won=g.over==='Solved'
 modal(g.over,'<p>'+g.text+' '+(g.m===7?'':clock(g.time))+' · '+g.hints+' hints</p><nav>'+btn(g.m===1?'Next level':'Play again','again()','go')+btn('New game','setup()')+(won?btn('Certificate & grid','certificate()'):'')+(g.m===11?btn('Share','share()'):'')+'</nav>')
 $('controls').innerHTML=btn('Results','summary()')
}
function again(){
 if(g.m===1&&g.over==='Solved')db.level=db.level%5000+1
 if(g.m===11)return setup()
 start(g.m,g.n,g.v,g.d)
}
function certificate(){
 let cv=document.createElement('canvas'),c=cv.getContext('2d'),L=b.L
 cv.width=1100;cv.height=1340;c.fillStyle='#fff7db';c.fillRect(0,0,1100,1340);c.fillStyle='#123c37';c.textAlign='center';c.font='bold 65px Georgia';c.fillText('OkiVerse Sudoku',550,100);c.font='30px Georgia';c.fillText('Completed · '+types[g.v]+' · '+g.n+'×'+g.n+(g.m===7?'':' · '+clock(g.time)),550,165)
 let size=1000/L;c.font='bold '+size*.48+'px Georgia'
 for(let i of b.active){let x=50+i%L*size,y=220+Math.floor(i/L)*size;c.fillStyle=g.clues[i]?'#e1d6bc':'white';c.fillRect(x,y,size,size);c.strokeRect(x,y,size,size);c.fillStyle='#123c37';c.fillText(g.a[i],x+size/2,y+size*.67)}
 let a=document.createElement('a');a.href=cv.toDataURL();a.download='OkiVerse-Sudoku.png';a.click()
}
const themes=split('Black & gold|Japanese garden|Palace|Dark academia|Pink stationery|Midnight city|Forest|Ocean|Gothic|Cherry blossom|Light|Dark|Custom photo')
const backgrounds=['#191719','#e8eddc','#722e27','#352b28','#ffe3ec','#172045','#184535','#b1dfef','#331b3d','#ffe8db','#fbfaf6','#171a21','#213940']
const patterns=['repeating-linear-gradient(45deg,transparent 0 25px,#d7af5322 26px 27px)','repeating-radial-gradient(ellipse at bottom left,transparent 0 24px,#50816a1a 25px 27px)','repeating-linear-gradient(90deg,#ffc25a22 0 5px,transparent 5px 56px)','repeating-linear-gradient(115deg,#0002 0 10px,transparent 10px 42px)','repeating-linear-gradient(#c4406322 0 1px,transparent 1px 26px)','radial-gradient(ellipse at top,#653aa8,transparent 70%)','linear-gradient(135deg,#0a2525,#528447)','repeating-radial-gradient(ellipse at top,transparent 0 36px,#fff4 37px 42px)','radial-gradient(ellipse,#a32450,transparent)','radial-gradient(circle at 12% 90%,#f198b3,transparent 65%)','none','none','none']
function theme(){
 let i=db.theme,dark=[0,2,3,5,6,8,11,12].includes(i),o=document.body.style
 for(let [k,v] of Object.entries({bg:backgrounds[i],pattern:i===12&&db.wall?'linear-gradient(#0005,#0005),url('+db.wall+') center/cover':patterns[i],head:dark?'#fff6db':'#123934',accent:dark?'#ffce83':'#a63353',edge:['#a88848','#a33c54','#438876','#5a55ab'][db.frame],paper:dark?'#20212c':'#fffaf0',ink:dark?'#faf1db':'#163b36',hot:dark?'#ffab90':'#ae2745'}))o.setProperty('--'+k,v)
}
function studio(){
 pools[18]=db.custom
 modal('Artwork studio','<p>Choose '+g.n+' or more symbols. Changing artwork keeps your moves.</p><div class="grid">'+collections.map((x,i)=>'<button '+(i!==18&&pools[i].length<g.n?'disabled':'')+' onclick="'+(i===18?'custom()':'pack('+i+')')+'" class="'+(i===db.pack?'on':'')+'">'+(db.fav.includes(i)?'♥ ':'')+x+' · '+pools[i].length+'</button>').join('')+'</div>'+btn('♥ Toggle favourite','favorite()')+' '+btn('Shuffle artwork','g.art=mix(g.art);save();draw();dialog.close()')+'<h3>Cosmetic shop · all free</h3>'+sel('Background','theme',themes,db.theme)+sel('Frame','frame',['Old gold','Rose','Jade','Iris'],db.frame)+'<label>Custom background<input id="upload" type=file accept="image/*"></label>')
 for(let id of ['theme','frame'])$(id).onchange=()=>{db[id]=+$(id).value;theme();save()}
 $('upload').onchange=async e=>{let file=e.target.files[0];if(!file)return;let im=await createImageBitmap(file),cv=document.createElement('canvas'),r=Math.min(1,1440/Math.max(im.width,im.height));cv.width=im.width*r;cv.height=im.height*r;cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);db.wall=cv.toDataURL('image/jpeg',.8);db.theme=12;theme();save();studio()}
}
function favorite(){db.fav=db.fav.includes(db.pack)?db.fav.filter(i=>i!==db.pack):db.fav.concat(db.pack);save();studio()}
function pack(i){setPack(i);save();draw();dialog.close()}
function gallery(a,edit=false){return '<div class="gallery">'+a.map(x=>'<button '+(edit?'onclick="toggle(this,'+JSON.stringify(x).replaceAll('"','&quot;')+')"':'')+' class="'+(edit&&db.custom.includes(x)?'on':'')+'"><div style="position:relative;aspect-ratio:1">'+pic(x)+'</div>'+esc(nameOf(x))+'</button>').join('')+'</div>'}
function custom(){modal('Build a set','<p id="count"></p>'+btn('Apply','if(db.custom.length>=g.n)pack(18)','go')+' '+btn('Clear','db.custom=[];custom();save()')+gallery([...ids,...covers,...pair],true));count()}
function count(){$('count').textContent=db.custom.length+' selected · choose at least '+g.n}
function toggle(el,x){if(db.custom.includes(x))db.custom=db.custom.filter(y=>y!==x);else db.custom.push(x);el.classList.toggle('on');count();save()}
function stats(){
 modal('Records','<p>'+db.won+' solved · '+db.streak+' streak · '+db.coins+' coins · '+Object.keys(db.cleared).length+'/5000 campaign</p><p>'+db.hints+' hints · '+db.checks+' checks · '+clock(db.seconds)+' solving time on wins</p><p>Local wins · P1 '+db.players[0]+' / P2 '+db.players[1]+'</p>'+(db.reward===day()?'Daily coins claimed':btn('Daily gift +20','db.reward=day();db.coins+=20;save();stats()'))+'<p>'+['First solve','Ten boards','Century','Five in a row','Art collector'].map((x,i)=>([db.won,db.won>=10,db.won>=100,db.streak>=5,db.album.length>=20][i]?'★ ':'☆ ')+x).join(' · ')+'</p><details><summary>Best times</summary>'+Object.entries(db.best).map(([k,t])=>'<p>'+k+' · '+clock(t)+'</p>').join('')+'</details><h3>Artwork from solved boards</h3>'+gallery(db.album))
}
function help(step=0){
 modal('How to play','<p>'+['Each picture stands for one number. Select a square, then tap a picture in the tray. Its corner counter shows how many placements remain.','Each symbol belongs once in every row, column and outlined region. Try this row. Which number fits 1 · 3 · _ · 4?','Use Notes to mark possibilities. Auto notes uses visible constraints. On large boards A–G mean 10–16. Use arrows and 1–9 or A–G, N for notes and Delete to erase.','Only visible rule conflicts turn red automatically. Check compares entries to the solution. In Sudden Death and Three Hearts, wrong entries cost lives only when you press Check.'][step]+'</p>'+(step===1?[1,2,3,4].map(i=>btn(i,i===2?'help(2)':"this.textContent='Try again'")).join(''):step===3?btn('Ready','dialog.close()','go'):btn('Next','help('+(step+1)+')','go'))+'<p>'+desc[g.m]+' '+rules[g.v]+'</p>')
}
document.onkeydown=e=>{
 if(dialog.open||g.over||e.ctrlKey||e.metaKey||e.target.tagName==='SELECT')return
 let k=e.key.toLowerCase(),dir={arrowup:-b.L,arrowdown:b.L,arrowleft:-1,arrowright:1}[k]
 if(dir){e.preventDefault();if(b.region[index+dir]!=null)focusCell(index+dir)}
 else if(/^[1-9a-g]$/.test(k))put(parseInt(k,17))
 else if(['delete','backspace'].includes(k))put(0)
 else if(k==='n'){pencil=!pencil;draw()}
}
theme()
if(db.game){g=db.game;b=build(g.n,g.v,g.seed);if(g.solution)b.sol=g.solution;resetUI();if(g.wait)handoff();else if(g.over)summary()}
else start()
window.addEventListener('pagehide',save)
