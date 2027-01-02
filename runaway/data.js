const split=s=>s.split('|'),modes=split('Endless Run|Story Campaign|Escape the Red Flag|Chase Your Husband|Green Flag Hunt|Coin Rush|Speed Demon|One Life|Boss Chase|Daily Challenge|Relay Race|Two Players|Zen Run|Random Chaos|Custom Run')
const descriptions=split('Dodge traffic and follow the gold. New district every 500 m.|20 chapters • 25 runs each. Finish the objective before the final gate.|Stay ahead for 800 m. Hits close the gap. Pick up coins to pull away.|Follow the hearts to catch your date. Collect 12 before 900 m.|Grab 15 green flags in 1 km. Red flags cost a heart.|Collect as many coins as possible in 60 seconds.|Start fast. Speed climbs every 100 m.|One hit ends the run. No shield or revive.|Survive three attack phases. Watch the warning signs.|Same 1200 m course for everyone today. Standard speed and runner.|Swap runners every 200 m. Each leg refreshes your skill.|Race the same 800 m course in turns. Higher score wins.|No damage, no pressure. Stop whenever you like.|Districts and powers change every 150 m.|Pick your lives, route length and hazards.')
const powers=split('Green Flag|Red Flag|CEO Credit Card|Iced Americano|Marriage Contract|Blocked Number|Main Character Energy|Plot Armour|Regression|S-Class Awakening|Author’s Intervention|Love Letter|Censorship Bar|Indefinite Hiatus|Author’s Favourite')
const effects=split('Absorb one hit|Smash through hazards for 6s|Double coins for 10s|Sprint safely for 4s|Recover from a knockout once|Cancel pursuit pressure and boss attacks for 8s|Pull prizes from every lane for 9s|Invincible for 7s|Rewind your position by up to 30 m|Clear the next 50 m|No new obstacles for 8s|Double points for 10s|Slip through danger for 6s|Slow the course for 7s|Shield, magnet and double points')
const bosses=split('Obsessive CEO|Jealous childhood friend|Mafia boss|Possessive alpha|Second male lead|S-Class Esper|Immortal vampire|Overworked author|Impatient reader|The dreaded truck')
const difficulties=split('Beginner|Easy|Normal|Hard|Expert|Nightmare'),views=split('Chase camera|Side scroller|Overhead')
const worlds=`Seoul at Night|181536|f76496|302744|53fff1|city|SEOUL|Taxi
University Campus|5298d4|ffe4a9|966e63|fff3c2|school|CAMPUS|Bikes
Corporate District|5571a4|ffc7a1|495875|95e5ff|city|HQ|Files
Mafia Territory|200f22|bd392c|362335|ff8158|city|CLUB|Sedan
Luxury Penthouse|503362|ebb68c|79485d|ffdb99|hall|SUITE|Sofa
Historical Palace|3c5886|fff2bb|946352|ffb253|palace|王|Chest
Cherry Blossom Park|8c92ec|ffd2cb|a56672|ffeed9|tree|SPRING|Bench
Beach Resort|37b3e9|ffeca6|b8845d|4ffff1|sea|BEACH|Cooler
Hospital|84d4d9|ffffff|6998a3|fffbde|hall|✚|Cart
Boxing Gym|2d3459|cf6544|373c55|ffce39|ring|ROUND|Weights
Fantasy Kingdom|7752b8|fdd2dd|755488|80ffed|castle|MAGIC|Crystal
Guideverse Dungeon|101132|643fbb|282155|58ffff|cave|S CLASS|Shard
Omegaverse City|4e1646|ff98ba|6c3e65|ffa6df|city|Ω|Mist
Vampire Mansion|130b27|901244|46233d|ffafaa|castle|XIII|Coffin
Subway Station|16253c|83acb0|485771|ffcf60|rail|LINE 2|Luggage
Convenience Store|235473|8dedcd|487471|ffdb47|shop|24 / 7|Crate
Rooftop Escape|34345e|fba994|604a69|fff6b8|roof|EXIT|Vent
Winter Wonderland|43689c|dff8ff|728cbd|ffffff|snow|SNOW|Sled
BL Convention|301061|ec86db|553b81|ffe74d|expo|BL ♥|Merch
Manhwa Universe|2a2049|fff5ee|644b78|fff5b2|comic|!?|Books`.split('\n').map(split).map(([name,a,b,c,d,kind,sign,item])=>({name,a:'#'+a,b:'#'+b,c:'#'+c,d:'#'+d,kind,sign,item}))
const ids=Object.keys(people).map(Number).filter(i=>portraits[i]&&![2,3,7,8,11,15,17,38,71,97,98,115].includes(i))
const talent=id=>{
 if(id===-1)return db.hero.skill
 const [,series,tags,flags]=people[id]
 return ({0:3,1:0,4:10,5:2,6:1,10:11,12:0,20:13,21:6,32:9,48:8,90:3,122:12,134:5})[id]??(flags.includes('Green flags')?0:flags.includes('Red flags')?1:flags.includes('Alphas')?7:flags.includes('Omegas')?5:/office|recruit|punch drunk/i.test(series)?2:/wolf|ghost|dear door|dokkaebi/i.test(series)?9:id%15)
}
const jokes=split('Your ex took up cardio.|The second lead has a bike. Unfair.|Your group chat has seen the screenshots.|The wedding planner is gaining on you.|Wrong gate. Right man.|The author just extended the season.|He said five minutes. That was 40 chapters ago.')
const spice=split('One bed. Two men. Zero sleep.|He said come over. You took it as a speed challenge.|You left your dignity in his penthouse.|Your safe word is now “taxi”.|Button up. His mother’s here.')
