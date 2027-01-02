const $=id=>document.getElementById(id),box=$('box'),esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),day=()=>Math.floor(Date.now()/86400000)
let db={mode:0,world:0,view:0,speed:1,diff:2,id:124,partner:125,hero:null,level:1,boss:0,adult:false,reduce:false,life:3,length:800,hazard:0,skin:0,owned:[0],wallet:0,total:0,best:{},runs:0,won:{},cards:{},mission:0,versus:[0,0]},g,playing=false,paused=false,frame=0,last=0,first=null,role,seed,upload
try{Object.assign(db,JSON.parse(localStorage.run45||'{}'))}catch{}
function save(){try{localStorage.run45=JSON.stringify(db)}catch{$('about').textContent='Storage unavailable. Your changes will last for this visit.'}}
const nameOf=id=>id===-1?db.hero.name:people[id][0]
const btn=(t,a,cl='')=>'<button class="'+cl+'" onclick="'+a+'">'+t+'</button>'
function modal(t,h){box.innerHTML=btn('✕','box.close()','close')+'<h2>'+t+'</h2>'+h;if(!box.open)box.showModal();box.scrollTop=0}
function select(t,k,a){return '<label>'+t+'<select onchange="change(\''+k+'\',+this.value)">'+a.map((x,i)=>'<option value="'+i+'" '+(db[k]===i?'selected':'')+'>'+x+'</option>').join('')+'</select></label>'}
function change(k,v){db[k]=v;save();menu()}
function menu(){
 playing=paused=false;cancelAnimationFrame(frame);document.body.className='';box.close()
 let m=db.mode,hero=db.id
 $('menu').innerHTML=`<small>OkiVerse　/　Arcade 45　 ·　 ◆ ${db.wallet}</small><h1>BL <i>Runaway</i></h1>
 ${select('Run type','mode',modes)}<div id="about">${descriptions[m]}</div>
 <div class="grid">${m===1?'<label>Chapter '+(1+Math.floor((db.level-1)/25))+' · Run 1–500<input type=number min=1 max=500 value="'+db.level+'" onchange="change(\'level\',Math.max(1,Math.min(500,Math.floor(+this.value)||1)))"></label>':m===9?'<small>Daily course '+day()+'</small>':select('Start district','world',worlds.map(w=>w.name))}
 ${select('Perspective','view',views)}
 ${m===9?'':select('Difficulty','diff',difficulties)+'<label>Speed <output>'+db.speed+'×</output><input type=range min=.65 max=1.5 step=.05 value="'+db.speed+'" oninput="this.previousElementSibling.value=this.value+\'×\'" onchange="change(\'speed\',+this.value)"></label>'}
 ${m===8?select('Opponent','boss',bosses):''}
 ${m===14?select('Obstacles','hazard',['Mixed','Jump only','Slide only','No barriers'])+'<label>Lives<input type=number min=1 max=5 value="'+db.life+'" onchange="change(\'life\',Math.min(5,Math.max(1,Math.floor(this.value))))"></label><label>Distance (m)<input type=number min=100 max=5000 value="'+db.length+'" onchange="change(\'length\',Math.min(5000,Math.max(100,+this.value)))"></label>':''}</div>
 <div class="row panel"><img src="${img(m===9?12:hero).src}" alt=""><div><b>${esc(nameOf(m===9?12:hero))}</b><small>${powers[talent(m===9?12:hero)]}</small>${effects[talent(m===9?12:hero)]}</div>${m===9?'':btn('Runners',"roster('id')")}</div>
 ${m===9?'':btn((m===11?'Player 2':m===3?'Chase':'Partner')+' · '+esc(nameOf(db.partner)),"roster('partner')")}
 ${btn('▶　Start run','launch()','go')}
 <nav>${btn('How to play','guide()')+btn('Locker','locker()')+btn('Records','stats()')}</nav>
 <p class="row"><label><input type=checkbox ${db.adult?'checked':''} onchange="change('adult',this.checked)"> Mature jokes</label><label><input type=checkbox ${db.reduce?'checked':''} onchange="change('reduce',this.checked)"> Reduced motion</label></p>`
 init(27,false);g.items=[{z:12,l:-1,k:'coin'},{z:17,l:-1,k:'coin'},{z:22,l:-1,k:'coin'},{z:26,l:0,k:'jump'},{z:31,l:1,k:'power'}];draw()
 img(g.runner).onload=()=>{if(!playing)draw()}
}
function roster(r){
 role=r;modal('Choose a runner',btn('＋ Create runner','creator()')+'<input id="find" placeholder="Name or series" oninput="list()"><div id="cards" class="cards"></div>');list()
}
function list(){
 $('cards').innerHTML=(db.hero?[-1,...ids]:ids).filter(id=>(nameOf(id)+' '+(people[id]?.[1]||'')).toLowerCase().includes($('find').value.toLowerCase())).map(id=>btn('<img src="'+img(id).src+'" alt="">'+esc(nameOf(id))+'<small>'+powers[talent(id)]+'</small>','change(role,'+id+')')).join('')
}
function creator(){
 upload=null
 modal('Custom runner','<p>One custom slot, saved on this device. Saving replaces your previous custom runner.</p><input id="alias" maxlength=26 placeholder="Name"><input id="portrait" type=file accept="image/*" onchange="readPhoto(this)"><select id="skill">'+powers.map((p,i)=>'<option value="'+i+'">'+p+'</option>').join('')+'</select><p id="status">Choose a portrait.</p>'+btn('Save runner','createRunner()','go'))
}
async function readPhoto(el){
 upload=null
 try{let a=await createImageBitmap(el.files[0]),s=Math.min(a.width,a.height),cv=document.createElement('canvas');cv.width=cv.height=400;cv.getContext('2d').drawImage(a,(a.width-s)/2,(a.height-s)/2,s,s,0,0,400,400);upload=cv.toDataURL('image/jpeg',.93);$('status').textContent='Portrait ready.'}catch{$('status').textContent='Choose another image.'}
}
function createRunner(){if(!upload||!$('alias').value.trim())return $('status').textContent='Add a name and portrait first.';db.hero={name:$('alias').value.trim(),src:upload,skill:+$('skill').value};delete images[-1];change(role,-1)}
function guide(){modal('Street rules',`<p>Swipe, tap the bottom buttons or use arrow keys. Move left or right to dodge ×. Jump ↑ over low bars and duck ↓ under gates. In side view you only need jump and duck. Act just before contact.</p>
 <p>Tap ✦ or Space for your skill. P pauses. A line of gold leads to a safe lane. Blue ⚡ cuts skill cooldown by 3s and adds 5m of lead. Pink ★ pays five coins. Break away at 49m in Escape. Hearts show remaining hits. Select a partner from your runner’s series for +10% points in solo play.</p>
 <p>Swipe with the turn arrow when it appears. Jump to catch a cable or spring and steer for airborne coins. Follow the lit lane for a speed boost. Slide under swinging hazards.</p>
 <p>Campaign alternates distance, coins, clean dodges, skill use and boss runs. All 500 are open. Daily uses a fixed runner and pace. One Life disables shields and revives.</p>
 ${powers.map((p,i)=>'<p><b>'+p+'</b> · '+effects[i]+'</p>').join('')}`)}
function locker(){
 modal('Locker','<p>◆ '+db.wallet+' · Outfit, trail and accessory sets</p>'+['Mint varsity','Golden crown','Berry star','Lilac comet'].map((x,i)=>btn(x+(db.owned.includes(i)?'':' · ◆ '+i*60),'buy('+i+')',i===db.skin?'on':'')).join(' ')+'<p>Finish runs to add portraits. Every 500 m gives one mastery rank.</p><div class="cards">'+Object.keys(db.cards).map(Number).map(i=>'<div><img alt="" src="'+img(i).src+'">'+esc(nameOf(i))+' · Lv '+Math.floor(db.cards[i]/500)+'</div>').join('')+'</div>')
}
function buy(i){if(!db.owned.includes(i)){if(db.wallet<60*i)return;db.wallet-=60*i;db.owned.push(i)}change('skin',i);locker()}
function stats(){
 modal('Run log','<p>'+db.runs+' runs · '+db.total+' m · '+Object.keys(db.won).length+'/500 campaign wins</p><p>Two-player wins · '+db.versus.join(' – ')+'</p><p>Daily mission · collect '+(15+day()%16)+' coins in one run for ◆ 30 '+(db.mission===day()?'✓':'')+'</p>'+['First escape','5 km club','Ten runners','Campaign veteran'].map((x,i)=>'<p>'+([db.runs,db.total>=5000,Object.keys(db.cards).length>=10,Object.keys(db.won).length>=25][i]?'★':'☆')+' '+x+'</p>').join('')+Object.entries(db.best).map(([m,p])=>'<div>'+modes[m]+' · '+p+'</div>').join(''))
}
function rng(){g.rand=(Math.imul(g.rand,1664525)+1013904223)>>>0;return g.rand/4294967296}
function init(s,p2){
 let m=db.mode,n=db.level-1,world=m===1?Math.floor(n/25):m===9?s%20:db.world,runner=m===9?12:p2?db.partner:db.id
 g={rand:s,m,world,runner,partner:db.partner,view:db.view,diff:m===9?2:db.diff,dist:0,t:0,l:0,x:0,air:0,duck:0,hp:m===7?1:m===14?db.life:db.diff<2?4:3,shield:false,revive:false,buff:Array(15).fill(0),coins:0,score:0,cool:0,items:[],lead:30,hearts:0,flags:0,uses:0,dodges:0,boss:m===1?Math.floor(n/5)%10:db.boss,task:n%5,line:0,grace:0,row:0,next:32,checkpoint:0,leg:0,travel:{},phase:0,goal:[0,300+world*20+n%25*10,800,900,1000,0,0,0,900,1200,0,800,0,0,db.length][m]}
}
function bossing(){return g.m===8||g.m===1&&g.task===4}
function target(){return g.m===1?[true,g.coins>=8+g.world,g.dodges>=5+Math.floor(g.world/3),g.uses>=1,true][g.task]:g.m===3?g.hearts>=12:g.m===4?g.flags>=15:true}
function goal(){
 let t=g.goal?' / '+g.goal+' m':'',m=g.m
 return worlds[g.world].name+' · '+(m===1?['Reach '+g.goal+' m','Coins '+g.coins+'/'+(8+g.world)+t,'Clear '+g.dodges+'/'+(5+Math.floor(g.world/3))+t,(g.uses?'Skill ✓':'Use ✦')+t,'Boss '+(g.phase+1)+'/3'+t][g.task]:m===3?'♥ '+g.hearts+'/12'+t:m===4?'⚑ '+g.flags+'/15'+t:m===5?Math.ceil(60-g.t)+' seconds':m===8?'Phase '+(g.phase+1)+'/3':modes[m]+t)
}
function message(s,t=1.6){g.message=s;g.line=t}
function safe(){return g.grace>0||g.m===12||g.m!==7&&[1,3,7,12].some(i=>g.buff[i]>0)}
function power(i){
 if(g.m===7&&[0,4,14].includes(i))i=11
 if(i===0||i===14)g.shield=true
 if(i===4)g.revive=true
 if(i===14)g.buff[6]=g.buff[11]=8
 if(i===5)g.lead=50
 if(i===8){let z=Math.min(30,g.dist);g.dist-=z;g.next+=z;for(let o of g.items)o.z+=z;g.grace=2}
 if(i===9||i===10)g.items=g.items.filter(o=>!o.danger)
 g.buff[i]=[0,6,10,4,0,8,9,7,0,0,8,10,6,7,0][i]
 message(powers[i])
}
const routes=['zip','bend','bend','rush','bend','bend','spring','zip','rush','duck','zip','zip','rush','duck','rush','bend','zip','spring','bend','zip']
function promptEvent(){return g.items.find(o=>o.event&&!o.done&&o.z<Math.min(23,(g.speed||12)*1.35))}
function resolveEvent(o){
 let clear=o.event==='bend'?o.ready:(o.event==='duck'?g.duck:o.event==='rush'?g.view===1?g.air:Math.abs(g.x-o.l)<.52:g.air)
 if(!clear){hit(o);message(({bend:'Missed the turn',zip:'Jump to grab the cable',spring:'Jump off the spring',rush:'Missed the boost',duck:'Slide under!'})[o.event]);return}
 g.dodges++;g.score+=150
 if(o.event==='zip'||o.event==='spring'){
 g.ride=o.event;g.flight=35;g.air=g.duck=0;g.lead=Math.min(50,g.lead+9)
 }else if(o.event==='bend'){g.bank=o.dir;g.bankTime=.68}
 else if(o.event==='rush'){g.buff[3]=2;g.lead=Math.min(50,g.lead+6)}
}
function eventRow(j,z,l){
 let event=j%16===4?routes[g.world]:j%16===10?'bend':routes[(g.world+7)%20]
 if(g.view===1&&event==='bend')event='spring'
 let dir=rng()<.5?-1:1
 g.items.push({event,z,l:g.view===1?0:l,dir})
 let ride=['zip','spring'].includes(event)
 if(ride)for(let i=1;i<=8;i++)g.items.push({z:z+4*i,l:g.view===1?0:l,k:'coin',gem:i%3,high:true})
 g.next+=ride?61:30
}
function act(k){
 if(!playing||paused)return
 if(k===0&&g.cool<=0){g.cool=16;g.uses++;power(talent(g.runner))}
 let turn=promptEvent()
 if(turn?.event==='bend'&&Math.abs(k)===1){turn.ready=k===turn.dir;return}
 if(turn&&((k===2&&['zip','spring'].includes(turn.event))||(k===-2&&turn.event==='duck'))){
 turn.queued=k
 if(turn.z>g.speed*.38)return
 }
 if(g.flight>0&&Math.abs(k)===2)return
 if(Math.abs(k)===1&&g.view!==1)g.l=Math.max(-1,Math.min(1,g.l+k))
 if(k===2&&g.air<.18){g.duck=0;g.air=.78}
 if(k===-2){g.air=0;g.duck=.72}
}
function spawn(){
 let j=g.row++,l=Math.floor(rng()*3)-1,z=g.next,side=g.view===1,m=g.m
 if((j%8===4)&&!(m===14&&db.hazard))return eventRow(j,z,l)
 let add=(lane,k,delta=0,danger=false)=>g.items.push({l:side?0:lane,k,gem:delta===5.2&&j%3===1?1:delta>7&&j%3===2?2:0,z:z+delta,danger,p:Math.floor(rng()*15)})
 let boss=bossing()&&j%3===2,kind=rng()<.5?'jump':'slide'
 if(m===14&&db.hazard)kind=['','jump','slide',''][db.hazard]
 if(boss){l=(g.boss+j)%3-1;kind=(j+g.boss+g.phase)%2?'jump':'slide'}
 let full=side||boss||j%5===4
 if(!boss&&!(m===14&&db.hazard)){
 if(g.world===9&&j%3===1){full=true;kind=j%2?'slide':'jump'}
 if(g.world===15)l=[-1,0,1,0][j%4]
 if(g.world===4&&j%3===2){full=true;kind='jump'}
 if([7,16,17].includes(g.world)&&j%3===1){full=true;kind='jump'}
 if([8,14].includes(g.world)&&j%3===2){full=true;kind='slide'}
 }
 let start=g.items.length
 if(kind){
 if(full){for(let x of side?[0]:[-1,0,1])add(x,kind,0,true)}
 else{
 let other=[-1,0,1].filter(x=>x!==l)
 add(other[0],m===4?'red':rng()<.55?'wall':kind,0,true)
 if(g.diff>=2||j%2)add(other[1],m===4?'red':'wall',0,true)
 }}
 if(g.buff[10]||boss&&g.buff[5])g.items.length=start
 if(!full||!kind)add(l,m===3?'heart':m===4?'flag':'coin')
 for(let a=1;a<=3;a++)add(l,j%5===2&&a===2?'power':a===1&&m===3?'heart':a===1&&m===4?'flag':'coin',a*2.6)
 g.next+=Math.max(full||bossing()?22:17,20-g.diff*1.25-(m===1?g.world*.12:0)+(m===5?-3:0))+rng()*3
}
function hit(o){
 if(o.k==='jump'&&g.air>.055&&g.air<.73||o.k==='slide'&&g.duck>0){g.dodges++;g.score+=30;return}
 if(safe())return
 if(g.shield){g.shield=false;message('Shield saved you!')}
 else{
 g.hp--;if(!g.escaped)g.lead-=15
 if(g.hp===0&&g.revive){g.revive=false;g.hp=1;message('Contract renewed!')}
 else message(o.k==='jump'?'Jump over ↑':o.k==='slide'?'Slide under ↓':'Change lanes!')
 }
 g.grace=1.35
}
function step(dt){
 g.t+=dt
 for(let k of ['air','duck','line','grace','cool'])g[k]=Math.max(0,g[k]-dt)
 g.buff=g.buff.map(x=>Math.max(0,x-dt));g.x+=Math.sign(g.l-g.x)*Math.min(Math.abs(g.l-g.x),dt*8)
 let m=g.m,v=(9+g.diff*1.7+Math.min(7,g.dist/210)+(m===6?7:0))*(m===9?1:db.speed)
 v=Math.min(24,v)*(g.buff[3]?1.45:g.buff[13]?.52:1)
 g.speed=v
 let move=v*dt
 if(g.bankTime>0)g.bankTime-=dt
 if(g.flight>0)g.flight=Math.max(0,g.flight-move)
 if(g.m===2&&g.lead>=49&&!g.escaped){g.escaped=true;message("Lost him! +500",2);g.score+=500}
 
 g.dist+=move;g.travel[g.runner]=(g.travel[g.runner]||0)+move
 g.score+=move*(g.buff[11]?4:2)
 g.phase=Math.min(2,Math.floor(3*g.dist/(g.goal||900)))
 if(m===2&&!g.escaped&&!g.buff[5])g.lead=Math.min(50,g.lead-dt*.6)
 if(m===10&&g.dist>=(g.leg+1)*200){g.leg++;g.runner=g.leg%2?db.partner:db.id;g.cool=0;message('Baton → '+nameOf(g.runner))}
 if(!g.quip&&g.dist>110){g.quip=true;let lines=db.adult?spice:jokes;message(lines[Math.floor(Math.random()*lines.length)],2)}
 if(g.dist>=(g.checkpoint+1)*(m===13?150:500)){
 g.checkpoint++
 if([0,10,12,13].includes(m))g.world=(g.world+(m===13?7:1))%20
 if(m===13)power(g.checkpoint*7%15)
 else {let lines=db.adult?jokes.concat(spice):jokes;message(lines[Math.floor(Math.random()*lines.length)],2.5)}
 }
 g.next-=move
 for(let o of g.items){
 o.z-=move
 if(o.queued&&o.z<=v*.38){g.air=o.queued===2?.78:0;g.duck=o.queued===-2?.72:0;o.queued=0}
 if(o.z>0||o.done)continue
 o.done=true
 if(o.event){resolveEvent(o);continue}
 if(o.high&&!g.flight)continue
 let near=Math.abs(o.l-g.x)<.52
 if(o.danger){
 if(near)hit(o)
 else if(o.k==='wall'||o.k==='red')g.dodges++
 }else if(near||g.buff[6]){
 if(o.k==='power')power(o.p)
 else if(o.k==='flag')g.flags++
 else if(o.k==='heart')g.hearts++
 else{
 g.coins+=(o.gem===2?5:1)*(g.buff[2]?2:1)
 g.lead=Math.min(50,g.lead+(o.gem===1?5:.6))
 if(o.gem===1)g.cool=Math.max(0,g.cool-3)
 }
 g.score+=g.buff[11]?50:25
 }}
 g.items=g.items.filter(o=>!o.done)
 while(g.next<50)spawn()
 if(g.hp<=0||m===2&&g.lead<=0)return finish(false)
 if(g.goal&&g.dist>=g.goal||m===5&&g.t>=60||[3,4].includes(m)&&target())finish(target())
}
function loop(t){
 if(!playing||paused)return
 let dt=Math.min(.06,(t-last)/1000);last=t
 while(dt>0&&playing){step(Math.min(dt,.016));dt-=.016}
 if(playing){draw();frame=requestAnimationFrame(loop)}
}
function launch(p2=false){
 box.close();cancelAnimationFrame(frame)
 if(!p2){first=null;seed=db.mode===9?day():db.mode===1?db.level*1777:Math.floor(Math.random()*4294967296)}
 init(seed,p2);playing=true;paused=false;document.body.className='play';scrollTo(0,0)
 $('pad').innerHTML=(g.view===1?[2,0,-2]:[-1,2,0,-2,1]).map(k=>btn(['↓','←','✦','→','↑'][k+2],'act('+k+')')).join('')
 message(g.view===1?'↑ Jump    ↓ Slide':'← Dodge →     ↑ Jump    ↓ Slide',2)
 last=performance.now();frame=requestAnimationFrame(loop)
}
function pauseRun(){
 if(!playing||paused)return
 paused=true;cancelAnimationFrame(frame)
 modal('Time out',goal()+'<p>'+descriptions[g.m]+'</p>'+btn('Resume','box.close()','go')+btn('End & bank','finish(false)')+' '+btn('Quit','menu()'))
}
box.onclose=()=>{if(paused&&playing){paused=false;last=performance.now();frame=requestAnimationFrame(loop)}}
function finish(win){
 if(!playing)return
 playing=false;paused=false;cancelAnimationFrame(frame);document.body.className=''
 let m=g.m,score=Math.floor(g.score),dist=Math.floor(g.dist),bonus=''
 if(![9,11].includes(m)&&db.partner!==db.id&&db.partner>=0&&db.id>=0&&people[db.partner][1]===people[db.id][1]){score=Math.floor(score*1.1);bonus='Series duo +10%'}
 if(m===11&&win)score+=1000
 db.total+=dist;db.runs++;db.wallet+=g.coins;db.best[m]=Math.max(score,db.best[m]||0)
 if(db.mission!==day()&&g.coins>=15+day()%16){db.mission=day();db.wallet+=30;bonus+=' · Daily +30'}
 if(m===1&&win)db.won[db.level]=true
 for(let [id,v] of Object.entries(g.travel))db.cards[id]=(db.cards[id]||0)+Math.floor(v)
 let title=win?'Made it!':g.goal&&g.dist>=g.goal?'Objective missed':'Run complete'
 let action=btn('Run again','launch()','go')
 if(m===1&&win&&db.level<500)action=btn('Next run →','db.level++;save();launch()','go')+action
 if(m===11){
 if(first===null){first=score;title='Pass to player two';action=btn('Ready · Player 2','launch(true)','go')}
 else{title=first===score?'Draw':first>score?'Player 1 wins':'Player 2 wins';if(first!==score)db.versus[+(score>first)]++;bonus+=' · P1 '+first+' vs P2 '+score}
 }
 save();g.final=score;menuAfter(title,bonus,action)
}
function menuAfter(title,bonus,action){
 modal(esc(title),'<h3>'+g.final+' pts · '+Math.floor(g.dist)+' m · ◆ '+g.coins+'</h3><p>'+esc(bonus)+'</p><p>'+esc(nameOf(g.runner))+' · '+esc(goal())+'</p>'+action+btn('Scorecard ↓','card()')+' '+btn('Home','menu()'))
 box.onclose=()=>{box.onclose=resume;if(!playing)menu()}
}
function resume(){if(paused&&playing){paused=false;last=performance.now();frame=requestAnimationFrame(loop)}}
function card(){
 let out=document.createElement('canvas');out.width=810;out.height=1140;c=out.getContext('2d');c.drawImage(canvas,0,0);c.scale(1.5,1.5);rect(30,240,480,240,'#151126ee');text('BL RUNAWAY',270,298,38,'#ffd573');text(nameOf(g.runner),270,345,24,'white',430);text(g.final+' pts · '+Math.floor(g.dist)+' m',270,396,32);text('OKIVERSE   /   '+modes[g.m],270,444,18,'#76fff2');c=ctx
 let a=document.createElement('a');a.href=out.toDataURL();a.download='BL-Runaway.png';a.click()
}
function fullscreen(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{})}
let startPoint
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);startPoint=[e.clientX,e.clientY]}
canvas.onpointerup=e=>{if(!startPoint)return;let x=e.clientX-startPoint[0],y=e.clientY-startPoint[1];startPoint=null;if(Math.max(Math.abs(x),Math.abs(y))>14)act(Math.abs(x)>Math.abs(y)?Math.sign(x):-2*Math.sign(y));else if(playing)act(e.clientY-canvas.getBoundingClientRect().top<canvas.clientHeight/2?2:-2)}
document.onkeydown=e=>{
 if(!playing||box.open)return
 let k={ArrowRight:1,ArrowLeft:-1,ArrowUp:2,ArrowDown:-2,KeyA:-1,KeyD:1,KeyW:2,KeyS:-2,Space:0}[e.code]
 if(k!=null){e.preventDefault();if(!e.repeat)act(k)}
 if(e.code==='KeyP'||e.code==='Escape')pauseRun()
}
document.onvisibilitychange=()=>{if(document.hidden)pauseRun()}
menu()
