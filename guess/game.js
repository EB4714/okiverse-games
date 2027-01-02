const $=id=>document.getElementById(id),random=n=>Math.floor(Math.random()*n),pick=a=>a[random(a.length)],modes=['Solo detective','Vs computer','Pass & play'],sizes=[6,12,16,24,30,36,48,60,80,128],groups=['All clues','Portrait','Name','Series','Fictional case']
let cfg=[1,2,2,0,0,0],record={games:0,wins:0,best:null},g,q,stored
try{let s=JSON.parse(localStorage.getItem('ok56'));if(s){cfg=s.cfg;record=s.record;stored=s.game}}catch{}
function save(game){stored=structuredClone(game);try{localStorage.setItem('ok56',JSON.stringify({cfg,record,game}))}catch{}}
function shuffle(a){for(let k=a.length-1;k>0;k--){let i=random(k+1);[a[i],a[k]]=[a[k],a[i]]}return a}
const img=i=>'../snakes/'+cast[i][0]+'.webp',portrait=i=>'<img class=portrait src="'+img(i)+'" alt="">'
function modal(title,html){pop.innerHTML='<nav><h2>'+title+'</h2><button onclick="pop.close()">Close</button></nav>'+html;pop.showModal()}
function help(){modal('How to play','<p>Find the other player’s secret before they find yours. Solo has one mystery. Each turn, ask one yes-or-no question or commit to a guess. A wrong guess ends the match.</p><p>Tap a card to inspect it, flip it or guess. In manual mode, follow the answer history to flip your own cards. Assisted marks exclusions in coral. Automatic flips them for you.</p><p>Portrait clues use this specific picture. Fictional case clues are randomly assigned each round. Open the case sheet to see who matches a question. All players use the same records.</p><p>In pass & play, only hand over the device on the privacy screen. Pick any portrait before the deal. Both players may choose the same character. Tap your score portrait to inspect your secret.</p>')}
function stats(){modal('Local record','<p>'+record.games+' solo and computer games · '+record.wins+' wins</p><p>Best solo round '+(record.best==null?'—':record.best+' questions')+'</p>')}
function select(i,name,opts){return '<label>'+name+'<select id="s'+i+'">'+opts.map((x,j)=>'<option '+(cfg[i]==j?'selected':'')+'>'+x+'</option>').join('')+'</select></label>'}
let draft=[],previewIds=[]
function setup(){
 home.hidden=true;draft=[];window.scrollTo(0,0)
 previewIds=shuffle(roster.slice()).slice(0,5)
 app.innerHTML=`<div class=lobby>
 <div class=marquee><div class=burst></div><div class=logo><small>✦ &nbsp; BL EDITION &nbsp; ✦</small><h1>Guess <em>Who?</em></h1></div>
 <div class=fan>${previewIds.map(({i},j)=>`<div style="--j:${j-2};--lift:${Math.abs(j-2)}"><img src="${img(i)}"></div>`).join('')}</div></div>
 <div class=desk>
 ${stored?'<button class=cta id=resume>Continue saved match →</button>':''}
 <div class=modes>${modes.map((m,i)=>`<button onclick="mode(${i})"><span>${['◎','⚡','♟♟'][i]}</span>${m}</button>`).join('')}</div>
 <p id=desc></p>
 <div class=row>${select(1,'Board size',sizes.map(n=>n+' cards'))}${select(2,'Difficulty',['Beginner','Easy','Normal','Hard','Expert','Nightmare'])}</div>
 ${select(3,'Case files',['SFW','Mature · 18+','Absolutely unhinged · 18+'])}
 <details><summary>Card details & elimination</summary>
 ${select(4,'Card information',['Adaptive','Portrait only','Name','Name and series','Full dossier'])}
 ${select(5,'Elimination',['Automatic','Assisted','Manual'])}</details>
 <button class=cta id=start></button><p class=compact>Includes spoilers. Case scenarios are fictional.</p></div></div>`
 mode(cfg[0])
 if(stored)$('resume').onclick=()=>{g=structuredClone(stored);cfg=g.cfg.slice();init()}
 $('start').onclick=()=>{if(stored&&!confirm('Replace the saved match?'))return;cfg=cfg.map((v,i)=>i?$('s'+i).selectedIndex:v);deal()}
}
function mode(i){
 cfg[0]=i
 document.querySelectorAll('.modes button').forEach((b,k)=>b.setAttribute('aria-pressed',k==i))
 $('desc').textContent=['Solve one mystery in as few questions as possible.','Pick your secret character. Beat the computer to the other face.','Choose in private, then pass the device after each turn.'][i]
 $('start').textContent=['Start solo →','Choose my character →','Player 1 · Choose a character →'][i]
}
function deal(){
 home.hidden=false;draft=[];save(null)
 if(!cfg[0])return createMatch()
 if(cfg[0]==2)return privacy(0)
 choose()
}
function privacy(player){
 pop.close();pop.innerHTML=''
 app.innerHTML=`<div class="paper center"><b>Private selection</b><h2>Player ${player+1}</h2><p>Make sure the other player can’t see your screen.</p><button class=cta onclick="choose()">Ready to choose →</button></div>`
 window.scrollTo(0,0)
}
function choose(){
 window.scrollTo(0,0)
 app.innerHTML=`<div class=pick><b>${cfg[0]==2?'Player '+(draft.length+1):'Vs computer'} · Secret selection</b><h2>Who will you be?</h2><p>Choose from all 128 characters. Your pick goes on the shared board.</p>
 <div class="row sep"><input autocomplete=off id=find placeholder="Name or series" aria-label="Search roster"><button style="flex:0 0 auto" onclick="review(pick(roster).i)">Surprise me</button></div><div class=wall id=pool></div></div>`
 $('find').oninput=()=>{$('pool').innerHTML=roster.filter(c=>(c.name+' '+c.series).toLowerCase().includes($('find').value.trim().toLowerCase())).map(c=>`<button class=card onclick="review(${c.i})"><img loading=lazy src="${img(c.i)}" alt="">${c.name}</button>`).join('')||'No matches'}
 $('find').oninput()
}
function review(i){
 modal(cast[i][1],portrait(i)+'<p>'+cast[i][2]+'</p><button class=cta id=lock>Lock in my character</button>')
 $('lock').onclick=()=>{
 pop.close();pop.innerHTML='';draft.push(i)
 if(cfg[0]==2&&draft.length==1)return privacy(1)
 createMatch()
 }
}
function createMatch(){
 let ids=shuffle([...new Set([...draft,...shuffle(roster.map(c=>c.i))])].slice(0,sizes[cfg[1]]))
 g={cfg:cfg.slice(),ids,records:cast.map(()=>[random(4),random(4)]),turn:0,players:[0,1].map(k=>({secret:draft[k]??pick(ids),left:ids.slice(),down:[],log:[],hints:[10,6,4,2,1,0][cfg[2]]})),cpu:''}
 draft=[];init()
}
function init(){window.scrollTo(0,0);home.hidden=false;q=bank(g.ids,cfg[3],g.records);save(g);if(cfg[0]==2)gate();else render()}
function gate(){
 pop.close();app.innerHTML='<div class="paper center"><b>Private turn</b><h2>Pass to Player '+(g.turn+1)+'</h2><p>Only the next player should look.</p><button class=cta onclick="render()">I’m ready</button></div>';pop.innerHTML='';window.scrollTo(0,0)
}
const me=()=>g.players[g.turn],other=()=>g.players[1-g.turn],visibility=()=>cfg[4]||[4,4,3,2,2,1][cfg[2]]
function identity(i,v=visibility()){return (v>=2?cast[i][1]:'Card '+(g.ids.indexOf(i)+1))+(v>=3?' · '+cast[i][2]:'')}
function profile(i){return '<p>'+identity(i)+'</p>'+portrait(i)+(visibility()==4?'<div class=compact>'+q.filter(x=>['Portrait','Fictional case'].includes(x.group)&&x.yes.includes(i)).map(x=>'<p><b>'+x.group+'</b> '+x.text+' Yes</p>').join('')+'</div>':'')}
function inspect(i){
 modal('Card '+(g.ids.indexOf(i)+1),'<div class=row><button onclick="flip('+i+')">'+(me().down.includes(i)?'Restore':'Flip down')+'</button><button class=cta onclick="guess('+i+')">Guess this card</button></div>'+profile(i))
}
function flip(i){let p=me();p.down=p.down.includes(i)?p.down.filter(j=>j!=i):p.down.concat(i);pop.close();render()}
function render(){
 let p=me(),local=cfg[0]==2,side=local?'Player '+(g.turn+1):'You',rival=local?'Player '+(2-g.turn):'CPU'
 app.innerHTML=`<div class="match side${g.turn}">
 <div class=score><div>${cfg[0]?'<button class=badge onclick="modal(\'Your secret\',profile(me().secret))"><img src="'+img(p.secret)+'"></button>':''}<div><b>${side}</b><h2>${g.ids.length-p.down.length} upright</h2></div></div>
 <strong>${cfg[0]?'VS':'✦'}</strong><div><div><b>${cfg[0]?rival:'Mystery'}</b><h2>${cfg[0]?(g.ids.length-other().down.length)+' upright':p.log.length+' asked'}</h2></div><span class=badge>?</span></div></div>
 <section><div class=tray><div class=wall>${g.ids.map((i,k)=>`<button class="card ${p.down.includes(i)?'down':cfg[5]==1&&!p.left.includes(i)?'warn':''}" onclick="inspect(${i})"><strong>${k+1}</strong><img src="${img(i)}" alt=""><span>${visibility()>1?cast[i][1]:''}</span></button>`).join('')}</div></div>
 <aside class=paper><b>${local?side+' · ':''}${p.left.length==1?'Make your guess':'Question '+(p.log.length+1)}</b>
 <button class=cta onclick="ask()" ${p.left.length==1?'disabled':''}>${p.left.length==1?'Tap a card to guess':'Ask a question →'}</button>
 <div class="row sep"><button onclick="sheet()">Case sheet</button><button onclick="restore()">Restore all</button></div>
 <div id=log>${p.log.slice().reverse().map(x=>'<p><b>'+x.answer+'</b> '+x.text+'</p>').join('')||'Tap a portrait to inspect or guess.'}</div>
 ${g.cpu?'<p class=compact>'+g.cpu+'</p>':''}</aside></section></div>`
}
function restore(){me().down=[];render()}
function sheet(){
 modal('Case sheet','<p class=compact>All cards matching the selected clue are listed, including flipped cards. Case events are fictional.</p><select id=clue>'+q.map((x,j)=>'<option value="'+j+'">'+x.group+' · '+x.text+'</option>').join('')+'</select><div id=lookup class=list></div>')
 $('clue').onchange=()=>{$('lookup').innerHTML=q[+$('clue').value].yes.map(i=>'<button onclick="inspect('+i+')">#'+(g.ids.indexOf(i)+1)+' · '+identity(i)+'</button>').join('')}
 $('clue').onchange()
}
function ask(){
 let p=me(),opts=choices(q,p),order=opts.slice().sort((a,b)=>a.i-b.i)
 modal('Ask a question','<input id=search placeholder="Search hair, glasses, title…"><div class="row sep"><select id=category>'+groups.map(x=>'<option>'+x+'</option>').join('')+'</select><button id=suggest '+(p.hints?'':'disabled')+'>Hint · '+p.hints+'</button></div><div id=questions class=list></div><p class=compact>Only questions that narrow the field are shown. Tap to ask.</p>')
 function display(list){
 $('questions').innerHTML=list.map(x=>'<button onclick="submitQ('+x.i+')"><small>'+x.group+'</small>'+x.text+'</button>').join('')||'No matching questions.'
 }
 $('search').oninput=$('category').onchange=()=>display(order.filter(x=>(!$('category').selectedIndex||x.group==$('category').value)&&x.text.toLowerCase().includes($('search').value.toLowerCase())))
 $('suggest').onclick=()=>{p.hints--;save(g);display(opts.slice(0,3));$('suggest').disabled=true;$('suggest').textContent='Best splits'}
 display(order)
}
function answer(p,question,target){
 let yes=question.yes.includes(target)
 p.left=p.left.filter(i=>question.yes.includes(i)==yes)
 if(!cfg[5]||cfg[0]==1&&p==other())p.down=g.ids.filter(i=>!p.left.includes(i))
 let entry={text:question.text,answer:yes?'Yes':'No'}
 p.log.push(entry);return entry
}
function cpuPick(left,level){
 let opts=choices(q,{left})
 return opts[random(Math.max(1,Math.ceil(opts.length*[1,.72,.44,.22,.08,0][level])))]
}
function submitQ(j){
 pop.close()
 let p=me(),opp=other(),x=answer(p,q[j],opp.secret)
 if(cfg[0]==2){
 g.turn=1-g.turn;save(g)
 app.innerHTML='<div class="paper center"><b>'+q[j].group+'</b><p>'+x.text+'</p><h2>'+x.answer+'</h2><button class=cta onclick="gate()">Hide & pass</button></div>';window.scrollTo(0,0);return
 }
 if(cfg[0]==1){
 if(opp.left.length==1)return finish(false,opp.left[0],true)
 let y=answer(opp,cpuPick(opp.left,cfg[2]),p.secret)
 g.cpu='Computer · '+y.text+' '+y.answer+' · '+opp.left.length+' left'
 }
 save(g);render()
}
function guess(i){
 if(!confirm('Final guess — card '+(g.ids.indexOf(i)+1)+'? A wrong guess ends the round.'))return
 pop.close();finish(i==other().secret,i,false)
}
function finish(win,i,cpu){
 let local=cfg[0]==2,p=me(),t=other().secret
 if(!local){record.games++;if(win){record.wins++;if(!cfg[0])record.best=Math.min(record.best??Infinity,p.log.length)}}
 save(null)
 app.innerHTML=`<div class="center paper"><b>${p.log.length} questions</b><h2>${local?'Player '+(win?1+g.turn:2-g.turn)+' wins':win?'Case closed':cpu?'Computer wins':'Wrong suspect'}</h2><p>${cpu?'The computer identified '+identity(i,3):'You guessed '+identity(i,3)}</p>${portrait(t)}<b>Your target</b><p>${identity(t,3)}</p><button class=cta onclick="deal()">Rematch</button><button onclick="setup()">New table</button></div>`
 window.scrollTo(0,0)
}
setup()
home.onclick=setup
