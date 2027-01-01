const $=id=>document.getElementById(id),m=$('m'),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),norm=x=>x.toLowerCase().replace(/[^a-z0-9]/g,''),seq=n=>Array.from({length:n},(_,i)=>i),copy=structuredClone
const cats='Manhwas|Characters|Couples|Green flags|Red flags|Omegas|Alphas|Tops|Bottoms|Omegaverse|Guideverse|Animal & Beastverse|Fantasy|Historical|Modern|Uploads|Everything'.split('|')
const colors=['#ff8587','#ffb574','#ffdc77','#cbec81','#81dac2','#8dc8ff','#b399ec','#ed97cc','#f4bcb8','#bdbdd3']
const groups=[
['Manhwas','All BL Manhwas|Best Art Styles|Best Storylines|Best Endings|Most Re-readable|Most Emotionally Devastating|Best Omegaverse|Best Guideverse|Best Historical BL|Best Modern BL'],
['Characters','All BL Characters|BL Husbands|Favourite Tops|Favourite Bottoms|Most Attractive Characters|Best Personalities|Best Character Designs|Best Character Development|Most Underrated Characters|Most Overrated Characters'],
['Couples','Best BL Couples|Best Chemistry|Healthiest Relationships|Most Toxic Relationships|Couples That Deserved Better|Couples That Should’ve Broken Up'],
['Flags & worlds','Green flags|Red flags|Omegas|Alphas|Omegaverse|Guideverse|Animal & Beastverse|Fantasy|Historical|Modern|Flag rankings'],
['Chaos','Characters I Could Fix|Characters Who Would Ruin My Life|Characters Who Deserve Jail Time|Characters Who Desperately Need Therapy|Characters I’d Trust With My Drink|Characters I’d Fight|Characters I’d Let Ruin My Credit Score|Characters I’d Introduce to My Parents|Characters I’d Pretend I Didn’t Know in Public|Characters Who Deserve the World'],
['Custom','Blank custom list|Classic S–F']]
const presets=groups.flatMap(([g,s])=>s.split('|')),options=(a,i)=>a.map((x,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+esc(x)+'</option>').join('')
$('templates').innerHTML=groups.map(([g,s])=>'<optgroup label="'+g+'">'+s.split('|').map(x=>'<option value="'+presets.indexOf(x)+'">'+x+'</option>').join('')+'</optgroup>').join('')
const library={},url=x=>'data:image/webp;base64,'+x,source=k=>url(k[0]==='t'?pics[+k.slice(1)]:k[0]==='a'?okiFaces[+k.slice(1)][2]:portraits[+k.slice(1)])
let omega=new Set(Object.values(people).filter(p=>p[3].some(t=>['Alphas','Omegas'].includes(t))).map(p=>norm(p[1])))
function record(id,name,title,imgs,tags){
 if(omega.has(norm(title))||/honey trouble|dear benjamin|turning|wolves behind bars|alpha.s mate/i.test(title))tags.push(cats[9])
 if(/guiding hazard|s-class guide|his perfect guide|special guidance|guiding light|codename. ghost/i.test(title))tags.push(cats[10])
 if(/paws & claws|dog and bird|papa wolf|king of wolves|fox.s love refresher|howling under the moonlight/i.test(title))tags.push(cats[11])
 if(/dokkaebi|ghost|ennead|stats!|alchemist|surviving as a player|turning|dear door|siren.s song|fox.s love|keeper of the pearl/i.test(title))tags.push(cats[12])
 if(/painter of the night|ghost.s nocturne|steel under silk|pear blossoms|paper flower|whispers through the willows|heart of the lotus|flower under the lantern|pale bones|ennead|han yuan|king.s maker/i.test(title))tags.push(cats[13])
 if(/jinx|semantic error|shutline|sunny days|payback|cherry blossoms|bj alex|sketch|pizza delivery|new recruit|lost in the cloud|love for sale|punch drunk|wet sand|checkmate|no love zone|flashlight|our sunny|convenience store|flip turn|mad dog|nerd project|full volume|limited run|one-room ta|love so pure|my suha|between the lines/i.test(title))tags.push(cats[14])
 library[id]={name,title,imgs,tags,author:authors[norm(title)]||''}
}
labels.slice(0,286).forEach(([t],i)=>record('b'+i,t,t,[url(pics[i])],[cats[0]]))
for(let [i,[n,t,keys,tags]] of Object.entries(people))record('c'+i,n,t,[...new Set(keys.map(source))],[cats[1],...tags])
for(let i=0;i<48;i+=2){let [a,t,p]=okiFaces[i],[b,,r]=okiFaces[i+1];record('d'+i,a+' & '+b,t,[[url(p),url(r)]],[cats[2]])}
$('fan').innerHTML=[3,11,43].map(i=>'<img alt="" src="'+url(pics[i])+'">').join('')
const themes=['OkiVerse','Cherry Blossom','Gothic Romance','Lavender Dreams','Café','Ocean','Classic','Custom'],backs=['#19171c','#813c60','#3e1024','#50366e','#664132','#0b5067','#111111','#292828']
function rows(s){return s.split('|').map((name,i)=>({name,color:colors[i%10],ids:[]}))}
function fresh(i=0){let title=presets[i],cat=cats.indexOf(title);if(cat<0)cat=i<10?0:i<20?1:i<26?2:title==='Blank custom list'?15:title==='Classic S–F'?0:1
 if(title.includes('Tops'))cat=7;if(title.includes('Bottoms'))cat=8
 let r=rows('S|A|B|C|D|F')
 if(i===0)r=rows('Absolute masterpiece|Would reread immediately|Loved it|Pretty good|Mid|Disappointing|Dropped|Currently reading|On my list|Haven’t read')
 if(i===11)r=rows('Marriage. Immediately.|Husband material|Hear me out…|Friends only|Indifferent|Running away|Call the police')
 if(title==='Flag rankings'){r=rows('Entire forest|Green flag|Yellow flag|Orange flag|Red flag|Black flag|International threat');r.forEach((t,i)=>t.color=['#398e59','#8ada80','#ffe676','#ffa450','#ff6869','#18171c','#ae7ac6'][i])}
 return {title,cat,template:i,rows:r,user:'',desc:'',custom:{},art:{},size:72,shape:1,theme:0,bg:backs[0],wall:'',genre:i<10?({'6':9,'7':10,'8':13,'9':14}[i]||0):0}
}
let s=fresh(),slot=1,db,undoStack=[],redoStack=[],order=[],queue=[],drag,revision=0
function init(){let r=indexedDB.open('OkiVerseTiers',1);r.onupgradeneeded=()=>r.result.createObjectStore('lists');r.onsuccess=()=>{db=r.result;loadSlot(Number(localStorage.getItem('okiSlot'))||1)};r.onerror=()=>{$('status').textContent='Storage unavailable'}}
function read(n,fn){let r=db.transaction('lists').objectStore('lists').get(n);r.onsuccess=()=>fn(r.result)}
function loadSlot(n){read(n,x=>{slot=n;localStorage.setItem('okiSlot',n);s=x||fresh();undoStack=[];redoStack=[];order=[];$('q').value='';m.close();$('status').textContent='Slot '+n;render()})}
function save(){if(!db)return;let token=++revision,t=db.transaction('lists','readwrite');t.objectStore('lists').put(s,slot);$('status').textContent='Saving…';t.oncomplete=()=>{if(token===revision)$('status').textContent='Slot '+slot+' · Saved'};t.onabort=()=>{$('status').textContent='Save failed · Export a backup'}}
function change(fn){undoStack.push(copy(s));if(undoStack.length>24)undoStack.shift();redoStack=[];fn();save();render()}
function travel(a,b){if(a.length){b.push(s);s=a.pop();save();render()}}
function pop(title,body){m.innerHTML='<h2>'+esc(title)+'</h2>'+body+'<p><button onclick="m.close()">Close</button></p>';if(!m.open)m.showModal();m.scrollTop=0}
function slots(){pop('Five saved rankings',seq(5).map(i=>'<p id="slot'+i+'"></p>').join(''));seq(5).forEach(i=>read(i+1,x=>{if($('slot'+i))$('slot'+i).innerHTML='<button onclick="loadSlot('+(i+1)+')">'+(i+1)+' · '+esc(x?.title||'Empty')+'</button> '+(i+1===slot?'Current':'<button onclick="duplicate('+(i+1)+')">Copy here</button>')}))}
function duplicate(n){if(confirm('Replace slot '+n+' with a copy of this ranking?')){slot=n;localStorage.setItem('okiSlot',n);save();m.close()}}
function apply(){let i=+$('templates').value;if(s.rows.some(t=>t.ids.length)&&!confirm('Replace this ranking? Undo is available.'))return;change(()=>{s={...s,...Object.fromEntries(['title','rows','cat','template','genre'].map(k=>[k,fresh(i)[k]]))};$('q').value='';order=[]})}
function resetRanks(){if(confirm('Move every card back to the pool?'))change(()=>s.rows.forEach(t=>t.ids=[]))}
const item=id=>library[id]||s.custom[id],img=id=>item(id).imgs[s.art[id]||0]||item(id).imgs[0],list=()=>s.rows.flatMap(t=>t.ids)
function tile(id){let a=item(id);return '<button class=tile draggable=true data-id="'+id+'" title="'+esc(a.title)+'"><span>'+[img(id)].flat().map(x=>'<img loading=lazy draggable=false src="'+x+'">').join('')+'</span><b>'+esc(a.name)+'</b></button>'}
function poolIds(all=false){let used=new Set(list()),ids=Object.keys({...library,...s.custom}),cat=cats[s.cat],str=norm($('q').value)
 if(order.length)ids.sort((a,b)=>order.indexOf(a)-order.indexOf(b))
 return ids.filter(id=>{let a=item(id);return !used.has(id)&&(a.tags.includes(cat)||s.cat===16||id.startsWith('u'))&&(!s.genre||id.startsWith('u')||a.tags.includes(cats[s.genre]))&&(all||norm([a.name,a.title,a.author,...a.tags].join(' ')).includes(str))})}
function pool(){let ids=poolIds();$('pool').innerHTML=ids.map(tile).join('')||'<p>No cards here. Change the filter or add images.</p>';$('count').textContent=ids.length+' shown · '+list().length+' ranked'}
function ink(c){return [1,3,5].reduce((n,j,i)=>n+parseInt(c.slice(j,j+2),16)*[.3,.59,.11][i],0)>145?'#17151b':'#ffffff'}
function render(){
 $('templates').value=s.template;$('cat').innerHTML=options(cats,s.cat);$('undo').disabled=!undoStack.length;$('redo').disabled=!redoStack.length
 document.body.style.setProperty('--w',s.size+'px');document.body.style.setProperty('--h',Math.round(s.size*(s.shape?1.32:1))+'px')
 document.body.style.backgroundColor=s.bg;$('sheet').style.backgroundImage=s.wall?'url('+s.wall+')':'none'
 $('meta').innerHTML='<h2>'+esc(s.title)+'</h2>'+esc([s.user,s.desc].filter(Boolean).join(' · '))+ (s.genre?' <small> · '+cats[s.genre]+' only</small>':'')
 $('board').innerHTML=s.rows.map((t,i)=>'<div class=row><button class=label style="background:'+t.color+';color:'+ink(t.color)+'" onclick="edit('+i+')">'+esc(t.name)+'</button><div class=drop data-row='+i+'>'+t.ids.map(tile).join('')+'</div><div class=ops><button aria-label="Move up" onclick="shiftRow('+i+',-1)">⌃</button><button aria-label="Edit tier" onclick="edit('+i+')">⚙</button><button aria-label="Move down" onclick="shiftRow('+i+',1)">⌄</button></div></div>').join('')
 pool()
}
$('cat').onchange=()=>change(()=>{s.cat=+$('cat').value;s.genre=0;$('q').value=''})
$('q').oninput=pool
function shuffle(){order=Object.keys({...library,...s.custom});for(let i=order.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}pool()}
function move(id,r,before){if(!item(id)||id===before)return;change(()=>{for(let t of s.rows)t.ids=t.ids.filter(x=>x!==id);if(r>=0){let arr=s.rows[r].ids;arr.splice(before?arr.indexOf(before):arr.length,0,id)}})}
document.ondragstart=e=>{drag=e.target.closest('.tile')?.dataset.id;if(drag)e.dataTransfer.setData('text/plain',drag)}
document.ondragover=e=>{let d=e.target.closest('.drop,#pool');if(d&&drag){e.preventDefault();d.classList.add('over')}}
document.ondragleave=e=>e.target.closest('.drop,#pool')?.classList.remove('over')
document.ondrop=e=>{let d=e.target.closest('.drop,#pool');if(d&&drag){e.preventDefault();d.classList.remove('over');move(drag,d.dataset.row??-1,e.target.closest('.tile')?.dataset.id)}}
document.ondragend=()=>drag=null
const btns=fn=>s.rows.map((t,i)=>'<button style="background:'+t.color+';color:'+ink(t.color)+'" onclick="'+fn(i)+'">'+esc(t.name)+'</button>').join('')
let selected
document.onclick=e=>{let b=e.target.closest('.tile');if(b&&!m.open)choose(b.dataset.id)}
function choose(id){selected=id;let a=item(id);pop(a.title,tile(id)+'<p>'+esc([a.author,...a.tags].filter(Boolean).join(' · '))+'</p>'+(a.imgs.length>1?'<button onclick="alternate()">Switch artwork ↻</button>':'')+'<div class=options>'+btns(i=>'move(selected,'+i+');m.close()')+'</div><button onclick="move(selected,-1);m.close()">Unrank</button> <button onclick="slide(-1)">← Earlier</button> <button onclick="slide(1)">Later →</button>'+(id.startsWith('u')?'<p><button onclick="renameCard()">Rename image</button></p>':''))}
function renameCard(){let name=prompt('Card name',item(selected).name);if(name){change(()=>item(selected).name=name);choose(selected)}}
function slide(d){let i=s.rows.findIndex(t=>t.ids.includes(selected));if(i<0)return;let a=s.rows[i].ids,j=a.indexOf(selected);if(a[j+d])change(()=>a.splice(j+d,0,...a.splice(j,1)));m.close()}
function alternate(){change(()=>s.art[selected]=((s.art[selected]||0)+1)%item(selected).imgs.length);choose(selected)}
function shiftRow(i,d){if(s.rows[i+d])change(()=>s.rows.splice(i+d,0,...s.rows.splice(i,1)))}
function edit(i){let t=s.rows[i];pop(t?'Edit tier':'New tier','<input id=label value="'+esc(t?.name||'New tier')+'"><p><input type=color id=color value="'+(t?.color||colors[0])+'"></p><button class=cta onclick="updateRow('+i+')">Save tier</button>'+(t?' <button onclick="cloneRow('+i+')">Duplicate</button> <button onclick="removeRow('+i+')">Delete</button>':''))}
function updateRow(i){change(()=>s.rows[i<0?s.rows.length:i]={name:$('label').value||'Tier',color:$('color').value,ids:s.rows[i]?.ids||[]});m.close()}
function cloneRow(i){change(()=>s.rows.splice(i+1,0,{...s.rows[i],ids:[]}));m.close()}
function removeRow(i){if(s.rows.length>1){change(()=>s.rows.splice(i,1));m.close()}}
function settings(){pop('Customise ranking',['title','user','desc'].map((k,i)=>'<input placeholder="'+['Title','Username','Description'][i]+'" id="'+k+'" value="'+esc(s[k])+'">').join('')+'<div class=options><select id=theme onchange="$(\'bg\').value=backs[this.value]">'+options(themes,s.theme)+'</select><input id=bg type=color value="'+s.bg+'"><select id=shape>'+options(['Square','Portrait'],s.shape)+'</select>Card size <input type=range id=size min=50 max=130 value='+s.size+'></div>Background image<input id=wall type=file accept="image/*"><p><input id=clear type=checkbox> Remove background</p><button class=cta onclick="customise()">Save changes</button>')}
async function image(src){let a=new Image;a.src=src;await a.decode();return a}
async function compress(f,w){let src=URL.createObjectURL(f);try{let a=await image(src),c=document.createElement('canvas'),r=Math.min(1,w/Math.max(a.width,a.height));c.width=Math.max(1,a.width*r);c.height=Math.max(1,a.height*r);c.getContext('2d').drawImage(a,0,0,c.width,c.height);return c.toDataURL('image/webp',.9)}finally{URL.revokeObjectURL(src)}}
async function customise(){let f=$('wall').files[0],wall=f?await compress(f,1800):$('clear').checked?'':s.wall;change(()=>{for(let k of ['title','user','desc','bg'])s[k]=$(k).value;for(let k of ['theme','size','shape'])s[k]=+$(k).value;s.wall=wall});m.close()}
$('uploads').onchange=async e=>{let batch={};for(let f of e.target.files){let name=f.name.replace(/\.[^.]+$/,'');try{batch['u'+crypto.randomUUID()]={name,title:'My uploads',imgs:[await compress(f,520)],tags:['Uploads']}}catch{alert('Could not read '+f.name)}}change(()=>{Object.assign(s.custom,batch);$('q').value='';order=[...Object.keys(library),...Object.keys(s.custom)].reverse()});e.target.value=''}
function quick(){queue=poolIds();showQuick()}
function showQuick(){if(!queue.length)return pop('Quick Rank complete','No more matching cards in this round.');pop('Quick Rank · '+queue.length+' left',tile(queue[0])+'<p>'+esc(item(queue[0]).title)+'</p><div class=options>'+btns(i=>'quickPick('+i+')')+'</div><button onclick="quickPick(-1)">Skip</button>')}
function quickPick(i){let id=queue.shift();if(i>=0)move(id,i);showQuick()}
let blindRows
function blind(){let max=Math.min(20,poolIds().length);if(max<2)return pop('Blind Ranking','Choose at least two unranked cards.');pop('Blind Ranking','<p>Draw from the current pool. Each position locks until the last reveal. Finish to replace the board, or close to cancel.</p><select id=amount>'+options(seq(max-1).map(i=>i+2),Math.min(3,max-2))+'</select> <button onclick="beginBlind()">Begin</button>')}
function beginBlind(){let n=+$('amount').value+2;shuffle();queue=poolIds().slice(0,n);blindRows=rows(seq(n).map(i=>'#'+(i+1)).join('|'));blindStep()}
function blindStep(){if(!queue.length){change(()=>s.rows=blindRows);m.close();scrollTo(0,0);return}pop('Choose a position',tile(queue[0])+'<div class=options>'+blindRows.map((t,i)=>'<button '+(t.ids.length?'disabled':'')+' onclick="blindRows['+i+'].ids.push(queue.shift());blindStep()">'+t.name+' '+(t.ids.length?esc(item(t.ids[0]).name):'')+'</button>').join('')+'</div>')}
function stats(){let ids=list(),top=s.rows.slice().sort((a,b)=>b.ids.length-a.ids.length)[0],series={};for(let id of ids){let t=item(id).title;series[t]=(series[t]||0)+1}let winner=Object.keys(series).sort((a,b)=>series[b]-series[a])[0];pop('Ranking stats',ids.length+' ranked · '+Math.round(ids.length*100/(Object.keys(library).length+Object.keys(s.custom).length))+'% of full library<p>Largest tier · '+esc(top.name)+' ('+top.ids.length+')</p><p>First tier · '+Math.round(100*s.rows[0].ids.length/(ids.length||1))+'%</p>'+Object.keys(series).length+' titles / sources<p>Most represented · '+esc(winner||'—')+'</p>')}
function download(blob,ext){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='OkiVerse-'+s.title+'.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function exportsMenu(){pop('Save & share','<p><label><input id=hide type=checkbox checked> Hide empty tiers</label>　<label><input id=include type=checkbox> Include unranked pool</label></p><button class=cta onclick="png(1)">PNG</button> <button onclick="png(2)">High-res PNG</button><p id=out></p><button onclick="download(new Blob([JSON.stringify(s)]),\'json\')">Editable backup</button> <label class=file>Import<input type=file accept=".json" onchange="restore(this.files[0])"></label><p>Backups include your uploads. Images credit OkiVerse · Okiana’s Oddities.</p>')}
async function restore(f){try{let x=JSON.parse(await f.text()),valid=a=>/^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(a)
 if(!Array.isArray(x.rows)||!x.rows.length||!/^#[0-9a-f]{6}$/i.test(x.bg)||x.wall&&!valid(x.wall)||!Number.isInteger(x.cat)||!cats[x.cat]||!Number.isInteger(x.size)||x.size<50||x.size>130)throw Error()
 for(let [k,a] of Object.entries(x.custom))if(!/^u[\da-f-]+$/.test(k)||!Array.isArray(a.imgs)||!a.imgs.length||!a.imgs.every(valid)||!Array.isArray(a.tags))throw Error()
 for(let t of x.rows)if(!Array.isArray(t.ids)||!/^#[0-9a-f]{6}$/i.test(t.color)||!t.ids.every(id=>typeof id==='string'&&(Object.hasOwn(library,id)||(/^u[0-9a-f-]+$/.test(id)&&Object.hasOwn(x.custom,id)))))throw Error()
 if(!x.art||!Object.values(x.art).every(Number.isInteger))throw Error()
 if(confirm('Replace this slot with the imported list?')){change(()=>s=x);m.close()}
 }catch{alert('Choose a valid OkiVerse backup.')}}
async function png(scale){let out=$('out');out.textContent='Drawing your list…'
 try{
 let r=s.rows.filter(t=>!$('hide').checked||t.ids.length);if($('include').checked)r.push({name:'Unranked',color:'#cccccc',ids:poolIds(true)})
 if(!r.length)r=s.rows
 let c=document.createElement('canvas'),g=c.getContext('2d'),w=s.size+12,h=Math.round(s.size*(s.shape?1.32:1)),cols=Math.max(9,Math.floor(1350/w)),W=cols*w+180
 function wrap(str,max,size){g.font='600 '+size+'px sans-serif';let lines=[''];for(let ch of String(str)){if(g.measureText(lines.at(-1)+ch).width>max)lines.push('');lines[lines.length-1]+=ch}return lines}
 let head=[...wrap(s.title,W-60,32),...wrap([s.user,s.desc].filter(Boolean).join(' · '),W-60,20)],y=head.length*38+25
 let heights=r.map(t=>{let lines=Math.max(2,...t.ids.map(i=>wrap(item(i).name,w-6,12).length)),stride=h+lines*15+12;return [Math.max(84,wrap(t.name,150,18).length*23+18,Math.ceil(t.ids.length/cols)*stride),stride]})
 let H=y+heights.reduce((n,a)=>n+a[0],0)+54;scale=Math.min(scale,16000/H,Math.sqrt(45000000/(H*W)));c.width=Math.ceil(W*scale);c.height=Math.ceil(H*scale);g.scale(scale,scale)
 function rect(color,x,y,w,h){g.fillStyle=color;g.fillRect(x,y,w,h)}
 function text(lines,x,y,size,color='#fff',step=15){g.fillStyle=color;g.font='600 '+size+'px sans-serif';g.textAlign='center';lines.forEach((l,j)=>g.fillText(l,x,y+j*step))}
 rect(s.bg,0,0,W,H);if(s.wall){g.drawImage(await image(s.wall),0,0,W,H);rect('#10101877',0,0,W,H)}
 text(head,W/2,38,head.length===2?32:20,'white',38)
 for(let [i,t] of r.entries()){let [height,stride]=heights[i];rect('#121117cb',0,y,W,height-3);rect(t.color,0,y,166,height-3);let lines=wrap(t.name,150,18);text(lines,83,y+height/2-lines.length*11+16,18,ink(t.color),22)
 for(let [j,id] of t.ids.entries()){let x=173+j%cols*w,z=y+5+Math.floor(j/cols)*stride,src=[img(id)].flat(),width=(w-4)/src.length
 for(let [k,u] of src.entries()){let a=await image(u),f=Math.max(width/a.width,h/a.height);g.drawImage(a,(a.width-width/f)/2,(a.height-h/f)/2,width/f,h/f,x+k*width,z,width,h)}
 text(wrap(item(id).name,w-6,12),x+w/2-2,z+h+14,12)}
 y+=height}
 text(['OkiVerse · Okiana’s Oddities'],W/2,y+33,18);c.toBlob(b=>{if(b){download(b,'png');out.textContent='Image ready'}else out.textContent='Try a smaller card size.'})
 }catch(e){out.textContent='Export failed. Try a smaller size.';console.error(e)}}
render();init()

function pin(){let on=$('library').classList.toggle('pinned');$('pin').textContent=on?'Unpin':'Pin library';if(on)$('board').scrollIntoView()}
