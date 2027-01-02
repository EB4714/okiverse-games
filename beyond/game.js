'use strict'
const app=document.getElementById('app'),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const art=i=>'../reveal/covers/'+i+'.webp',lengths=[15,25,40],labels=['Short','Standard','Comprehensive'],deck=[...new Set(realms.flatMap(r=>r.slice(5)).concat([22,36,54,76,90,126,130,204,212,226,11,266,281]))]
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let len=1,who='',age='',questions=[],answers=[],pics=[],current,cards=[],stored=true
try{cards=JSON.parse(localStorage.beyond43||'[]')}catch{stored=false}
function persist(){try{localStorage.beyond43=JSON.stringify(cards)}catch{stored=false}}
function page(html,r){
 document.body.style.setProperty('--ink',r?r[3]:'#252049')
 document.body.style.setProperty('--lit',r?r[4]:'#f9cf88')
 app.innerHTML=html;window.scrollTo(0,0)
}
function arch(i,icon='✦'){return '<div class="arch" data-icon="'+icon+'"><img src="'+art(i)+'" alt="'+esc(titles[i])+'"><span>'+esc(titles[i])+'</span></div>'}
function home(){
 page('<section>'+arch(30,'☾')+`<div><small>An OkiVerse personality quiz</small><h1>Beyond <i>Human</i></h1>
 <p>Forty creatures. One very suspicious reflection. What would you be in a supernatural BL?</p>
 <form onsubmit="begin(event)"><div class="line"><label>Name<input name="alias" maxlength="26" placeholder="Optional" value="${esc(who)}"></label><label>Age<input name="years" type="number" min="1" max="120" placeholder="Optional" value="${age}"></label></div>
 <nav class="length">${labels.map((x,i)=>`<button type="button" onclick="setLen(${i})">${x}<small>${lengths[i]} questions</small></button>`).join('')}</nav>
 <button class="go">Find my true form　→</button></form>
 <p style="font-size:14px">Contains flirty jokes and romantic innuendo. Silent throughout. Your last ten cards, including any name and age entered, stay in this browser.</p>
 ${questions.length>answers.length?'<button onclick="ask()">Resume question '+(answers.length+1)+'</button>':''}</div></section>`)
 setLen(len)
}
function setLen(i){len=i;document.querySelectorAll('.length button').forEach((b,j)=>{b.className=i===j?'on':'';b.setAttribute('aria-pressed',i===j)})}
function begin(e){
 e.preventDefault();who=e.target.elements.alias.value.trim();age=e.target.elements.years.value
 questions=shuffle([...bank.slice(0,6),...shuffle(bank.slice(6)).slice(0,lengths[len]-6)]).map(([q,...a])=>[q,...shuffle(a)])
 answers=[];pics=shuffle(deck);ask()
}
function ask(){
 let n=answers.length,[q,...options]=questions[n]
 page(`<section class="quiz">${arch(pics[n%pics.length])}<div><small>Question ${n+1} / ${questions.length}</small><progress value="${n+1}" max="${questions.length}"></progress><h2>${esc(q)}</h2><div class="answers">${options.map((s,i)=>`<button onclick="answer(${i})"><b>${'ABCD'[i]}</b>${esc(s.slice(2))}</button>`).join('')}</div><p><button onclick="${n?'answers.pop();ask()':'home()'}">← Back</button></p></div></section>`)
}
function answer(i){
 answers.push(questions[answers.length][i+1].slice(0,2))
 if(answers.length<questions.length)return ask()
 current={who,age,...score(answers),date:new Date().toLocaleDateString(),size:questions.length}
 cards.unshift(current);cards.length=Math.min(cards.length,10);persist();result(current)
}
function score(a){
 const pts=Array(8).fill(0),first=Array(8).fill(0)
 for(let [x,y] of a){pts[x]+=3;pts[y]++;first[x]++}
 let order=pts.map((_,i)=>i).sort((i,j)=>pts[j]-pts[i]||first[j]-first[i]||a.findIndex(x=>x[0]==i)-a.findIndex(x=>x[0]==j))
 let [x,y,z]=order
 // Runner-up and third affinity determine which member of the realm appears.
 const id=(i,j,k)=>5*i+((j+2*k+i)%5)
 let hybrid=pts[x]===pts[y]&&pts[y]>pts[z]
 return {id:id(x,y,z),alt:id(y,x,z),hybrid,order,pts}
}
function nameOf(c){return beings[c.id][0]+(c.hybrid?' × '+beings[c.alt][0]:'')}
function result(c){
 current=c
 let [x,y,z]=c.order,r=realms[x],secondary=realms[y],b=beings[c.id],other=beings[c.alt],shelf=r.slice(5),title=esc(nameOf(c))
 let lines=c.order.map(i=>`<div class="line">${realms[i][1]} <i>${c.pts[i]} pts</i></div><progress value="${c.pts[i]}" max="${c.pts[x]}"></progress>`).join('')
 page(`<section>${arch(shelf[c.id%5],r[2])}<div class="scroll"><small>${r[0]}　/　${c.hybrid?'Rare hybrid':'No. '+(c.id+1)}　/　${c.size} questions</small><h2>${esc(c.who||'Wanderer')}${c.age?' · '+c.age:''}</h2><h1 style="font-size:clamp(38px,5vw,67px)"><i>${title}</i></h1><p>${tells[c.id]}</p><p>${readings[x]}</p><p><b>Gift</b> · ${b[1]}<br><b>Catch</b> · ${b[2]}</p>
 <p>${c.hybrid?'Second gift · '+other[1]+'. '+other[2]:'Closest alternative · '+other[0]+' ('+secondary[1]+')'}</p>
 <button class="go" onclick="downloadCard(this)">Download result card ↓</button>${stored?'':'<p>Browser storage unavailable. Download your card before leaving.</p>'}</div></section>
 <div class="panel"><small>Chapter one　✦　${r[0]}</small><h2>${b[3]}</h2><p>${readings[y]}</p><i>Look for someone who values ${realms[z][1].toLowerCase()}. Try a ${beings[5*z+c.id%5][0]}.</i></div>
 <details><summary>Your affinity scores</summary><p>Each choice adds three points to one trait and one to another. Your leading trait picks your realm. The next two shape your species. A two-way tie at the top creates a hybrid.</p>${lines}</details>
 <hr><small>Five BL picks for your realm</small><h2>From the ${r[0]} shelf</h2><div class="shelf">${shelf.map(i=>'<div><img loading="lazy" src="'+art(i)+'" alt="">'+esc(titles[i])+'</div>').join('')}</div><hr><nav><button onclick="home()">Play again</button><button onclick="archive()">Browse all 40</button><button onclick="historyPage()">My cards</button></nav>`,r)
}
async function downloadCard(button){
 const c=current,r=realms[c.order[0]],canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),im=new Image
 button.disabled=true
 try{
 im.src=art(r[5+c.id%5]);await im.decode()
 canvas.width=1000;canvas.height=1200;ctx.fillStyle=r[3];ctx.fillRect(0,0,1000,1200);ctx.strokeStyle=r[4];ctx.lineWidth=3;ctx.strokeRect(30,30,940,1140)
 const line=(t,y,h)=>{ctx.fillStyle=r[4];ctx.font=h+'px Georgia';ctx.textAlign='center';ctx.fillText(t,500,y,878)}
 line('✦   O K I V E R S E   /   B E Y O N D   H U M A N   ✦',105,26)
 let f=Math.min(490/im.width,570/im.height);ctx.drawImage(im,500-im.width*f/2,415-im.height*f/2,im.width*f,im.height*f)
 line((c.who||'Wanderer')+(c.age?' · '+c.age:''),770,42);line(nameOf(c),867,78);line(r[0]+'  •  '+r[1],944,36);line(beings[c.id][1],1030,33);line(beings[c.id][2],1090,30)
 const a=document.createElement('a');a.download='Beyond-Human.png';a.href=canvas.toDataURL();a.click()
 }catch{button.textContent='Image unavailable · Try again'}finally{button.disabled=false}
}
function archive(){
 page('<small>Field guide · '+new Set(cards.map(c=>c.id)).size+' primary forms in your cards</small><h2>The bestiary</h2>'+realms.map((r,i)=>`<details style="--lit:${r[4]};background:${r[3]}"><summary>${r[2]}　${r[0]} · ${r[1]}</summary>${beings.slice(5*i,5*i+5).map(([n,g,w])=>'<h3>'+n+'</h3>'+g+'. '+w).join('')}</details>`).join('')+'<button onclick="home()">Back to quiz</button>')
}
function historyPage(){
 page('<h2>My cards</h2><p>Last ten results on this device.</p>'+cards.map((c,i)=>`<div class="panel line"><div><small>${c.date} · ${c.size} questions</small>${esc(c.who||'Wanderer')} · ${nameOf(c)}</div><nav><button onclick="result(cards[${i}])">Read</button><button onclick="cards.splice(${i},1);persist();historyPage()">Delete</button></nav></div>`).join('')+'<button onclick="home()">Back to quiz</button>')
}
home()
