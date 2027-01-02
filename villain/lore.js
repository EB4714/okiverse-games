const rows=s=>s.trim().split('\n').map(x=>x.split('|'))
const houses=rows(`
Romance|being chosen|someone else getting your seat at the table|You know when a smile is forced.|You keep score on favours nobody asked for.|ff9eac|♡
Power|control|needing a favour you can’t repay|When everyone panics, you make a plan.|You decide what’s best for people before they get a vote.|f7cb77|♛
Intrigue|knowing the truth first|being the last person in on the joke|You spot the gap between two accounts.|Every conversation turns into an interview.|a6dfea|♠
The uncanny|freedom from the rules|being wanted only for what you can do|You’ll break a bad rule even when it benefits you.|You assume the cost of a miracle will land on someone else.|ceb2ff|☾
Tragedy|a second chance|hurting somebody the way you were hurt|You remember who got left behind.|You make sacrifices in secret and resent people for failing to notice.|91debf|♢
Chaos|a good story|being forgettable|You can get a whole room laughing again.|You’ll trade a month of peace for a perfect punchline.|ffb68a|✦`)
const roles=rows(`
Obsessive Ex|The Spare Key|Your ex changed the locks. You were more upset that the locksmith knew his new boyfriend’s name.|You find an excuse to return one tiny possession every Friday.|He owns six identical umbrellas. My mistake.|closure
Jealous Childhood Friend|First Snow|You spent fifteen winters sharing one scarf. This year he bought a second one.|You bring out the childhood photos just as the date gets comfortable.|Did he tell you where that scar came from?|nostalgia
Rejected Second Male Lead|Last Train|You held the umbrella for an entire season. He kissed the man who drove past.|You pick the worst possible moment to finally be honest.|I know. I was there for all thirty chapters.|patience
Homewrecker|Plus One|You were invited to help pick an anniversary gift. Somewhere between the watch and the wrapping paper you got ideas.|You book a table for two and let him explain the reservation.|He said you hated oysters.|audacity
Possessive Fiancé|White Gold|Both families agreed on the wedding date before anyone asked either groom.|You announce a date change to smoke out the objector.|Which part of our wedding surprised you?|certainty
Delusional Admirer|Blue Tick|He put a heart under your post. The fact that he runs the bakery’s account feels irrelevant.|You turn an ordinary thank-you into proof of a secret romance.|He gave me the bigger croissant.|imagination
Serial Heartbreaker|Sunday Only|Your first love ghosted you. You decided nobody would get the chance twice.|You leave while the coffee is still warm.|I said I was free tonight.|escape
Manipulative Lover|Velvet Thread|The first time you cried he cancelled a flight. You remember the exact price of that ticket.|You offer a choice that makes saying no feel cruel.|Go on. I can eat alone.|leverage
Ruthless CEO|Hostile Tender|Your first boss took your work and sent you a fruit basket. Now you own his building.|You buy the company that just tried to poach your favourite employee.|Keep the fruit.|efficiency
Mafia Boss|The Undertaker|You took over a family debt and found half the city on the other side of the ledger.|You forgive a debt in front of witnesses who know exactly what that means.|Pay me back when I call.|loyalty
Corrupt Chairman|Casting Vote|Your mentor taught you to count votes before asking questions. His was the first seat you took.|You slip a very personal condition into a very boring budget.|Page eighty-six. You signed it.|influence
Tyrannical Emperor|Red Seal|Your coronation banquet ended with three empty chairs. You still sit facing the door.|You grant a public pardon that makes every ally look guilty.|You may stand when I finish eating.|obedience
Disinherited Heir|The Codicil|Your family took your name off the gate before the funeral guests had even left.|You arrive at the reading of the will with an older copy.|Grandfather had beautiful handwriting.|birthright
Political Mastermind|The Whip|The first speech you wrote won someone else a promotion. You’ve picked the speakers ever since.|You let two enemies think the same compromise was their idea.|Of course you thought of it first.|diplomacy
Celebrity With a God Complex|Flashbulb|One candid photo paid your rent for a year. Now you know where every camera is.|You make a public apology so good the injured party loses sponsors.|Which lens am I crying into?|attention
Controlling Family Patriarch|Head of House|You held everyone together through bankruptcy. Years later, you still approve every purchase.|You invite the boyfriend to dinner with a seating chart and a background file.|I’m delighted you could join our little audit.|tradition
Wolf in Sheep’s Clothing|The Volunteer|Nobody searched the coat pockets of the person who organised the charity drive.|You offer to tidy up and walk away with the only copy.|Oh, let me carry that.|camouflage
Master Manipulator|Stage Left|A school election taught you how cheaply pride can be bought.|You give each side one true fact and wait for the wrong conclusion.|I only introduced them.|timing
Professional Gaslighter|Second Draft|Someone once corrected your own account of a fight. You learnt a terrible lesson from how well it worked.|You insist the disagreement was about something smaller.|We were talking about the curtains.|denial
Charming Psychopath|Table Manners|You learnt to read a dinner table before you learnt why people cry at weddings.|You win over the one witness who came prepared to hate you.|I saved you the corner slice.|charm
Blackmailer|Carbon Copy|You received a confession intended for someone else. Then came the first offer to buy it back.|You leave a sealed envelope beside the dessert menu.|You can keep the original.|insurance
Double Agent|Two Phones|Both sides hired you on the same Tuesday. You negotiated Wednesdays off.|You warn your target just early enough to keep both jobs.|Sorry, wrong phone.|adaptability
Revenge Strategist|Compound Interest|He forgot the joke he made at your expense. You kept the dated programme.|You arrange for him to present the award you won.|I wrote a little thank-you.|precision
Friendly Neighbour With Concerning Hobbies|Unit 404|You returned a parcel and discovered two residents with the same name and incompatible alibis.|You turn a building meeting into a cross-examination over biscuits.|Funny. Your lights were on.|curiosity
Fallen Angel|Burnt Halo|You broke one rule to save a stranger. Heaven sent an itemised bill.|You spend your last miracle on the one person you were told to abandon.|They can take the wings.|defiance
Ancient Vampire|Vintage|You’ve outlived eight great loves. The ninth just asked if you remember dial-up.|You bring a century-old love letter to settle a modern argument.|I knew your type in 1890.|memory
Rogue Esper|Aftershock|You saved a district and got fined for damaging the pavement.|You walk out of a compulsory mission briefing with the rescue team behind you.|Send me the invoice.|independence
Corrupted Guide|Static|They kept calling your bond a gift while booking your weekends without asking.|You refuse the assigned pairing on live television.|You can’t schedule chemistry.|autonomy
Tyrannical Alpha|Ironwood|You inherited a pack in a crisis and got used to nobody questioning your calls.|You call a council meeting to settle a very private grudge.|It concerns the whole pack now.|authority
Scheming Omega|Orange Blossom|Everyone discussed your future as though you weren’t holding the pen.|You rewrite the engagement terms before either family reads them.|You wanted my signature. There it is.|ingenuity
Cursed Sorcerer|Fine Print|The spell that saved your lover erased your name from his memory.|You exploit a loophole in a curse that never mentioned nicknames.|Call me anything else.|obsession
Beast King|White Fang|The border treaty drew a line through your childhood home.|You bring the entire pack to a supposedly private negotiation.|They’re family.|protection
Misunderstood Antagonist|Bad Translation|The only surviving copy of your confession is missing the word “don’t”.|You interrupt the trial with the original recording.|Please play the first three seconds.|context
Betrayed Best Friend|Emergency Contact|He borrowed your jacket for a date with the person you’d just confessed you liked.|You hand back his keys in front of the whole group.|You can call him next time.|honesty
Reluctant Villain|The Substitute|Your sibling made a deal they couldn’t honour. You took their place.|You accept the blame and quietly buy everyone a little time.|Just get him home.|duty
Fallen Hero|Broken Medal|They gave you a medal instead of helping the people you rescued.|You melt it down in front of the committee.|At least the gold is real.|justice
Villain Who Was Right|Exhibit A|You warned them about the bridge. At least the minutes survived the flood.|You read your rejected proposal back to the emergency council.|Should I skip to the part about boats?|foresight
Villain Who Fell for the Protagonist|Friendly Fire|You were supposed to collect damaging information. Your notes now include his coffee order.|You sabotage your own ambush to get him home safely.|He looked tired.|tenderness
Scapegoat|The Alibi|Your name was the only one left on the project when the money disappeared.|You ask each accomplice to tell the story separately.|Take your time. I’m recording.|survival
Villain With a Redemption Arc|Clean Slate|The person you ruined turned up to help you move house.|You return the thing you stole, with interest and no audience.|I owe you more than an apology.|remorse
Professional Hater|One Star|A smug couple took the last window seat on your birthday. You made it a vocation.|You write an impeccably sourced rebuttal to a proposal video.|The sunset was doing a lot of work.|criticism
Petty Office Rival|Reply All|Someone put your packed lunch in the bin and called it a fridge reset.|You book the good meeting room for one person.|It’s a strategy session.|spite
Gossip Account Administrator|Anonymous Fox|Your first anonymous post was meant for eight friends. The mayor follows you now.|You post a poll that makes both suspects confess.|Voting closes at midnight.|gossip
Accidental Villain|Wrong Chat|You sent a voice note to the wedding party instead of your sister.|You try to explain and accidentally reveal a second affair.|Wait, which part didn’t you know?|bad luck
Financially Motivated Villain|Cash Only|His mother offered you money to leave him alone. You hadn’t met him yet.|You ask whether the separation fee renews annually.|Does that include tax?|profit
Villain Who Forgot the Plot|Page Missing|You woke up inside a novel you last read on a bus in 2019.|You befriend the wrong twin and topple a dynasty.|I thought he was the gardener.|improvisation
Incompetent Mastermind|Plan C|Your first secret society meeting was listed on a public calendar.|You accidentally send the hostage a feedback survey.|I can see why you’d give us a two.|enthusiasm
Author’s Favourite Problem|Editor’s Note|You had two lines in the draft. Now the leads are sharing your side story.|You come back from a very public funeral with new hair.|Did you miss me or the coat?|spectacle`)
const worlds=rows(`
Modern romance|Wedding planner|The Guest List|a rehearsal dinner|4 13 27 99 165
Office romance|Executive assistant|After Office Hours|a team dinner|37 226 35 96 243
University|Student council chair|Extra Credit|a campus festival|60 7 76 216 281
Mafia|Fixer|Cash on Delivery|a riverside warehouse|26 38 136 277 234
Entertainment|Talent agent|After the Flash|a closed set|29 92 39 139 3
Sports|Team owner|Extra Time|a championship final|80 151 40 248 276
Historical Korea|Court painter|Ink in Winter|a moonlit pavilion|11 227 72 23 233
Royal palace|Royal adviser|The Empty Throne|a coronation|249 71 72 254 100
Historical fantasy|Ducal heir|A Rose for the Duke|a masked ball|71 49 249 185 214
Omegaverse|Matchmaker|Trace of You|a matching ceremony|138 237 166 212 69
Guideverse|Field director|Out of Range|a compatibility screening|19 32 84 97 247
Beastverse|Pack envoy|Teeth at Dawn|a border crossing|6 172 207 232 25
Vampire|Night curator|Last Light|a midnight auction|93 31 229 256 30
Supernatural|Medium|Knock Twice|a shuttered shrine|269 231 219 232 174
High fantasy|Court mage|The Seventh Oath|a dragon trial|49 230 214 259 182
Isekai|Stand-in heir|I Skipped My Own Chapter|a second awakening|9 46 54 223 129
Psychological thriller|Private investigator|Room Without Windows|an empty theatre|5 246 28 145 133
Crime & mystery|Defence lawyer|No Further Questions|a courthouse café|0 67 26 89 59
Post-apocalyptic|Supply chief|The Last Broadcast|a ration queue|207 169 46 59 28
Chaebol drama|Acting director|Terms of Inheritance|a shareholders’ dinner|15 39 243 92 35`)
const ends=rows(`
Redemption|You hand over the evidence that clears his name and implicates you. He visits on Sundays. One day he forgets to be angry.
Imprisonment|The sentence is shorter than the trial. By visiting day you’ve started a book club with the witness who put you away.
Exile|You leave with one case and no forwarding address. Six months later a postcard arrives in his handwriting.
Tragic death|You get him out in time. Years later he still orders two bowls at your favourite place.
Revenge|He reads the verdict twice. You thought you’d want to watch him cry. Instead you go home and sleep for twelve hours.
Main character|The camera follows you out of the room. For the next sixty chapters the original leads only appear in your group chat.
Stealing the male lead|He turns down the grand confession and finds you at the bus stop. Neither of you knows what to do once the bus arrives.
Second lead romance|You spend so long comparing rejection stories that the waiter assumes it’s an anniversary. Next year it is.
Fan favourite|You’re written out on Tuesday. By Friday the publisher is taking orders for your birthday café.
Rock bottom|The money goes first. Then the friends. You recognise the last number still calling and finally pick up.
A very quiet fortune|You sell your share before the scandal breaks. When the leads meet again on holiday, you own their hotel.
Disappearance|The search ends with a coat by the river. Somewhere warm, a barista learns your new name.
Public disgrace|A voice note plays over the closing credits. Even your most loyal fan account quietly becomes a baking blog.
Pure luck|You miss the ambush because you got on the wrong bus. The official report calls it tactical brilliance.
Spin-off|A stranger asks what happened before chapter one. You pull up a chair. The credits start playing backwards.
Happily ever after|There’s no grand gesture. One morning you realise you’ve been buying his favourite cereal for seven years.
Final boss|You inherit the office of the man you hated. The first thing you do is replace his portrait with a mirror.
Therapy|At first you bring a folder proving everybody else is the problem. By session eight you leave it at home.`)
