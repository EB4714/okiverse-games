const identity=i=>({42:94,43:93,27:118,86:136}[i]??i)
const roster=Object.keys(cast).map(Number).filter(i=>cast[i][2]&&identity(i)===i).sort((a,b)=>cast[a][0].localeCompare(cast[b][0]))
const series=[...new Set(roster.map(i=>cast[i][1]))].sort()
const positions=['1','2','8','7'].flatMap(r=>[...files].map(f=>f+r))
const vacant=()=>positions.filter(x=>draft[x]==null)
const assigned=i=>positions.find(x=>identity(draft[x])===identity(i))
function countTeam(){
 $('browse').textContent='Character catalogue · '+roster.length
 $('progress').textContent=(32-vacant().length)+' of 32 pieces assigned'
}
function fill(){
 let pool=roster.filter(i=>!assigned(i))
 for(const s of vacant())draft[s]=pool.splice(Math.floor(Math.random()*pool.length),1)[0]
 preset()
}
$('browse').onclick=()=>pick(vacant()[0]||'a1')
function pick(s){
 const m=$('catalogue')
 let chosen=draft[s]??roster[0]
 function position(x){const p=g.get(x);return x.toUpperCase()+' · '+roles[p.type]+' · '+team(p.color)}
 function preview(){
 const r=cast[chosen],old=assigned(chosen)
 $('portrait').innerHTML=pic(r)
 $('who').textContent=r[0];$('work').textContent=r[1]
 $('place').textContent=old&&old!==s?(draft[s]!=null?'Swap with ':'Move from ')+old.toUpperCase():'Assign to '+s.toUpperCase()
 $('place').disabled=old===s&&draft[s]===chosen
 $('variants').replaceChildren()
 for(const i of Object.keys(cast).map(Number).filter(i=>identity(i)===identity(chosen))){
 if(![27,86,42,43,118,136,94,93].includes(i))continue
 const b=document.createElement('button');b.innerHTML=pic(cast[i]);b.setAttribute('aria-label','Portrait '+($('variants').childElementCount+1));b.setAttribute('aria-pressed',i===chosen);b.onclick=()=>{chosen=i;preview()};$('variants').append(b)
 }
 }
 function target(){
 $('destination').replaceChildren(...positions.map(x=>new Option(position(x)+' · '+(cast[draft[x]]?.[0]||'Open'),x)))
 $('destination').value=s;$('unassign').disabled=draft[s]==null
 $('total').textContent=(32-vacant().length)+'/32 assigned'
 }
 const normalize=t=>t.toLowerCase().replace(/[^a-z0-9]/g,'')
 function grid(){
 const box=$('cards'),q=normalize($('find').value),filter=$('availability').value
 box.replaceChildren()
 for(const i of roster){
 const r=cast[i],old=assigned(i)
 if(!normalize(r[0]+r[1]).includes(q)||($('series').value&&r[1]!==$('series').value)||filter==='free'&&old||filter==='used'&&!old)continue
 const b=document.createElement('button')
 b.setAttribute('aria-pressed',identity(chosen)===i)
 b.innerHTML=pic(r)+'<b></b><span></span>'+(old?'<em>'+old.toUpperCase()+'</em>':'')
 b.querySelector('b').textContent=r[0];b.querySelector('span').textContent=r[1]
 b.onclick=()=>{box.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed',false);b.setAttribute('aria-pressed',true);chosen=i;preview()}
 box.append(b)
 }
 $('results').textContent=box.childElementCount+' of '+roster.length+' characters'
 if(!box.childElementCount)box.textContent='No matches. Try a different name or reset filters.'
 }
 function refresh(){target();grid();preview()}
 function clearFilters(){$('find').value=$('series').value=$('availability').value='';grid()}
 $('series').replaceChildren(new Option('All series',''),...series.map(v=>new Option(v,v)))
 $('find').oninput=$('series').onchange=$('availability').onchange=()=>{grid();$('cards').scrollTop=0}
 $('resetFilters').onclick=clearFilters
 $('destination').onchange=()=>{s=$('destination').value;target();preview()}
 $('unassign').onclick=()=>{delete draft[s];preset();refresh()}
 $('place').onclick=()=>{
 const old=assigned(chosen),prior=draft[s]
 if(old&&old!==s){if(prior==null)delete draft[old];else draft[old]=prior}
 draft[s]=chosen
 const message=cast[chosen][0]+' → '+s.toUpperCase()
 const k=positions.indexOf(s)
 s=positions.slice(k+1).concat(positions.slice(0,k)).find(x=>draft[x]==null)||s
 preset();refresh();$('notice').textContent=message+(vacant().length?' · Next '+s.toUpperCase():' · Teams ready')
 }
 $('done').onclick=()=>m.close()
 $('notice').textContent='Choose a portrait, then assign it to a piece.'
 clearFilters();refresh();m.showModal();$('cards').scrollTop=0;$('done').focus()
}
$('theme').selectedIndex=3
preset()
const captions=[]
for(const menu of document.querySelectorAll('select')){
 const wrap=document.createElement('div'),label=document.createElement('span')
 wrap.style='min-width:0;position:relative'
 menu.before(wrap);wrap.append(menu,label)
 menu.style.setProperty('color','transparent','important')
 label.style='position:absolute;left:9px;right:24px;top:50%;transform:translateY(-50%);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none;color:ivory;font-size:14px'
 label.setAttribute('aria-hidden','true')
 const sync=()=>label.textContent=menu.selectedOptions[0]?.textContent||''
 captions.push(sync);menu.addEventListener('change',sync);new MutationObserver(sync).observe(menu,{childList:true});sync()
}
document.addEventListener('click',()=>captions.forEach(f=>f()))
