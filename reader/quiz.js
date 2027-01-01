const $=x=>document.getElementById(x),page=$('page'),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),pic=i=>'data:image/webp;base64,'+art[i][1],photo=i=>'<div class=photo><img alt="" src="'+pic(i)+'">'+esc(art[i][0])+'</div>',shuffle=x=>{let a=x.slice();for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let user='',round=[],answers=[],step=0,report
function home(){page.innerHTML='<div class="split paper">'+photo(362)+'<div><small>✦ Personality quiz　 /　36 types</small><h1>What Kind of <i>BL Reader</i> Are You?</h1><p>Your bookmarks have agreed to testify. Your sleep schedule has declined to comment.</p><input id=name maxlength=28 aria-label="Reader name" placeholder="Your reader name (optional)" value="'+esc(user)+'"><nav><button class=gold onclick="start(15)">Quick read · 15</button><button onclick="start(30)">Full report · 30</button></nav><p class=tiny>Both versions include your reader ID, full results and five picks. Mature fandom humour. No reading history accessed.</p></div></div>';scrollTo(0,0)}
function start(n){user=$('name').value.trim()||'Anonymous reader';round=[...bank.slice(0,9),...shuffle(bank.slice(9)).slice(0,n-9)].map(q=>({...q,a:shuffle(q.a)}));step=0;answers=[];ask()}
function ask(){let q=round[step];page.innerHTML='<div class=line><small>Question '+(step+1)+' / '+round.length+'</small><small>'+Math.round(step/round.length*100)+'%</small></div><progress value="'+step+'" max="'+round.length+'"></progress><div class=split>'+photo(q.pic)+'<div><h2>'+q.q+'</h2><div class=choices>'+q.a.map((a,i)=>'<button class="'+(answers[step]===a?'selected':'')+'" onclick="pick('+i+')"><b>'+('ABCD'[i])+'</b>'+(q.pic===216?'<img style="width:48px;height:62px;object-fit:cover;vertical-align:middle;margin-right:9px" src="'+pic(({16:285,17:216,18:42,26:37})[a.ids[0]])+'">':'')+a.text+'</button>').join('')+'</div></div></div><div class=line><button onclick="'+(step?'step--;ask()':'home()')+'">‹ Back</button><span class=tiny>'+['Be honest. The tabs know.','The bookmarks are talking.','Checking your alibi…','Halfway to a confession.','The group chat has receipts.','Almost ready to deliver the verdict.'][Math.floor(step/5)]+'</span></div>';scrollTo(0,0)}
function pick(i){answers[step]=round[step].a[i];if(++step===round.length)results();else ask()}
const traits=['Binge energy','Drama appetite','Soft spot','Art obsession','Plot scrutiny','Spoiler curiosity','Fandom energy','Chaos factor']
const weights=['017','147','246','014','067','026','045','027','047','137','246','147','126','124','236','127','236','125','347','145','345','346','345','057','134','045','137','567','356','367','345','256','367','146','037','157']
const rarities=['Common · Casual Reader','Uncommon · Experienced Reader','Rare · Dedicated Reader','Epic · Certified BL Addict','Legendary · Living BL Encyclopaedia','Mythical · Beyond Human Comprehension']
const shelves=[[285,281,37,96,127,7,42,226,40,14],[5,29,0,136,26,216,11,138,227,39],[223,32,269,9,6,166,212,237,127,279],[37,96,226,1,7,40,112,243,151,3],[216,42,16,14,39,281,3,285,1,5]]
const routes=[3,4,0,4,3,2,2,1,3,1,0,1,4,4,0,3,0,1,4,1,2,4,2,1,1,2,3,3,2,4,4,0,3,1,1,2]
function score(round,answers){
 let pts=types.map(()=>0),max=pts.slice(),bars=traits.map(()=>0),involved=0
 answers.forEach(({ids},j)=>{
 for(let i=0;i<36;i++)max[i]+=Math.max(...round[j].a.map(a=>a.ids[0]===i?3:a.ids[1]===i?1:0))
 ids.forEach((id,k)=>{let w=k?1:3;pts[id]+=w;for(let t of weights[id])bars[+t]+=w})
 if([0,2,3,4,5,7,8,19,20,21,22,25,27,28,29,31,32,33].includes(ids[0]))involved++
 })
 let top=pts.map((p,i)=>({i,p,match:Math.round(100*p/(max[i]+2)),rank:p/(max[i]+2)})).sort((a,b)=>b.rank-a.rank||b.p-a.p||answers.findIndex(a=>a.ids.includes(a.i))-answers.findIndex(a=>a.ids.includes(b.i))).slice(0,3)
 let values=bars.map(n=>Math.min(100,Math.round(n*40/answers.length))),rarity=rarities[Math.min(5,Math.floor(involved/answers.length*6))]
 let books=[],pool=top.map(t=>{let a=shelves[routes[t.i]],offset=(t.i+answers[0].ids[0])%a.length;return a.slice(offset).concat(a.slice(0,offset))})
 for(let j=0;books.length<5;j++){let k=pool[[0,1,0,2,0][j%5]][Math.floor(j/5)*3+[0,0,1,0,2][j%5]];if(k!==undefined&&!books.includes(k))books.push(k)}
 return {top,values,rarity,books}
}
const faces=[320,315,343,304,330,346,305,326,333,367,313,291,287,317,342,331,351,350,328,339,341,312,319,353,337,309,354,363,355,314,311,347,362,323,300,357]
function results(){
 let {top,values,rarity,books}=score(round,answers),id=top[0].i,[type,description,strength,weakness,quote,trope,buddy,enemy]=types[id],name='The '+type,portrait=faces[id]
 let matches=top.map(({i,match},j)=>['Primary','Secondary','Third'][j]+' · '+types[i][0]+' · '+match+'%'),tropes=top.map(t=>types[t.i][5]),badges=values.map((v,i)=>[v,['Next Button Veteran','Drama Magnet','Certified Softie','Panel Curator','Continuity Police','Spoiler Sleuth','Group Chat Regular','Chaos Gremlin'][i]]).sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>x[1])
 let note=answers[0].ids[0]===7?'You set a 7 a.m. alarm at 2:47. Bold of you to call that a plan.':answers[0].ids[0]===1?'That 413th bookmark has a bright future in storage.':answers[0].ids[0]===6?'Even the side stories have to be complete? Your patience deserves royalties.':'You cleared your calendar for 126 chapters. Someone check on your spine.'
 let pairs=[['Superpower',strength],['Weak spot',weakness],['Reading buddy','The '+types[buddy][0]+' · '+types[buddy][2]],['Natural enemy','The '+types[enemy][0]+' · “'+types[enemy][4]+'”']]
 report={name,portrait,rarity,matches,tropes,badges,quote,description,note,pairs,values,books}
 page.innerHTML='<div class="paper split">'+photo(portrait)+'<div><small>'+esc(user)+'　 /　'+rarity+'</small><h1>'+name+'</h1><blockquote>“'+quote+'”</blockquote><p>'+description+'</p><i>'+note+'</i></div></div><div class=cols><div class=paper style="width:100%"><h3>Your top three</h3>'+matches.map(x=>'<p>'+x+'</p>').join('')+'<p class=tiny>Match is based on points earned versus points available, with a small adjustment for types that appeared rarely. Rarity is a playful reading-habits badge.</p><h3>Favourite tropes</h3>'+tropes.join(' · ')+'</div><div class=paper style="width:100%"><h3>Reader stats</h3>'+values.map((x,i)=>'<div class=line>'+traits[i]+'<b>'+x+'%</b></div><progress max=100 value='+x+'></progress>').join('')+'</div></div><div class=paper>'+badges.map(b=>'<span class=tag>✦ '+b+'</span>').join('')+'<div class=cols>'+pairs.map(([a,b])=>'<div><h3>'+a+'</h3>'+b+'</div>').join('')+'</div></div><h2>Five picks for your shelf</h2><p class=tiny>Based on your three closest types. Some titles contain adult or dark themes. Check age ratings and content warnings before reading.</p><div class=covers>'+books.map(k=>'<div><img src="'+pic(k)+'"><b>'+esc(art[k][0])+'</b></div>').join('')+'</div><nav id=bar><button class=gold onclick="download(false)">↓ Reader ID</button><button onclick="download(true)">↓ Full report</button><button onclick="share()">Copy result</button><button onclick="home()">Retake</button></nav><div id=message></div>';scrollTo(0,0)
}
async function share(){let r=report,t=[user+' · '+r.name,r.rarity,...r.matches,'“'+r.quote+'”',r.badges.join(' · '),'OkiVerse · '+location.href].join('\n');try{await navigator.clipboard.writeText(t);$('message').textContent='Result copied!'}catch{$('message').innerHTML='<textarea readonly></textarea>';$('message').firstChild.value=t;$('message').firstChild.select()}}
async function download(full){
 const r=report,c=document.createElement('canvas'),g=c.getContext('2d')
 c.width=1200;c.height=3500
 g.fillStyle='#281a26';g.fillRect(0,0,1200,3500)
 const gold='#f3cb87',white='#fff1d7',pink='#ffabb9'
 async function draw(k,x,y,w,h){let a=new Image;a.src=pic(k);await a.decode();let f=Math.max(w/a.width,h/a.height);g.drawImage(a,(a.width-w/f)/2,(a.height-h/f)/2,w/f,h/f,x,y,w,h)}
 let y=75
 function line(t,size=32,color=white,x=60,w=1080,font='sans-serif'){
 g.font=size+'px '+font;g.fillStyle=color;let s=''
 for(let a of t.split(' ')){if(s&&g.measureText(s+' '+a).width>w){g.fillText(s,x,y,w);y+=size*1.32;s=''}s+=(s?' ':'')+a}
 g.fillText(s,x,y,w);y+=size*1.4}
 line('OKIVERSE    ✦    READER ARCHIVES     /     '+user,28,gold)
 await draw(r.portrait,60,130,300,350);y=180;line(r.name, 50,white,395,740,'Georgia');line(r.rarity,28,gold,395,740);line('“'+r.quote+'”',32,pink,395,740,'Georgia')
 y=Math.max(550,y+20);r.matches.forEach(t=>line(t,29));line('Tropes · '+r.tropes.join(' / '),27,pink);line(r.badges.join('   ✦   '),28,gold)
 if(full){
 y+=28;line(r.description);line(r.note,30,pink);y+=25
 for(let [k,t] of r.pairs)line(k+' · '+t,29)
 y+=30;line('Reader stats',40,gold)
 r.values.forEach((n,i)=>{g.fillStyle='#704455';g.fillRect(460,y-20,670,17);g.fillStyle=pink;g.fillRect(460,y-20,n*6.7,17);line(traits[i]+'  '+n+'%',28)})
 y+=36;line('Five picks for your shelf',40,gold);let start=y,end=y
 for(let [i,k] of r.books.entries()){let x=60+i*218;await draw(k,x,start,197,270);y=start+305;line(art[k][0],23,white,x,198);end=Math.max(end,y)}
 y=end+16;line('Some titles have mature themes. Check ratings before reading.',24,pink)
 }
 y+=28;line('OKIANA’S ODDITIES     /     What Kind of BL Reader Are You?',24,gold)
 g.strokeStyle=gold;g.lineWidth=3;g.strokeRect(20,20,1160,y+10)
 let out=document.createElement('canvas');out.width=1200;out.height=y+52;out.getContext('2d').drawImage(c,0,0)
 let a=document.createElement('a');a.download=full?'OkiVerse-report.png':'OkiVerse-reader-ID.png';a.href=out.toDataURL();a.click()
}
home()
