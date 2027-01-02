// Realms, affinity, motif, ink, light, cover shelf
const realms=[
['Velvet Court','Desire','♢','#330f24','#ff98ad',93,31,256,159,30],
['Briarwood','Loyalty','♧','#092f29','#93e6b1',207,172,22,269,90],
['Sun Temple','Conviction','☀','#39200f','#ffce77',49,214,182,208,205],
['Lantern Market','Mischief','❀','#40142c','#ffad85',269,49,148,257,239],
['Glass Sea','Empathy','≋','#062c40','#75e2ef',128,205,20,138,214],
['Veil Station','Memory','☾','#241739','#cbb5ff',30,168,192,240,282],
['Star Archive','Curiosity','✧','#101d46','#96bdff',182,236,50,199,257],
['Ash Gate','Defiance','✴','#380f16','#ff9468',256,208,282,163,93]]
// Name, gift, cost, story hook
const beings=`Vampire|Hear a pulse through a ballroom wall|You need an invitation even to your own wedding.|You bought his favourite café to keep it open. He still thinks you work there.
Incubus|Visit a willing dreamer|An honest compliment wakes you both.|He asks for your number in a dream. You spend breakfast trying to remember his area code.
Siren|Make a crowd speak its heart|Your own voice cracks when you lie.|He turns up at every gig wearing earplugs. Apparently he comes for the smile.
Succubus|Taste unspoken attraction|You mistake nerves for chemistry.|Your first blind date has been flirting with the waiter. The waiter is your reflection.
Basilisk|Freeze time with eye contact|Mirrors can catch you in the spell.|He paints you from memory. For once you get to look him in the eye.
Werewolf|Track a friend through a blizzard|Crowded trains smell like everybody’s lunch.|You keep finding a spare coat on the trail after a full moon. Today there's a phone number in the pocket.
Guardian Spirit|Turn a door into a sanctuary|You feel every knock like a heartbeat.|The tenant leaves you a bowl of rice. A month later he sets the table for two.
Mountain Spirit|Move a footpath overnight|You lose your way in cities.|A courier keeps climbing your mountain with a single peach. You finally ask who sent the first one.
Familiar|Borrow your companion’s senses|Their hangovers are yours too.|The apprentice you chose has terrible eyesight. Your first quest is a trip to the optician.
Haetae|Smell deceit like woodsmoke|Even surprise parties set you sneezing.|A palace guard keeps lying about his patrol route. You catch him bringing flowers to your statue.
Dragon|Lock a promise inside a jewel|You keep every promise, even the stupid ones.|Three hundred years ago you promised him a rematch. His new incarnation is a pool shark.
Angel|Mend a broken oath|Each repair costs a feather.|A tailor opens a cushion shop beneath your balcony. You recognise the stuffing.
Deity|Answer one prayer at sunrise|You cannot grant your own.|His prayer is always for you to get a day off. You finally take him up on it.
Celestial Beast|Carry a city above a flood|You need a century of sleep afterwards.|The lighthouse keeper has written you a letter for every year you slept.
Qilin|Make a hidden injustice visible|You cannot walk past an unfair fight.|The prince keeps losing public debates to you. He’s started reserving a seat beside him.
Nine-Tailed Fox|Wear nine convincing identities|All nine blush the same way.|He invites every one of your aliases to the same birthday dinner.
Dokkaebi|Conjure prizes from a wooden club|You have to honour any bet you lose.|You lose a wrestling match and owe a florist a year of early morning deliveries.
Fairy|Swap the luck of two strangers|You sneeze glitter when caught.|You accidentally give a baker three marriage proposals and yourself a very good sourdough starter.
Shapeshifter|Copy any silhouette|Your shadow keeps its original shape.|He recognises you in a crowd of a thousand. Apparently you always stand on one leg.
Tanuki|Turn leaves into convincing treasures|A little rain ruins the illusion.|The man at the corner shop has saved all the leaves you paid him with. He made a scrapbook.
Merfolk|Read currents like handwriting|Dry land steals your sense of direction.|A cartographer redraws the coast every time you tell him about a reef.
Water Spirit|Read memories held in rain|You absorb other people’s moods.|You follow one happy memory upstream to a man washing dishes at midnight.
Selkie|Cross an ocean in a single night|Leaving your sealskin behind strands you.|He returns your skin without asking for anything. You swim back the next morning anyway.
Naga|Guard a spring against poison|A drought drains your strength.|The village doctor has been leaving you terrible poetry with the clean water samples.
Moon Rabbit|Brew a remedy from moonlight|It only works if you share it.|A night nurse trades you vending machine coffee for a cure for homesickness.
Grim Reaper|See the last train a soul must catch|You cannot change the timetable.|The stationmaster keeps delaying your train by exactly the length of a coffee break.
Ghost|Step into old photographs|You fade when nobody remembers you.|Someone keeps adding you to the family photos. You’ve never met him.
Dream Eater|Swallow a nightmare whole|The last dream lingers until lunch.|A regular client starts dreaming about very boring grocery runs so you can rest.
Shadow Creature|Slip between pools of darkness|Noon leaves you almost nowhere to hide.|He carries a parasol on sunny days. He says it’s for his skin.
Banshee|Hear a goodbye before it happens|You grieve things that have yet to end.|You hear a farewell at his door. He’s leaving his terrible job to open a bakery with you.
Warlock|Write spells into the margins of books|A typo can change the weather.|Your library rival corrects a comma and stops a six-week downpour.
Elf|Read a century in a tree ring|You underestimate how fast human lives move.|His initials appear beside yours in a tree you planted yesterday. Or so it feels.
Eldritch Entity|Fold a city into a pocket|Human small talk still defeats you.|The astronomer who discovered you wants to meet for drinks. You bring an entire lake.
Oracle|See three possible futures|You never know which one is yours.|In every future you miss the same bus and meet the same man. Today you walk.
Imugi|Summon a storm with a question|You must wait a thousand years to ascend.|On the eve of your ascent a fisherman asks whether you'd like to stay for breakfast.
Fallen Angel|Break a divine command|Each use erases a piece of heaven.|You forget the gates, then the hymns. You still remember the man you fell for.
Demon|Find the loophole in any pact|A freely given gift leaves you powerless.|Your sworn opponent sends you soup when you’re sick. There goes the entire siege.
Phoenix|Rise from your own ashes|You start each life with empty pockets.|Your ex has been keeping a box of your things. It takes two vans to bring it over.
Cursed Human|Turn bad luck into borrowed strength|The bill comes due at midnight.|Your upstairs neighbour gets a ladder and climbs through the window every time the door vanishes.
Chimera|Combine three borrowed powers|Your instincts rarely agree.|One head asks him out, one cancels, and the third is already at the restaurant.`.split('\n').map(s=>s.split('|'))
const readings=[
'You pick up on chemistry early. The risk is getting attached to the version of someone you met at 2 a.m. Try a Tuesday lunch before declaring him your soulmate.',
'You know who needs a lift home and whose fridge is empty. People lean on you because you show up. Let someone else carry the bags sometimes.',
'You like knowing where you stand. You’ll say the uncomfortable thing first if it saves everyone a week of guessing. Leave a little room for someone to surprise you.',
'You test the temperature with a joke. It makes you easy to approach and very hard to read when you actually care. Let one sincere sentence survive the punchline.',
'You notice the shift from a paragraph to a single “sure”. You’re good at giving people space to talk. Be careful about filling that silence with your own worst guess.',
'You keep tiny details long after other people forget them. A ticket stub can bring back a whole summer. Sometimes you give an old ending too much say in a new beginning.',
'You follow loose threads until the whole plot makes sense. You ask wonderful questions on a date. Remember to answer a few of them yourself.',
'You can live with a bad decision if it was yours to make. You’ll walk away from a sure thing to keep that freedom. A little help can still come without strings.']
const tells=`You wait for a clear invitation, then remember exactly how they take their coffee for the next hundred years.
You’re fearless in a flirty text thread. Face to face, a little tenderness undoes you.
You can get a stranger to tell you their life story before the drinks arrive. Who gets to hear yours?
You read a room fast enough to become anyone’s type. Your best dates are the ones where you forget to perform.
You make the first move with a look. Unfortunately, you also end arguments that way.
You get protective enough to walk someone home and pretend it was on your way. It was forty minutes uphill.
You’re the one people list as their emergency contact. You’d quite like a call on an ordinary Wednesday too.
You take ages to let somebody into your routine. Once they’re in, the quiet feels wrong without them.
You learn somebody’s habits by accident and start doing them yourself. Yes, even the ridiculous little wave at the bus.
You can forgive a mistake in minutes. A cover-up? That’ll be several business years.
You’re generous with people you trust and weirdly sentimental about the first cheap thing they gave you.
You mediate everyone else’s fights so well they forget you’re allowed to be angry too.
You’re very good at making decisions. Your perfect partner can occasionally get you to hand over the menu.
Your instinct is to take the worst shift yourself. You secretly melt when someone swaps without being asked.
You’d risk a perfectly nice evening to stick up for someone being talked over. That’s usually when your crush notices you.
You have a slightly different personality for every group chat. Heaven help you if they ever merge.
You’ll turn a walk to the shops into a competition and lose on purpose if the prize is dinner together.
You give the kind of presents that make people ask how long you’ve been planning this. Usually since breakfast.
You can fit in anywhere. The right person spots the exact minute you’d rather go home.
Your favourite way to cheer someone up involves props, an accomplice and a very small chance of getting banned.
You love finding out how other people live. Show you the neighbourhood grocery shop before the tourist attractions.
You can walk into a room after an argument and feel it in your teeth. You’re allowed to walk straight back out.
You want a home you can leave and come back to freely. Someone who trusts you with distance gets your full attention.
You guard other people’s secrets so well that two friends can spend months telling you about their mutual crush.
You feed people when the words won’t come. A packed lunch is often your first draft of an apology.
You’re steady in a crisis and a complete mess three days later when somebody asks how you’re doing.
You have a soft spot for unfinished conversations. It’s why you still have that draft in your notes app.
You’ll stay up talking somebody through a bad night. You rarely mention what was keeping you up in the first place.
You prefer being close enough to hear everything and far enough away to slip out unnoticed.
You start missing people while they’re still packing. Sometimes that means you waste the last afternoon together.
You’ll spend six hours solving a problem that could have taken ten minutes. Now you know how it works, though.
You believe in a slow burn. Your love interest may need confirmation that the stove is on.
You ask a genuinely excellent question at precisely the wrong point in a dinner conversation.
You rehearse every possible outcome and still blush when the answer is yes.
You’re willing to spend years getting good at something. It takes a lot to convince you that you’re ready.
You’ve walked away from people you admired because they asked you to compromise one thing too many.
You read the fine print, especially when someone calls a favour small. You’re surprisingly easy to win over with plain honesty.
You know how to start over. Staying long enough to let someone help you rebuild is the harder trick.
You’re at your funniest when everything goes sideways. People sometimes miss the bit where you could use a hand.
You want the stable job, the midnight train and the person waving from the platform. You might actually pull it off.`.split('\n')
