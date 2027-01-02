const split=s=>s.split('|'),ids=Object.keys(people).map(Number),$=i=>document.getElementById(i),app=$('app'),box=$('box'),pick=a=>a[Math.floor(Math.random()*a.length)]
const cats=split('Mixed characters|Green flags|Red flags|Black flags|Alphas|Omegas|Guides|Espers|Beastverse|Historical|Fantasy|Mafia|Office romance|University|Athletes|Supernatural|Canon couples|Rivals|Custom favourites')
;['Guiding Light','His Perfect Guide','Howling Under the Moonlight','King of Wolves','The Fox’s Love Refresher'].forEach((v,i)=>people[[200,247,172,207,232][i]]=[v,'Series cover'])
for(let [id,v] of Object.entries({319:'The S-Class Guide as Sweet as Honey',332:'Guiding Hazard',384:'A Guide Out to Succeed',397:'Special Guidance'}))people[id]=[v,'Series cover']
const pairs=[[12,13],[16,17],[20,21],[22,83],[23,37],[24,88],[28,29],[30,31],[32,33],[35,36],[44,45],[65,66],[81,82],[85,109],[97,98],[100,101],[108,116],[120,121],[122,123],[132,133]]
function pool(){return [ids,...[1,2].map(j=>ids.filter(i=>people[i][3].includes(cats[j]))),[5,9,25,91],...[4,5].map(j=>ids.filter(i=>people[i][3].includes(cats[j]))),[319,384,200],[332,397,247],[61,62,172,207,232],[2,3,60,67,68,69,81,82,122,123],[32,33,48,49,79,80,100,101],[4,5,18,19,26,54,134],[30,31,128,129,132,133],[20,21,65,66,76,89,90,120,121],[0,44,108],[32,33,48,49,79,80,122,123],pairs.flat(),[20,21,65,66,126,127],db.fav][db.cat]}
const pic=i=>'<img alt="" src="'+(i<0?db['img'+i]:'data:image/webp;base64,'+portraits[i])+'">',nameOf=i=>i<0?'Guest '+(-i):people[i][0]
const modes=split('Classic|Campaign|Endless|Daily Challenge|Time Attack|Limited Moves|Survival|Speedrun|Couples|Matchmaker|Chaos|Nightmare|Zen|Multiplayer|Puzzle Creator|Custom')
const mechanics=split('Rotate|Slide|Swap|Two couples|Colour match|Overpass|Locks|One way|Portals|Repairs|Hidden|Move budget|Valves|Branches|Rubble|Underground|Wildcards|Decoys')
const rules=split('Tap a pipe to turn it clockwise.|Slide a pipe next to the empty square. No rotations.|Tap two pipes to trade their positions.|Connect A to A and B to B.|Each pipe carries only the colour of its sockets.|The bridge keeps the two streams separate.|Bolted pipes stay in place.|Follow the arrows from the source.|Flow jumps between the two purple portals.|Tap cracked joints to repair them first.|Tap a covered tile to expose it.|Finish within the move budget.|Tap the red wheels to open them.|Supply both matching destinations.|Stone blocks cannot carry flow.|Water passes between the violet shafts. Switch floors to complete the line.|Tap a star to select its shape.|Avoid the red decoy drain.')
const themes=split('Luxury penthouse|Secret garden|Hot spring|Korean palace|Vampire mansion|Underwater kingdom|Magical academy|Industrial basement|Cyberpunk city|Winter palace|Blossom courtyard|University notebook|Café|Mafia headquarters|Celestial realm|Infernal realm|Strawberry kitchen|Abandoned lab|Fairy forest|Minimalist|Custom')
const materials=split('Copper|Steel|Glass|Brass|Gold|Obsidian|Bamboo|Stone|Crystal|Neon|Candy stripe|Vines|Ice|Ceramic|Magic|Plumbing')
const metals=split('e69057|adbcca|9cdce0|b89147|ffd259|686182|9dac51|938e86|caafff|51f8e1|fb6e92|59ad66|a2dcff|f8efe2|ab76fc|b2bdb3')
const liquids=split('Water|Liquid hearts|Magic|Petals|Blood|Wine|Strawberry milk|Honey|Moonlight|Lava|Ice|Electricity|Rainbow|Bubbles|Pheromones|Guiding energy')
const tones=split('56efff|ff6197|bf86ff|ffbcc8|ed2245|d84e81|ff9bbd|ffb522|ffffcf|ff5423|bcfaff|fffb4b|ff96dc|85ffe8|e190fe|7baeff')
const palettes=split('302a3c|144532|603f31|173d40|510f2b|06415d|332354|393432|201240|406285|5c304e|303f64|563725|331e22|1b255a|5c221d|763044|1a4145|233e36|18252b|153741')
let db={mode:1,size:1,kind:0,theme:3,metal:0,liquid:0,tone:0,cat:16,chars:[30,31],fav:[],recent:[],stars:{},records:{},wins:0,days:[],liked:[],speed:1,left:0,still:0,contrast:0,auto:1,color:'#174447',time:0,budget:0,world:0}
try{Object.assign(db,JSON.parse(localStorage.okiPipes51||'{}'))}catch{}
function save(){try{localStorage.okiPipes51=JSON.stringify(db)}catch{$('warning').textContent='Storage full or unavailable. Changes are temporary.'}}
const btn=(t,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+t+'</button>',field=(k,t,l)=>'<label>'+t+'<select id="'+k+'" onchange="change(this)">'+l.map((v,i)=>'<option '+(i===db[k]?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'
function modal(title,h){box.innerHTML='<div class=row><small>'+title+'</small>'+btn('Done','box.close()')+'</div>'+h;if(!box.open)box.showModal();box.scrollTop=0}
function theme(){
 let j=db.theme,s=document.body.style
 s.setProperty('--base',j===20?db.color:'#'+palettes[j])
 let line=(a,n)=>'repeating-linear-gradient('+a+'deg,transparent 0 '+(n-1)+'px,#fff6d320 '+n+'px)',star='✦❧♨❖♜≈✧⚙⌘❄✿✎☕♠☾♨♡⚗♧'[j]||'',tile='<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><text x="48" y="60" fill="#fff1be" fill-opacity=".13" font-size="36" text-anchor="middle">'+star+'</text></svg>'
 s.setProperty('--texture',j===20&&db.photo?'url('+db.photo+') center/cover':j>=19?'none':'url("data:image/svg+xml,'+encodeURIComponent(tile)+'"),'+line([125,45,90,0,60,155,45,90,90,60,135,0,92,45,30,115,90,0,55][j],j===2||j===12?13:48)+','+line(j===11?90:j%2?-45:0,j===11?24:96))
 document.body.className=(db.left?'left ':'')+(db.still?'still':'')
 s.setProperty('--speed',[2.4,1.25,.65][db.speed]+'s')
}
let side=0
function change(e){
 db[e.id]=e.selectedIndex
 if(e.id==='cat'&&pool().length>=2)db.chars=choosePair()
 save();theme()
 if(box.open){if(e.id==='cat')gallery(side);else design()}
 refresh()
}
function design(){modal('Design studio','<div class=grid>'+field('theme','Environment',themes)+field('metal','Pipe finish',materials)+field('liquid','Flow',liquids)+field('speed','Animation',['Slow','Normal','Fast'])+field('contrast','Colour assist',['Standard','High contrast'])+field('still','Motion',['Animated','Still'])+field('left','Controls',['Right handed','Left handed'])+field('tone','Humour',['SFW','Mature','Unhinged'])+'</div>'+(db.theme===20?'<input type=color value="'+db.color+'" onchange="db.color=this.value;save();theme()">'+upload(0)+btn('Remove photo',"db.photo='';theme();save()"):'')+'<p>Design changes apply immediately.</p>')}
function upload(i){return '<label>Upload '+(i?'portrait':'background')+'<input type=file accept="image/*" onchange="loadPic(this.files[0],'+i+')"></label>'}
async function loadPic(f,i){if(!f)return;try{let im=await createImageBitmap(f),c=document.createElement('canvas'),r=Math.min(1,(i?360:1200)/Math.max(im.width,im.height));c.width=im.width*r;c.height=im.height*r;c.getContext('2d').drawImage(im,0,0,c.width,c.height);db[i?'img'+i:'photo']=c.toDataURL('image/webp',.9);if(i)choose(i);save();theme()}catch{alert('Please choose a readable image.')}}
function choosePair(canon=false,exclude=[]){
 let a=pool();if(a.length<2)a=ids
 let set=canon||db.cat===16?pairs:shuffle(a).map((i,j,l)=>[i,l[(j+1)%l.length]])
 let available=set.filter(p=>p.every(x=>!exclude.includes(x)))
 return shuffle(available.length?available:set).sort((a,b)=>a.filter(i=>db.recent.includes(i)).length-b.filter(i=>db.recent.includes(i)).length)[0].slice()
}
function gallery(j){side=j;modal('Choose portrait '+(j+1),field('cat','Collection',cats)+upload(-j-1)+'<input placeholder="Search characters or titles" oninput="list(this.value)"><div id=list class="tiles gallery"></div>');list('')}
function list(v){$('list').innerHTML=pool().filter(i=>people[i].slice(0,2).join(' ').toLowerCase().includes(v.toLowerCase())).map(i=>'<div>'+btn(pic(i)+nameOf(i)+'<small>'+people[i][1]+'</small>','choose('+i+')')+btn(db.fav.includes(i)?'♥':'♡','favourite('+i+')')+'</div>').join('')||'Tap ♡ in another collection to add favourites.'}
function favourite(i){db.fav=db.fav.includes(i)?db.fav.filter(x=>x!==i):db.fav.concat(i);save();list('')}
function choose(i){
 if(db.cat===16&&i>=0){db.chars=pairs.find(p=>p.includes(i)).slice();if(db.chars[side]!==i)db.chars.reverse()}
 else{if(db.chars[1-side]===i)db.chars.reverse();db.chars[side]=i}
 db.auto=0;save();box.close();refresh()
}
function color(c){return db.contrast?c===1?'#42deff':'#ffb52f':c===1?'#'+tones[db.liquid]:[0,11,13,15].includes(db.liquid)?'#ff84ac':'#5eeeff'}
const paths={1:'M50 0V50',2:'M100 50H50',4:'M50 100V50',8:'M0 50H50',3:'M50 0Q50 50 100 50',6:'M100 50Q50 50 50 100',9:'M0 50Q50 50 50 0',12:'M50 100Q50 50 0 50',5:'M50 0V100',10:'M0 50H100'}
function tube(m,c,tint,enter){
 let path=paths[m]||dirs.filter(d=>m&d).map(d=>paths[d]).join(''),metal='#'+metals[db.metal]
 let particles=''
 if(c){
 let glyph=['','♥','✦','❀','♦','✧','♡','⬡','☾','✴','❄','ϟ','✦','○','✧','✶'][db.liquid]
 if(glyph&&!db.still&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 for(let d of dirs.filter(d=>m&d)){
 let pathD=paths[d]
 if(enter!==d)pathD='M50 50L'+({1:'50 0',2:'100 50',4:'50 100',8:'0 50'})[d]
 particles+='<text text-anchor="middle" y="6" font-size="17" fill="#fffce4">'+glyph+'<animateMotion path="'+pathD+'" dur="'+[1.8,1.1,.7][db.speed]+'s" repeatCount="indefinite"/></text>'
 }
 }
 }
 let stroke=(w,x,extra='')=>'<path d="'+path+'" fill="none" stroke="'+x+'" stroke-width="'+w+'" stroke-linejoin="round" '+extra+'/>'
 let extra=[10,11,14,6].includes(db.metal)?stroke(37,'#fff6','stroke-dasharray="5 16"'):''
 return stroke(48,'#090f18')+stroke(42,metal)+extra+stroke(33,'#0006')+stroke(25,'#0c1a25')+stroke(17,c?color(c):'#28404a')+(c?stroke(8,db.liquid===12?'#ffec44':'#ffffffba','class="fluid" stroke-dasharray="'+[15,6,12,7,16,21,24,29,34,10,8,4,18,5,28,12][db.liquid]+' 10"'):'')+dirs.filter(d=>m&d).map(d=>'<g transform="rotate('+dirs.indexOf(d)*90+' 50 50)"><rect x="24" y="2" width="52" height="10" rx="3" fill="'+(tint?color(tint):metal)+'" stroke="#0009" stroke-width="2"/><path d="M29 4H67" stroke="#fffb" stroke-width="2"/></g>').join('')+particles
}
function tile(t,i,wet,marks,editing=false,e={}){
 let f=wet[i]||{},c=t.src||t.end,hidden=t.special===10&&t.shut
 let symbol=t.wall?'▧':t.trap?'✕':t.link!=null?'◎':t.lock?'◆':t.shut?({9:'ϟ',10:'?',12:'⊕'})[t.special]:t.a?['↓','←','↑','→'][dirs.indexOf(t.a)]:t.wild?'★':''
 let icon=symbol?'<circle cx="50" cy="50" r="23" fill="'+(t.link!=null?'#864dce':t.trap||t.shut?'#ae3343':'#102a32')+'" stroke="#ffe4ad" stroke-width="3"/><text x="50" y="62" fill="white" font-size="36" font-weight="bold" text-anchor="middle">'+symbol+'</text>':''
 let face=c&&!editing?pic(marks[i])+'<i>'+(c===1?'A':'B')+(t.src?'›':'♥')+'</i>':''
 return '<button aria-label="Tile '+(i+1)+' '+(t.src?'source':t.end?'destination':symbol)+'" class="cell '+(selected===i?'sel':'')+'" style="--rim:'+color(c)+'" onclick="'+(editing?'paint':'tap')+'('+i+')"><svg viewBox="0 0 100 100">'+(hidden||!t.m?'':t.cross?tube(5,f[5],0,e[5])+tube(10,f[10],0,e[10]):tube(t.m,f[15],t.tint,e[15]))+icon+'</svg>'+face+'</button>'
}
