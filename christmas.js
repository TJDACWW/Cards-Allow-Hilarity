// A round robin is a single family letter sent to everyone on the Christmas list.
// Every gap takes a complete noun phrase. Keep the joke in the juxtaposition.
const letterDecks = {};
function letterSection(topic, title, desc, lines) {
    const cards = lines.trim().split('\n').map(line => {
        const [sentence, tip] = line.split('|');
        return promptCard(sentence.replaceAll('___', '[idea]'), tip, topic);
    });
    letterDecks[topic] = { title, desc, cards };
}

letterSection('family', 'News from home', 'Family life, domestic improvements and the neighbours', `
Dear all, how the year has flown! It seems only yesterday that we were writing to you about ___.|What would you put in the very next sentence to bring us up to date?
Those of you who stayed with us last summer will be relieved to hear that we’ve finally got round to dealing with ___.|What had the visitors been too polite to mention?
We’d been rattling around in far too much space, so we exchanged our spare bedroom for ___.|How does “rattling around” make the change sound sensible?
Our little cottage now boasts two bathrooms, a delightful view of the church and, for reasons best known to the previous owners, ___.|What did the estate agent leave out of the particulars?
You may recall our rather ambitious plans for the loft. So far we’ve managed ___ and ___.|Which word suggests the work is behind schedule?
We’ve come to an arrangement with next door. In return for ___, we turn a blind eye to ___.|Which household got the better deal?
We were touched by the lengths the neighbours went to when they heard about ___. They even took down the petition.|At what point did you change your mind about the neighbours?
It took ___ to bring all four generations together under one roof, and ___ to get them to leave.|How would you soften that last remark for the relatives concerned?
The twins have reached that delightful age when nothing is quite as embarrassing as ___. Except, apparently, ___.|Read the last two words of the first sentence as a teenager would.
Our eldest has flown the nest, leaving us with fond memories, a considerably lower food bill and ___.|Which item in this list gives away how the parents feel?
We’ve had to rethink what we mean by “an empty nest” since the arrival of ___.|What was the couple looking forward to doing with the spare room?
You’ll be pleased to hear that the dog has settled in beautifully. The only casualty so far has been ___.|How much damage might “settled in beautifully” be concealing?
The secret to thirty years of wedded bliss? According to Pat, it’s ___. According to me, it’s ___.|What do the different answers reveal about the marriage?
We can laugh about ___ now, though at the time it took ___ to get us speaking again.|How much time do you imagine has passed since the incident?
It would be unfair to blame the entire episode on ___, particularly in view of ___.|Who is the writer quietly defending?
Our kitchen finally made it into the local paper. We’d hoped it would be for the extension, but it was actually for ___.|Write the local paper’s headline in six words.
Of all the things we inherited from Great-Aunt Joan, none has given us quite as much pleasure as ___.|How could you make the gratitude sound less convincing?
We’ve done away with ___ altogether. In its place, we now have ___, which takes up twice as much room.|Why might the writer still call this an improvement?
Every Sunday without fail, Dad rings to bring us up to speed on ___ and to deny any involvement in ___.|What follow-up question would you ask Dad?
As I write, there’s a great deal of excitement downstairs. I gather it has something to do with ___.|How can “I gather” distance the writer from the commotion?
`);

letterSection('achievements', 'Quietly proud', 'School reports, career moves and remarkably modest boasts', `
We promised ourselves we wouldn’t go on about Sophie’s achievements this year. Suffice it to say that the head has set aside an entire assembly for ___.|Where does the writer break the promise?
Tom has added another string to his bow. Alongside the piano and the clarinet, he’s now getting to grips with ___.|What would you expect to come third in the list?
Much to our delight, Bea has been awarded a small grant to look into the link between ___ and ___.|What would be a suitably grand title for the research?
We’d hate to give the impression that we’re competitive, but we did notice that the family opposite had to make do with ___.|Which phrase sounds most condescending?
Our youngest came home with a certificate for ___. We understand it’s the first time the school has felt the need to issue one.|Was the school pleased? Which words leave room for doubt?
It’s particularly gratifying to see ___ on the school curriculum after all those years of campaigning for ___.|Is the writer celebrating a victory or accepting a compromise?
For those who missed the broadcast, you can just make out Martin behind ___ as the camera pans across the crowd.|How far into the letter would you get before mentioning the broadcast?
We were sworn to secrecy about ___ until the official announcement. Still, I think we can safely tell all eighty of you.|What makes “safely” funny here?
I’m told it was ___ that set my application apart, although I suspect ___ may have had a hand in it.|What is the difference between the official and unofficial explanations?
Having been assured that the new post would involve a fair amount of travel, I now commute between ___ and ___.|How would you describe the post in a job advert?
After forty years in the civil service, Clive’s contribution was formally acknowledged with ___. He’s kept the receipt.|What does the final sentence suggest about Clive’s reaction?
Retirement has given Sue the opportunity to pursue a lifelong interest in ___. Clive had rather hoped she’d take up ___ instead.|How might Sue respond to Clive’s suggestion?
The high point of my year was undoubtedly ___. The judges, rather surprisingly, went for ___.|How could you make the disappointment sound gracious?
The village show brought us a “Highly Commended” for ___ and a lifetime ban for ___.|What might the judges have written on the comment slip?
It seems only fair to give credit where it’s due. Without ___, we’d never have been shortlisted for ___.|How would the winner thank everyone in a speech?
Quite how Ben finds time for ___ on top of ___ is beyond us. He assures us his degree is going well.|Which part would you believe if you were Ben’s tutor?
You may well have seen Lucy’s work without realising it. She’s the one responsible for ___.|Could “responsible” be praise and blame at the same time?
My book is finally out! The publisher had reservations about ___ but was positively lyrical about ___.|How could the writer turn a poor review into a glowing one?
Not to be outdone, Grandpa has taken up ___ at the tender age of eighty-six.|Why describe eighty-six as a tender age?
We can’t possibly take all the credit for ___. A good deal of it must go to ___.|How much credit is the writer keeping?
`);

letterSection('travels', 'Wish you’d been there', 'Weekends away, cultural pursuits and tales from the road', `
We thought we’d give the usual fortnight in Spain a miss this year and put the money towards ___ instead.|What does the choice suggest about this family’s priorities?
We’d imagined a week away from it all. What we hadn’t bargained for was ___.|How does the second sentence change the promise of the first?
A word to the wise if you’re ever in the area. By “within easy reach”, the brochure means you’ll need ___.|How would you rewrite the brochure honestly?
Our hosts couldn’t have been more accommodating. By the end of the week they’d laid on ___ and even arranged ___.|Which detail could turn sincere thanks into a complaint?
The cottage was described as having “bags of character”. We eventually traced the smell to ___.|What else might an estate agent mean by “character”?
The highlight of the cruise was ___, narrowly beating ___ into second place.|Which of your two choices makes the other sound more impressive?
We came back from the Highlands with a new appreciation of ___ and a healthy respect for ___.|How does appreciation differ from respect here?
As luck would have it, our first night under canvas coincided with ___.|How could you read this as either good or bad luck?
Somewhere between Carlisle and Glasgow we mislaid ___. To our astonishment, it was waiting for us at breakfast.|What could have happened overnight?
I did suggest travelling light. Peter, however, couldn’t bear to leave behind either ___ or ___.|Which item would Peter defend most passionately?
If you look closely at the enclosed photograph, just to the left of ___, you’ll see what remains of ___.|How much of the story can you tell from the photograph?
Our guide spoke very little English, but we managed to convey the urgency of the situation by means of ___.|Act out what the guide might have understood.
The children insist that their fondest memory of Venice is ___. We could have saved ourselves a small fortune.|What does the writer wish the children had appreciated?
We owe a particular debt of gratitude to the lady at the British consulate for her discretion over ___.|Why might the writer choose to leave out the details?
Rarely have we been so glad to see ___ as we were that wet Wednesday in Whitby.|Retell the news without starting with “rarely”. What changes?
What began as a gentle stroll in search of ___ ended with ___ and a lift home in a tractor.|At what point might the family have lost its way?
We spent the whole of August getting to know the local area. Who knew that just beyond the bypass lay ___?|What kept them from discovering it sooner?
I must say, ___ more than made up for the lack of ___, although not everyone in the party agreed.|Who might tell the story differently?
The tour included ___ at no extra charge. For ___, however, we were obliged to pay a supplement.|Which would you have expected to be included?
We’re already planning next summer’s adventure, subject of course to ___ and written permission from the council.|Why might the council have taken an interest?
`);

letterSection('festivities', 'With love at Christmas', 'Family traditions, festive diplomacy and the annual sign-off', `
By the time this reaches you, we shall be up to our elbows in preparations for ___.|How formal does “we shall” sound in this letter?
This year we’re taking the stress out of Christmas by delegating everything except ___ to the children.|What have the adults kept for themselves?
The family have voted unanimously to dispense with ___. I was out of the room at the time.|How unanimous was the vote?
Our village nativity was a triumph of improvisation. In the absence of a donkey, we made do with ___.|How would the director explain the substitution to the audience?
The carol service went off without a hitch, if you discount ___ and the business with the bishop.|What does “the business with” allow the writer to avoid saying?
We thought we’d seen the last of ___ when the decorations came down in January. How wrong we were!|What might have happened when they opened the box this December?
You’ll be glad to hear we’ve found a use for last year’s present. It’s just the thing for ___.|Would the person who sent the present be pleased?
We set a strict limit of five pounds for Secret Santa. Quite how Mum managed to get hold of ___ for that is anybody’s guess.|What does the family suspect about Mum’s shopping habits?
As ever, our Christmas cake owes its distinctive flavour to ___ and its extraordinary staying power to ___.|Is “staying power” a compliment here?
We’ve agreed that Christmas lunch is hardly the occasion to bring up ___. Boxing Day, on the other hand, is fair game.|How would you change the subject at the table?
We’ve had to put an extra leaf in the dining table to accommodate ___. Uncle Roy will be eating in the hall.|What does the seating plan tell you about Roy’s place in the family?
The crackers were home-made this year. Mine contained ___, a paper hat and a rather pointed joke about ___.|Who might have packed the cracker?
We’ve given up trying to get everyone to smile for the Christmas card. This year we’ve gone for a tasteful close-up of ___.|What might be just outside the frame?
If you’re wondering why your card arrived in February, the short answer is ___. The long answer involves ___.|Which version would you like to hear over tea?
In lieu of presents, we’re asking for ___. Failing that, we’d be perfectly happy with ___.|Which request sounds more extravagant?
New Year’s resolution number one is to cut down on ___. Number two is to stop pretending we enjoy ___.|Which resolution would be harder to keep?
Do drop in if you’re passing. A little notice would be appreciated, if only to give us time to hide ___.|How welcome would you feel after reading that invitation?
We’d love to hear all your news, particularly if it sheds any light on ___.|Is this an invitation or an enquiry?
I had intended to keep this to one side of A4, but I couldn’t sign off without mentioning ___ and, of course, ___.|What does “of course” assume the reader already knows?
With much love from us all, and every good wish for a year filled with ___ and mercifully free of ___.|How could you make this sound like a compliment with a sting in the tail?
`);

const letterWhites = new Map();
function letterAnswers(tone, lines) {
    for (const idea of lines.trim().split('\n')) {
        if (!idea || whiteCards.has(idea) || letterWhites.has(idea)) throw Error(idea);
        letterWhites.set(idea, { idea, tone });
    }
}

letterAnswers('praise', `
a standing ovation from both members of the audience
a handwritten note from the King’s assistant’s assistant
an uncharacteristic act of generosity from the cat
a small but perfectly formed Yorkshire pudding
a unanimous decision to let Mum sit down
an outbreak of goodwill in the queue at the Post Office
a glowing reference from someone we’ve never met
an almost indecent amount of natural talent
a rare display of restraint at the cheese counter
an invitation to switch on the village Christmas lights
a surprisingly tender moment between two rival Santas
a second helping of something Dad had cooked
a full eight minutes of uninterrupted applause
a Christmas truce that lasted well into Boxing Day
a masterclass in getting the last word in politely
an old friend turning up with exactly the right sort of cake
a personal best in the egg and spoon race
an unexpected windfall of £3.40
a free upgrade to a room with a door
a rather moving tribute from the bin men
a medal for services to amateur dramatics
a spectacular comeback by the church badminton team
a piping hot cup of tea at precisely the right moment
a very promising first attempt at an apology
a miraculous recovery of the family silver
a burst of applause from a passing coach party
a home-made card with all our names spelt correctly
a quiet word from the one person Grandma listens to
a ten-minute phone call in which nobody mentioned the weather
a place on the reserve list for the reserve team
a gold star from a notoriously difficult grandchild
a perfectly timed intervention by the ice cream van
a beautiful rendition of the shipping forecast
a neighbour who knows when to go home
a beautifully wrapped present we actually wanted
a triumph of diplomacy over the last roast potato
a brief but glorious spell at the top of the parish quiz league
a family photograph in which everyone is looking the same way
a round of drinks paid for by the tightest man in Yorkshire
a well-earned lie-in until twenty past seven
`);

letterAnswers('criticism', `
a strongly worded letter from the allotment committee
a difference of opinion about what constitutes a salad
a formal complaint from the man who plays Father Christmas
a six-hour delay described as “a brief pause”
a spectacular lapse of judgement in the biscuit aisle
a grievance dating back to the summer of 1987
an ill-timed click on “Reply all”
a very public disagreement over a very small sum of money
an unsolicited appraisal of Mum’s gravy
a family feud over the pronunciation of “scone”
a rather damning report from the tooth fairy
an apology that managed to make matters considerably worse
a minor breach of the peace during Silent Night
a Christmas pudding with the consistency of a cricket ball
the discovery that the microphone was still on
a disappointing lack of commitment from the back end of the donkey
a pointed remark about the state of the downstairs loo
a misguided attempt to economise on batteries
a carol singer who only knew the first line
a distinctly frosty reception at the garden centre
an unfortunate misunderstanding involving the word “buffet”
a lengthy explanation of why the warranty was no longer valid
a total breakdown in communication between the two kitchens
a deeply regrettable incident at the chocolate fountain
a passive-aggressive note tucked inside a Christmas cracker
a custard shortage entirely of our own making
a thinly veiled insult disguised as a knitting pattern
a vote of no confidence in the person carving the turkey
a complete disregard for the recommended defrosting time
a rather expensive lesson in the meaning of “per person”
a baffling refusal to accept third place
a row about who was having the better time
a letter of resignation written on a paper napkin
a disappointing turnout of one
a flagrant abuse of the family discount
an uncomfortable silence lasting most of Advent
a heroic inability to take a hint
a surprisingly bitter dispute over a folding chair
a poor choice of words in the parish magazine
a last-minute change to the will
`);

letterAnswers('open', `
a single Brussels sprout in a velvet box
a photograph of a man we all assumed was a cousin
a set of keys labelled “under no circumstances”
a group chat called “Everyone Except Dad”
a handwritten list of people to be nice to this year
a large parcel addressed to the previous occupants
a five-minute slot on local radio
the return of a Tupperware lid last seen in April
a laminated seating plan with three escape routes
a private audience with the manager of the Co-op
a second fridge devoted entirely to cheese
the precise wording of Grandad’s New Year’s resolution
a pair of matching anoraks in a shade called “regret”
a parcel of land roughly the size of a bath mat
a brief mention on page nine of the local paper
a set of guitar lessons with no obvious end in sight
a little something we picked up at the motorway services
a mysterious payment of 12p into our joint account
a life-size cardboard cut-out of the previous vicar
a preliminary meeting to agree on a date for the meeting
a tin of biscuits containing nothing but sewing equipment
a surprisingly detailed map of the upstairs landing
the only surviving copy of our wedding video
a locked drawer full of identical birthday cards
a long weekend in a lay-by just outside Bath
a new family motto chosen by the youngest grandchild
a letter marked “Private” in Mum’s unmistakable handwriting
the precise location of the emergency chocolate
a confidential conversation with the school hamster
a framed photograph of the old boiler
a serving suggestion we chose to take literally
a mysterious gap in the minutes of the last family meeting
a tasteful arrangement of supermarket loyalty cards
a 47-page account of a weekend in Dorset
the number of times one can reasonably say “lovely”
a recipe handed down by a woman at the bus stop
a provisional booking for Christmas 2031
the unexpected reappearance of the good scissors
a life spent waiting for the kettle to boil
a single brown envelope containing next year’s predictions
`);

letterAnswers('wild', `
a goose with diplomatic immunity
a full-scale re-enactment of the first day of the sales
a live link to the inside of the oven
a six-foot inflatable version of Uncle Keith
a brass band concealed behind the shower curtain
a breakaway faction of the Women’s Institute
a legally binding agreement with the dog
a bouncy castle reserved for the over-eighties
a flock of sheep in high-visibility jackets
a minor royal disguised as a traffic cone
a string quartet playing the music you hear on hold
a discreet police escort for the trifle
a surprise inspection by the Ministry of Festive Cheer
a mechanical robin with access to our online banking
a donkey with a better agent than the leading man
a fully furnished shed on a roundabout
a sponsored silence organised by the town crier
a one-man production of The Twelve Days of Christmas
a choir of retired football referees
a ceremonial handover of the television remote
a very small pony with an enormous sense of entitlement
a Christmas tree visible from the coast of France
a secret tunnel to the reduced section of the supermarket
a drone delivering a single After Eight
a public inquiry into the disappearance of a mince pie
a dramatic reading of the terms and conditions
a nativity play told from the point of view of the innkeeper’s wife
a mobile sauna towed by a tractor
a large-scale evacuation of the dolls’ house
a hologram of Grandma telling us to put a jumper on
a dog trained to sniff out insincere compliments
a second, considerably more convincing Father Christmas
a synchronised swimming routine in the village duck pond
a parliamentary debate on the correct thickness of toast
a small orchestra paid entirely in satsumas
a Christmas cracker containing the deeds to a bungalow
a discreet bidding war for the last pig in a blanket
a family of badgers with planning permission
a self-appointed minister for roast potatoes
a midnight delivery of 400 individually wrapped peas
`);

const letterPool = [...letterWhites.keys()];
const letterIds = new Map(letterPool.map((word, id) => [word, id]));
