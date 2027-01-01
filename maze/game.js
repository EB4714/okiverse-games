const $=id=>document.getElementById(id),app=$('app'),modal=$('dlg'),modes=['Find the gate','Key hunt','Reunion','Triple lock','Pursuit','Rescue under pursuit'],powers=['Ward · block one hit','Freeze · stop pursuit for 24 steps','Mend · recover one heart'],esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
let s={best:{},level:1,hero:'20',mate:'21',power:0,runs:0},g,level,chapter,full,trail,board,cam,faces=[],timer,custom,active=false
try{Object.assign(s,JSON.parse(localStorage.lost39||'{}'))}catch{}
function save(){try{localStorage.lost39=JSON.stringify(s)}catch{alert('Storage unavailable. Progress will last this session only.')}}
const nameOf=k=>k==='me'?s.name:people[k][0],pic=k=>k==='me'?s.avatar:'data:image/webp;base64,'+portraits[k],options=(a,v)=>a.map((x,i)=>'<option value="'+i+'" '+(i==v?'selected':'')+'>'+esc(x)+'</option>').join('')
function home(ch=Math.floor((s.level-1)/25)){
 active=false;clearInterval(timer);modal.close();chapter=+ch
 let ids=Object.keys(people).filter(k=>portraits[k]).sort((a,b)=>nameOf(a).localeCompare(nameOf(b)))
 if(s.avatar)ids.unshift('me')
 let picker=(key,label)=>`<img alt="" src="${pic(s[key])}"><br><small>${label}</small><select aria-label="${label}" onchange="choose('${key}',this.value)">${ids.map(k=>'<option value="'+k+'" '+(k===s[key]?'selected':'')+'>'+esc(nameOf(k)+(k==='me'?' · Custom':' — '+people[k][1]))+'</option>').join('')}</select>`
 app.innerHTML=`<header><a href="../collection/">← OkiVerse</a><small>★ ${Object.values(s.best).reduce((a,b)=>a+b,0)} / 1500</small></header>
 <h1>Lost in the OkiVerse</h1><p>Find the keys, rescue your date and get out together.</p>
 <section><article><small>Campaign · ${Object.keys(s.best).length} / 500 cleared</small>
 <select aria-label="Chapter" onchange="home(this.value)">${options(lands.map((x,i)=>(i+1)+' · '+x[0]),chapter)}</select>
 <div id="map">${range(25).map(i=>{let l=chapter*25+i+1;return '<button class="'+(l===s.level?'on':'')+'" onclick="start('+l+')">'+l+'<em>'+('★'.repeat(s.best[l]||0)||['⌂','◆','♡','◆','♠'][i%5])+'</em></button>'}).join('')}</div>
 <button class="gold" onclick="start(${s.level})">Continue · Level ${s.level} →</button>
 <p>★ Escape &nbsp; ★ All three gems &nbsp; ★ No hints</p>
 <details><summary>Endless · ${s.runs} escaped</summary>
 <select id="env" aria-label="World">${options(lands.map(a=>a[0]),chapter)}</select><select id="size" aria-label="Size">${options([9,11,15,21,25,31].map(x=>x+' × '+x),2)}</select><select id="mode" aria-label="Mission">${options(modes,2)}</select><button class="gold" onclick="randomRun()">Generate maze</button></details></article>
 <aside><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div style="min-width:0">${picker('hero','You')}</div><div style="min-width:0">${picker('mate','Rescue partner')}</div></div>
 <details><summary>Create your character</summary><form onsubmit="upload(event)"><input required maxlength="28" placeholder="Character name" id="alias"><input id="file" required type=file accept="image/png,image/jpeg,image/webp"><button>Save & play as me</button></form><p>One custom portrait, stored in this browser only.</p></details>
 <p><small>Ability · once per maze</small></p><select aria-label="Ability" onchange="s.power=+this.value;save()">${options(powers,s.power)}</select>
 <canvas id="preview" style="margin:10px auto 0;width:100%;max-width:none" width="576" height="192"></canvas>
 <p>Swipe, tap a corridor or use arrows / WASD. Avoid spikes and the red pursuer. It moves every third step and disappears on contact.</p></aside></section>`
 let c=$('preview').getContext('2d'),m=make(21,chapter,0,0)
 for(let i=0;i<27;i++){c.save();c.translate(i%9*64,Math.floor(i/9)*64);tile(c,m,i+9);c.restore()}
}
function choose(k,v){let other=k==='hero'?'mate':'hero';if(s[other]===v)s[other]=s[k];s[k]=v;save();home(chapter)}
async function upload(e){e.preventDefault();try{
 let im=await createImageBitmap($('file').files[0]),c=document.createElement('canvas'),d=Math.min(im.width,im.height);c.width=c.height=256;c.getContext('2d').drawImage(im,(im.width-d)/2,(im.height-d)/2,d,d,0,0,256,256);s.avatar=c.toDataURL('image/webp',.92);s.name=$('alias').value.trim()||'Me';choose('hero','me')
}catch{alert('Please select a valid JPEG, PNG or WebP portrait.')}}
function randomRun(retry=false){if(!retry)custom=[Math.floor(Math.random()*4294967296),+$('env').value,+$('size').value,+$('mode').value];start(0)}
function start(l){
 modal.close();level=l;g=l?campaign(l):make(...custom);active=true;full=false;trail=[];if(l){s.level=l;save()}
 app.innerHTML=`<header><button onclick="home()">← Map</button><h1>${lands[g.land][0]}</h1><button onclick="start(level)">Restart</button></header>
 <section class="play"><canvas id="view" width="840" height="840"></canvas><aside><small>${l?'Level '+l:'Endless'} · ${modes[g.type]}</small><p id="stats"></p><b id="task"></b><div id="msg"></div>
 <button onclick="full=!full;draw();this.textContent=full?'Zoom in':'Full map'">Full map</button> <button onclick="hint()">Hint</button> <button id="power" onclick="ability()">${powers[s.power].split(' ')[0]}</button>
 <div class="pad">${['↑','←','↓','→'].map((x,i)=>'<button data-dir="'+i+'">'+x+'</button>').join('')}</div>
 <small>Gold key · Blue partner · Green gate</small><p>${powers[s.power]}</p><p>Swipe or use arrow keys. Tap in a straight line to walk.</p></aside></section>`
 board=document.createElement('canvas');board.width=board.height=g.n*64
 let c=board.getContext('2d');g.floor.forEach((_,i)=>{c.save();c.translate(i%g.n*64,Math.floor(i/g.n)*64);tile(c,g,i);c.restore()})
 faces=[s.hero,s.mate].map(k=>{let im=new Image;im.onload=()=>{if(active)draw()};im.src=pic(k);return im})
 let p,v=$('view')
 v.onpointerdown=e=>{p=[e.clientX,e.clientY];v.setPointerCapture(e.pointerId)}
 v.onpointerup=e=>{if(!p)return;let dx=e.clientX-p[0],dy=e.clientY-p[1];p=null
 if(Math.hypot(dx,dy)>16)return move(Math.abs(dx)>Math.abs(dy)?dx>0?3:1:dy>0?2:0)
 let r=v.getBoundingClientRect(),x=Math.floor(cam.x+(e.clientX-r.left)*cam.z/r.width)-g.pos%g.n,y=Math.floor(cam.y+(e.clientY-r.top)*cam.z/r.height)-Math.floor(g.pos/g.n)
 if(x&&y)return say('Tap along your row or column.')
 for(let i=0;i<Math.abs(x||y)&&active;i++)if(!move(x?x>0?3:1:y>0?2:0))break}
 document.querySelectorAll('[data-dir]').forEach(b=>{b.onpointerdown=e=>{clearInterval(timer);b.setPointerCapture(e.pointerId);move(+b.dataset.dir);if(active)timer=setInterval(()=>move(+b.dataset.dir),170)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>clearInterval(timer);b.onclick=e=>{if(!e.detail)move(+b.dataset.dir)}})
 scrollTo(0,0);draw();say(g.foe>=0?'Red moves every third step.':'Arrows point toward the goal.')
}
function draw(){
 let c=$('view').getContext('2d'),n=g.n,z=full?n:Math.min(n,9),clamp=x=>Math.max(0,Math.min(n-z,x-(z-1)/2)),X=i=>i%n,Y=i=>Math.floor(i/n)
 cam={x:clamp(X(g.pos)),y:clamp(Y(g.pos)),z}
 let k=840/z/64;c.setTransform(k,0,0,k,-cam.x*k*64,-cam.y*k*64);c.drawImage(board,0,0)
 function mark(i,color,symbol,im,r=24){
 if(i<0)return;c.save();c.translate(X(i)*64+32,Y(i)*64+32);c.beginPath();c.arc(0,0,r,0,7);c.fillStyle='#102028';c.fill();c.strokeStyle=color;c.lineWidth=4;c.stroke();c.clip()
 if(im&&im.naturalWidth)c.drawImage(im,0,0,im.width,im.width,-r,-r,r*2,r*2)
 else if(symbol==='⚷'){c.strokeStyle=color;c.lineWidth=5;c.beginPath();c.arc(-9,0,7,0,7);c.moveTo(-2,0);c.lineTo(15,0);c.lineTo(15,8);c.moveTo(7,0);c.lineTo(7,6);c.stroke()}else{c.fillStyle=color;c.font='bold 31px sans-serif';c.textAlign='center';c.fillText(symbol,0,11)}c.restore()}
 let locked=g.keys.length||g.friend>=0
 mark(g.end,'#76ff94',locked?'▣':'➜')
 g.traps.forEach(i=>mark(i,'#ff7360','▲',18));g.stars.forEach(i=>mark(i,'#ff9cff','♦',17))
 trail.forEach(i=>mark(i,'#fff','',null,4))
 g.keys.forEach(i=>mark(i,'#ffd155','⚷'));mark(g.friend,'#60eeff','♡',faces[1]);mark(g.foe,'#ff4040','☠');mark(g.pos,'#ffe293','★',faces[0],28)
 $('stats').textContent='♥'.repeat(g.health)+'  ·  ♦ '+g.collected+'/3  ·  '+g.turn+' steps'+(g.shield?' · Guarded':'')+(g.ice?' · Frozen '+g.ice:'')
 let to=g.keys[0]??(g.friend>=0?g.friend:g.end),dx=X(to)-X(g.pos),dy=Y(to)-Y(g.pos)
 $('task').textContent=(g.keys.length?g.keys.length+' keys left':g.friend>=0?'Find '+nameOf(s.mate):'Gate open')+' '+(dy<0?'↑':dy>0?'↓':'')+(dx<0?'←':dx>0?'→':'')
}
function say(x){$('msg').textContent=x}
function hint(){trail=hintPath(g);g.hints++;say('White dots lead to the next objective.');draw()}
function ability(){
 if(s.power===1&&g.foe<0)return say('No one is chasing you.')
 if(s.power===2&&g.health===3)return say('Already at full health.')
 if(s.power===0)g.shield=1;else if(s.power===1)g.ice=24;else g.health++
 $('power').disabled=true;draw()
}
function move(d){
 if(!active)return false
 let j=g.pos+[-g.n,-1,g.n,1][d];if(!g.floor[j])return false
 g.pos=j;g.turn++;if(trail.length)trail=trail[0]===j?trail.slice(1):[]
 if(g.keys.includes(j)){g.keys=g.keys.filter(x=>x!==j);say('Got the key!')}
 if(g.friend===j){g.friend=-1;g.rescued=true;say(nameOf(s.mate)+': “You took the scenic route, huh?”')}
 if(g.stars.includes(j)){g.stars=g.stars.filter(x=>x!==j);g.collected++;say('Gem tucked away.')}
 if(g.ice)g.ice--;else if(g.foe>=0&&g.foe!==j&&g.turn%3===0)g.foe=path(g,g.foe,j)[0]
 if(g.foe===j||g.traps.includes(j)){
 if(g.foe===j)g.foe=-1;g.traps=g.traps.filter(x=>x!==j)
 if(g.shield){g.shield=0;say('Ward absorbed the hit.')}else{g.health--;say('Ouch! Lost a heart.')}
 if(!g.health)return finish(false)}
 if(j===g.end){if(!g.keys.length&&g.friend<0)return finish(true);say('Still locked. Check your objectives.')}
 draw();return true
}
function finish(win){
 active=false;clearInterval(timer);draw()
 let stars=1+Number(g.collected===3)+Number(!g.hints)
 if(win){if(level){s.best[level]=Math.max(stars,s.best[level]||0);s.level=Math.min(level+1,500)}else s.runs++;save()}
 modal.innerHTML=`<h2>${win?'★'.repeat(stars)+' Escaped!':'Out of hearts'}</h2><p>${g.turn} steps · ${g.collected}/3 gems · ${g.hints} hints</p><button onclick="home()">Map</button> <button onclick="start(level)">Retry</button> ${win&&level<500?'<button class="gold" onclick="next()">Next maze →</button>':''}`;modal.showModal()
}
function next(){if(level)start(level+1);else{custom[0]=Math.floor(Math.random()*4294967296);start(0)}}
modal.oncancel=e=>e.preventDefault()
onkeydown=e=>{if(!active)return;let i=['arrowup','arrowleft','arrowdown','arrowright','w','a','s','d'].indexOf(e.key.toLowerCase());if(i>=0){e.preventDefault();move(i%4)}}
onblur=()=>clearInterval(timer)
home()
