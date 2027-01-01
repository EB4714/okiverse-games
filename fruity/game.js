const $=s=>document.getElementById(s),modes=list('Classic|Arcade|Zen|Survival|Combo Rush|Target Practice|Red Flag Hunt|Boss Battle|Daily Challenge|Adventure|Local Multiplayer|Custom'),rules=list('Three lives. Catch every toss.|60 seconds. Bombs cost points.|No hazards or penalties. Finish whenever.|One life. No pressure.|Score only on multi-cuts in a single swipe.|Slice only the named target.|Cut red flags. Leave green alone.|Break the boss shield before time runs out.|Same daily wave sequence. Beat the quota.|Endless levels with changing objectives.|Two players, same waves. Pass the device.|Set your own time, lives and hazards.'),
skills=list('Second chance|Cold-blooded|Money talks|Possessive|Green flag|Red flag|Sweetheart|Main character|Plot armour|Obsessive'),powers=list('Slow time|Frenzy|Bonus coins|Life|Double points|Shield|Extra time|Diamond|Magnet|Chaos'),info=list('Block one fatal mistake|Slow targets for 6s|Double coin earnings|Gather targets for 5s|Ignore one miss|50% more points but more bombs|Heal one life|Double points for 7s|Shield for 6s|Longer combo window'),
blades=list('Katana|Petal|Flame|Ice|Lightning|Rainbow|Gold|Crimson|Butterfly|Heart|Rose|Galaxy|Poison|Divine|Glitter|Money|Ink|Dragon|Diamond|Glitch|Aurora|Solar flare|Royal plum'),inks='fff7ca ff98d8 ff6320 90ffff fff200 ffaacc ffc524 ff1944 c477ff ff5282 fc2745 6a7aff 79ff37 ffffff fca6ff 86fa79 9988bc f25a22 57ffff 55ffcc 44ffbb ff9544 e197ff'.split(' '),
scenes=list('Collection theme|Wood dojo|Cherry trees|Palace|Penthouse|Neon Seoul|Moonlit roof|Beach|Café|Fantasy forest|Mafia office|Ballroom|Galaxy|Pastel clouds|Marble|Bamboo|Upload'),
ids=Object.keys(people).filter(i=>portraits[i]),day=Math.floor(Date.now()/86400000),week=Math.floor(day/7),key='oki.fruit.1',rnd=n=>Math.floor(Math.random()*n),
opt=(l,i)=>l.map((s,j)=>'<option value="'+j+'" '+(i==j?'selected':'')+'>'+s+'</option>').join(''),button=(s,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+s+'</button>',face=i=>'<img src="data:image/webp;base64,'+portraits[i]+'">',ctx=$('field').getContext('2d')
let d={m:0,set:0,who:0,blade:0,scene:0,speed:1,rate:1,reach:1,fx:1,shake:1,left:0,reduce:0,hard:1,secs:1,lives:1,bombs:1,coins:0,xp:0,total:0,best:0,plays:0,levels:1,high:{},owned:[],album:{},friends:{},boss:0,diamonds:0},muted=true,audio,g,W,H,custom=new Image(),background,prev=0
try{Object.assign(d,JSON.parse(localStorage[key]||'{}'));if(localStorage.fruitBG)custom.src=localStorage.fruitBG}catch{}
if(day!==d.day)Object.assign(d,{day,today:0,claim:false,mission:false})
if(week!==d.week)Object.assign(d,{week,weekly:0,prize:false})
function save(){try{localStorage[key]=JSON.stringify(d)}catch{$('warn').textContent='Storage unavailable. Progress may be temporary.'}}
function toggle(){muted=!muted;$('sound').textContent=muted?'Muted':'Sound on';beep(660)}
function beep(h){if(muted)return;try{audio??=new AudioContext();let o=audio.createOscillator(),v=audio.createGain();o.type='triangle';o.frequency.value=h;o.frequency.exponentialRampToValueAtTime(h*.25,audio.currentTime+.13);v.gain.value=.11;v.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.14);o.connect(v).connect(audio.destination);o.start();o.stop(audio.currentTime+.14)}catch{}}
function page(s){$('app').innerHTML=s;save();scrollTo(0,0)}
function sel(k,title,l,fn='save()'){return '<label>'+title+'<select onchange="d.'+k+'=+this.value;'+fn+'">'+opt(l,d[k])+'</select></label>'}
function home(){let i=ids[d.who],s=d.who%10
page(`<section class=hero><canvas id=hero width=460 height=260></canvas><b>OKIVERSE / ARCADE 32</b><h1>Fruity<br>Business</h1>${button('▶ '+modes[d.m]+(d.m===9?' '+d.levels:''),'start()','go')}</section>
<div class=box>${face(i)}<b>${people[i][0]} · ${skills[s]}</b><small>${info[s]} · Bond ${1+Math.floor((d.friends[i]||0)/5)}</small><small>Lv. ${1+Math.floor(d.xp/250)} · ◈ ${d.coins} · ♦ ${d.diamonds}</small></div>
<div class=grid>${sel('set','Collection',groups,'home()')}${sel('hard','Difficulty',['Easy','Normal','Hard'])}</div>
${d.m==11?'<div class=grid>'+sel('secs','Timer',['30s','60s','120s','Unlimited'])+sel('lives','Lives',['1','3','5','Unlimited'])+sel('bombs','Bombs',['Off','On'])+'</div>':''}
<b class=accent>${rules[d.m]}</b><small>Drag through objects. Avoid black bombs marked ×. Cut golden power-ups for bonuses.</small>
<div class=grid>${modes.map((m,j)=>button(m+'<small>'+rules[j]+'</small>','d.m='+j+';home()',d.m===j?'active':'')).join('')}</div>${button('Play '+modes[d.m],'start()','go')} ${button('Rewards & shop','stats()')}`)
let c=$('hero').getContext('2d');for(let [k,x,y,r] of [['Orange',338,50,175],['Melon',141,123,274],['Kiwi',310,192,136],['Melon',216,161,239]]){c.save();c.translate(x,y);c.rotate(y===161?PI-.4:-.4);if(y>70&&k=='Melon'){c.beginPath();c.rect(-r,-r,r*2,r);c.clip()}c.drawImage(sprite(k,0,true),-r/2,-r/2,r,r);c.restore()} }
function crew(){page('<h2>Pick your wingman</h2>'+ids.length+' companions · Abilities are arcade perks, independent of canon.<input placeholder="Search by name, series or ability" oninput="for(let b of document.querySelectorAll(\'.crew button\'))b.hidden=!b.innerText.toLowerCase().includes(this.value.toLowerCase())"><div class="grid crew">'+ids.map((i,j)=>button(face(i)+'<b>'+people[i][0]+'</b><small>'+people[i][1]+'</small><span class=accent>'+skills[j%10]+'</span><small>'+info[j%10]+' · Bond '+(1+Math.floor((d.friends[i]||0)/5))+'</small>','d.who='+j+';home()',j===d.who?'active':'')).join('')+'</div>')}
function gear(){let l=blades.map((s,i)=>i<20||d.owned.includes(i)?s:s+' · locked')
page('<h2>Gear & controls</h2><div class=grid>'+sel('blade','Blade trail',l,'if(d.blade>=20&&!d.owned.includes(d.blade)){d.blade=0;stats()}else save()')+sel('scene','Backdrop',scenes)+sel('speed','Throw speed',['Slow','Standard','Fast'])+sel('rate','Wave frequency',['Gentle','Standard','Fast'])+sel('reach','Swipe tolerance',['Precise','Standard','Wide'])+['fx','shake','left','reduce'].map((k,i)=>sel(k,['Splashes','Screen shake','Left-handed HUD','Reduce motion'][i],['Off','On'])).join('')+'</div><label>Upload backdrop<input type=file accept="image/*" onchange="upload(this)"></label>'+button('Back to stand','home()','go'))}
async function upload(el){try{let im=await createImageBitmap(el.files[0]),c=document.createElement('canvas'),r=Math.min(1,1280/Math.max(im.width,im.height));c.width=im.width*r;c.height=im.height*r;c.getContext('2d').drawImage(im,0,0,c.width,c.height);custom.src=localStorage.fruitBG=c.toDataURL('image/jpeg',.78);d.scene=16;gear()}catch{$('warn').textContent='Try a smaller image.'}}
function stats(){let awards=[d.total>=1,d.best>=4,d.boss>0,d.levels>10,d.total>=500,Object.keys(d.album).length>=pool.length]
page(`<h2>House records</h2><b>◈ ${d.coins} · ♦ ${d.diamonds} · ${d.xp} XP · Prestige ${Math.floor(d.xp/5000)}</b><p>${d.plays} runs · ${d.total} cuts · Best combo ×${d.best} · ${d.boss} bosses beaten</p><div class=box>${[['claim','Daily visit',1,1,25],['mission','Daily cuts',d.today,40,50],['prize','Weekly cuts',d.weekly,300,200]].map(([k,n,v,t,r])=>'<p>'+n+' '+v+'/'+t+' '+(d[k]?'✓ Collected':v>=t?button('Claim '+r,"d."+k+"=true;d.coins+="+r+";stats()"):'')+'</p>').join('')}</div><h2>Blade shop</h2>${[20,21,22].map((j,i)=>button(blades[j]+' · '+(d.owned.includes(j)?'Equip':['100 coins','5 diamonds','Beat a boss'][i]),'buy('+j+')')).join(' ')}<p id=shop></p><h2>Achievements</h2>${list('First squeeze|Four in one|Boss breaker|Road trip|500 club|Full basket').map((s,i)=>(awards[i]?'★ ':'☆ ')+s).join(' · ')}<h2>Album</h2>${pool.map(k=>'<span class="'+(d.album[k]?'accent':'')+'">'+k+' ×'+(d.album[k]||0)+'</span>').join(' · ')}<h2>Best scores</h2>${modes.map((s,i)=>s+' '+(d.high[i]||0)).join(' · ')}`)}
function buy(j){if(!d.owned.includes(j)){if(j==20&&d.coins>=100)d.coins-=100;else if(j==21&&d.diamonds>=5)d.diamonds-=5;else if(j!=22||!d.boss)return $('shop').textContent='Requirement not met yet.';d.owned.push(j)}d.blade=j;stats();$('shop').textContent='Equipped '+blades[j]}
function resize(){
W=innerWidth;H=innerHeight;let r=Math.min(2,devicePixelRatio),cv=$('field');cv.width=W*r;cv.height=H*r;ctx.setTransform(r,0,0,r,0,0)
background=document.createElement('canvas');background.width=W;background.height=H;let c=background.getContext('2d'),s=d.scene||[1,8,2,5,12,4,13,3,6,7,9][g?.set??d.set],grad=c.createLinearGradient(0,0,0,H)
grad.addColorStop(0,'#'+('171531 40212a 782f64 132e46 252655 2d0954 0b1c48 126784 563333 144240 20172b 602341 130836 81558c 182438 174542'.split(' ')[s]||'231641'));grad.addColorStop(.69,'hsl('+s*49%360+' 45% 32%)');grad.addColorStop(1,'#100f22');c.fillStyle=grad;c.fillRect(0,0,W,H)
if(s===16&&custom.naturalWidth)c.drawImage(custom,0,0,W,H)
else if([1,8,14,15].includes(s)){for(let x=0;x<W;x+=70){c.fillStyle='#14091155';c.fillRect(x,0,4,H);for(let j=0;j<26;j++){c.fillStyle='#ffffff08';c.fillRect(x+rnd(66),rnd(H),2,rnd(H))}}}
else{c.fillStyle='#ffe2aa55';c.beginPath();c.arc(.75*W,.25*H,Math.min(W,H)*.13,0,TAU);c.fill()
for(let j=0;j<140;j++){c.fillStyle='#fff4e566';c.fillRect(rnd(W),rnd(H),2,2)}
for(let x=0;x<W;x+=54){let y=H*(.57+Math.random()*.3);c.fillStyle='#100e2a80';c.fillRect(x,y,54,H-y)
if([2,7,9,13].includes(s)){c.beginPath();c.arc(x,y,70,0,TAU);c.fill()}else{for(let j=0;j<8;j++){c.fillStyle='#ffe6a144';c.fillRect(x+12,y+j*23+8,8,10)}if(s===3){c.fillStyle='#100e2a';c.beginPath();c.moveTo(x-20,y);c.lineTo(x+27,y-46);c.lineTo(x+74,y);c.fill()}}}}
}
function random(){g.seed=(Math.imul(g.seed,1664525)+1013904223)>>>0;return g.seed/4294967296}
function start(p2=false){
let m=d.m,l=d.levels,seed=p2?g.origin:m===8?day:m===9?l:rnd(1e8),set=m===6?3:m===8?day%11:m===9?(l*7)%11:d.set,types=set===9?pool:items[set],task=m===9?l%3:-1
if(m===5&&types.length<2)types=['Volume','Photocard','Badge']
g={m,set,types,seed,origin:seed,skill:d.who%10,t:0,rush:0,next:.3,lives:[3,Infinity,Infinity,1,Infinity,3,3,3,3,3,Infinity,[1,3,5,Infinity][d.lives]][m],limit:[0,60,0,0,60,45,45,60,60,50,45,[30,60,120,0][d.secs]][m],score:0,cuts:0,coins:0,gem:0,best:0,objects:[],bits:[],trail:[],p2,other:p2?g.score:0,active:true,ready:0,shake:0,hit:0,boss:ids[(d.who+1+d.boss)%ids.length],hp:24+d.boss%4*4,task,goal:m===8?400+day%5*50:task===0?2+Math.min(7,Math.floor(l/6)):task===1?20+Math.min(48,l):250+Math.min(800,l*12),target:types[seed%types.length],multi:0}
$('main').hidden=true;$('stage').hidden=false;$('curtain').hidden=true;resize();prev=performance.now()
$('hud').innerHTML='<b id=score></b><span id=info></span><button style="margin-left:auto" onclick="pause()">Ⅱ</button>'
$('foot').style.flexDirection=d.left?'row-reverse':'row'
$('foot').innerHTML=face(ids[d.who])+'<span id=tip></span><button id=power onclick="ability()"></button>'+(m===7?face(g.boss):'')
hud();g.raf=requestAnimationFrame(frame)}
function goal(){return g.task===0?g.multi:g.task===1?g.cuts:g.score}
function hud(){let {m,t,lives,score,limit,hp}=g
$('score').textContent=score+' ✦'
$('info').textContent=(isFinite(lives)?'♥ '+lives+' ':'')+(limit?Math.ceil(Math.max(0,limit-t))+'s ':'')+(m===5?'Only '+g.target:m===7?'Boss '+hp:m===8||m===9?['Combos','Cuts','Score'][Math.max(0,g.task)]+' '+goal()+'/'+g.goal:m===10?g.p2?'P2 vs '+g.other:'P1':modes[m])
$('tip').textContent=g.until>t?g.msg:g.slow>t?'Slow · '+Math.ceil(g.slow-t):g.double>t?'×2 · '+Math.ceil(g.double-t):m===7?people[g.boss][0]+' · '+['Crossfire','Rain','Decoys'][d.boss%3]:m===6?'Red only':m===4?'2+ per drag':groups[g.set]
let b=$('power');b.disabled=![1,3,6,7,8].includes(g.skill)||g.ready>t;b.textContent=skills[g.skill]+(g.ready>t?' '+Math.ceil(g.ready-t):b.disabled?' · passive':'')}
function say(s){g.msg=s;g.until=g.t+1.7}
function ability(){if(!g.active||g.ready>g.t)return;g.ready=g.t+18;power(({1:0,3:8,6:3,7:4,8:5})[g.skill]);hud()}
function power(i){let t=g.t;say(powers[i]);if(i===0)g.slow=t+6;if(i===1||i===9)g.rush=t+4;if(i===2)g.coins+=12;if(i===3)isFinite(g.lives)?g.lives++:g.score+=30;if(i===4)g.double=t+7;if(i===5)g.shield=t+6;if(i===6)g.limit&&g.m!==10?g.limit+=5:g.score+=40;if(i===7)g.gem++;if(i===8)g.magnet=t+5}
function wave(){
let {m,t,types}=g,boss=m===7,pace=1+.14*(d.hard-1)+Math.min(.63,t*(m===3?.009:.003)+(m===9?d.levels*.017:0)),n=(g.rush>t?6:m===4||boss?4:2+Math.floor(random()*3)),r=Math.min(57,W/(n*2.55),H*.075),base=H*(.55+random()*.24)
g.next=t+(g.rush>t?.48:1.6)/pace/[.75,1,1.32][d.rate]
for(let j=0;j<n;j++){
let k=types[Math.floor(random()*types.length)],z=random(),bad=m!==2&&(m!==11||d.bombs)&&g.rush<=t
if(j===1&&k===g.objects.at(-1)?.k&&types.length>1)k=types[(types.indexOf(k)+1)%types.length];if(m===6)k=j&&z<.3?'Green':'Flag'
else if(m===5)k=j===0?g.target:k
else if(j&&bad&&z<(boss&&d.boss%3===2?.4:g.skill===5?.24:.13))k='Bomb'
else if(j&&z>.934&&m!==4&&m!==10)k='Power'
let id=k==='Power'?Math.floor(random()*10):k==='Volume'?Math.floor(random()*pics.length):['Badge','Photocard'].includes(k)?ids[Math.floor(random()*ids.length)]:0
let target=(j+.55)*W/n,sx=boss&&d.boss%3===0?W-target:target*.68+W*(.12+.08*random()),h=Math.min(H-70,base+random()*r),a=H*1.28,V=Math.sqrt(2*a*(h+r)),rain=boss&&d.boss%3===1
g.objects.push({k,id,x:rain?target:sx,y:rain?-r:H+r,vx:rain?0:(target-sx)*a/V,vy:rain?H*.28:-V,a:rain?a*.26:a,r,ang:0,spin:(random()-.5)*3,speed:pace*[.75,1,1.27][d.speed]})
}}
function wanted(o){return o.k!=='Bomb'&&o.k!=='Green'&&(g.m!==5||o.k===g.target)}
function penalty(miss){
if(g.shield>g.t)return
if(miss&&g.skill===4&&!g.forgiven){g.forgiven=true;return say('Miss forgiven')}
if(g.lives<=0)return;if(g.lives===1&&g.skill===0&&!g.saved){g.saved=true;return say('Second chance!')}
if(!isFinite(g.lives))g.score=Math.max(0,g.score-50);else g.lives--
beep(130);g.shake=.18;say(miss?'Missed!':'Wrong one!')}
function cut(o,theta){
o.dead=true;let {x,y,k,id,r}=o
if(!wanted(o)){g.hit=0;penalty(false)}
else if(k==='Power')power(id)
else{
g.cuts++;g.hit++;g.best=Math.max(g.best,g.hit);g.last=g.t;g.coins++;d.album[k]=(d.album[k]||0)+1
let points=Math.round((g.double>g.t?2:1)*(g.skill===5?1.5:1)*(g.hit===1&&g.m===4?0:10+5*(g.hit-1)))
g.score+=points;if(g.hit===2)g.multi++;g.pop={x,y,n:g.hit,t:g.t}
if(g.m===7)g.hp-=g.hit>=3?2:1
beep(430+g.hit*90);if(g.hit>=2)say(g.hit+'× combo · +'+points)}
for(let s of [-1,1])g.bits.push({x,y,r,k,id,theta,s,ang:o.ang,vx:o.vx*.35-s*Math.sin(theta)*175,vy:-100+s*Math.cos(theta)*175,life:.77})
if(d.fx&&!d.reduce)for(let i=0;i<14;i++)g.bits.push({x,y,vx:rnd(460)-230,vy:rnd(440)-300,life:.25+Math.random()*.46,color:k==='Melon'?'#ff4161':'#'+(shades[pool.indexOf(k)]||'ffe069')})
}
const field=$('field')
field.onpointerdown=e=>{if(!g?.active||g.pointer!=null)return;field.setPointerCapture(e.pointerId);g.pointer=e.pointerId;g.point=[e.clientX,e.clientY];g.hit=0}
function swipe(e){if(!g?.active||e.pointerId!==g.pointer)return
let [x,y]=g.point,X=e.clientX,Y=e.clientY,a=X-x,b=Y-y,L=a*a+b*b;if(L<4)return
if(g.t-g.last>(g.skill===9?.85:.48))g.hit=0
g.trail.push({x,y,X,Y,t:g.t});g.point=[X,Y]
for(let o of g.objects){let p=Math.max(0,Math.min(1,((o.x-x)*a+(o.y-y)*b)/L))
if(!o.dead&&Math.hypot(o.x-x-a*p,o.y-y-b*p)<o.r*[.69,.86,1.08][d.reach])cut(o,Math.atan2(b,a))}}
field.onpointermove=swipe;field.onpointercancel=field.onpointerup=e=>{swipe(e);if(g?.pointer===e.pointerId)g.pointer=null}
function frame(now){if(!g?.active)return;let dt=Math.max(0,Math.min(.05,(now-prev)/1000));prev=now;g.t+=dt
if(g.t>=g.next)wave()
let c=ctx;c.save();if(g.shake>0&&d.shake&&!d.reduce){c.translate(rnd(9)-4,rnd(9)-4);g.shake-=dt}
c.drawImage(background,0,0)
for(let o of g.objects){if(o.dead)continue
let h=dt*o.speed*(g.slow>g.t?.52:1);o.x+=o.vx*h;o.y+=o.vy*h;o.vy+=o.a*h;if(!d.reduce)o.ang+=o.spin*h
if(o.x<o.r||o.x>W-o.r){o.x=Math.max(o.r,Math.min(W-o.r,o.x));o.vx*=-1}
if(g.magnet>g.t&&wanted(o))o.x+=(W/2-o.x)*dt*3
if(o.y>H+o.r&&o.vy>0){o.dead=true;if(wanted(o)&&o.k!=='Power'&&g.m!==2&&isFinite(g.lives))penalty(true);continue}
let r=o.r*1.28;c.save();c.translate(o.x,o.y);if(g.m===5&&wanted(o)){c.strokeStyle='#97ffcb';c.lineWidth=4;c.beginPath();c.arc(0,0,o.r,0,TAU);c.stroke()}
c.rotate(o.ang);c.shadowColor='#0009';c.shadowBlur=9;c.shadowOffsetY=5;c.drawImage(sprite(o.k,o.id),-r,-r,2*r,2*r);c.restore()}
g.objects=g.objects.filter(o=>!o.dead)
for(let p of g.bits){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=780*dt;c.save();c.translate(p.x,p.y);c.globalAlpha=Math.max(0,Math.min(1,p.life*3))
if(p.s){let r=p.r*1.28;c.rotate(p.theta+(d.reduce?0:p.s*(.77-p.life)*2));c.beginPath();c.rect(-r,p.s<0?-r:0,r*2,r);c.clip();c.rotate(p.ang-p.theta);c.drawImage(sprite(p.k,p.id,true),-r,-r,2*r,2*r)}
else{c.fillStyle=p.color;c.beginPath();c.ellipse(0,0,3,7,Math.atan2(-p.vx,p.vy),0,TAU);c.fill()}c.restore()}
g.bits=g.bits.filter(p=>p.life>0)
g.trail=g.trail.filter(p=>g.t-p.t<(d.reduce?.07:.19));c.lineCap='round'
for(let p of g.trail){c.lineWidth=13*(1-(g.t-p.t)/.2);c.strokeStyle=[5,20].includes(d.blade)?'hsl('+p.t*960+' 95% 68%)':'#'+inks[d.blade];c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.X,p.Y);c.stroke();c.strokeStyle='#fff';c.lineWidth*=.33;c.stroke()}
if(g.pop&&g.t-g.pop.t<.52&&g.pop.n>1){
let p=g.pop;c.font='italic 1000 30px system-ui';c.textAlign='center';c.fillStyle='#ffea76';c.shadowColor='#531030';c.shadowBlur=6;c.fillText('×'+p.n+' COMBO',Math.max(98,Math.min(W-98,p.x)),Math.max(95,p.y-36-(d.reduce?0:(g.t-p.t)*110)))}
if(g.shield>g.t){c.lineWidth=8;c.strokeStyle='#69ffdc';c.strokeRect(0,0,W,H)}
if(g.m===7){c.fillStyle='#231333';c.fillRect(18,63,W-36,7);c.fillStyle='#ff5577';c.fillRect(18,63,(W-36)*Math.max(0,g.hp)/(24+d.boss%4*4),7)}
c.restore();hud()
if(g.m===7&&g.hp<=0||[8,9].includes(g.m)&&goal()>=g.goal)return finish(true)
if(g.lives<=0||g.limit&&g.t>=g.limit)return finish(false)
g.raf=requestAnimationFrame(frame)}
function overlay(s){g.active=false;cancelAnimationFrame(g.raf);g.pointer=null;$('curtain').hidden=false;$('curtain').innerHTML='<div class=box>'+s+'</div>'}
function pause(){if(!g?.active)return;overlay('<h2>On ice</h2>'+rules[g.m]+'<p>'+info[g.skill]+'</p>'+button('Resume','resume()','go')+' '+button('End run','finish(false)')+' '+button('Sound '+(muted?'off':'on'),'toggle();this.textContent=muted?&quot;Muted&quot;:&quot;Sound on&quot;'))}
function resume(){if(g.active||g.done)return;$('curtain').hidden=true;g.active=true;prev=performance.now();g.raf=requestAnimationFrame(frame)}
function finish(win){if(g.done)return;g.done=true;let m=g.m,i=ids[d.who],count=g.cuts,coins=g.coins*(g.skill===2?2:1)+(win?30:0)
d.total+=count;d.today+=count;d.weekly+=count;d.plays++;d.xp+=count*2+(win?100:0);d.coins+=coins;d.diamonds+=g.gem;d.high[m]=Math.max(d.high[m]||0,g.score);d.best=Math.max(d.best,g.best)
if(count)d.friends[i]=(d.friends[i]||0)+1
if(win&&m===9)d.levels++;if(win&&m===7)d.boss++
save()
let title=m===10?g.p2?g.other===g.score?'Draw':g.other>g.score?'Player 1 wins':'Player 2 wins':'Pass the device':win?'Cleared!':g.lives<=0?'Out of lives':g.limit&&g.t>=g.limit?'Time’s up':'Run complete'
overlay('<small>'+modes[m]+'</small><h2>'+title+'</h2><b>'+(g.p2?'P1 '+g.other+' · P2 ':'')+g.score+' points</b><p>'+count+' cuts · Best ×'+g.best+' · +'+coins+' coins · +'+g.gem+' ♦</p><p>'+(['Excellent hands. Terrible taste in men.','Your ex just asked for a rematch.','That peach had plans tonight.','Somewhere, a CEO has loosened his tie.'])[rnd(4)]+'</p>'+button(m===10&&!g.p2?'Player 2':win&&m===9?'Next level':'Play again','start('+(m===10&&!g.p2)+')','go')+' '+button('Lobby','leave()'))}
function leave(){$('main').hidden=false;$('stage').hidden=true;g=null;home()}
addEventListener('resize',()=>{if(g&&(W!==innerWidth||H!==innerHeight)){pause();resize()}})
document.onvisibilitychange=()=>{if(document.hidden)pause()}
document.onkeydown=e=>{if(e.key==='Escape'&&g&&!g.done)g.active?pause():resume()}
home()
