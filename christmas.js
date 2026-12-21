// A round robin is a single family letter sent to everyone on the Christmas list.
// Each hand keeps its identities. The slot determines how the player sees each card.
const letterDecks = {};
function letterSection(topic, title, desc, lines) {
    const cards = lines.trim().split('\n').map(line => {
        const [sentence, tip] = line.split('|');
        return promptCard(sentence, tip, topic);
    });
    letterDecks[topic] = { title, desc, cards };
}

letterSection('family', 'News from home', 'Family life, domestic improvements and the neighbours', `
Dear all, how the year has flown! It seems only yesterday that we were writing to you about [idea].|What would you put in the very next sentence to bring us up to date?
Those of you who stayed last summer may recall [thing] in the guest room. We’ve since called in the professionals.|What had the visitors been too polite to mention?
We’re delighted with the new spare room. Once we’ve found somewhere else to put [thing], there’ll be room for a bed.|What would you say if you were invited to stay?
Our little cottage now boasts two bathrooms, a delightful view of the church and, for reasons best known to the previous owners, [thing].|What did the estate agent leave out of the particulars?
Remember our plans to convert the loft? All we’ve managed so far is to move [thing] upstairs and [thing] downstairs.|How much progress has the family actually made?
We’ve come to an arrangement with next door. In return for [thing], we turn a blind eye to [idea].|Which household got the better deal?
We were touched by the lengths the neighbours went to when they heard about [idea]. They even took down the petition.|At what point did you change your mind about the neighbours?
It took [idea] to bring all four generations together under one roof, and [idea] to get them to leave.|How would you soften that last remark for the relatives concerned?
The twins have reached that delightful age when nothing is quite as embarrassing as [doing]. Except, apparently, [doing].|Read the last two words of the first sentence as a teenager would.
Our eldest has flown the nest, leaving us with fond memories, a considerably lower food bill and [thing].|Which item would the parents most like to send on?
We’ve had to rethink what we mean by “an empty nest” since the arrival of [thing].|What was the couple looking forward to doing with the spare room?
You’ll be pleased to hear that the dog has settled in beautifully. The only casualty so far has been [thing].|How much damage might “settled in beautifully” be concealing?
The secret to thirty years of wedded bliss? According to Pat, it’s [doing]. According to me, it’s [doing].|What do the different answers reveal about the marriage?
We can laugh about [idea] now, though at the time it took [idea] to get us speaking again.|How much time do you imagine has passed since the incident?
It would be unfair to blame the entire episode on [thing], particularly in view of [idea].|Who is the writer quietly defending?
Our kitchen finally made it into the local paper. We’d hoped it would be for the extension, but it was actually for [idea].|Write the local paper’s headline in six words.
Of all the things we inherited from Great-Aunt Joan, none has given us quite as much pleasure as [thing].|How could you make the gratitude sound less convincing?
We’ve replaced [thing] with [thing]. So much for downsizing!|Why might the writer still call this an improvement?
Every Sunday without fail, Dad rings to bring us up to speed on [idea] and to deny any involvement in [doing].|What follow-up question would you ask Dad?
As I write, there’s a great deal of excitement downstairs. I gather it has something to do with [idea].|How can “I gather” distance the writer from the commotion?
`);

letterSection('achievements', 'Quietly proud', 'School reports, career moves and remarkably modest boasts', `
We promised we wouldn’t go on about Sophie’s achievements. Suffice it to say that she’s the first pupil ever to earn house points for [doing].|Where does the writer break the promise?
Tom now divides his time between the piano and [doing]. His teacher wishes he’d choose one or the other.|What might the piano teacher have said?
Much to our delight, Bea has been awarded a small grant to look into the link between [doing] and [doing].|What would be a suitably grand title for the research?
We’re trying to play down our good fortune. We’ve asked the children to stop telling the neighbours about [thing].|Why mention this at all if they want to play it down?
Our youngest came home with a certificate for [doing]. We understand it’s the first time the school has felt the need to issue one.|Was the school pleased? Which words leave room for doubt?
We were delighted when the school introduced lessons in [doing]. We were less delighted to learn they’d be replacing [doing].|What do the parents think a school ought to teach?
For those who missed the broadcast, you can just make out Martin behind [thing] as the camera pans across the crowd.|How far into the letter would you get before mentioning the broadcast?
We were sworn to secrecy about [idea] until the official announcement. Still, I think we can safely tell all eighty of you.|What makes “safely” funny here?
I’m told it was [doing] that set my application apart. Personally, I suspect it was the fact that I turned up with [thing].|Which explanation would you give at your next interview?
The job advert promised plenty of variety. On Mondays I’m responsible for [doing]. The rest of the week is largely taken up with [doing].|How would you make this job sound prestigious?
After forty years in the civil service, Clive was presented with [thing]. He’s kept the receipt.|What does the final sentence suggest about Clive’s reaction?
Retirement has given Sue time to try her hand at [doing]. Clive had rather hoped she’d stick to [doing].|How might Sue respond to Clive’s suggestion?
We had high hopes of winning the village talent show by [doing]. In the end we lost out to [idea].|How could you make the disappointment sound gracious?
The village show brought us a “Highly Commended” for [doing] and a lifetime ban for [doing].|What might the judges have written on the comment slip?
Without [thing], little Ellie would never have made the papers for [doing]. We’ve bought every copy.|Are the parents proud or trying to suppress the story?
Quite how Ben finds time for [doing] on top of [doing] is beyond us. He assures us his degree is going well.|Which part would you believe if you were Ben’s tutor?
You may well have seen Lucy’s work without realising it. She’s the one responsible for [doing].|Could “responsible” be praise and blame at the same time?
My book is finally out! The publisher had reservations about putting [thing] on the cover but loved the chapter on [doing].|What title would you give this book?
Not to be outdone, Grandpa has discovered the joys of [doing] at the tender age of eighty-six.|Why describe eighty-six as a tender age?
We can’t possibly take all the credit for [idea]. A good deal of it must go to [thing].|How much credit is the writer keeping?
`);

letterSection('travels', 'Wish you’d been there', 'Weekends away, cultural pursuits and tales from the road', `
We thought we’d give the usual fortnight in Spain a miss this year and put the money towards [thing] instead.|What does the choice suggest about this family’s priorities?
We’d imagined a week away from it all. What we hadn’t bargained for was [idea].|How does the second sentence change the promise of the first?
We learnt two things on our walking holiday. Never trust a sign that says “a gentle climb”, and never let Dad pack [thing].|What happened on the way up?
Our hosts couldn’t have been more accommodating. We only mentioned [idea] in passing and the next morning we found [thing] on the doorstep.|What did the hosts think their guests were asking for?
Our cottage was advertised as having “bags of character”. We found [thing] in the bath.|What else might an estate agent mean by “character”?
For me, the highlight of the cruise was [doing]. For the children it was apparently [idea].|Whose holiday would you rather have had?
We came back from the Highlands with a new appreciation of [doing] and a healthy respect for [thing].|How does appreciation differ from respect here?
As luck would have it, our first night under canvas coincided with [idea].|How could you read this as either good or bad luck?
Somewhere between Carlisle and Glasgow we mislaid [thing]. The lost property office would like to know how.|What would you tell the lost property office?
I did suggest travelling light. Peter, however, couldn’t bear to leave behind either [thing] or [thing].|Which item would Peter defend most passionately?
If you look closely at the enclosed photograph, just to the left of [thing], you’ll see what remains of [thing].|How much of the story can you tell from the photograph?
Our French deserted us at customs. In the end we simply opened the suitcase and showed the officer [thing].|What question might the officer have asked?
The children insist that their fondest memory of Venice is [doing]. We could have saved ourselves a small fortune.|What does the writer wish the children had appreciated?
We owe a particular debt of gratitude to the lady at the British consulate for her discretion over [idea].|Why might the writer choose to leave out the details?
Rarely have we been so glad to see [thing] as we were that wet Wednesday in Whitby.|Retell the news without starting with “rarely”. What changes?
What began as a gentle stroll in search of [thing] ended with [idea] and a lift home in a tractor.|At what point might the family have lost its way?
We spent August exploring our own neighbourhood. Who’d have thought we’d find [thing] just behind the library?|What kept them from discovering it sooner?
I must say, [idea] more than made up for the lack of [thing], although not everyone in the party agreed.|Who might tell the story differently?
Our holiday package included [thing]. Nobody warned us there’d be a hefty surcharge for [doing].|Which fee would you query on the bill?
We’d love to go back next summer. Apparently, all it takes to get yourself barred for life is [doing].|What does “all it takes” imply about the writer’s attitude?
`);

letterSection('festivities', 'With love at Christmas', 'Family traditions, festive diplomacy and the annual sign-off', `
By the time this reaches you, we shall be well into our favourite Christmas Eve tradition of [doing].|What does “we shall” add to the tone?
This year the children are in charge of Christmas. They’ve already made a promising start by [doing].|How much confidence do you have in the children?
The family have voted unanimously to give up [doing] this Christmas. I was out of the room at the time.|How unanimous was the vote?
The village nativity was a triumph. I do wonder, though, whether the wise men really brought [thing].|How would the director defend this addition to the story?
The carol service went off without a hitch, if you discount [idea] and the business with the bishop.|What does “the business with” allow the writer to avoid saying?
We thought we’d seen the last of [thing] when the decorations came down in January. How wrong we were!|What might have happened when they opened the box this December?
You’ll be glad to hear we’ve found a use for last year’s present. It’s just the thing for [doing].|Would the person who sent the present be pleased?
We set a strict limit of five pounds for Secret Santa. Quite how Mum managed to get hold of [thing] for that is anybody’s guess.|What does the family suspect about Mum’s shopping habits?
Our Christmas cake has been much admired. We decorated it with [thing] and used [thing] to keep it upright.|What has the writer carefully avoided telling you about the cake?
We’ve agreed that Christmas lunch is hardly the occasion to bring up [idea]. Boxing Day, on the other hand, is fair game.|How would you change the subject at the table?
We’ve had to put an extra leaf in the dining table to accommodate [thing]. Uncle Roy will be eating in the hall.|What does the seating plan tell you about Roy’s place in the family?
The crackers were home-made this year. Mine contained [thing], a paper hat and a rather pointed joke about [idea].|Who might have packed the cracker?
We’ve given up trying to get everyone to smile for the Christmas card. This year we’ve gone for a tasteful close-up of [thing].|What might be just outside the frame?
If you’re wondering why your card arrived in February, the short answer is [idea]. The long answer involves [thing].|Which version would you like to hear over tea?
In lieu of presents, we’re asking for [thing]. Failing that, we’d be perfectly happy with [thing].|Which request sounds more extravagant?
In January we intend to give up [doing] and devote the time we save to [doing].|Is the new habit much of an improvement?
Do drop in if you’re passing. A little notice would be appreciated, if only to give us time to hide [thing].|How welcome would you feel after reading that invitation?
We’d love to hear all your news, particularly if it sheds any light on [idea].|Is this an invitation or an enquiry?
I had intended to keep this to one side of A4, but I couldn’t sign off without mentioning [idea] and, of course, [doing].|What does “of course” assume the reader already knows?
With much love from us all, and every good wish for a year spent [doing] and mercifully free of [idea].|How could you make this sound like a compliment with a sting in the tail?
`);

const letterWhites = new Map();
function letterAnswers(tone, lines) {
    for (const line of lines.trim().split('\n')) {
        const [idea, thing, doing] = line.split('|');
        if (!idea || !thing || !doing || whiteCards.has(idea) || letterWhites.has(idea)) throw Error(idea);
        letterWhites.set(idea, { idea, thing, doing, tone });
    }
}

letterAnswers('praise', `
a standing ovation from both members of the audience|a front-row ticket to an empty theatre|getting both spectators on their feet
a handwritten note from the King’s assistant’s assistant|a thank-you note on Buckingham Palace stationery|getting a reply from the Palace
an uncharacteristic act of generosity from the cat|a dead mouse wrapped in tinsel|persuading the cat to share
a small but perfectly formed Yorkshire pudding|a Yorkshire pudding the size of a thimble|making Yorkshire puddings rise on command
a unanimous decision to let Mum sit down|a deckchair with Mum’s name on it|getting Mum to sit down for five minutes
an outbreak of goodwill in the queue at the Post Office|a parcel with exactly the right postage|letting someone go first in the queue
a glowing reference from someone we’ve never met|a reference signed by “a great admirer”|writing glowing references for complete strangers
an almost indecent amount of natural talent|a trophy engraved with the wrong surname|making it all look terribly easy
a rare display of restraint at the cheese counter|a sliver of the really expensive Stilton|walking past the cheese counter empty-handed
an invitation to switch on the village Christmas lights|the switch for the village Christmas lights|switching on the village Christmas lights
a surprisingly tender moment between two rival Santas|a photograph of two Santas holding hands|bringing rival Santas together
a second helping of something Dad had cooked|a second slice of Dad’s first edible loaf|going back for seconds at Dad’s
a full eight minutes of uninterrupted applause|a pair of rather sore hands|keeping the applause going for eight minutes
a Christmas truce that lasted well into Boxing Day|a peace treaty signed on Boxing Day|keeping the peace well past Christmas lunch
a masterclass in getting the last word in politely|the last word, beautifully embroidered|getting the last word in politely
an old friend turning up with exactly the right sort of cake|a cake just like the one Gran used to make|knowing when to turn up with cake
a personal best in the egg and spoon race|a silver egg and spoon|winning the parents’ race in slippers
an unexpected windfall of £3.40|a cheque for £3.40|making a modest profit of £3.40
a free upgrade to a room with a door|a hotel key that actually works|getting an upgrade simply by asking
a rather moving tribute from the bin men|a bouquet from the bin men|winning over the bin men
a medal for services to amateur dramatics|a medal for services to amateur dramatics|stealing the show without a speaking part
a spectacular comeback by the church badminton team|a signed photograph of the parish badminton team|making a comeback at the age of eighty
a piping hot cup of tea at precisely the right moment|a flask of tea that was still hot in March|putting the kettle on before being asked
a very promising first attempt at an apology|a handwritten apology with no “but” in it|apologising without once mentioning Dad
a miraculous recovery of the family silver|the silver spoon we’d written off in June|recovering the family silver from the charity shop
a burst of applause from a passing coach party|a coachload of admirers|bringing a coach party to a standstill
a home-made card with all our names spelt correctly|a home-made card with all our names spelt correctly|remembering how to spell everyone’s name
a quiet word from the one person Grandma listens to|the one person Grandma listens to|persuading Grandma to reconsider
a ten-minute phone call in which nobody mentioned the weather|a phone we can all hear|keeping a conversation going without mentioning the weather
a place on the reserve list for the reserve team|a place card at the grown-ups’ table|making the reserve team at last
a gold star from a notoriously difficult grandchild|a gold star from our most demanding grandchild|exceeding the expectations of a four-year-old
a perfectly timed intervention by the ice cream van|a fully stocked ice cream van|saving the day with a round of ice creams
a beautiful rendition of the shipping forecast|a recording of the shipping forecast set to music|singing the shipping forecast in three-part harmony
a neighbour who knows when to go home|a neighbour who knows when to go home|leaving just before the washing-up
a beautifully wrapped present we actually wanted|a present we’ve decided to keep|choosing a present that needs no receipt
a triumph of diplomacy over the last roast potato|the last roast potato, divided precisely into seven|negotiating joint custody of the last roast potato
a brief but glorious spell at the top of the parish quiz league|the parish quiz trophy, on loan until Thursday|beating the vicar at Bible trivia
a family photograph in which everyone is looking the same way|a family portrait with everyone’s eyes open|getting all the grandchildren to look up at once
a round of drinks paid for by the tightest man in Yorkshire|a ten-pound note from the tightest man in Yorkshire|getting a round out of the tightest man in Yorkshire
a well-earned lie-in until twenty past seven|a perfectly silent alarm clock|sleeping in until twenty past seven
`);

letterAnswers('criticism', `
a strongly worded letter from the allotment committee|a final warning from the allotment committee|getting on the wrong side of the allotment committee
a difference of opinion about what constitutes a salad|a bowl of what Dad calls salad|passing off a bowl of crisps as a salad
a formal complaint from the man who plays Father Christmas|a summons addressed to Father Christmas|falling out with Father Christmas
a six-hour delay described as “a brief pause”|a six-hour parking ticket|keeping everyone waiting for six hours
a spectacular lapse of judgement in the biscuit aisle|a completely empty family pack of biscuits|eating the biscuits meant for the guests
a grievance dating back to the summer of 1987|a grudge in its original 1987 packaging|keeping a grudge alive since 1987
an ill-timed click on “Reply all”|a printout of an email nobody was meant to see|hitting “Reply all” at precisely the wrong moment
a very public disagreement over a very small sum of money|a very small sum of money in a very large envelope|quibbling over the last 20p
an unsolicited appraisal of Mum’s gravy|a scorecard for Mum’s gravy|giving Mum’s gravy four out of ten
a family feud over the pronunciation of “scone”|a dictionary open at the word “scone”|correcting the vicar’s pronunciation of “scone”
a rather damning report from the tooth fairy|a rejection slip from the tooth fairy|trying to pass off a mint as a tooth
an apology that managed to make matters considerably worse|an apology in which we spelled her name wrong|making an apology sound like a threat
a minor breach of the peace during Silent Night|a whistle confiscated during Silent Night|disturbing the peace during Silent Night
a Christmas pudding with the consistency of a cricket ball|a Christmas pudding with the consistency of a cricket ball|testing the Christmas pudding for structural weaknesses
the discovery that the microphone was still on|a microphone nobody had switched off|forgetting the microphone was still on
a disappointing lack of commitment from the back end of the donkey|the back half of a pantomime donkey|walking off halfway through the nativity
a pointed remark about the state of the downstairs loo|a guest book full of comments about the loo|giving visitors a guided tour of the downstairs loo
a misguided attempt to economise on batteries|a pack of batteries marked “slightly used”|taking the batteries out of everyone else’s presents
a carol singer who only knew the first line|a carol singer who only knew the first line|singing the same line until somebody pays up
a distinctly frosty reception at the garden centre|a very cold shoulder from the garden centre manager|getting banned from the garden centre
an unfortunate misunderstanding involving the word “buffet”|an entire buffet packed into a handbag|taking “help yourself” rather too literally
a lengthy explanation of why the warranty was no longer valid|a warranty that expired yesterday|voiding the warranty before breakfast
a total breakdown in communication between the two kitchens|a note from the kitchen saying “What turkey?”|sending two sets of instructions to the kitchen
a deeply regrettable incident at the chocolate fountain|a chocolate fountain that runs backwards|losing a cufflink in the chocolate fountain
a passive-aggressive note tucked inside a Christmas cracker|a Christmas cracker full of constructive criticism|slipping little notes of disapproval into the crackers
a custard shortage entirely of our own making|an empty jug marked “Emergency custard”|running out of custard on purpose
a thinly veiled insult disguised as a knitting pattern|a jumper two sizes too small|knitting a very pointed message into a jumper
a vote of no confidence in the person carving the turkey|a carving knife with a bent blade|carving the turkey against medical advice
a complete disregard for the recommended defrosting time|a turkey still frozen in the middle|rounding the defrosting time down to zero
a rather expensive lesson in the meaning of “per person”|an itemised bill nobody dares to open|overlooking the words “per person”
a baffling refusal to accept third place|a bronze medal with the word “gold” scratched into it|demanding a recount in a three-legged race
a row about who was having the better time|a photograph of us allegedly having fun|arguing about who was having the better time
a letter of resignation written on a paper napkin|a letter of resignation written on a napkin|resigning before the starters arrive
a disappointing turnout of one|the only person who turned up|turning up a week late
a flagrant abuse of the family discount|a loyalty card in the dog’s name|claiming the dog as a dependent
an uncomfortable silence lasting most of Advent|a Christmas card signed simply “Regards”|giving each other the silent treatment
a heroic inability to take a hint|a book entitled How to Tell When to Leave|ignoring some fairly explicit hints
a surprisingly bitter dispute over a folding chair|a folding chair with two names on it|laying claim to a chair by leaving a coat on it
a poor choice of words in the parish magazine|the last uncensored copy of the parish magazine|putting the wrong caption under the vicar’s photograph
a last-minute change to the will|a rather hasty amendment to the will|writing people out of the will in pencil
`);

letterAnswers('open', `
a single Brussels sprout in a velvet box|a single Brussels sprout in a velvet box|gift-wrapping individual sprouts
a photograph of a man we all assumed was a cousin|a photograph of a man we all assumed was a cousin|working out how we’re related to the man in the photo
a set of keys labelled “under no circumstances”|a set of keys labelled “under no circumstances”|trying every key in the house
a group chat called “Everyone Except Dad”|a phone full of messages about Dad|running a family group chat without Dad
a handwritten list of people to be nice to this year|a list of people to be nice to this year|deciding who’s still on the Christmas card list
a large parcel addressed to the previous occupants|a parcel addressed to the previous occupants|taking in parcels for people who moved out in May
a five-minute slot on local radio|a tiny portable radio tuned to the local station|filling five minutes of dead air on local radio
the return of a Tupperware lid last seen in April|the lid of a long-lost lunchbox|matching plastic tubs with their lids
a laminated seating plan with three escape routes|a laminated seating plan with three escape routes|plotting an escape route from the dinner table
a private audience with the manager of the Co-op|the manager of the Co-op in person|getting to know the manager of the Co-op
a second fridge devoted entirely to cheese|a second fridge devoted entirely to cheese|alphabetising the contents of the cheese fridge
the precise wording of Grandad’s New Year’s resolution|a list of resolutions in Grandad’s handwriting|finding loopholes in New Year’s resolutions
a pair of matching anoraks in a shade called “regret”|a pair of anoraks in a shade called “regret”|dressing alike purely for convenience
a parcel of land roughly the size of a bath mat|a square foot of prime agricultural land|measuring the garden in square inches
a brief mention on page nine of the local paper|a cutting from page nine of the local paper|trying to get our names in the paper
a set of guitar lessons with no obvious end in sight|a guitar with one string missing|learning the opening bars of the same song
a little something we picked up at the motorway services|a souvenir from the motorway services|collecting souvenirs from motorway services
a mysterious payment of 12p into our joint account|a bank statement showing a mysterious credit of 12p|tracing a mysterious payment of twelve pence
a life-size cardboard cut-out of the previous vicar|a life-size cardboard cut-out of the previous vicar|posing for photographs with a cardboard vicar
a preliminary meeting to agree on a date for the meeting|a diary with every Thursday crossed out|holding meetings about when to hold meetings
a tin of biscuits containing nothing but sewing equipment|a biscuit tin full of buttons|hiding biscuits in the sewing box
a surprisingly detailed map of the upstairs landing|a surprisingly detailed map of the upstairs landing|mapping the shorter route to the bathroom
the only surviving copy of our wedding video|the only surviving copy of our wedding video|watching our wedding video in slow motion
a locked drawer full of identical birthday cards|a drawer full of identical birthday cards|buying birthday cards in bulk
a long weekend in a lay-by just outside Bath|a folding bed from a lay-by near Bath|spending the weekend in a lay-by near Bath
a new family motto chosen by the youngest grandchild|a new family crest designed by a toddler|letting the youngest choose the family motto
a letter marked “Private” in Mum’s unmistakable handwriting|a letter marked “Private” in Mum’s handwriting|steaming open our own Christmas post
the precise location of the emergency chocolate|a bar of emergency chocolate|moving the emergency chocolate to a safer place
a confidential conversation with the school hamster|the school hamster in a travelling case|discussing confidential matters with the hamster
a framed photograph of the old boiler|a framed photograph of the old boiler|keeping the old boiler going for one more year
a serving suggestion we chose to take literally|a box with a very optimistic serving suggestion|following the serving suggestion to the letter
a mysterious gap in the minutes of the last family meeting|a tape recorder with seventeen minutes missing|taking minutes at family meals
a tasteful arrangement of supermarket loyalty cards|an impressive array of supermarket loyalty cards|working out which supermarket deserves our loyalty
a 47-page account of a weekend in Dorset|a 47-page account of a weekend in Dorset|writing up the Dorset trip in instalments
the number of times one can reasonably say “lovely”|a small sign saying “How lovely”|saying “lovely” in twelve different tones of voice
a recipe handed down by a woman at the bus stop|a recipe on the back of a bus ticket|swapping recipes at the bus stop
a provisional booking for Christmas 2031|a calendar for Christmas 2031|booking Christmas lunch five years in advance
the unexpected reappearance of the good scissors|the good scissors|finding out who used the good scissors
a life spent waiting for the kettle to boil|a kettle with a viewing window|waiting patiently for the kettle to boil
a single brown envelope containing next year’s predictions|a sealed envelope containing next year’s predictions|making predictions about next year in erasable ink
`);

letterAnswers('wild', `
a goose with diplomatic immunity|a goose with diplomatic immunity|negotiating safe passage for a goose
a full-scale re-enactment of the first day of the sales|a shop dummy wearing last year’s bargains|recreating the first day of the sales at home
a live link to the inside of the oven|a tiny camera hidden in the oven door|broadcasting the turkey live from the oven
a six-foot inflatable version of Uncle Keith|a six-foot inflatable version of Uncle Keith|inflating Uncle Keith in the front garden
a brass band concealed behind the shower curtain|a brass band in full uniform|concealing a brass band in the bathroom
a breakaway faction of the Women’s Institute|a delegation from the Women’s Institute|setting up a rival Women’s Institute
a legally binding agreement with the dog|a contract bearing a muddy paw print|negotiating with the dog through a solicitor
a bouncy castle reserved for the over-eighties|a bouncy castle for the over-eighties|teaching pensioners to bounce safely
a flock of sheep in high-visibility jackets|a flock of sheep in high-visibility jackets|fitting sheep with high-visibility jackets
a minor royal disguised as a traffic cone|a minor royal disguised as a traffic cone|disguising a minor royal as a traffic cone
a string quartet playing the music you hear on hold|a string quartet on wheels|playing live music for people on hold
a discreet police escort for the trifle|a police motorbike with a sidecar for the trifle|escorting the trifle across county lines
a surprise inspection by the Ministry of Festive Cheer|an inspector from the Ministry of Festive Cheer|conducting spot checks on Christmas spirit
a mechanical robin with access to our online banking|a mechanical robin with access to our online banking|teaching a mechanical robin to pay the bills
a donkey with a better agent than the leading man|a donkey with its own dressing room|acting as the donkey’s agent
a fully furnished shed on a roundabout|a fully furnished shed on a roundabout|living on a roundabout for charity
a sponsored silence organised by the town crier|the town crier with a sore throat|sponsoring the town crier to keep quiet
a one-man production of The Twelve Days of Christmas|a partridge in a rented pear tree|playing all twelve drummers at once
a choir of retired football referees|a choir of retired football referees|conducting a choir with a referee’s whistle
a ceremonial handover of the television remote|a velvet cushion for the remote control|handing over the remote with full military honours
a very small pony with an enormous sense of entitlement|a very small pony with an enormous sense of entitlement|persuading a pony to use the stairs
a Christmas tree visible from the coast of France|a Christmas tree visible from France|putting the village on the map with fairy lights
a secret tunnel to the reduced section of the supermarket|a tunnel to the supermarket’s reduced section|digging a short cut to the supermarket
a drone delivering a single After Eight|a drone carrying a single After Eight|delivering a single mint by air
a public inquiry into the disappearance of a mince pie|a mince pie in a sealed evidence bag|reconstructing the last known movements of a mince pie
a dramatic reading of the terms and conditions|a signed first edition of the terms and conditions|reading the terms and conditions aloud
a nativity narrated by the innkeeper’s wife|a nativity set with a working lift|rewriting the nativity from the landlady’s point of view
a mobile sauna towed by a tractor|a mobile sauna towed by a tractor|taking the sauna on the road
a large-scale evacuation of the dolls’ house|a dolls’ house with a fire escape|conducting fire drills in the dolls’ house
a hologram of Grandma telling us to put a jumper on|a hologram of Grandma in her best cardigan|projecting Grandma onto the side of the house
a dog trained to sniff out insincere compliments|a dog trained to sniff out insincere compliments|teaching a dog to detect insincerity
a second, considerably more convincing Father Christmas|a second, considerably more convincing Father Christmas|auditioning replacements for Father Christmas
a synchronised swimming routine in the village duck pond|a swimming cap knitted by the local duck club|practising synchronised swimming in the duck pond
a parliamentary debate on toast thickness|a parliamentary report on toast thickness|lobbying for thicker toast
a small orchestra paid entirely in satsumas|a small orchestra paid entirely in satsumas|paying the orchestra in satsumas
a Christmas cracker containing the deeds to a bungalow|a Christmas cracker containing the deeds to a bungalow|putting the house up as a raffle prize
a discreet bidding war for the last pig in a blanket|the last pig in a blanket, under armed guard|selling the last pig in a blanket to the highest bidder
a family of badgers with planning permission|a family of badgers with planning permission|representing badgers at a planning appeal
a self-appointed minister for roast potatoes|a ceremonial hat for the minister for roast potatoes|running for office on a promise of crispier potatoes
a midnight delivery of 400 individually wrapped peas|a sack of individually wrapped peas|wrapping four hundred peas individually
`);

const letterPool = [...letterWhites.keys()];
const letterIds = new Map(letterPool.map((word, id) => [word, id]));
