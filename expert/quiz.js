const $=x=>document.getElementById(x),app=$('app'),mix=list=>{let b=[...list];for(let i=b.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
let settings=[0,1,0,0,false],deck,done,points,streak,best,clock,start,locked,mode,level,track,mature
const fields=[['Shelf','Korean BL only','Korean manhwa mix'],['Level','Easy','Medium','Hard'],['Paper','Quick • 10','Standard • 25','Final exam • 50','Sudden death','Endless practice'],['Content','SFW','18+']]
function show(s){clearInterval(clock);app.innerHTML=s;window.scrollTo(0,0)}
function home(){
show('<img class="hero" src="cover.svg" alt="Are You Actually a BL Expert?"><section><small>OKIVERSE　/　EXAM OFFICE</small><h1>All those late nights reading. Let’s see the transcript.</h1><div class="grid">'+fields.map(([name,...list],i)=>'<label>'+name+'<select id="s'+i+'">'+list.map((v,j)=>'<option '+(settings[i]==j?'selected':'')+'>'+v+'</option>').join('')+'</select></label>').join('')+'</div><p><label><input id="speed" type="checkbox" '+(settings[4]?'checked':'')+'> Speed bonus · up to 20 extra points</label></p><div id="info"></div><p>⚠ May contain spoilers. Proceed at your own risk, lol.</p><button class="cta" id="go">Take the exam →</button></section>')
function info(){$('info').innerHTML=['Three choices and a focus on story clues.','Four choices with more details and creator credits.','Four choices. Expect Korean titles, credits and publishing trivia.'][$('s1').selectedIndex]+($('s0').selectedIndex?' Mix includes BL, romance, action, fantasy and thrillers.':'')+($('s3').selectedIndex?'<p><label><input type="checkbox" id="age"> I’m 18 or older. Include mature themes and artwork.</label></p>':'<p>SFW questions may reference titles written for adults.</p>')}
fields.forEach((_,i)=>$('s'+i).onchange=info);info()
$('go').onclick=()=>{if($('age')&&!$('age').checked){$('age').focus();return alert('Please confirm your age or choose SFW.')}settings=fields.map((_,i)=>$('s'+i).selectedIndex).concat($('speed').checked);begin()}}
function build(){
let bank=[],ids=t.map((_,i)=>i).filter(i=>track||i<20)
function add(i,type,l,q,options,src,note='',img='',adult=false){
let [ans,...rest]=options
let choices=mix([ans,...mix([...new Set(rest)].filter(x=>x!==ans)).slice(0,level?3:2)])
bank.push({i,type,l,q,ans,choices,src,note,img,adult})}
for(let i of ids){
let [who,role,clue,q1,b1,q2,b2,ref]=f[i],other=ids.filter(j=>j!==i),titles=[t[i],...other.map(j=>t[j])],r='r'+i,kr='k'+i
add(i,'Name the series',0,clue,titles,ref,t[i]+' • '+who+' ('+role+')')
add(i,'Reader recall',0,t[i]+' • '+q1,b1.split('/'),ref,clue)
add(i,'Fine print',1,t[i]+' • '+q2,b2.split('/'),[13,19,31].includes(i)?kr:ref,clue)
add(i,'Credits',1,'Who is credited as '+role+' for '+t[i]+'?',[who,...other.map(j=>f[j][0])],r,k[i]+' • '+t[i])
add(i,'Korean shelf',2,'Which English title belongs to '+k[i]+'?',titles,kr,who+' • '+role)
if(p[i]&&(mature||[1,2,13,14,19].includes(i)))add(i,'Cover crop',0,'Which series is this artwork from?',titles,r,clue,p[i])
}
if(mature)for(let [i,q,b,ref] of a)add(+i,'After hours • 18+',1,t[i]+' • '+q,b.split('/'),ref,f[i][2],'',true)
let result=[],recent=[],n=[10,25,50,Infinity,Infinity][mode]
while(bank.length&&result.length<n){
let pool=bank.filter(o=>!recent.includes(o.i))
if(!pool.length)pool=bank
let slot=result.length%10,sub=pool.filter(o=>slot===1?o.img:slot===3&&mature?o.adult:o.l===[[0,0,0,0,0,1,0,0,0,1],[0,0,1,1,0,1,1,0,2,1],[1,0,2,1,1,2,1,1,2,1]][level][slot])
if(!sub.length)sub=pool
let o=mix(sub)[0];bank.splice(bank.indexOf(o),1);result.push(o);recent.push(o.i);if(recent.length>9)recent.shift()
}return result}
function begin(){[track,level,mode,mature]=settings;deck=build();done=[];points=streak=best=0;ask()}
function ask(){
locked=false
if(!deck.length){if(mode===4)deck=build();else return finish()}
let o=deck.shift()
show('<header><small>✦ '+o.type.toUpperCase()+'</small><button id="exit">Finish early</button></header><progress value="'+done.length+'" max="'+(done.length+deck.length+1)+'"></progress><header>Q '+(done.length+1)+(mode<3?' / '+(done.length+deck.length+1):'')+' · '+points+' pts · '+streak+' streak <b id="tick"></b></header><section>'+(o.img?'<img class="pic" alt="Mystery cover" src="'+o.img+'">':'')+'<h2>'+o.q+'</h2><div id="opts">'+o.choices.map((v,i)=>'<button><b>'+('ABCD'[i])+'</b>　'+v+'</button>').join('')+'</div><div id="feedback" aria-live="polite"></div></section>')
$('exit').onclick=()=>done.length?finish():home()
start=performance.now()
const bonus=()=>settings[4]?Math.max(0,20-Math.floor((performance.now()-start)/1000)):0
if(settings[4]){let tick=()=>$('tick').textContent='+'+bonus()+' bonus';tick();clock=setInterval(tick,200)}
let buttons=[...$('opts').children]
buttons.forEach((btn,i)=>btn.onclick=()=>{
if(locked)return;locked=true;clearInterval(clock)
let choice=o.choices[i],ok=choice===o.ans,gain=ok?100+bonus():0;points+=gain;streak=ok?streak+1:0;best=Math.max(best,streak);done.push({...o,choice,ok})
buttons.forEach((b,j)=>{b.disabled=true;if(o.choices[j]===o.ans){b.className='ok';b.append(' ✓')}else if(i===j){b.className='no';b.append(' ×')}})
let end=(!deck.length&&mode!==4)||(!ok&&mode===3)
$('feedback').innerHTML='<p><b>'+(ok?(streak%5===0?'Five more in a row! ':'Correct! ')+'+'+gain:'Plot twist! '+o.ans)+'</b></p>'+o.note+source(o)+'<button class="cta" id="next">'+(end?'See my results':'Next question →')+'</button>'
$('next').onclick=end?finish:ask;$('next').focus()
})}
function source(o){return '<p><a href="'+d[o.src]+'" target="_blank" rel="noopener">Check the source ↗</a> · Publisher pages may be age-restricted.</p>'}
function finish(){
let right=done.filter(o=>o.ok).length,pc=right/done.length,rank=pc===1?'The editor fears you':pc>=.85?'Walking BL encyclopaedia':pc>=.65?'Certified binge reader':pc>=.4?'Professional tab hoarder':'Here for the pretty men',miss=done.filter(o=>!o.ok)
let score=fields[0][track+1]+' · '+fields[1][level+1]+' · '+fields[2][mode+1]+' · '+fields[3][mature+1]
show('<section><small>OKIVERSE ✦ REPORT CARD</small><h1>'+rank+'</h1>'+score+'<div class="big">'+right+' / '+done.length+'</div>'+points+' points · Best streak '+best+' · '+(points-100*right)+' bonus<p>'+[...new Set(done.map(o=>o.type))].map(x=>x+'　'+done.filter(o=>o.type===x&&o.ok).length+'/'+done.filter(o=>o.type===x).length).join('<br>')+'</p><button class="cta" id="again">New paper →</button><button id="share">Share score</button><button id="menu">Change settings</button>'+(miss.length?'<details><summary>Review missed questions ('+miss.length+')</summary>'+miss.map(o=>'<hr>'+(o.img?'<img class="pic" src="'+o.img+'">':'')+o.q+'<p>You chose '+o.choice+'<br><b>Answer · '+o.ans+'</b></p>'+source(o)).join('')+'</details>':'')+'</section>')
$('again').onclick=begin;$('menu').onclick=home;$('share').onclick=async()=>{let msg='Are You Actually a BL Expert? ♡ '+rank+' • '+right+'/'+done.length+' • '+score+' • '+points+' pts '+location.href;try{await navigator.clipboard.writeText(msg);$('share').textContent='Score copied!'}catch{prompt('Copy your score',msg)}}}
home()
