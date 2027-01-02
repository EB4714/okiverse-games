const $=id=>document.getElementById(id),sizes=[3,4,5,6,7,8,10,12],starts=[0,40,400,1400,3000,5000,7000,9400],palette=[['Neon Seoul','#ff99c9','#fa4793'],['Moon pool','#86f8f0','#21a7cd'],['Lantern glow','#ffda8c','#ed873b'],['Wisteria','#ddbbff','#9658ed']]
let data={style:1,tone:0,theme:0,best:{},count:0,done:{},diff:1}
try{Object.assign(data,JSON.parse(localStorage.getItem('oki54')))}catch{}
let g=data.game,tip=-1
function save(){data.game=g;try{localStorage.setItem('oki54',JSON.stringify(data))}catch{}}
function openBox(title,html){box.innerHTML='<div class=row><h2 style="flex:5">'+title+'</h2><button onclick="box.close()">Close</button></div>'+html;if(!box.open)box.showModal()}
function options(id,title,opts,v,handler=''){return `<label>${title}<select id="${id}" onchange="${handler}">${opts.map((x,i)=>'<option '+(v==i?'selected':'')+'>'+x+'</option>').join('')}</select></label>`}
function start(k=0,mode='Campaign',n=5){
 let a=mode=='Campaign'?levels[k][1].slice():generate(n,k,mode=='Daily'?1:data.diff)
 g={mode,k,a,initial:a.slice(),par:solve(a).length,path:[],later:[],art:(k*47+4)%covers.length,done:false}
 box.close();tip=-1;render()
}
function endless(n){start(Math.floor(Math.random()*4294967296),'Endless',n)}
function today(){let day=Math.floor(Date.now()/86400000);start(day,'Daily',5+day%3)}
function line(){
 if(data.tone===3)return ''
 let phrases=[
 [['He’s still typing. You have time.','That little star in the corner has plot armour.','One more chapter?'],['Lights out. He brought a nightlight.','You cleared that faster than they cleared up the misunderstanding.']],
 [['He said to dim the lights. You had one job.','Your date’s already taken his jacket off.','He’s waiting in bed. Take your time, apparently.'],['Well, you certainly turned him off.','Door locked. Lights off. Finally.']],
 [['At this rate the electricity bill needs its own sugar daddy.','He put the safe word on a sticky note. Can you still see it?','The duke bought the power company. Just ask him.'],['The neighbours can still hear you.','You killed the lights. His fiancée just pulled into the driveway.']]
 ][data.tone][+g.done]
 return phrases[(g.k+Math.floor(g.path.length/5))%phrases.length]
}
function render(){
 let a=g.a,n=a.length,[id,title]=covers[g.art],solved=g.done
 let [,accent,base]=palette[data.theme]
 document.body.style.setProperty('--a',accent);document.body.style.setProperty('--b',base)
 styles.innerHTML=['Classic','Reveal','Portraits'].map((x,i)=>`<button class="${data.style==i?'active':''}" onclick="data.style=${i};render()">${x}</button>`).join('')
 let label=g.mode=='Campaign'?'Level '+(g.k+1):g.mode
 stats.innerHTML=[[label,n+' × '+n],['Moves',g.path.length],['Minimum',g.par],['Lights',a.reduce((s,x)=>s+x.toString(2).split('1').length-1,0)]].map(([x,y])=>'<div><small>'+x+'</small><strong>'+y+'</strong></div>').join('')
 board.style.setProperty('--n',n)
 board.style.backgroundImage=data.style==1?'url(../reveal/covers/'+id+'.webp)':'none'
 board.className=solved&&data.style==1?'won':''
 board.innerHTML=Array.from({length:n*n},(_,i)=>{
 let row=Math.floor(i/n),col=i%n,on=a[row]>>col&1,c=cast[(g.k*13+i)%cast.length],face=data.style==2
 return `<button aria-label="Row ${row+1} column ${col+1} ${on?'on':'off'}" ${solved?'disabled':''} class="${on?'lit':data.style==1?'clear':'dark'} ${face?'face':''} ${i==tip?'hint':''}" style="${face?'background-image:url(../snakes/'+c[0]+'.webp)':''}" onclick="move(${i})"></button>`
 }).join('')
 caption.textContent=solved?'★'.repeat(g.path.length==g.par?3:g.path.length<=g.par+3?2:1)+'  Cleared'+(data.style==1?' · '+title:''):data.style==1?'✦  '+title:data.style==2?'Bright portraits are on':'✦  '+palette[data.theme][0]
 undo.disabled=!g.path.length||solved;redo.disabled=!g.later.length||solved;hint.disabled=solved
 note.textContent=tip>=0?'Press the marked tile. '+solve(a).length+' moves left on a shortest path.':line()
 next.textContent=g.mode=='Daily'?'Endless →':g.mode=='Endless'?'New board →':g.k==11999?'Level 1 →':'Level '+(g.k+2)+' →'
 save()
}
function move(i,replay=false){
 if(g.done)return
 flip(g.a,i);g.path.push(i);if(!replay)g.later=[];tip=-1
 if(!g.a.some(Boolean)){
 g.done=true;let key=g.mode+g.k
 if(g.mode!='Endless')data.best[key]=Math.min(data.best[key]||Infinity,g.path.length)
 data.count++;if(data.style==1)data.done[g.art]=1
 }
 render()
}
undo.onclick=()=>{tip=-1;let i=g.path.pop();g.later.push(i);flip(g.a,i);render()}
redo.onclick=()=>move(g.later.pop(),true)
reset.onclick=()=>{g.path=[];g.later=[];g.a=g.initial.slice();g.done=false;tip=-1;render()}
hint.onclick=()=>{tip=solve(g.a)[0];render()}
next.onclick=()=>g.mode=='Campaign'?start((g.k+1)%levels.length):endless(g.a.length)
function menu(){
 let pg=g.mode=='Campaign'?Math.floor(g.k/20):starts[sizes.indexOf(g.a.length)]/20
 openBox('Puzzles',`<p>${data.count} clears · ${Object.keys(data.best).filter(k=>k.startsWith('Campaign')).length} / 12,000 levels</p>
 <div class=row><button onclick="today()">Daily puzzle</button><button class=main onclick="endless(sizes[$('dim').selectedIndex])">Endless ↗</button></div>
 <div class=row>${options('dim','Board size',sizes.map(x=>x+' × '+x),sizes.indexOf(g.a.length),'page(Math.floor(starts[this.selectedIndex]/20))')}${options('diff','Endless scramble',['Light','Medium','Heavy'],data.diff,'data.diff=this.selectedIndex;save()')}</div>
 <b>Campaign • best moves below each level</b>
 <div class=row><input aria-label="Level" id=jump type=number min=1 max=12000 placeholder="1–12000"><button onclick="start(Math.min(11999,Math.max(0,Math.floor(+$('jump').value||1)-1)))">Go to level</button></div>
 <div id=cells></div><div id=pager class=row></div>`)
 page(pg)
}
function page(p){
 let startAt=p*20; $("dim").selectedIndex=sizes.indexOf(levels[startAt][1].length)
 cells.innerHTML=Array.from({length:20},(_,j)=>{let k=startAt+j;return `<button class="${g.mode=='Campaign'&&k==g.k?'active':''}" onclick="start(${k})">${k+1}<small style="color:inherit">${data.best['Campaign'+k]||'·'}</small></button>`}).join('')
 pager.innerHTML=`<button ${p?'':'disabled'} onclick="page(${p-1})">←</button><b>${p+1} / 600</b><button ${p==599?'disabled':''} onclick="page(${p+1})">→</button>`
}
function settings(){
 openBox('Settings',options('tone','Comments',['SFW','Mature · 18+','Absolutely unhinged · 18+','Off'],data.tone,'data.tone=this.selectedIndex;render()')+options('theme','Light colour',palette.map(p=>p[0]),data.theme,'data.theme=this.selectedIndex;render()')+'<p>Completely silent. Progress saves on this browser after every move.</p>')
}
function gallery(){
 openBox('Cover gallery','<p>'+Object.keys(data.done).length+' / '+covers.length+' revealed · Select a cover to use it now.</p><input id=search placeholder="Find a title"><div id=gallery></div>')
 $('search').oninput=()=>{$('gallery').innerHTML=covers.map(([id,title],i)=>title.toLowerCase().includes($('search').value.toLowerCase())?`<button onclick="g.art=${i};data.style=1;box.close();render()"><img loading=lazy src="../reveal/covers/${id}.webp">${data.done[i]?'★ ':''}${title}</button>`:'').join('')}
 $('search').oninput()
}
function help(){openBox('How to play','<p>Tap any square, even a dark one. It and the tiles directly above, below and beside it switch states. Diagonals stay put.</p><p>Clear every star. In Reveal, that uncovers a manhwa cover. In Portraits, dim every face. Switch styles whenever you like.</p><p>Hint marks one optimal tap. Earn three stars for matching the starting minimum, two for up to three extra taps, or one for finishing.</p><p>Puzzles lets you jump to any level, play a daily board (UTC) or generate endless puzzles. Starting a different puzzle replaces your current board.</p>')}
if(g)render();else start()
