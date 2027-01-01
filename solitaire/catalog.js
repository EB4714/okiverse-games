const library={},decks={},data=x=>'data:image/webp;base64,'+x,normalize=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'')
function add(k,n,t,p){library[k]={n,t,p:data(p)}}
labels.forEach(([n,t],i)=>add('t'+i,n,t||'Manhwa cover',pics[i]))
for(let [i,[n,t]] of Object.entries(people))add('p'+i,n,t,portraits[i])
okiFaces.forEach(([n,t,p],i)=>add('a'+i,n,t,p))
const all=Object.keys(library),characters=all.filter(i=>i.startsWith('p')),covers=all.slice(0,286)
decks['Mixed characters']=characters
decks['Manhwa covers']=covers
decks['Couples · paired ranks']=seq(48).map(i=>'a'+i)
decks['Four series · one per suit']=[...seq(24)].flatMap(i=>['a'+(2*i),'a'+(2*i+1),'a'+(2*i),'a'+(2*i+1)])
for(let tag of ['Green flags','Red flags','Tops','Bottoms','Alphas','Omegas'])decks[tag]=characters.filter(k=>people[k.slice(1)][3].includes(tag))
decks['By suit · green, red, tops, bottoms']=['Green flags','Red flags','Tops','Bottoms'].flatMap(k=>decks[k].slice(0,4))
decks['Omegaverse']=[...decks.Alphas,...decks.Omegas]
for(let [tag,re] of Object.entries({
'Guideverse':/guiding hazard|s-class guide|his perfect guide|special guidance|guiding light|codename. ghost/i,
'Beastverse':/paws & claws|dog and bird|papa wolf|king of wolves|fox.s love refresher|howling under the moonlight/i,
'Fantasy':/dokkaebi|ghost|ennead|stats!|alchemist|surviving as a player|turning|dear door|siren.s song|fox.s love|keeper of the pearl/i,
'Historical':/painter of the night|ghost.s nocturne|steel under silk|pear blossoms|paper flower|whispers through the willows|heart of the lotus|flower under the lantern|pale bones|ennead|han yuan|king.s maker/i,
'Modern romance':/jinx|semantic error|shutline|sunny days|payback|cherry blossoms|bj alex|sketch|pizza delivery|new recruit|lost in the cloud|love for sale|punch drunk|wet sand|checkmate|no love zone|flashlight|our sunny|convenience store|flip turn|mad dog|nerd project|full volume|limited run|one-room ta|love so pure|my suha|between the lines/i,
'Mafia & crime':/roses and champagne|shutline|convenience store|wet sand|mad dog|under the greenlight|legs that won/i,
'Black flags':/killing stalking|codename.? anastasia|roses and champagne|passion|painter of the night/i,
'Fan favourites':/jinx|semantic error|painter of the night|cherry blossoms|sunny days|bj alex|pearl boy|lost in the cloud|sign$|shutline/i,
'Completed picks':/painter of the night|pearl boy|cherry blossoms after winter|bj alex|^sign$|the new recruit|the dangerous convenience store|lost in the cloud|checkmate|love is an illusion/i
})){
 let set=[...covers,...characters].filter(k=>re.test(library[k].t==='Manhwa cover'?library[k].n:library[k].t))
 if(tag==='Black flags')set=['p77','p6','p5','p9','p3']
 decks[tag]=set
}
decks['Mixed artwork']=all
function arrangement(k,seed){
 let r=rng(seed),pool=decks[k]||characters
 if(k==='My deck')return [...db.custom]
 if(k.startsWith('Four series'))return mix(seq(24),r).slice(0,4).flatMap(i=>pool.slice(4*i,4*i+4))
 if(k.startsWith('Couples'))return mix(seq(24),r).slice(0,8).flatMap(i=>pool.slice(i*2,i*2+2))
 if(k.startsWith('By suit'))return pool
 let a=mix(pool,r);return seq(16).map(i=>a[i%a.length])
}
