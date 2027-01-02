const $=i=>document.getElementById(i),app=$('app'),box=$('box')
const by=Object.fromEntries(cards.map(c=>[c.id,c])),tiers=['SFW','Mature · 18+','Absolutely Unhinged · 18+']
const modes=['Solo','Daily dilemma','Speed round','No hesitation','Compatibility','Party · 4 players','Predict my pick']
const types={h:['Romance','The Hopeless Romantic','You remember who held the umbrella. You also remember who moved it two inches so the other guy wouldn’t get wet.'],p:['Practicality','The One With a Plan','You checked the rent, the commute and the fine print on the marriage contract. Somebody had to.'],c:['Chaos','The Chaos Gremlin','A sensible reader would ask why there’s a goat at the wedding. You want to know if it gets a plus-one.'],d:['Drama','The Angst Addict','You saw the typing bubble disappear and sat up straight. This is exactly why you stayed up until three.'],l:['Loyalty','The Ride or Die','He could disappear for forty chapters and you’d still have his seat saved. And a list of questions.']}
let db={rating:0,mode:0,art:0,kind:0,count:0,topic:0,theme:0,seen:[],stars:[],history:[],rounds:0},timer,screen,stored=true
try{Object.assign(db,JSON.parse(localStorage.okiRather||'{}'))}catch{}
function save(){try{localStorage.okiRather=JSON.stringify(db)}catch{stored=false}}
function shuffle(a){let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
const btn=(name,action,cls='')=>'<button class="'+cls+'" onclick="'+action+'">'+name+'</button>'
const pic=i=>'<img alt="" src="data:image/webp;base64,'+cast[i][3]+'">'
const title='<small>✦　BL EDITION　✦</small><h1>Would You <b>Rather?</b></h1>'
function view(name,html){clearInterval(timer);screen=name;app.innerHTML=html;window.scrollTo(0,0)}
function field(k,title,list){return '<label>'+title+'<select id="'+k+'" onchange="setting(this)">'+list.map((v,i)=>'<option '+(db[k]===i?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'}
function setting(el){db[el.id]=el.selectedIndex;save();menu()}
function menu(){
 let d=db.session
 view('menu',title+(db.art?'':'<div class=cover>'+[67,113,103,75].map(pic).join('')+'<div class=or>OR</div></div>')+
 '<div class=grid>'+field('rating','Content',tiers)+field('art','Display',['Illustrated','Text only'])+field('kind','Collection',['Even mix','General','Characters & stories'])+field('mode','Play',modes)+(db.mode===1?'':field('count','Dilemmas',['10','25','50','Endless']))+field('topic','Category',['All categories',...topics])+'</div>'+
 '<p>'+['Pick a side and discover your reader type.','One shared prompt for this content setting each day. Category and collection filters are ignored.','Ten seconds to choose.','Five seconds. No skipping or undo.','Pass the device between two players. Compare answers at the end.','Four players, one device. Pass it after each choice.','Player 1 chooses secretly. Player 2 guesses what they picked.'][db.mode]+' '+(db.rating?'Adults only. Expect innuendo, dark jokes and messy relationships. ':'')+'Fandom scenarios are imagined and may hint at plot details.</p>'+
 '<nav>'+(d?btn('Resume · '+tiers[d.rating],'resume()','go'):'')+btn(d?'New game':'Let’s play →','start()',d?'':'go')+'</nav><nav>'+btn('My stats','historyView(false)')+btn('♥ Saved','historyView(true)')+'</nav><small>240 DILEMMAS　 /　20 CATEGORIES</small><p>'+(stored?'Progress stays in this browser.':'Storage unavailable. Progress lasts for this tab only.')+'</p>')
}
function pool(d){return cards.filter(q=>q.r===d.rating&&(d.mode===1||(!d.topic||q.t===d.topic-1)&&(!d.kind||q.f===d.kind-1)))}
function refill(d){
 let all=pool(d)
 if(d.mode===1)return [all[Math.floor(Date.now()/86400000)%all.length].id]
 let used=new Set(db.seen)
 if(all.every(q=>used.has(q.id))){let reset=new Set(all.map(q=>q.id));db.seen=db.seen.filter(i=>!reset.has(i));used=new Set(db.seen)}
 let halves=[0,1].map(f=>shuffle(all.filter(q=>q.f===f&&!used.has(q.id))))
 let list=[],side=Math.random()<.5?0:1
 while(halves[0].length||halves[1].length){list.push((halves[side].pop()||halves[1-side].pop()).id);side=1-side}
 if(list.length>2&&list[0]===d.log.at(-1)?.id)[list[0],list[2]]=[list[2],list[0]]
 return list
}
function start(){
 if(db.session&&!confirm('Replace the unfinished round?'))return
 let {mode,rating,kind,topic,count}=db
 let d=db.session={mode,rating,kind,topic,count,log:[],votes:[],players:mode===5?4:mode>=4?2:1}
 d.queue=refill(d);d.limit=mode===1?1:count===3?0:Math.min([10,25,50][count],d.queue.length)
 next()
}
function next(){
 let d=db.session
 if(!d.queue.length)d.queue=refill(d)
 d.id=d.queue.shift();d.votes=[];d.reverse=Math.random()<.5
 let q=by[d.id]
 d.images=q.f?q.pics:by[d.id.slice(0,-1)+"1"].pics
 save();show()
}
function resume(){
 let d=db.session
 if(d.rating!==db.rating&&!confirm('Resume '+tiers[d.rating]+'?'))return
 if(d.votes.length)pass();else show()
}
function pass(){
 let d=db.session
 view('pass',title+'<h2>Pass to player '+(d.votes.length+1)+'</h2><p>Previous choices are hidden.</p>'+btn('Ready','show()','go'))
}
function show(){
 let d=db.session,q=by[d.id],i=d.log.length+1,speed=d.mode===2?10:d.mode===3?5:0
 function side(k){
  let id=d.images[k],cap=q.f?cast[id][1]:''
  return '<button class=choice onclick="vote('+k+')">'+(db.art?'':pic(id))+'<div>'+q.words[k]+(cap?'<br><span>'+cap+'</span>':'')+'</div></button>'
 }
 view('play','<div class=row><small>'+tiers[d.rating]+'</small><strong>'+i+(d.limit?' / '+d.limit:'')+'</strong><button onclick="star()">'+(db.stars.includes(d.id)?'♥ Saved':'♡ Save')+'</button></div>'+
 (d.limit?'<progress value="'+i+'" max="'+d.limit+'"></progress>':'')+
 '<h1>'+(d.mode===6&&d.votes.length?'What did they pick?':'Would you rather?')+'</h1><p id=line>'+(d.players>1?'Player '+(d.votes.length+1)+' · ':'')+topics[q.t]+(q.f?' · Fandom hypothetical':'')+' <b id=time></b></p>'+
 '<div class=duel>'+(d.reverse?[1,0]:[0,1]).map(side).join('')+'<div class=or>OR</div></div><nav>'+
 (d.mode!==3&&d.players===1&&d.log.length?btn('↶ Undo','undo()'):'')+(d.mode!==3&&d.mode!==1&&!d.votes.length?btn('Skip','vote(-1)'):'')+btn(db.art?'Show art':'Text only','art()')+
 (d.log.length&&!d.votes.length?btn('Finish','finish()'):'')+'</nav>')
 if(speed){
  let end=performance.now()+speed*1000
  $('time').textContent=speed+'s'
  timer=setInterval(()=>{let left=Math.ceil((end-performance.now())/1000);if(left<=0)vote(-1);else $('time').textContent=left+'s'},80)
 }
}
function art(){db.art=1-db.art;save();document.querySelectorAll('.choice').forEach((b,i)=>{if(db.art)b.querySelector('img')?.remove();else b.insertAdjacentHTML('afterbegin',pic(db.session.images[db.session.reverse?1-i:i]))});document.querySelector('[onclick="art()"]').textContent=db.art?'Show art':'Text only'}
function star(){let id=db.session.id;db.stars=db.stars.includes(id)?db.stars.filter(v=>v!==id):db.stars.concat(id);save();document.querySelector('[onclick="star()"]').textContent=db.stars.includes(id)?'♥ Saved':'♡ Save'}
function vote(k){
 if(screen!=='play')return
 let d=db.session
 d.votes.push(k)
 if(k!==-1&&d.votes.length<d.players){save();pass();return}
 if(d.mode!==1&&!db.seen.includes(d.id))db.seen.push(d.id)
 d.log.push({id:d.id,v:d.votes,images:d.images,reverse:d.reverse})
 if(d.log.length===d.limit)finish();else next()
}
function undo(){
 let d=db.session,old=d.log.pop();d.queue.unshift(d.id);d.id=old.id;d.images=old.images;d.reverse=old.reverse;db.seen=db.seen.filter(i=>i!==old.id);save();show()
}
function profile(log,j){
 let n={h:0,p:0,c:0,d:0,l:0},count=0
 for(let row of log){let t=by[row.id].traits[row.v[j]];if(t){n[t]++;count++}}
 if(!count)return '<p>No choices recorded.</p>'
 let rank=Object.keys(n).sort((a,b)=>n[b]-n[a]),top=types[rank[0]]
 return '<article><small>PLAYER '+(j+1)+'　 /　'+count+' PICKS</small><h2>'+top[1]+'</h2><p>'+top[2]+'</p>'+rank.map(t=>types[t][0]+' · '+n[t]+'<div class=bar style="width:'+n[t]*100/count+'%"></div>').join('')+'</article>'
}
function report(rows){
 return rows.map(({id,v})=>{let q=by[id];return '<article><small>'+topics[q.t]+'</small>'+q.words.map((word,i)=>'<p>'+word+' <small>'+v.map((a,j)=>a===i?'P'+(j+1)+' · '+types[q.traits[i]][0]:'').filter(Boolean).join(' / ')+'</small></p>').join('')+'</article>'}).join('')
}
function finish(){
 let d=db.session,valid=d.log.filter(a=>a.v.length===d.players&&!a.v.includes(-1)),match=valid.filter(a=>new Set(a.v).size===1).length
 db.rounds++;db.history=db.history.concat(d.log.map(a=>({id:a.id,v:[a.v[0]]}))).slice(-1000)
 db.session=null;save()
 let summary=d.players>1?'<h2>'+match+' / '+valid.length+(d.mode===6?' correct predictions':' unanimous picks')+'</h2>':''
 view('end',title+summary+'<p>'+tiers[d.rating]+' · '+(d.log.length-valid.length)+' skipped · Results are just for fun.</p>'+
 Array.from({length:d.mode===6?1:d.players},(_,j)=>profile(d.log,j)).join('')+
 '<nav>'+btn('Play again','start()','go')+btn('Menu','menu()')+btn('Download results','download()')+'</nav><details><summary>Review choices</summary>'+report(d.log)+'</details>')
}
function download(){
 let a=document.createElement('a');a.download='OkiVerse-picks.txt';a.href=URL.createObjectURL(new Blob([app.innerText+'\n'+app.querySelector('details').textContent],{type:'text/plain'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function historyView(stars){
 let rows=(stars?db.stars.map(id=>({id,v:[]})):db.history).filter(a=>by[a.id].r===db.rating)
 box.innerHTML=btn('Close','box.close()')+'<h2>'+tiers[db.rating]+'</h2>'+(stars?'Saved dilemmas':'<p>'+db.rounds+' sessions across all settings. Personal stats use player 1’s picks from the last 1,000 prompts.</p>'+profile(rows,0))+report(rows.reverse())
 box.showModal();box.scrollTop=0
}
$('theme').selectedIndex=db.theme;document.body.dataset.v=db.theme
$('theme').onchange=()=>{document.body.dataset.v=db.theme=$('theme').selectedIndex;save()}
$('home').onclick=menu
let swipe
app.onpointerdown=e=>{swipe=e.target.closest('.choice')?e.clientX:null}
app.onpointerup=e=>{if(swipe!=null&&Math.abs(e.clientX-swipe)>68&&screen==='play'){let left=e.clientX<swipe;vote(Number(left===db.session.reverse))}swipe=null}
document.onkeydown=e=>{if(!e.repeat&&screen==='play'&&e.target.tagName!=='SELECT'&&['ArrowLeft','ArrowRight'].includes(e.key))vote(Number((e.key==='ArrowLeft')===db.session.reverse))}
menu()
