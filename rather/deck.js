// Each row pairs an original dilemma with a separate fandom hypothetical.
// Category, choice traits, portrait IDs, choice traits. @ inserts the name.
const topics="Reader problems|Fandom nightmares|Characters|Relationships|Red flags|Green flags|Omegaverse|Guideverse|Beastverse|Historical|Fantasy|Mafia|Office|University|Tropes|Manhwa showdown|Couples|Chemistry|Impossible choices|Absolute chaos".split('|')
const decks=[
`0 pl 21 20 pl|Lose every bookmark but keep your notes|Keep the bookmarks. Lose three years of unhinged margin notes|Let @ organise your library by release date|Let @ redesign every cover. He gets final say
0 dh 1 12 dh|Get the ending today in a plain text file|Wait two years for the final volume in full colour|Read a whole volume of @’s unsent messages|Get a wordless chapter of @ making breakfast
1 pc 22 28 pc|Explain your lock screen to your dentist|Explain your username to the entire waiting room|Leave your favourite volume at @’s convenience store|Have @ read your very specific café order out loud
1 cd 118 119 cd|Post your draft review to the family chat|Accidentally tag the author in your one-star review|Go live on @’s channel with your camera on|Give @ your phone while your fan edits are playing
2 ph 78 18 ph|Have a mechanic who fixes your car for free|Have an artist who sketches you on every receipt|Trust @ to rescue your car before a date|Let @ sculpt you for his final exhibition
2 cd 0 2 cd|Take a boxing class in jeans|Sit for a portrait with a sneeze coming on|Be @’s sparring partner for one minute|Pose for @ until the light changes
3 hp 35 36 hp|Get a handwritten letter every Friday|Never have to decide what’s for dinner again|Spend a quiet rainy afternoon with @|Ride along on @’s last pizza delivery
3 hl 23 37 hl|Meet again as strangers every spring|Remember every date, even the disastrous ones|Let @ pick a surprise first date|Hear @ explain the moment he knew
4 pd 5 6 pd|Ask why he has six passports|Wait to see which name he books the hotel under|Ask @ for a receipt for the diamonds|Open the suitcase @ told you to leave alone
4 cp 19 134 cp|Accept a ride from a man with a mysterious trunk|Walk home in dress shoes for an hour|Ask @ what happened to his last driver|Take the bus instead of getting in @’s car
5 hl 13 12 hl|Date someone who remembers your coffee order|Date someone who keeps a spare charger for your mum|Take a family picnic with @|Help @ fix up the neighbourhood playground
5 ph 31 30 ph|Have someone quietly cover your shift|Find a good luck note in your lunch|Get honest career advice from @|Get a pep talk from @ before your interview
6 pc 96 95 pc|Have no sense of smell in the Omegaverse|Smell like garlic bread whenever you lie|Borrow @’s spare scent blockers|Ask @ to judge a perfume contest with you
6 hd 16 34 hd|Find your match through a familiar scent|Get matched on paper with your sworn rival|Hear a love song written by @|Have @ decide who gets the last word in Love Is an Illusion
7 pl 74 75 pl|Be a Guide with weekends off|Be the only Guide your best friend trusts|In a Guideverse AU, plan extraction routes with @|Stay on comms with @ until the whole squad is home
7 ch 32 33 ch|Teleport perfectly but arrive in slippers|Heal a bad day with a hug|Give @ a portal that only opens in your kitchen|Give @ a healing power that needs a hug
8 ch 61 62 ch|Have ears that perk up at gossip|Have a tail that wags when your crush walks in|Let @ pick your new pet’s name|Have @ train your very clingy puppy
8 pc 93 94 pc|Lint-roll your sofa twice a day|Get chased by every laser pointer in town|Share a sunny window seat with cat AU @|Take fox AU @ to a henhouse
9 dh 3 2 dh|Read the king’s secret correspondence|Receive a painted fan from a secret admirer|Hear @ defend his reputation at court|Keep the first portrait @ ever signs
9 pl 81 82 pl|Be a royal adviser with a pension|Go into exile with your favourite prince|Play a battle of wits against @|Ride into a rebellion beside @
10 hc 123 122 hc|Befriend the ghost in your new apartment|Charge him half the rent|Watch the lantern festival with @|Challenge @ to haunt your landlord
10 dl 100 101 dl|Know the prophecy and keep it secret|Break the prophecy to save a friend|See @’s future in a dream|Stand guard outside @’s tent all night
11 pd 87 54 pd|Keep the cash and change your number|Return the cash and ask how he found you|Negotiate a repayment plan with @|Ask @ who’s been following you
11 cl 5 78 cl|Crash a mob wedding for the buffet|Drive the getaway car for your best friend|Swap @’s champagne for apple juice|Help @ get his tools back before dawn
12 dh 132 133 dh|Sit next to your crush at a team dinner|Get stuck in a lift with him for ten minutes|Find out what @ really thinks of the office rumours|Get a lunch invitation from @
12 pc 31 30 pc|Take the promotion and move desks|Stay where you can see who keeps stealing yoghurt|Pitch your campaign to @|Let @ improvise your presentation
13 ph 21 20 ph|Get a brilliant lab partner who never smiles|Get a mediocre one who brings you pastries|Have @ debug your entire project|Have @ design your graduation poster
13 cl 120 121 cl|Sign up for a class just to sit near someone|Save a seat for a friend who’s always late|Let @ choose your campus club|Spend finals week sharing notes with @
14 hd 24 88 hd|Childhood friends who figure it out at 30|Rivals who confess mid-argument|Give @ a childhood promise to keep|Give @ an anonymous confession to investigate
14 cp 89 90 cp|Fake date for a family reunion|Share rent with a stranger for a year|Ask @ to play your fiancé for a day|Split the last affordable flat with @
15 hl 12 13 hl|Save the bonus chapter about their first home|Save the original pilot with a completely different ending|Keep the Our Sunny Days chapter told by @|Keep the same day told by @
15 pd 20 0 pd|Fund a perfect ten-episode adaptation|Fund a risky big-budget live action film|Get an animated Semantic Error starring @|Get a Jinx sports film following @
16 hl 28 29 hl|Be the friend who introduces them|Be the witness who signs their marriage papers|Help @ rehearse a confession in sign language|Help @ plan a surprise at the café
16 dc 46 47 dc|See the first fight from both sides|Hear the friends’ group chat during the fight|Read @’s diary after a Sketch misunderstanding|See @’s friends plan a spectacularly bad intervention
17 hc 108 116 hc|Hold hands under the table|Get caught practising your couple handshake|Go ice skating with @|Challenge @ to a pool race wearing floaties
17 dh 23 37 dh|A first kiss interrupted by fireworks|A first kiss interrupted by both of you laughing|Dance with @ while everyone watches|Trade terrible jokes with @ on the way home
18 lp 124 125 lp|Protect an author’s identity forever|Know exactly when every hiatus ends|Keep @’s next production secret|Get @’s complete filming calendar
18 hd 135 134 hd|Give the second lead a happy ending elsewhere|Let him confess once with nothing to lose|Give @ a quiet year away from Wet Sand|Give @ five minutes to say everything
19 cp 48 49 cp|Wake up with a magical roommate|Wake up with his utility bills already paid|Let @ explain goblins to your insurance company|Get @ to deal with the haunted plumbing
19 cd 32 33 cd|Have every doorway make a game-show noise|Have every mirror show your worst haircut|Go through a door @ marked “probably fine”|Ask @ what’s behind the one door he avoids`,
`0 pc 118 130 pc|Pay for a private reading app|Use the free one that announces every title on Bluetooth|Have @ recommend a private streaming setup|Let @ narrate your reading list on a hot mic
0 dh 19 18 dh|Read the messy divorce side story first|Skip to the chapter where they finally talk in bed|Get @’s uncensored account of a gallery afterparty|Read the love letter @ left in his studio
1 cd 133 132 cd|Send a thirst edit to payroll|Get a reply from payroll asking for part two|Ask @ to delete the office chat before HR arrives|Find out @ already screenshotted it
1 ph 1 0 ph|Hide your signed print every time someone visits|Hang it up and let guests ask questions|Let @ pack your embarrassing bedside drawer|Have @ sign the poster above your bed
2 ch 5 23 ch|Get a diamond necklace with a tracking number and no return address|Get an old T-shirt that still smells like him|Ask @ to put your name on the yacht|Steal @’s favourite sweater after a date
2 dp 6 32 dp|Find out your date has a code name|Find out he runs background checks for a living|Hear @’s most convincing cover story|Get @ to check your date’s alibi
3 hp 128 129 hp|Give up a luxury flat for a shot at love|Keep the flat and take a year off dating|Meet @ again without money in the picture|Help @ negotiate better terms in Love for Sale
3 dl 35 36 dl|Meet his ex at brunch|Be his plus-one at his ex’s wedding|Ask @ why he stopped replying|Show up at closing time for @ even after an argument
4 pd 85 109 pd|Find a second phone and walk out|Charge it first|Send @ a bill for emotional damages|Ask @ which office secret would ruin Keith
4 lc 134 135 lc|Give him one last chance after a lie|Make a dating profile during his apology|Believe @ when he says it’s over|Take @ on a date where his ex works
5 hp 12 13 hp|A partner who checks in after an awkward first night|One who already changed the sheets and ordered breakfast|Spend a rainy morning in @’s arms|Have @ take care of the morning errands
5 hl 28 29 hl|A partner who learns exactly how you like being kissed|One who learns when you need space|Teach @ your private sign for “let’s leave”|Trust @ to get you out of a dreadful double date
6 hd 37 23 hd|Tell your Alpha date you love his scent|Ask why your jacket smells like someone else|Hear @ talk honestly about dating another Alpha|Let @ introduce you to the family as his partner on date two
6 pc 96 95 pc|Buy expensive suppressants with perfect reviews|Trust the free samples from your ex’s company|Have @ book a discreet clinic visit|Let @ pick a scent for your singles mixer
7 pl 74 75 pl|Sign a strict no-dating clause for a huge bonus|Quit the guild to date your partner|Hire @ to read your Guide contract|In a guild AU, pick @ over a safer posting
7 dh 100 101 dh|Have a bond that broadcasts jealousy|Share a dream every time you fall asleep together|In an Esper AU, feel @’s temper through the bond|Share @’s recurring dream of coming home
8 hc 62 10 hc|Wake up cuddling a wolf shifter|Wake up wearing his collar from last night’s costume party|Share a cabin with @ during a full moon|Give shark AU @ a novelty fin for your beach date
8 dp 93 94 dp|Grow horns every time you flirt|Shed fur on every black suit you own|Have fox AU @ detect every lie about your ex|Have cat AU @ scratch up the cheap couch instead of the velvet one
9 dl 3 2 dl|Risk a scandal for one night in the royal chambers|Wait for a secret wedding nobody can attend|Ask @ to name his favourite in public|Sneak @ out of the estate to start over
9 cp 106 107 cp|Send a suggestive poem by carrier pigeon|Pay a discreet messenger half your wages|Let @ hide a love letter in the palace laundry|Make @ arrange a private audience
10 hd 122 123 hd|Fall for a ghost who can only touch you in dreams|Date a mortal who can see every ghost you’ve dated|Invite @ into a dream you control|Tell @ who’s been visiting your room at night
10 pc 33 32 pc|Hire an exorcist after one weird night|Invite the demon back to explain himself|Ask @ for a binding non-haunting agreement|Let @ interrogate the supernatural stranger in your shower
11 pc 78 5 pc|Have a safe word for leaving business dinners|Use the boss’s real name halfway through a toast|Ask @ to check your car for bugs|Tell @ you sold the engagement ring for bail
11 ld 19 87 ld|Stand by your partner during a public trial|Take immunity and publish the memoir|Visit @ every week behind glass|Give @’s entire ledger to a journalist
12 cp 30 31 cp|Walk into work wearing yesterday’s clothes|Take a sick day and miss the big pitch|Borrow @’s spare shirt even though everyone knows it|Ask @ to approve a transfer after a messy fling
12 dh 85 109 dh|Get called “darling” on a conference call|Get a private “stay tonight” text during a meeting|Tell @ what the assistants call him after drinks|Buy @ dinner after a brutal day at the office
13 hp 20 21 hp|Share a tiny flat after graduation|Try long distance for your dream job|Let @ paint a mural in your first shared apartment|Use @’s spreadsheet to divide rent and chores
13 cd 120 121 cd|Flirt with the bartender at an alumni party|Ask your old crush why he ghosted you|Ask @ to rate your ancient dating profile|Ask @ who he actually liked back then
14 hd 16 34 hd|Wake up married with matching rings|Wake up divorced with no memory of the wedding|Give @ a marriage of convenience that turns real|Write @ into a reunion with his first love and his current date
14 cl 124 125 cl|Pretend to date a celebrity for publicity|Keep a real relationship secret for three years|Attend a premiere on @’s arm just to start rumours|Sneak through a service entrance to meet @
15 dh 118 28 dh|Read a messy college romance with the group chat included|Read a slow café romance with a long honeymoon epilogue|Bring back BJ Alex for a tell-all by @|Give Sign a honeymoon special starring @
15 pc 5 6 pc|Buy the collector’s edition with a discreet cover|Buy the one with a life-size standee|Keep Roses and Champagne in a locked case signed by @|Put a giant cutout of @ from Codename Anastasia in the hall
16 dh 14 1 dh|Make the leads go to couples therapy on page|Give them a month away from everyone|Let @ set the agenda for a Low Tide in Twilight therapy session|Book @ a solo holiday away from the gym
16 pl 23 37 pl|Agree to separate bank accounts forever|Share every expense including the terrible impulse buys|Have @ draft a prenup|Let @ choose the wedding budget unchecked
17 hc 130 131 hc|Kiss on a balcony in the rain|Kiss in a photo booth and lose the prints|Get a very private voice note from @|Dare @ to flirt with you on stream
17 dp 0 1 dp|A date with ridiculous chemistry who’s two hours late|A punctual date who brings his own meal prep|Ask @ why he’s calling after midnight|Put @’s phone on silent so you can both sleep
18 lp 136 137 lp|Wait out a contract that forbids public dating|Take the settlement and never see him again|Hold @ to one promise outside the contract|Help @ find work without a sponsor
18 hd 135 134 hd|Know exactly who you’ll marry|Know exactly who still dreams about you|Ask @ where he wants to settle down|Read every message @ typed and deleted
19 cp 132 133 cp|Lose a bet and read your thirst tweets at karaoke|Buy the whole bar a round to get out of it|Sing a duet with @ while the office watches|Pay @ to take the microphone away
19 dc 18 19 dc|Find a sculpture of yourself at your ex’s exhibition|Realise someone paid six figures for it|Demand @ explain the title of the piece|Bid against @ until the auctioneer begs you to stop`,
`0 cd 21 20 cd|Every chapter ends halfway through a sneeze|Every confession is translated as “I tolerate your presence”|Let @ convert all your comics to spreadsheets|Let @ replace every speech bubble in Semantic Error with a reaction GIF
0 pl 124 125 pl|Pay rent with completed series|Trade your annual leave for a guaranteed season finale|Sell @ the rights to your comment history|Spend a year as @’s unpaid continuity checker
1 dc 118 119 dc|Your grandma moderates your fandom server|Your dad starts responding to every comment with “source?”|Have @ read your username at a family dinner|Have @ present your search history as a TED talk
1 pc 132 133 pc|Move countries after sending the wrong screenshot|Double down and send the next panel|Let @ put your resignation through quietly|Recruit @ to convince HR it was a team-building exercise
2 ch 0 1 ch|Be a boxer’s emotional support goldfish|Be a tired physio’s heated blanket|Swap @’s walkout music for a duck quacking|Give @ a magic kettle that pays his bills
2 dp 6 5 dp|Find a wanted poster with your face|Find a reward notice with the wrong price|Ask @ who put the bounty on you|Ask @ for a higher offer
3 hp 35 36 hp|Date someone whose kisses taste like pizza|Date someone who can summon a pizza by blinking|Be trapped in a lift with @ and one slice|Have @ deliver dinner through a portal every night
3 dl 128 129 dl|Meet every version of your ex from parallel universes|Marry the one who still uses your streaming account|Get @ to buy every universe where you broke up|Give @ your last password reset code
4 cp 134 87 cp|Date a walking red flag who actually flaps in the wind|Date a man whose warning label is 90 pages long|Put a squeaky toy in @’s leather jacket|Make @ sign a liability waiver before dinner
4 dh 3 33 dh|Your jealous boyfriend can subpoena your dreams|Your clingy boyfriend turns into a scarf when ignored|Let @ inspect your dream journal|Wear @ to a supernatural family reunion
5 hl 12 13 hl|His hugs cure hangovers|His apologies reverse parking tickets|Get @ to tuck the entire fandom into bed|Help @ raise a baby who can see plot holes
5 pc 29 28 pc|A soulmate who always picks the fastest checkout|A boyfriend who can smell bad fan translations|Have @ open a café where spoilers get you banned|Put @ in charge of a swear jar with compound interest
6 cd 16 95 cd|Your pheromones smell like a printer jam|Your family can hear a ding every time you fancy someone|Give @ a scent that sets off supermarket alarms|Get @ to explain why your crush smells like tax season
6 ph 37 23 ph|Choose your scent from the cleaning aisle|Smell permanently like your partner’s worst baking attempt|Hire @ to negotiate international scent regulations|Convince @ that burnt toast is your signature fragrance
7 cp 32 74 cp|Your only Esper power is finding lost socks|Your Guide rating goes up every time you file taxes|Send @ through a dungeon full of missing laundry|Have @ audit the guild’s monster expenses
7 ld 75 33 ld|Share all damage with your squad’s pet hamster|Get demoted every time your rival looks good|In a guild AU, have @ protect the hamster at all costs|Challenge @ to a beauty contest for your S rank
8 ch 61 62 ch|Your tail slaps everyone you disagree with|You purr during serious conversations|Teach @ to bark at cliffhangers|Have @ carry you home whenever it drizzles
8 dp 93 94 dp|Turn into a goose at every wedding|Turn into a raccoon whenever rent is due|Give @ the ability to summon geese during arguments|Let @ handle a raccoon union demanding better bins
9 cd 82 81 cd|Become king by winning rock-paper-scissors|Lose the throne to a very persuasive horse|Make @ defend his crown in a dance battle|Ask @ to investigate the horse’s political donors
9 hp 2 107 hp|Send love letters by emotionally needy owl|Pay a poet to handle all your breakups|Commission @ to paint you and the owl|Get @ to issue a royal ban on unsolicited poetry
10 dl 122 123 dl|Haunt your ex’s next five dates|Guard your favourite author from deadline demons|Watch @ possess the karaoke machine at your ex’s wedding|Help @ hide a ghost from the palace inspectors
10 cp 100 101 cp|Get reincarnated as the villain’s left eyebrow|Be the only accountant in a kingdom of dragons|Give @ a sword that compliments his enemies|Make @ balance the royal budget in eggs
11 cl 5 19 cl|Run a crime syndicate out of a nail salon|Take the fall for your best friend’s illegal cheese ring|Ask @ to launder your loyalty points|Smuggle a birthday cake past @’s security
11 pd 78 54 pd|Escape in a stolen ice cream van|Negotiate with the hitman over bubble tea|Have @ disable the van’s jingle before the chase|Make @ guess which tapioca pearl holds the microfilm
12 cd 31 30 cd|Every email ends with “love you, coward”|Every meeting starts with your last deleted draft|Send @ a resignation in interpretive dance|Ask @ to pitch your breakup as a rebrand
12 ph 85 109 ph|Be paid overtime in gold bars you have to carry|Get paid in compliments that actually heal you|Invoice @ for every sigh in Kiss Me, Liar|Give @ a printer that only prints encouraging notes
13 cp 21 20 cp|Defend your thesis in a mascot costume|Pass every class but your degree is printed on a napkin|Make @ grade group projects by combat|Let @ forge a diploma in calligraphy
13 dh 89 90 dh|Your lecturer reads your dating bio as a case study|Your crush gets extra credit for making you blush|Ask @ to teach a seminar on your worst decisions|Give @ the answer key to your heart in a sealed envelope
14 cl 24 88 cl|Fake date a man who thinks you’re both undercover|Spend 80 chapters retrieving a childhood pinky ring|Convince @ the school reunion is a spy mission|Help @ find a ring in a stadium full of confetti
14 pd 46 47 pd|Get a receipt every time you catch feelings|Hear a laugh track every time you deny them|Let @ photograph your romantic expense report|Ask @ to draw the exact moment you lost your dignity
15 ch 10 12 ch|Turn your darkest read into a puppet show|Turn your fluffiest read into a bedtime radio play|Stage Pearl Boy as a seafood musical with @|Get @ to narrate Our Sunny Days to a field of cows
15 ld 81 125 ld|Rescue one cancelled series by becoming its unpaid villain|Rewrite a classic and let readers vote on your fate|Be @’s loyal footstool in King’s Maker|Let @ direct your public downfall in Payback
16 cp 23 37 cp|Plan a wedding where both families are telepathic|Elope to a planet with no relatives|Have @ seat the exes by star sign|Have @ hire a rocket for the honeymoon
16 hd 28 29 hd|Be the café table where they first met|Be the chair someone threw during their first fight|Hear @’s confession from inside a coffee cup|Watch @ deal with a café full of sentient chairs
17 cd 118 130 cd|Every kiss triggers a smoke machine|Every flirt gets scored by Olympic judges|Let @ livestream your attempt at a wink|Have @ announce your flirting score to the neighbourhood
17 ph 108 116 ph|Your date has a legally required cooling-off period|Your soulmate glows like a nightlight|Get @ to teach you skating in protective bubble wrap|Have @ light up the swimming pool when he smiles
18 dl 135 134 dl|Erase the last chapter to save your favourite villain|Keep it and let him write the author’s obituary|Give @ the power to delete a Wet Sand timeline|Stay in the one where @ remembers every mistake
18 pc 136 137 pc|Sign a contract with a talking pen that corrects you|Let a coin toss choose your next landlord|Hire @ to negotiate with a sentient lease|Have @ play both sides of your eviction hearing
19 ch 48 49 ch|Your fridge screams when you order takeout|Your washing machine writes you little love songs|Get @ to mediate a fight between your appliances|Ask @ to bless a rice cooker that misses you
19 dc 9 6 dc|Be chased by a six-foot spoiler tag|Get arrested for emotional damage to fictional men|Find out @ is the prosecutor at your fandom trial|Call @ as your only character witness`]
const cards=decks.flatMap((deck,r)=>deck.split('\n').flatMap((row,i)=>{
 const [head,...words]=row.split('|'),[t,a,x,y,b]=head.split(' ')
 return [0,1].map(f=>({r,t:+t,f,id:r+'-'+i+'-'+f,traits:f?b:a,pics:f?[x,y]:[],words:words.slice(2*f,2*f+2).map((w,k)=>f?w.replace('@',cast[k?y:x][0]):w)}))
}))
