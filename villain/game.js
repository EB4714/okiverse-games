'use strict'
const $=i=>document.getElementById(i),app=$('app'),box=$('modal'),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),seq=n=>Array.from({length:n},(_,i)=>i),tone=['SFW','Mature · 18+','Absolutely Unhinged'],lens=[15,30,50],bank=common.concat(...extras)
const pic=i=>'data:image/webp;base64,'+portraits[i],button=(t,f,c='')=>'<button type=button class="'+c+'" onclick="'+f+'">'+t+'</button>'
let db={past:[],found:[],secret:[]},run,current
try{Object.assign(db,JSON.parse(localStorage.era50||'{}'))}catch{}
function save(){try{localStorage.era50=JSON.stringify(db)}catch{$('notice').textContent='Storage is unavailable. This session is temporary.'}}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function show(h){box.close();app.innerHTML=h;document.body.scrollTop=0;window.scrollTo(0,0)}
function modal(h){box.innerHTML='<div class=row><small>OkiVerse / 50</small>'+button('Close','box.close()')+'</div>'+h;if(!box.open)box.showModal();box.scrollTop=0}
function field(id,name,opts,index){return '<label>'+name+'<select id="'+id+'">'+opts.map((o,i)=>'<option '+(i===index?'selected':'')+'>'+o+'</option>').join('')+'</select></label>'}
function portraitsOf(a){return '<div class=triptych>'+a.map(i=>'<img alt="" src="'+pic(i)+'">').join('')+'</div>'}
function menu(){
 document.body.removeAttribute('style')
 show('<small>Milestone file　✦　No. 050</small><h1>Villain Era</h1><b>What Kind of BL Villain Would You Be?</b>'+portraitsOf([68,5,122])+
 (db.draft?button('Resume · '+tone[db.draft.t]+' · '+(db.draft.pos+1)+' / '+db.draft.q.length,'resume()','go'):'')+
 '<form id=setup><label>Name · optional<input id=who maxlength=32 placeholder="Anonymous" autocomplete=off></label><label>Age · optional<input id=age type=number min=1 max=120 placeholder="—"></label>'+
 field('size','Assessment',['Short · 15','Standard · 30','Full · 50'],1)+field('tone','Humour',tone,0)+'<div class=full>'+field('world','Story setting',['Let my answers decide',...worlds.map(w=>w[0])],0)+'</div><button class="go full">Start my villain era　→</button></form><p class=note>48 villains · 20 worlds · 18 endings<br>Fictional scenes. Artwork from the OkiVerse library. Possible story spoilers. Some recommended series are for adults.</p><nav>'+button('Compare with a friend','compare()')+button('How it works','about()')+'</nav>')
 $('setup').onsubmit=e=>{e.preventDefault();start()}
}
function about(){modal('<h2>Behind the verdict</h2><p>Every choice backs one villain and one of six motives. Repeated votes count most. A shared motive breaks close calls, then your first picks decide ties. Your last choices help write the ending.</p><p>Character matches compare your motives with hand-picked fictional profiles. Rarity is a story badge for how strongly your choices converge. No population data or psychological assessment is involved.</p><p>Your optional name and age stay on this device. Share codes omit both. Downloads include the name you enter. Three hidden epilogues reward unusual combinations.</p>')}
function start(){
 let t=$('tone').selectedIndex,n=lens[$('size').selectedIndex],age=$('age').value
 if(t===1&&age&&+age<18)return modal('<p>Choose SFW or Absolutely Unhinged for this age.</p>')
 if(db.draft&&!confirm('Replace your saved assessment?'))return
 let k=n===15?5:n===30?9:12,base=[0,1,2,3,4,5,6,7],q=[0,...shuffle([...base.slice(1),...shuffle(seq(37).map(i=>i+8)).slice(0,n-k-8),...shuffle(seq(12)).slice(0,k).map(i=>45+t*12+i)])]
 run=db.draft={name:$('who').value.trim()||'Anonymous',age,t,w:$('world').selectedIndex-1,q,a:[],pos:0}
 question()
}
function resume(){run=db.draft;question()}
function question(){
 save()
 let j=run.pos,[i,p,...answers]=bank[run.q[j]]
 show('<div class=row>'+button('Save & exit','menu()')+'<small>'+tone[run.t]+'　'+(j+1)+' / '+run.q.length+'</small></div><progress max="'+run.q.length+'" value="'+(j+1)+'"></progress><div class=question><img alt="" src="'+pic(i)+'"><h2>'+esc(p)+'</h2></div><small>'+esc(people[i][0])+' · '+esc(people[i][1])+'</small>'+answers.map((x,k)=>button('<b>'+'ABCD'[k]+'</b>'+esc(x.slice(2)),'answer('+k+')','choice '+(run.a[j]===k?'chosen':''))).join('')+(j?button('← Previous','run.pos--;question()'):''))
}
function answer(k){
 run.a[run.pos]=k
 if(++run.pos<run.q.length)return question()
 delete db.draft;run.date=new Date().toLocaleDateString();db.past=[run,...db.past].slice(0,30)
 let d=score(run);if(!db.found.includes(d.id))db.found.push(d.id)
 if(d.secret&&!db.secret.includes(d.secret))db.secret.push(d.secret)
 save();result(run)
}
const tactics=['keeping tabs','calling in favours','waiting','taking risks','setting terms','reading signals','walking away','directing the scene']
const dimensions=['Manipulation','Intelligence','Jealousy','Obsession','Charisma','Ruthlessness','Pettiness','Emotional stability','Self-awareness','Loyalty','Redemption potential','Threat level','Plot armour','Reader appeal']
const endings=[[7,6,15,17,13,8],[16,10,1,2,4,5],[4,12,11,16,1,9],[2,14,3,5,11,15],[0,17,3,7,15,9],[13,8,12,14,10,5]]
function score(r){
 let picks=r.q.map((q,i)=>+bank[q][2+r.a[i]].slice(0,2)),n=picks.length,v=Array(48).fill(0),h=Array(6).fill(0),u=Array(8).fill(0)
 for(let x of picks){v[x]++;h[x>>3]++;u[x%8]++}
 let value=i=>v[i]*10+h[i>>3]*1.6+u[i%8]*.7
 let [id,second]=seq(48).sort((a,b)=>value(b)-value(a)||picks.indexOf(a)-picks.indexOf(b)),g=id>>3
 let seed=picks.reduce((a,b)=>(a*31+b+1)%100003,1),w=r.w<0?[[0,2,9,4],[19,1,7,3],[16,17,3,4],[10,11,12,13,14,15],[6,18,8,5],[15,0,2,1]][g][seed%[4,4,4,6,4,4][g]]:r.w
 let end=endings[g][(picks.at(-1)+picks.at(-2)+id)%6]
 let flags=[[0,33,22],[10,11,12],[40,42,47]],secret=flags.findIndex(f=>f.every(i=>v[i]))+1
 let axes=h.map(x=>Math.min(100,Math.round(x*250/n)))
 let metric=(a,b,c)=>Math.min(99,Math.round(12+(h[a]+h[b]+u[c])*129/n))
 let stats=[[2,1,7],[2,3,2],[0,5,1],[0,3,0],[0,1,3],[1,2,4],[5,0,1],[4,1,2],[4,2,6],[4,0,1],[4,3,5],[3,1,4],[3,5,7],[5,4,3]].map(x=>metric(...x))
 return {picks,n,v,h,u,id,second,g,w,end,secret,seed,axes,stats}
}
const matches=rows(`
23|0|4|1|patience with someone who keeps pulling away
37|0|1|5|a guarded approach to saying what you want
16|0|5|3|a talent for turning a misunderstanding into a second date
88|0|4|2|loyalty that lasts longer than the argument
5|1|2|4|a habit of setting the terms before anyone sits down
3|1|0|0|an unwillingness to share the spotlight
82|1|4|3|the nerve to challenge the person in charge
0|1|5|7|a competitive streak that follows you home
81|2|1|2|a long memory and a better plan
21|2|5|4|an appreciation for rules, especially your own
126|2|0|7|an instinct for controlling the story
8|2|4|6|a quick read on when to leave
122|3|0|3|a weakness for a dangerous bargain
33|3|1|1|a protective streak that makes rules inconvenient
101|3|4|2|the patience to wait for an impossible answer
49|3|5|5|a knack for noticing what others can’t explain
1|4|0|2|the habit of putting your own needs last
125|4|2|0|a long memory for unfinished business
13|4|1|6|the courage to start again somewhere quieter
2|4|3|5|a sensitive eye for the mood in a room
20|5|0|3|the urge to tease someone until they finally react
132|5|1|7|enthusiasm that survives an awkward office encounter
76|5|2|1|a gift for keeping a rivalry alive
65|5|3|6|the confidence to improvise an exit`)
function closest(d){
 let seen=new Set()
 return matches.map(([i,a,b,c,t])=>[i,Math.min(99,Math.round(42+100*(d.h[a]+.5*d.h[b]+.7*d.u[c])/d.n)),t]).sort((a,b)=>b[1]-a[1]).filter(([i])=>!seen.has(i)&&seen.add(i)).slice(0,3)
}
function radar(d){
 let point=(i,r)=>[160+Math.sin(i*Math.PI/3)*r,144-Math.cos(i*Math.PI/3)*r]
 return '<svg viewBox="0 0 320 286" role=img aria-label="Six motive scores">'+[24,48,72,96].map(r=>'<polygon points="'+seq(6).map(i=>point(i,r)).join(' ')+'" fill="none" stroke="#ffffff44"/>').join('')+'<polygon points="'+d.axes.map((x,i)=>point(i,x*.96)).join(' ')+'" stroke="var(--foil)" fill="var(--trim)" fill-opacity=".45"/>'+houses.map(([t],i)=>{let [x,y]=point(i,124);return '<text x="'+x+'" y="'+y+'" font-size="11" text-anchor="middle" fill="white">'+t+' '+d.h[i]+'</text>'}).join('')+'</svg>'
}
const origin=['You can tell which of them is lying by who reaches for your hand first.','Your signature is the only thing standing between the leads and their future.','You know exactly why the two leads met. You arranged it.','An old promise ties the three of you together. Only you remember the price.','The hero knows what you gave up. He’s the only one who ever asked.','You were hired for a single scene. Somebody should have checked your references.']
const trouble=['The protagonist used to be your confidant. The male lead kept your last letter.','The protagonist works for you. The male lead has just bought your debt.','The protagonist is your favourite informant. The male lead knows your real name.','The protagonist can end your bargain. The male lead is the reason you signed it.','The protagonist took your place. The male lead still calls you when he can’t sleep.','The protagonist muted you. The male lead pays for updates.']
const after=['A parcel arrives with the last thing you forgot to return.','Your successor asks you for advice on a Sunday. You let it ring.','The missing page turns up tucked inside a cookbook.','A child on the street calls you by your old name.','He finally learns who paid the hospital bill.','Someone releases the bloopers. Your agent changes numbers.']
const secrets=['','The reunion · All three exes turn up with the same key.','Family trust · The entire estate goes to the housekeeper.','Verified account · The anonymous fan page gets an adaptation.']
const palettes='391525 132d37 292445 290e17 36213b 132842 382515 34172e 31283d 352034 112b45 213621 370e19 27183a 102f2c 352746 171726 162733 302c18 30191a'.split(' ')
const pair=(l,x)=>'<p><b>'+l+'</b>　'+x+'</p>'
function result(r){
 current=r
 let d=score(r),{id,g,w,end,second,stats,secret}=d,[role,alias,back,move,quote,flaw]=roles[id],[family,motive,fear,green,red,trim,symbol]=houses[g],[world,job,title,place,shelf]=worlds[w],m=closest(d),other=roles[second]
 let bg=document.body.style;bg.setProperty('--ink','#'+palettes[w]);bg.setProperty('--trim','#'+trim);bg.setProperty('--angle',15+w*8+'deg')
 let rarity=d.v[id]/d.n>=.16?'Legendary':d.v[id]/d.n>=.11?'Rare':'Uncommon'
 let decisive=d.picks.indexOf(id),line=bank[r.q[decisive]],decision=esc(line[2+r.a[decisive]].slice(2))
 let alignment=(d.h[1]+d.h[2]>d.h[3]+d.h[5]?'Lawful':'Chaotic')+' '+(d.h[4]>=d.h[1]+d.h[2]?'Good':stats[5]>64?'Evil':'Neutral')
 let order=seq(8).sort((a,b)=>d.u[b]-d.u[a])
 show('<small>'+symbol+'　'+esc(r.name)+(r.age?' · '+esc(r.age):'')+'　/　'+world+'</small><h2>The '+role+'</h2>'+portraitsOf(m.map(x=>x[0]))+'<small>'+family+' · '+rarity+' · '+alignment+'</small><h3>“'+quote+'”</h3><nav>'+button('Save card','card()')+button('Full dossier','downloadFile()')+button('Share','share()')+button('Compare','compare()')+'</nav>'+
 '<article><small>01　Identity</small><h2>'+title+'</h2>'+pair('Alias',alias)+pair('Occupation',job)+pair('Standing',['Family favourite','Inner circle','Trusted outsider','Living legend','Former darling','Local scandal'][g])+pair('Secondary role',other[0])+
 '<p>'+origin[g]+' Your first instinct is '+tactics[order[0]]+'. When that fails, you try '+tactics[order[1]]+'.</p>'+pair('Motive',motive)+pair('Hidden fear',fear)+pair('Strength / green flag',green)+pair('Red flag',red)+pair('Fatal flaw','Too much faith in '+flaw+'.')+'</article>'+
 '<article><small>02　The story</small><h3>Before the scandal</h3><p>'+back+' '+trouble[g]+'</p><h3>The decision</h3><p>'+esc(line[1])+'</p><b>“'+decision+'”</b><h3>Your signature move</h3><p>'+move+'</p><h3>The fallout</h3><p>At '+place+', '+['a private message appears on the big screen','someone reads your side agreement aloud','your source identifies you in front of both leads','your secret bargain becomes public','the witness you protected takes the stand','the wrong microphone goes live'][g]+'. '+['He asks how long you’ve been keeping track. You know the exact number of days.','For once, nobody waits for permission to leave.','You can account for every detail except who tipped them off.','Everyone wants a miracle. You’re all out.','He won’t let you take the blame again.','You get a round of applause at the worst possible moment.'][g]+'</p></article>'+
 '<article><small>03　Final chapter</small><h2>'+ends[end][0]+'</h2><p>'+ends[end][1]+'</p>'+pair('Side story',after[g])+(secret?pair('Hidden epilogue',secrets[secret]):'')+'<details><summary>Two alternate endings</summary>'+endings[g].filter(x=>x!==end).sort((a,b)=>(a+d.seed)%18-(b+d.seed)%18).slice(0,2).map(i=>pair(...ends[i])).join('')+'</details></article>'+
 '<article><small>04　Character compatibility</small>'+m.map(([i,v,t])=>'<div class=match><img class=portrait alt="" src="'+pic(i)+'"><div><b>'+esc(people[i][0])+' · '+v+'%</b><br>'+esc(people[i][1])+'<br>Shared trait — '+t+'.</div></div>').join('')+'<p class=note>For fun, based on your choices. Rarity reflects how often you chose the same role.</p></article>'+
 '<article><small>05　Motive radar · votes</small>'+radar(d)+'<h3>'+alignment+'</h3>'+['Order ↔ Chaos','Mercy ↔ Ruthlessness'].map((x,i)=>x+'<div class=bar><i style="width:'+(i?stats[5]:Math.round(100*(d.h[3]+d.h[5]+1)/(d.h[1]+d.h[2]+d.h[3]+d.h[5]+2)))+'%"></i></div>').join('')+'<h3>Character stats</h3>'+dimensions.map((x,i)=>x+' · '+stats[i]+'<div class=bar><i style="width:'+stats[i]+'%"></i></div>').join('')+'</article>'+
 '<article><small>06　Five reads for your world</small><p class=note>Similar themes or atmosphere. Check content warnings before reading.</p><div class=shelf>'+shelf.split(' ').map(i=>'<div><img alt="" src="../reveal/covers/'+i+'.webp">'+esc(titles[i])+'</div>').join('')+'</div></article>'+
 '<details id=review><summary>Answer breakdown · '+d.n+' choices</summary>'+d.picks.map((x,i)=>{let a=bank[r.q[i]];return '<p>'+esc(a[1])+'<br><b>'+esc(a[2+r.a[i]].slice(2))+'</b><br>+1 '+roles[x][0]+'</p>'}).join('')+'</details><nav>'+button('New assessment','menu()','go')+button('How scoring works','about()')+'</nav>')
}
function historyBox(){
 modal('<h2>Archive</h2><p>'+db.found.length+' / 48 roles · '+db.secret.length+' / 3 secrets</p>'+db.past.map((r,i)=>button(esc(r.name)+' · '+roles[score(r).id][0]+' · '+tone[r.t]+' · '+r.date,'result(db.past['+i+'])','choice')).join('')+'<details><summary>Discovered villains</summary>'+db.found.map(i=>roles[i][0]).join(' · ')+'</details>'+button('Home','menu()')+button('Clear local history','wipe()'))
}
function wipe(){if(confirm('Remove saved results and any unfinished quiz?')){db={past:[],found:[],secret:[]};current=null;save();menu()}}
function code(r){return btoa(JSON.stringify([r.t,r.w,r.q,r.a]))}
function decode(v){
 let [t,w,q,a]=JSON.parse(atob(v.split('#').at(-1).trim()))
 if(!seq(3).includes(t)||!seq(21).map(i=>i-1).includes(w)||!Array.isArray(a)||!Array.isArray(q)||!lens.includes(q.length)||q.length!==a.length||new Set(q).size!==q.length||!q.every(i=>Number.isInteger(i)&&i>=0&&(i<45||i>=45+12*t&&i<57+12*t))||!a.every(k=>seq(4).includes(k)))throw Error()
 return {name:'Guest',t,w,q,a}
}
function share(){
 modal('<h2>Share your result</h2><p>The link includes your answers and setting. It leaves out your name and age.</p><textarea id=url readonly></textarea>'+button('Copy link','copyLink()'))
 $('url').value=location.href.split('#')[0]+'#'+code(current);$('url').select()
}
async function copyLink(){try{await navigator.clipboard.writeText($('url').value);$('url').select();$('url').before('Copied. ')}catch{$('url').select()}}
function compare(){
 current=current||db.past[0]
 if(!current)return modal('<p>Finish your first quiz, then bring a friend’s result link here.</p>')
 modal('<h2>'+roles[score(current).id][0]+' × ?</h2><textarea id=friend placeholder="Paste a friend’s result link"></textarea>'+button('Compare','matchFriend()')+'<p id=answer></p>'+db.past.map((r,i)=>button(esc(r.name)+' · '+roles[score(r).id][0],'matchFriend('+i+')','choice')).join(''))
}
function matchFriend(i){
 try{let a=score(current),b=score(i==null?decode($('friend').value):db.past[i]),v=100-Math.round(50*a.h.reduce((n,x,j)=>n+Math.abs(x/a.n-b.h[j]/b.n),0));$('answer').textContent=roles[b.id][0]+' · '+v+'% shared motives. '+(a.g===b.g?'Both of you want '+houses[a.g][1]+'. Who gets it first?':'You want '+houses[a.g][1]+'. They want '+houses[b.g][1]+'.')}catch{$('answer').textContent='That result link looks incomplete.'}
}
function download(name,href){let a=document.createElement('a');a.download='Villain-Era.'+name;a.href=href;a.click()}
function downloadFile(){
 let e=$('review'),old=e.open;e.open=true
 let alt=app.querySelector('article details');let was=alt.open;alt.open=true
 let url=URL.createObjectURL(new Blob(['OkiVerse · Villain Era\n'+app.innerText],{type:'text/plain;charset=utf-8'}));download('txt',url);setTimeout(()=>URL.revokeObjectURL(url),5000);e.open=old;alt.open=was
}
async function card(){
 let r=current,d=score(r),c=document.createElement('canvas'),x=c.getContext('2d');c.width=900;c.height=1050
 x.fillStyle='#'+palettes[d.w];x.fillRect(0,0,900,1050);x.strokeStyle='#'+houses[d.g][5];x.lineWidth=3;x.strokeRect(30,30,840,990);x.textAlign='center'
 function text(t,y,z){x.font='italic bold '+z+'px Georgia';x.fillStyle='#fff0d6';x.fillText(t,450,y,790)}
 text('OKIVERSE   /   50',110,30);text('Villain Era',220,94);text(r.name,305,42)
 for(let [i,[k]] of closest(d).entries()){let im=new Image;im.src=pic(k);await im.decode();x.drawImage(im,90+i*245,367,230,230)}
 text('The '+roles[d.id][0],715,58);text(worlds[d.w][0]+' · '+roles[d.id][1],795,34);text('“'+roles[d.id][4]+'”',875,31);text(ends[d.end][0],959,40);download('png',c.toDataURL())
}
async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.body.requestFullscreen()}catch{window.open(location.href,'_blank')}}
menu()
if(location.hash)try{let r=decode(location.hash);modal('<h2>Shared dossier</h2><p>'+tone[r.t]+' · Includes the player’s answers.</p>'+button('Open','result(run)'));run=r}catch{modal('That result link is incomplete.')}
