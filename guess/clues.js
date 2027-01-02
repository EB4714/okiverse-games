const hair=[
'dbdd-ll--l','d-dddld-dd','rdddlddrdl','ddlrdbdddd','rbbldrdrdd','ddddldldld','lddbdddddd','blddbddrdl','ldddddldrl','lddrddlrdd','lbdddldddd','bldddblddd','dddddrdddb','ddb'
].join('')
const roster=cast.map(([id,name,series],i)=>({id,name,series,i,h:hair[i]})).filter(c=>c.h!='-')
const visual=[
 ['Is he wearing glasses?',[16,20,28,50,52,73,78,115,122,123]],
 ['Is he wearing a hat, hood or headband?',[2,3,6,21,54,57,63,65,94,114,118]],
 ['Are both eyes drawn shut?',[18,22,27,39,43,53,54,57,62,63,66,68,80,97,107,127]],
 ['Can you see a hand near his face?',[2,3,10,14,15,37,50,53,54,73,76,79,90,104,110,131]],
 ['Is he smiling in this picture?',[2,5,13,20,22,23,27,30,32,33,37,45,46,47,48,53,54,55,59,62,63,66,68,69,85,88,89,93,99,102,104,105,107,114,119,124,125,127]],
 ['Is he wearing a visible tie?',[29,30,71,80]],
 ['Is there a speech bubble, text or cartoon symbol near him?',[49,54,66,68,84,93,99,127,128]]
]
const files=[
 [['Lost property','Did he leave an umbrella?','Did he lose a phone?','Did he forget a book?','Did he drop a key?'],['Meeting spot','Was he at the library?','Was he at a café?','Was he at the station?','Was he in the park?']],
 [['After hours','Did he text his ex?','Did he sneak out of a date?','Did he book a love hotel?','Did he get caught flirting at work?'],['Evidence','Did he leave a hotel key?','Did he leave a love bite?','Did he leave a lipstick stain?','Did he leave a drunk voicemail?']],
 [['Scandal','Did he marry for tax reasons?','Did he fake amnesia to skip brunch?','Did he hire a PI to find his situationship?','Did he invite both exes to the wedding?'],['Exhibit A','Did the group chat leak?','Was there a billboard apology?','Did his mum bring receipts?','Was the divorce live-streamed?']]
]
function bank(ids,tone,records){
 let q=[]
 function add(group,text,fn){let yes=ids.filter(i=>fn(cast[i][1],cast[i][2],i));if(yes.length&&yes.length<ids.length)q.push({group,text,yes})}
 for(let [key,word] of Object.entries({d:'dark',b:'brown',l:'pale, blond or silver',r:'red, pink or orange'}))add('Portrait','Is his hair '+word+' in the picture?',(_,s,i)=>hair[i]==key)
 for(let [question,set] of visual)add('Portrait',question,(_,s,i)=>set.includes(i))
 files[tone].forEach(([title,...items],j)=>items.forEach((t,k)=>add('Fictional case',t,(_,s,i)=>records[i][j]==k)))
 add('Name','Does his name start with A–M?',n=>n[0].toUpperCase()<='M')
 add('Name','Is his name a single word?',n=>!n.includes(' '))
 add('Name','Is his name hyphenated?',n=>n.includes('-'))
 add('Name','Does his name have ten or more letters?',n=>n.replace(/[^a-z]/gi,'').length>=10)
 add('Series','Does the title have three or more words?',(_,s)=>s.split(' ').length>=3)
 for(let c of 'aeiouynshjkwrlmdgtbpzfcvxq'){
 add('Name','Does his name contain “'+c.toUpperCase()+'”?',n=>n.toLowerCase().includes(c))
 add('Series','Does the title contain “'+c.toUpperCase()+'”?',(_,s)=>s.toLowerCase().includes(c))
 }
 for(let s of new Set(ids.map(i=>cast[i][2])))add('Series','Is he from '+s+'?',(_,title)=>s==title)
 for(let c of new Set(ids.map(i=>cast[i][1][0])))add('Name','Does his name begin with '+c+'?',n=>n[0]==c)
 for(let len of new Set(ids.map(i=>cast[i][1].length)))add("Name","Is the displayed name "+len+" characters long including spaces?",n=>n.length==len)
 return q
}
function choices(q,p){
 return q.map((v,i)=>{let a=p.left.filter(k=>v.yes.includes(k)).length;return {i,a,b:p.left.length-a,...v}}).filter(x=>x.a&&x.b).sort((a,b)=>Math.abs(a.a-a.b)-Math.abs(b.a-b.b))
}
