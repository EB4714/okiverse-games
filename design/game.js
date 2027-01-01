const $=id=>document.getElementById(id),split=s=>s.split('|'),pick=n=>Math.floor(Math.random()*n),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),src=i=>'data:image/webp;base64,'+portraits[i],img=(i,c='',pos=40)=>`<img class="${c}" style="object-position:50% ${pos}%" alt="${esc(people[i][0])}" src="${src(i)}">`,btn=(s,f,c='')=>`<button class="${c}" onclick="${f}">${s}</button>`,opts=(l,v)=>l.map((s,i)=>`<option value="${i}" ${i==v?'selected':''}>${esc(s)}</option>`).join(''),palette=i=>'<div class=sw>'+colors[i].map(x=>'<i style="background:#'+x+'"></i>').join('')+'</div>'
let muted=true,audio,mode=0,u=14,who='',age='',answers=[],current,partner,first,editing=false,shelf=[],draft
try{shelf=JSON.parse(localStorage.okiDesign||'[]')}catch{}
function tick(){if(muted)return;try{audio??=new AudioContext();let o=audio.createOscillator(),g=audio.createGain();o.frequency.value=740;g.gain.value=.035;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.11);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+.12)}catch{}}
function show(s){$('app').innerHTML=s;$('note').textContent='';scrollTo(0,0);tick()}
const modes=split('Personality quiz|Character creator|Random generator|Design your husband|Couple creator|Reincarnation|Villain edition|Friendship edition'),desc=split('25 choices about taste, habits and dating|Choose every detail by hand|Meet a surprise lead in one click|Cast your ideal partner|Design two leads and test their chemistry|Start over in another world|Give the antagonist a motive|Answer for a friend')
const worlds=split('Modern romance|University|Office romance|Mafia|Historical Korean|European historical fantasy|Omegaverse|Guideverse|Supernatural|Beastverse|Idol & entertainment|Sports|Apocalypse|Royalty|Mixed / surprise')
const jobs=split('Bookshop owner|Graduate assistant|Account director|Casino accountant|Royal portrait painter|Ducal archivist|Perfumer|Emergency Guide|Ghost photographer|Fox clan envoy|Choreographer|Pro swimmer|Radio operator|Crown prince')
const hooks=split('A regular keeps leaving phone numbers in secondhand novels. Today one of them is yours.|Your anonymous course evaluation just became a love confession. You forgot to remove the document author.|The man who ghosted you is presenting the quarterly figures. His last slide is still your holiday photo.|You found a second set of books. The boss’s son has been paying your rent for a year.|You painted the king’s favourite guard from memory. His Majesty would like to know how you knew about the scar.|The duke hired you to burn his love letters. Every envelope bears your handwriting.|Your scent blocker sells out after an alpha calls it the only thing that lets him sleep. He wants to thank you in person.|A notoriously difficult Esper rates your emergency session five stars and requests a follow-up over dinner.|One stranger appears in every wedding photo you take. Tonight he steps out of the print.|At the peace talks your tail wraps around the wolf delegate’s wrist. The interpreters politely look away.|A rehearsal clip went viral. Somebody slowed down the eight counts where the lead singer watches your mouth.|You missed gold by a fingertip. The winner is outside the changing room with your favourite noodles and two forks.|For six months you’ve traded recipes with a stranger over the radio. Tonight he gives you coordinates instead.|The council sent twelve marriage proposals. Your fencing instructor slipped a thirteenth under the door.')
const titles=split('Dog-Eared Hearts|Office Hours|Please Recall This Email|Off the Books|A Portrait in Secret|The Duke’s Lost Letters|Base Notes|Emergency Contact|Double Exposure|Terms of the Truce|Eight Counts|Silver Lining|Channel 14|The Thirteenth Suitor')
const colors=['282334 6c5876 c6b0cf f6eddc','53162e b8324a f79781 f8d7a3','153e46 418882 bcd7be fff8dc','332428 915446 cd9861 f5dfbc'].map(x=>x.split(' '))
const fields=split('Hair colour|Cut|Eye colour|Eye shape|Height|Build|Complexion|Detail|Wardrobe|Accessory|Resting expression|Palette|Art style|Role|Archetype|Flag|Occupation|Scent|Love interest|Dating history|Dynamic|Secondary gender|Relationship preference')
const values=`Black|Brown|Silver|Blond|Rose|Blue-black
Tousled fringe|Slicked back|Soft waves|Long layers
Dark brown|Amber|Grey|Blue
Soft puppy eyes|Sharp fox eyes|Sleepy lids|Wide and bright
165 cm · 5′5″|174 cm · 5′9″|183 cm · 6′0″|191 cm · 6′3″
Slender|Lean|Athletic|Broad
Porcelain|Warm beige|Golden tan|Deep brown
Freckles|Scar through one brow|Beauty mark|Shoulder tattoo
Oversized knits|Tailored black|Vintage denim|Silk and pearls
Round glasses|Signet ring|Silver hoops|Leather watch
Lost in thought|Absolutely furious|Half asleep|Trying not to laugh
Evening lilac|Cherry spritz|Sea glass|Cinnamon
Soft watercolour|Heavy ink|Clean linework|Luminous romance
Protagonist|Rival|Second lead|Love interest|Villain
Quiet romantic|Control freak|Professional flirt|Devoted menace
Green|Amber|Red|Green with a petty streak
${jobs.join('|')}
Rain on cedar|Leather and bitter orange|Sea salt and lime|Warm vanilla
A patient man with kind eyes|A sharp-suited rival|A tattooed tease|A sunny disaster with dimples
One long relationship|Married to work|A very busy summer|First serious crush
Slow burn|Rivals to lovers|Friends with benefits|Mutual pining
Alpha|Beta|Omega|Undisclosed
Top|Bottom|Versatile|Private`.split('\n').map(split)
const refs=[[0,13,16,19,22,25,35,39,49,53,58,62,69,72,75,78,85,92,103,109,111,114,118,122,124,127,131],[1,18,23,28,44,45,48,50,52,60,65,77,85,99,106,107,113,115,117,120,130,134,137],[9,24,33,36,57,63,74,87,91,95,101,105,110,116,121,128,129],[5,30,46,59,61,82,94],[20,41,93,98,102],[32,47,89,96,100,104,108,123,136]]
const looks=[[13,25,39,44,48,58,69,73,92,114,118,124,129],[0,18,19,23,37,60,75,85,99,131,132,134],[1,5,16,20,33,94,93,50,55,57,94,98,102,110,115,120],[62,63,95,96,122,127]],eyes=[[1,22,25,44,56,65,106,109,112,120],[0,19,33,37,48,49,60,69,75,81,85,85,92,96,99,103,122,131],[9,24,41,52,59,63,71,73,91,95,98,104,105,110,115,134],[13,20,93,55,58,61,88,93,102,114,119,128]]
const questions=`Your colourist has one afternoon before the deadline. Pick the hair.|0|13,1,91,94,93,96
The stylist turns the chair around. What’s in the mirror?|1|39,85,33,62
Close-up panel. What colour catches the light?|2
Which eyes would you give your lead?|3|106,48,91,119
You’re both barefoot in the lift. Where’s your mark on the height chart?|4
Pick the silhouette under that borrowed shirt.|5
Which skin tone should the colourist use?|6
One detail that keeps the fan artists busy?|7
It’s a dinner date. What are you pulling out of the wardrobe?|8
What gets left on his bedside table?|9
You’ve been staring at him for three stops. What does he see?|10
Pick the colours for volume one.|11
Which drawing style would make you open chapter one?|12|46,92,119,102
You catch the bouquet at your ex’s wedding. Now what?|-1|Take it home. Flowers cost money.|Hand it to his new mother-in-law.|Find the open bar.|Ask the best man if he’s free.
He texts “you up?” at 1:14 a.m. You’re wide awake.|-1|Ask if he got home safe.|Leave him on read till lunch.|Send the door code.|Phone him. I have gossip.
He introduces you as a friend after six months together.|-1|Pull him aside and ask why.|Introduce myself as his landlord.|“Funny, you said husband last night.”|We’re having the talk on the way home.
You have a spare key. What’s the first thing you do with it?|-1|Water the plant he keeps forgetting.|Get a drawer cleared for my stuff.|Leave my shirt on his pillow.|Let myself in with birthday cake.
He’s on a date with someone else. You never agreed to be exclusive.|-1|Go home and work out what I want.|Suddenly I’m available for every blind date.|Wave. Let him sweat.|Ask for exclusivity tomorrow.
Pick the scent that gives away whose coat you stole.|17
Who do you keep looking for in the group photo?|18
Be honest. How much dating experience does your character have?|19
Which relationship tag gets you to click immediately?|20
Your date’s card declines. The waiter is still standing there.|-1|Hand mine over quietly.|Pay and send him the exact split.|“I take repayment in kisses.”|Pay. I picked the stupidly expensive place.
He asks whether you kept his old hoodie.|-1|It’s folded in the top drawer.|He can have it when I get my deposit back.|Send a photo wearing it.|I’ve been sleeping in it for three years.
Last page of the season. What’s the cliffhanger?|-1|I finally say it first.|I object at the wedding.|His brother recognises me.|We both brought rings.`.split('\n').map(split)
const art=[110,93,58,85,94,122,0,120]
function home(){show(`<section class=two><div><small>Character issue / 31 &nbsp; ✦ &nbsp; OkiVerse</small><h1>What's Your BL<br>Character Design?</h1><p>Pick a fringe. Explain that 1 a.m. text. Meet the lead you’d play in a manhwa.</p>${btn('Take the quiz →','intro(0)','hot')}</div><figure>${img(110)}<figcaption>Fig. 01 &nbsp; / &nbsp; The cover test</figcaption></figure></section><hr><small>Choose a session</small><div class=grid>${modes.map((m,i)=>btn(img(art[i])+'<span><b>'+m+'</b><br>'+desc[i]+'</span>','intro('+i+')')).join('')}</div>`)}
function identity(n,a){return `<div class=grid><label>Character name<input id=who maxlength=32 required value="${esc(n)}" placeholder="Name or nickname"></label><label>Age<input id=age type=number required min=1 max=999 value="${a}" placeholder="Age"></label></div>`}
function intro(i){mode=i;answers=[];partner=first=null;editing=false;show(`<div class=two><figure>${img(art[i])}<figcaption>${desc[i]}</figcaption></figure><form onsubmit="begin();return false"><small>Studio / 0${i+1}</small><h2>${modes[i]}</h2><p>${['Enter your details','Name your character','Name your surprise lead','Name your ideal husband','Start with the first lead','Who were you in your previous life?','Who’s causing trouble?','Enter your friend’s details and answer as them'][i]}</p>${identity(who,age)}<label>Universe<select id=world>${opts(worlds,u)}</select></label><button class=hot>Begin →</button><p>Saved profiles stay in this browser.</p></form></div>`)}
function begin(){who=$('who').value.trim()||'Anonymous';age=+$('age').value;u=+$('world').value;if(u===14)u=pick(14);let x={n:who,a:age,u,v:values.map(l=>pick(l.length)),m:mode};x.v[16]=u;x.v[22]=3;if([1,3,4].includes(mode))return edit(x);if(mode===2)return result(x);question()}
const poses=[0,20,94,120,33,49,60,41,110,55,91,102,119,85,104,37,124,77,59,96,113,115,75,25,93]
function question(){
let i=answers.length,[q,f,ids]=questions[i],list=f<0?questions[i].slice(2):values[f]
if(f<0)ids=null
if([5,6,7].includes(mode)&&i===23&&age>=18){q=['A life you barely remember comes back when you see his coat. What do you do?','The hero wants his coat back. What did you hide in the pocket?','Your friend borrows a coat from their crush. What happens next?'][mode-5];list=[['Ask if we’ve met','Check the date in my phone','Try the nickname I remember','I hug him. Then apologise.'],['An apology','A forged will','My hotel key','A ring'],['Returns it washed','Keeps it as collateral','Posts a mirror selfie','Lives in it for a week']][mode-5]}
if(mode===7&&i!==23)q='As '+esc(who)+' — '+q
if(mode===6&&i===24)q='Your plan worked. Which scene makes the hero realise you’re behind it?'
if(mode===5&&i===13)q='You wake up at your ex’s wedding in another universe. The bouquet lands in your lap.'
if(age<18&&[9,14,15,20,21].includes(i)){q=({9:'Choose an accessory.',14:'Your friend needs homework help at midnight.',15:'Your friend forgets your birthday.',20:'Pick a story so far.',21:'Pick a plot.'})[i];list=({14:['Help quietly','Offer a study schedule','Send a meme','Call the group'],15:['Tell them','Ignore them','Tease them','Plan another party'],20:['Old friends','Busy studying','Summer camp','First crush'],21:['Slow burn','Rivals','Friends','Mutual pining']})[i]||list}
show(`<small>${modes[mode]} / ${i+1} of 25</small><progress value="${i+1}" max=25></progress><h2>${q}</h2>${ids?'':img(poses[i],'crop',36)}<div class="grid answers">${list.map((s,j)=>btn((ids?img(ids.split(',')[j]):'')+'<span>'+(f==11?palette(j):'')+s+'</span>','answer('+j+')')).join('')}</div><br>${i?btn('← Back','answers.pop();question()'):btn('← Details','intro(mode)')}`)}
function answer(j){answers.push(j);if(answers.length<25)return question()
let v=values.map(()=>0),score=[0,0,0,0];answers.forEach((a,i)=>{let f=+questions[i][1];if(f>=0)v[f]=a;else score[a]++})
let trait=score.indexOf(Math.max(...score));v[13]=mode==6?4:answers[24];v[14]=trait;v[15]=score[1]>=4?2:score[2]>=3?1:score[3]>=3?3:0;v[16]=u;v[21]=answers[16];v[22]=3
result({n:who,a:age,u,v,m:mode})}
function edit(x){draft=structuredClone(x);show(`<small>${modes[x.m]} / ${worlds[x.u]}</small><h2>${mode===4&&!editing?(first?'Second lead':'First lead'):'Style sheet'}</h2><form onsubmit="finishEdit();return false">${identity(x.n,x.a)}<div class=grid>${fields.map((s,i)=>i===22&&x.a<18||i===21&&x.u!==6?'':`<label>${s}<select id=f${i}>${opts(choices(x,i),x.v[i])}</select></label>`).join('')}</div><button class=hot>${mode===4&&!editing&&!first?'Design partner →':'Reveal profile →'}</button></form>`)}
function finishEdit(){let x=draft;x.n=$('who').value.trim()||'Anonymous';x.a=+$('age').value;x.v=x.v.map((a,i)=>$('f'+i)?+$('f'+i).value:a)
if(mode===4&&!editing){if(!first){first=x;return edit({...x,n:'',a:'',v:x.v.map((a,i)=>i===16?a:pick(values[i].length))})}partner=x;x=first}editing=false;result(x)}
function choices(x,i){return x.a<18&&i===19?['Old friends','Busy studying','Summer camp','First crush']:x.a<18&&i===20?['Slow burn','Rivals','Friends','Mutual pining']:values[i]}
function profile(x){
let {n,a,u,v,m}=x,t=v.map((j,i)=>choices(x,i)[j]),hash=v.reduce((h,z)=>(h*31+z)>>>0,17),best=(l,k)=>l[(hash+k)%l.length],group=[refs[v[0]],looks[v[1]],eyes[v[3]]],ids=[...new Set(group.flat())].sort((i,j)=>score(j)-score(i)).slice(0,5)
function score(i){return group.reduce((s,l,k)=>s+(l.includes(i)?[5,3,2][k]:0),0)+((i*157+hash)%503)/503}
let crops=group.map((l,i)=>best(l,i)),mood=[poses[v[12]+4],art[v[11]+1],poses[13+v[8]],poses[18+v[18]],art[v[10]+4]]
let rarity=['Standard','Limited','Rare','Collector’s'][+(v[0]>1)+ +(v[7]===1||v[7]===3)+ +(v[13]===4||v[11]===1)]
let story=(m===3?'Your husband still has the receipt from your first date tucked inside his phone case. ':m===7?'Your best friend has a secret. ':m===5?'You wake up with a second lifetime of memories and a very familiar face. ':'')+hooks[u]+' '+(v[13]===4?['You plan to buy his building before he can move away.','You need his signature to take the company down.','You bet your inheritance you could make him fall first.','You’re here to ruin his engagement. He hands you a guest pass.'][v[14]]:['You keep every note he sends, including the grocery lists.','You have a plan for the next five years. He just ruined Thursday.','You can flirt with an entire room until he walks in.','You’ve labelled his contact “Do not answer”. He’s your emergency contact.'][v[14]])
return {ids,crops,mood,rarity,story,t,lines:fields.flatMap((f,i)=>i===22&&a<18||i===21&&u!==6?[]:[[f,t[i]]])}}
function compare(x,y){
let a=x.v,b=y.v,same=a.map((v,i)=>v===b[i]),score=36+14*same[20]+10*same[19]+10*same[11]+6*same[17]+12*(a[18]===b[14])+12*(b[18]===a[14])
return `<div class=panel><small>Side by side / ${x.a>=18&&y.a>=18?'Romantic compatibility':'Friendship'}</small><h2>${score}% · ${esc(x.n)} &amp; ${esc(y.n)}</h2><div class=grid>${[x,y].map(z=>'<div>'+img(profile(z).ids[0],'crop')+'<b>'+esc(z.n)+'</b><br>'+worlds[z.u]+' · '+[14,15,20,17].map(i=>choices(z,i)[z.v[i]]).join(' · ')+'</div>').join('')}</div><p>${same[20]?'You both want the same pace. Good luck deciding who goes first.':'One of you is still working out the genre. Talk before the season finale.'} ${same[17]?'Even your coats smell the same.':''}</p><small>For fun · based on dynamics, history, palette, scent and preferred personalities</small></div>`}
function result(x){
current=x;let {ids,crops,mood,rarity,story,t,lines}=profile(x)
show(`<small>${worlds[x.u]} / ${modes[x.m]} / ${rarity} edition</small><div class=two><figure>${img(ids[0])}<figcaption>Closest reference · ${esc(people[ids[0]][0])}</figcaption></figure><div><h1>${esc(x.n)}</h1><b>${x.a} · ${t[14]} · ${t[13]}</b><h3>${titles[x.u]}</h3><p>${story}</p>${palette(x.v[11])}<p>Edition based on hair, detail and role or palette.</p></div></div>
<div class=bar>${btn('Save character','keep()','hot')}${btn('Download sheet','downloadSheet()')}${btn('Edit','editing=true;edit(current)')}${partner?btn('View partner','swap()'):''}</div><p id=status role=status></p>
${partner?compare(x,partner):''}
<div class=two><div class=panel>${lines.map(([k,v])=>'<div><b>'+k+'</b> · '+v+'</div>').join('')}</div><div><h3>Feature study</h3>${crops.map((id,i)=>'<small>'+['Colour','Cut','Eyes'][i]+'</small>'+img(id,'crop',[10,16,42][i])).join('')}<h3>Moodboard</h3><div class=strip>${mood.map(i=>img(i)).join('')}</div>${palette(x.v[11])}</div></div>
<h2>Five lookalikes</h2><p>Visual references by hair colour, cut and eye shape. Individual details may vary.</p><div class=strip>${ids.map(i=>'<div>'+img(i)+'<b>'+esc(people[i][0])+'</b><br>'+esc(people[i][1])+'</div>').join('')}</div>
<hr><h3>Another universe</h3><div class=bar><select aria-label="Alternate universe" id=au>${opts(worlds,14)}</select>${btn('Recast →','recast()')}</div><h3>Compare with a saved character</h3>${shelf.length?'<select id=other>'+opts(shelf.map(z=>z.n+' · '+worlds[z.u]),0)+'</select> '+btn('Compare','partner=shelf[+$("other").value];result(current)'.replace('$("other")',"$('other')")):'Save a character to compare two profiles.'}<hr>${btn('New session','home()')}`)
}
function swap(){let x=partner;partner=current;result(x)}
function recast(){let x=structuredClone(current),k=+$('au').value;x.u=k===14?(x.u+1+pick(13))%14:k;x.v[16]=x.u;result(x)}
function storeShelf(l){try{localStorage.okiDesign=JSON.stringify(l);shelf=l;return true}catch{$('note').textContent='Storage blocked. Download your sheet instead.'}}
function keep(){let l=shelf.slice();if(l.length>=10){let i=prompt('Replace which slot? '+l.map((z,i)=>(i+1)+' '+z.n).join(', '));if(!Number.isInteger(+i)||i<1||i>10)return;l[i-1]=current}else l.push(current);if(storeShelf(l)){result(current);$('status').textContent='Saved in Gallery · '+shelf.length+'/10'}}
function gallery(){show('<h2>Character gallery</h2><p>'+shelf.length+'/10 saved in this browser. Open a profile to compare or edit.</p><div class=grid>'+shelf.map((x,i)=>'<div>'+btn(img(profile(x).ids[0])+'<span><b>'+esc(x.n)+'</b><br>'+worlds[x.u]+'</span>','partner=null;mode=shelf['+i+'].m;result(shelf['+i+'])')+btn('Remove','removeSlot('+i+')')+'</div>').join('')+'</div><hr>'+btn('New character','home()'))}
function removeSlot(i){if(confirm('Remove this saved character?')&&storeShelf(shelf.filter((_,j)=>i!==j)))gallery()}
async function downloadSheet(){
let x=current,{ids,crops,mood,rarity,story,lines}=profile(x),canvas=document.createElement('canvas');canvas.width=1200;canvas.height=1900;let c=canvas.getContext('2d')
function text(s,X,Y,size=32,max=1080){c.fillStyle='#471d31';c.font=size+'px Georgia';c.fillText(s,X,Y,max)}
async function pic(i,X,Y,w,h,pos=.4){let im=new Image;im.src=src(i);await im.decode();let W=im.width,H=im.height,sw=Math.min(W,H*w/h),sh=sw*h/w;c.drawImage(im,(W-sw)/2,(H-sh)*pos,sw,sh,X,Y,w,h)}
c.fillStyle='#faf3e7';c.fillRect(0,0,1200,1900);text('OKIVERSE    /    '+worlds[x.u]+'    /    '+rarity+' edition',50,68)
text(x.n+' · '+x.a,50,165,76);await pic(ids[0],50,215,510,510)
for(let i=0;i<3;i++)await pic(crops[i],585,215+i*175,560,160,[.1,.16,.42][i])
colors[x.v[11]].forEach((k,i)=>{c.fillStyle='#'+k;c.fillRect(50+i*275,746,275,42)})
text(titles[x.u],50,854,46)
let line='',y=898;c.font='28px Georgia';for(let w of story.split(' ')){if(c.measureText(line+w).width>1080){text(line,50,y,28);y+=34;line=''}line+=w+' '}text(line,50,y,28)
lines.forEach(([k,v],i)=>text(k+' · '+v,50+555*(i%2),1090+35*Math.floor(i/2),27,530))
text('MOODBOARD',50,1500,22);text('FIVE LOOKALIKES',50,1650,22)
for(let i=0;i<5;i++){await pic(mood[i],50+220*i,1514,210,100);await pic(ids[i],50+220*i,1665,210,162);text(people[ids[i]][0],50+i*220,1865,25,210)}
let a=document.createElement('a');a.download='OkiVerse-design.png';a.href=canvas.toDataURL();a.click()}
home()
