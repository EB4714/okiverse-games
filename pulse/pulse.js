'use strict'
const $=id=>document.getElementById(id),box=$('box'),field=$('field'),ctx=field.getContext('2d'),esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const ids=Object.keys(people).filter(i=>portraits[i]),pic=i=>'data:image/webp;base64,'+portraits[i]
const stages=[['Neon rooftop','#d4ff58','#c099ff','#432189'],['Sakura drift','#ffdfab','#ffaecf','#792650'],['Midnight orbit','#83fff1','#91bcff','#143689'],['Golden disco','#fff493','#ff875c','#86391d']]
const rules=['Finish at your own pace. Misses break your combo.','Slower playback at 75%. No scores saved.','Start with five lives. Earn one back every 20 hits in a row.','One miss ends the song.','Notes fade near the line. Trust your ears.','Play every track in library order, starting here.']
let prefs={team:['132','133','118','119','124'],size:2,diff:2,mode:0,theme:0,keys:'DFJK',travel:1.65,delay:0,vol:.75,calm:matchMedia('(prefers-reduced-motion:reduce)').matches,best:{},plays:0,hits:0,combo:0}
try{Object.assign(prefs,JSON.parse(localStorage.pulse40||'{}'))}catch{}
function save(){try{localStorage.pulse40=JSON.stringify(prefs)}catch{}}
function openBox(html){box.innerHTML=html;if(!box.open)box.showModal()}
const closeBtn='<button onclick="box.close()">Close</button>'
function historyBox(){openBox('<div class="line"><h2>Personal records</h2>'+closeBtn+'</div><p>'+prefs.plays+' runs · '+prefs.hits+' hits · Best combo '+prefs.combo+'</p>'+Object.values(prefs.best).sort((a,b)=>b.score-a.score).map(v=>'<p><b>'+esc(v.name)+'</b><br>'+esc(v.label)+' · '+v.score+' · '+v.acc+'%</p>').join(''))}
const team=()=>prefs.team.slice(0,prefs.size),linked=()=>new Set(team().map(i=>people[i][1])).size<team().length
function cast(){
 $('acts').innerHTML=[1,2,5].map((n,i)=>'<button class="'+(n===prefs.size?'lit':'')+'" onclick="prefs.size='+n+';cast()">'+['Solo','Duo','Team of 5'][i]+'</button>').join('')
 $('cast').innerHTML=team().map((id,i)=>'<button onclick="choose('+i+')"><img src="'+pic(id)+'"><span>'+esc(people[id][0])+'</span></button>').join('')
 $('bonus').textContent=['','Solo · 10% more points for Perfect hits.','Duo · Keep your combo through one miss.','','','Team · Every fifth hit in a streak earns 150 extra points.'][prefs.size]+(linked()?' Same series! +5% hit points.':'')
 save()
}
function shuffle(){let a=ids.slice();prefs.team=prefs.team.map(()=>a.splice(Math.floor(Math.random()*a.length),1)[0]);cast()}
function choose(i){
 openBox('<div class="line"><input placeholder="Name or series" id="find">'+closeBtn+'</div><div id="grid"></div>')
 $('find').oninput=()=>{$('grid').innerHTML=ids.filter(k=>people[k].slice(0,2).join(' ').toLowerCase().includes($('find').value.toLowerCase())).map(k=>'<button onclick="swap('+i+',\''+k+'\')"><img loading="lazy" src="'+pic(k)+'">'+esc(people[k][0])+'<span>'+esc(people[k][1])+'</span></button>').join('')}
 $('find').oninput()
}
function swap(i,k){let j=prefs.team.indexOf(k);if(j>=0)prefs.team[j]=prefs.team[i];prefs.team[i]=k;box.close();cast()}
function opts(id,a){$(id).innerHTML=a.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')}
opts('diff',['Beginner','Easy','Normal','Hard','Expert','Master','Nightmare','Touch Grass'])
opts('mode',['Free play','Practice','Survival','Sudden death','Blind rhythm','Marathon'])
opts('theme',stages.map(x=>x[0]))
function settings(){
 $('info').textContent=rules[prefs.mode]
 $('how').textContent='Tap the lane when a note reaches the ring. Use '+prefs.keys.split('').join(' · ')+' or touch. Esc pauses.'
 for(let id of ['travel','delay'])$(id+'Out').textContent=prefs[id]
 stages[prefs.theme].slice(1).forEach((v,i)=>document.body.style.setProperty(['--acid','--pop','--bg'][i],v))
 save()
}
for(let id of ['diff','mode','theme','delay','travel','vol','calm','keys']){
 let el=$(id),prop=id==='calm'?'checked':'value';el[prop]=prefs[id]
 el[id==='keys'?'onchange':'oninput']=()=>{
 let v=el[prop];if(id==='keys'){v=v.toUpperCase();if(!/^[A-Z]{4}$/.test(v)||new Set(v).size!==4)v=prefs.keys;el.value=v}
 prefs[id]=['keys','calm'].includes(id)?v:+v;settings()
 }}
cast();settings()
let db,tracks=[],selected,buffer,peaks,ac,gain,source,serial=0,busy=false,queue=[]
const tell=x=>$('notice').textContent=x
function library(){
 $('count').textContent=tracks.length+' tracks'
 $('list').innerHTML=tracks.map((t,i)=>'<div class="line"><button class="cut '+(t===selected?'lit':'')+'" onclick="selectSong('+i+')">'+(t.saved?'◆ ':'')+esc(t.file.name)+'</button><button aria-label="Remove track" onclick="removeSong('+i+')">×</button></div>').join('')
 $('keep').hidden=!db||!selected||selected.saved
 $('playtitle').textContent=selected?selected.file.name:'Choose a track'
 $('play').disabled=!buffer||busy
 $('jump').hidden=!buffer||busy||innerWidth>720
 $('stats').textContent=buffer&&!busy?Math.floor(buffer.duration/60)+':'+('0'+Math.floor(buffer.duration%60)).slice(-2)+' · '+peaks.length+' detected accents':''
}
try{
 const req=indexedDB.open('pulse-local',1)
 req.onupgradeneeded=()=>req.result.createObjectStore('songs',{keyPath:'id'})
 req.onsuccess=()=>{db=req.result;let r=db.transaction('songs').objectStore('songs').getAll();r.onsuccess=()=>{for(let t of r.result)if(!tracks.some(x=>x.id===t.id))tracks.push(t);library()}}
}catch{}
function retain(){
 let t=selected,tx=db.transaction('songs','readwrite');tx.objectStore('songs').put({...t,saved:true})
 tx.oncomplete=()=>{t.saved=true;tell('Saved in this browser. × removes the local copy.');library()}
 tx.onabort=()=>tell('Could not save. Check device storage.')
}
function removeSong(i){
 let t=tracks[i];if(t.saved){if(!confirm('Remove this browser’s saved copy?'))return;db.transaction('songs','readwrite').objectStore('songs').delete(t.id)}
 tracks.splice(i,1);if(selected===t){serial++;busy=false;selected=buffer=null;tell('Select another song.')}library()
}
function add(files){
 let first;for(let f of files){let id=JSON.stringify([f.name,f.size,f.lastModified]);if(!tracks.some(t=>t.id===id))tracks.push({file:f,id});first??=tracks.findIndex(t=>t.id===id)}
 if(first!=null)selectSong(first)
}
$('files').onchange=e=>{add(e.target.files);e.target.value=''}
$('drop').ondragover=e=>e.preventDefault()
$('drop').ondrop=e=>{e.preventDefault();add(e.dataTransfer.files)}
async function selectSong(i){
 let ticket=++serial;selected=tracks[i];busy=true;buffer=null;library();tell('Listening for beats…')
 try{
 ac??=new AudioContext();let raw=await selected.file.arrayBuffer()
 if(ticket!==serial)return false
 let audio=await ac.decodeAudioData(raw)
 if(ticket!==serial)return false
 let hits=analyse(audio)
 if(!hits.length)throw Error()
 buffer=audio;peaks=hits;tell('Ready. Choose your act and press Play.')
 }catch{if(ticket===serial)tell('No playable beats found. Try a different audio file or format.')}
 if(ticket===serial){busy=false;library();return !!buffer}return false
}
// Track rises in bass, mid and high energy independently in 10 ms windows.
function analyse(audio){
 const sr=audio.sampleRate,hop=Math.round(sr*.01),len=Math.ceil(audio.length/hop),flux=new Float32Array(len)
 for(let ch=0;ch<Math.min(2,audio.numberOfChannels);ch++){
 let data=audio.getChannelData(ch),lo=0,mid=0,a=1-Math.exp(-900/sr),b=1-Math.exp(-11000/sr),last=[0,0,0]
 for(let j=0;j<len;j++){
 let l=0,m=0,h=0,end=Math.min(data.length,(j+1)*hop)
 for(let i=j*hop;i<end;i++){let x=data[i];lo+=a*(x-lo);mid+=b*(x-mid);l+=lo*lo;m+=(mid-lo)**2;h+=(x-mid)**2}
 let bands=[l,m,h]
 for(let k=0;k<3;k++){let v=Math.log1p(90*Math.sqrt(bands[k]/hop));flux[j]+=Math.max(0,v-last[k]);last[k]=v}
 }}
 let result=[],sum=0
 for(let j=0;j<len+15;j++){
 sum+=(flux[j]||0)-(flux[j-31]||0)
 let i=j-15,p=flux[i];if(p>.05&&p>sum/31*1.4&&p>(flux[i-1]||0)&&p>=(flux[i+1]||0))result.push({t:i*hop/sr,w:p})
 }
 return result
}
function chart(hits,d){
 let gap=[.78,.52,.38,.28,.22,.17,.135,.105][d],slots=new Map(),items=[]
 for(let p of [...hits].sort((a,b)=>b.w-a.w)){
 let k=Math.floor(p.t/gap)
 if([k-1,k,k+1].some(i=>Math.abs(slots.get(i)-p.t)<gap-.001))continue
 slots.set(k,p.t);items.push(p.t)
 }
 items.sort((a,b)=>a-b)
 let lane=0,dir=1
 return items.map((t,i)=>{if(i){if(i%4===0&&Math.round(t*100)%2)dir=-dir
 if(lane+dir<0||lane+dir>3)dir=-dir
 lane+=dir;if(d>2&&i%7===0)lane=(lane+2)%4
 else if(d>=2&&i%8===0)lane=(lane+2)%4}
 return {t,lane}})
}
let state='idle',notes,run,offset,origin,rate,raf,index,flash,judge,stamp,windowSec,W,H
const now=()=>offset+(ac.currentTime-origin)*rate
function stop(){cancelAnimationFrame(raf);if(source){try{source.stop()}catch{}source.disconnect();source=null}}
function resize(){
 let r=field.getBoundingClientRect(),p=Math.min(devicePixelRatio,2);W=r.width;H=r.height;field.width=W*p;field.height=H*p;ctx.setTransform(p,0,0,p,0,0)
}
addEventListener('resize',()=>{if(state==='live')resize()})
function audioStart(lead){
 source=ac.createBufferSource();source.buffer=buffer;source.playbackRate.value=rate
 if(!gain){gain=ac.createGain();gain.connect(ac.destination)}
 gain.gain.value=prefs.vol;source.connect(gain);origin=ac.currentTime+lead+Math.max(0,-offset/rate);offset=Math.max(0,offset)
 if(offset<buffer.duration)source.start(origin,offset)
 state='live';resize();frame()
}
async function start(fresh=true){
 if(!buffer||busy||state==='starting')return
 state='starting'
 await ac.resume();stop();box.close()
 if(fresh)queue=prefs.mode===5?tracks.slice(tracks.indexOf(selected)+1).concat(tracks.slice(0,tracks.indexOf(selected))):[]
 notes=chart(peaks,prefs.diff);index=0;flash=[-9,-9,-9,-9];judge='';stamp=-9
 run={score:0,combo:0,max:0,counts:[0,0,0,0],hp:5,shield:prefs.size===2,early:0,late:0,link:linked(),total:0}
 windowSec=[.23,.2,.175,.15,.135,.116,.1,.085][prefs.diff]
 rate=prefs.mode===1?.75:1;offset=0
 $('desk').hidden=true;$('stage').hidden=false;$('song').textContent=selected.file.name
 $('face').src=pic(team()[0]);scrollTo(0,0);audioStart(2.5)
}
$('play').onclick=()=>start()
function pause(){
 if(state!=='live')return
 offset=Math.max(offset,now());state='paused';stop()
 openBox('<h1>Paused</h1><p>'+esc(selected.file.name)+'</p><button class="go" onclick="resume()">Resume →</button><p></p><button onclick="start()">Restart</button> <button onclick="exitGame()">Library</button>')
}
async function resume(){await ac.resume();box.close();audioStart(1.4)}
function exitGame(){stop();state='idle';box.close();$('desk').hidden=false;$('stage').hidden=true;queue=[]}
box.oncancel=e=>{if(state!=='idle')e.preventDefault()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
window.onblur=pause
function assess(note,grade,err=0){
 note.done=true;run.counts[grade]++;run.total++
 judge=['Perfect','Great','Good','Miss'][grade];stamp=now()
 if(grade===3){
 if(run.shield){run.shield=false;judge='Duo save'}else run.combo=0
 run.hp--;if(prefs.mode===3||prefs.mode===2&&run.hp===0)return finish(false)
 }else{
 if(err<-.015)run.early++;if(err>.015)run.late++
 run.combo++;run.max=Math.max(run.max,run.combo)
 if(run.combo%20===0)run.hp=Math.min(5,run.hp+1)
 let points=[1000,750,400][grade]+Math.min(50,run.combo)*5
 if(prefs.size===1&&!grade)points+=100
 if(prefs.size===5&&run.combo%5===0)points+=150
 run.score+=Math.round(points*(run.link?1.05:1))
 }
 if(run.total%12===0)$('face').src=pic(team()[Math.floor(run.total/12)%prefs.size])
}
function advance(t){
 while(state==='live'&&index<notes.length){
 let p=notes[index];if(p.done)index++
 else if(t-p.t>windowSec*rate){index++;assess(p,3)}else break
 }}
function tap(l){
 if(state!=='live'||(offset>0&&ac.currentTime<origin)||l<0||l>3||now()<Math.min(-.01,prefs.delay/1000)-windowSec*rate)return
 let t=now()-prefs.delay/1000;advance(t);if(state!=='live')return
 flash[l]=now()
 let best=null,error=Infinity
 for(let i=index;i<notes.length&&notes[i].t<=t+windowSec*rate;i++){
 let p=notes[i],e=(t-p.t)/rate
 if(!p.done&&l===p.lane&&Math.abs(e)<Math.abs(error)){best=p;error=e}}
 if(best){let a=Math.abs(error)/windowSec;assess(best,a<=.34?0:a<=.68?1:2,error)}
 else if(t>0){run.combo=0;judge='Off beat';stamp=now()}
}
field.onpointerdown=e=>{e.preventDefault();tap(Math.floor((e.clientX-field.getBoundingClientRect().left)*4/W))}
onkeydown=e=>{if(state!=='live'||e.repeat)return
 if(e.key==='Escape'){pause();return}
 if(e.key.length===1)tap(prefs.keys.indexOf(e.key.toUpperCase()))}
function frame(){
 let time=offset>0?Math.max(offset,now()):now(),t=time-prefs.delay/1000;advance(t)
 if(state!=='live')return
 if(time>=buffer.duration&&index===notes.length)return finish(true)
 $('bar').value=Math.max(0,time/buffer.duration);$('score').textContent=run.score.toLocaleString()
 $('combo').textContent=run.combo+' × combo'
 $('status').textContent=prefs.mode===2?'♥'.repeat(run.hp):run.counts[0]+' Perfect · '+run.counts[3]+' Miss'
 paint(t,time);raf=requestAnimationFrame(frame)
}
function paint(t,time){
 let c=ctx,[,a,b,bg]=stages[prefs.theme],u=prefs.calm?0:time,w=W/4,y=H*.84,r=Math.min(w*.31,H*.068)
 function circle(x,y,r,colour,outline=false){c.beginPath();c.arc(x,y,r,0,Math.PI*2);if(outline){c.strokeStyle=colour;c.lineWidth=3;c.stroke()}else{c.fillStyle=colour;c.fill()}}
 function text(v,x,y,size,color){c.fillStyle=color;c.font='900 '+size+'px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(v,x,y)}
 let grad=c.createLinearGradient(0,0,0,H);grad.addColorStop(0,bg);grad.addColorStop(1,'#0b0818');c.fillStyle=grad;c.fillRect(0,0,W,H)
 c.globalAlpha=.32
 if(prefs.theme===0){
 circle(W*.65,H*.23,W*.19,b)
 for(let i=0;i<22;i++){let h=H*(.12+.27*Math.abs(Math.cos(i*173)));c.fillStyle='#110e2b';c.fillRect(i*W/22,H*.54-h,W/22+1,h);c.fillStyle=a;for(let j=0;j<h-14;j+=16)if((j+i)%3===0)c.fillRect(i*W/22+4,H*.54-h+6+j,4,6)}
 }else if(prefs.theme===1){
 for(let i=0;i<46;i++){c.beginPath();c.ellipse(W*((i*.618)%1)+Math.sin(i+u)*14,((i*67+u*31+H)%H),4,9,u+i,0,Math.PI*2);c.fillStyle=b;c.fill()}
 }else if(prefs.theme===2){
 for(let i=0;i<7;i++){let radius=W*(.06+i*.065);circle(W/2,H*.36,radius,b,true);circle(W/2+Math.sin(i+u*.3)*radius,H*.36+Math.cos(i+u*.3)*radius,4+i,a)}
 }else for(let i=0;i<16;i++)for(let j=0;j<12;j++){c.fillStyle=Math.sin(i+j+u)>0?a:b;c.globalAlpha=.1+.12*Math.abs(Math.cos(i*j+u));c.fillRect(i*W/16,j*H/12,W/16-3,H/12-3)}
 c.globalAlpha=1
 for(let l=0;l<4;l++){
 let x=w*(l+.5),color=l%2?b:a
 c.fillStyle=time-flash[l]<.13?color+'48':'#09062266';c.fillRect(l*w,0,w-2,H)
 circle(x,y,r+3,color,true);text(prefs.keys[l],x,y+r+19,16,color)
 }
 c.fillStyle='#ffffff55';c.fillRect(0,y,W,1)
 for(let i=index;i<notes.length;i++){
 let p=notes[i],v=(p.t-t)/(prefs.travel*rate);if(v>1.2)break;if(p.done)continue
 let x=(p.lane+.5)*w,h=y*(1-v),color=p.lane%2?b:a
 if(prefs.mode===4)c.globalAlpha=Math.min(1,Math.max(0,(v-.18)*7))
 circle(x,h,r,'#151028');circle(x,h,r*.88,color);circle(x,h,r*.39,'#201536');circle(x,h,r*.14,'white');c.globalAlpha=1
 }
 if(offset>0&&ac.currentTime<origin)text('Ready',W/2,H*.42,35,'white')
 else if(time<0)text(Math.ceil(-time/rate),W/2,H*.42,62,'white')
 else if(ac.currentTime<origin)text('Ready',W/2,H*.42,35,'white')
 else if(time-stamp<.42)text(judge,W/2,H*.19,26,judge==='Miss'?'#ff899c':'white')
}
async function following(){
 let t=queue.shift();box.innerHTML='Reading next track…'
 if(await selectSong(tracks.indexOf(t)))start(false)
 else openBox('<p>Could not read that track.</p><button onclick="exitGame()">Library</button>')
}
function finish(clear){
 stop();state='result'
 let [p,g,h,m]=run.counts,acc=100*(p+.75*g+.4*h)/notes.length
 let grade=['SSS+','SSS','SS','S','A','B','C','D','F'][[100,99,97,95,90,80,70,60,0].findIndex(x=>acc>=x)]
 let key=JSON.stringify([selected.id,prefs.diff,prefs.mode,prefs.size]),record=clear&&run.score>0&&prefs.mode!==1&&(!prefs.best[key]||prefs.best[key].score<run.score)
 if(record&&run.score)prefs.best[key]={name:selected.file.name,score:run.score,acc:acc.toFixed(2),label:[$('diff').selectedOptions[0].text,$('mode').selectedOptions[0].text,prefs.size+' cast'].join(' · ')}
 if(prefs.mode!==1){prefs.plays++;prefs.hits+=p+g+h;prefs.combo=Math.max(prefs.combo,run.max);save()}
 openBox('<small>'+(clear?record?'New personal best':'Track complete':'Run ended')+'</small><div id="result">'+grade+'</div><h2>'+run.score.toLocaleString()+' pts · '+acc.toFixed(2)+'%</h2><p>'+p+' Perfect · '+g+' Great · '+h+' Good · '+m+' Miss<br>'+run.early+' early · '+run.late+' late · Best combo '+run.max+'</p><p>'+esc(people[team()[0]][0])+': “'+(!clear?'One more try?':!m?'Okay, show-off.':acc>80?'Send me that playlist.':'I’ll take the left two next time.')+'”</p><button onclick="exitGame()">Library</button> <button onclick="start()">Replay</button> '+(queue.length?'<button onclick="following()">Next track →</button>':''))
}
