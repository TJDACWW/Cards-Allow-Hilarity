// Each gap takes one descriptive card. The same hand works across topics.
function reviewDeck(title, desc, prompts) {
    return { title, desc, cards: prompts.map(([text, tip]) => ({ text, tip })) };
}

const blackCardDecks = {
    film: reviewDeck('🎬 Film & TV', 'Films, series and plot twists', [
        ['Who would have thought that a film about two ghosts sharing a flat could be so _____?', 'How does the opening question draw the reader in?'],
        ['Much as I admired the cast, I found the plot _____ and the ending _____.', 'What does “Much as I admired” concede before the verdict?'],
        ['What sets this detective series apart is how _____ it makes even the most ordinary conversation seem.', 'What scene could you use to back up “What sets this series apart”?'],
        ['The first episode struck me as _____, whereas the finale was nothing short of _____.', 'Does “nothing short of” make the second judgement stronger?'],
        ['Rarely has a chase scene involving a mobility scooter been quite so _____.', 'Try “A chase scene has rarely been …”. Which order sounds more dramatic?'],
        ['If you like your comedy _____ and your villains _____, this is the film for you.', 'Which viewers would this recommendation appeal to?'],
        ['For all the hype surrounding the special effects, the scenes I found most _____ were shot in a single room.', 'What contrast does “For all the hype” prepare us for?'],
        ['Where the original was _____, the remake is _____, right down to the opening credits.', 'How does “Where the original was” set up the comparison?'],
        ['It takes a director of considerable skill to make a queue for the post office look _____.', 'How does the unlikely detail support the verdict?'],
        ['Whether you find the narrator _____ or _____ will largely depend on your tolerance for bad puns.', 'How does “will largely depend on” leave room for other tastes?']
    ]),
    books: reviewDeck('📚 Books', 'Novels, memoirs and unlikely heroes', [
        ['What initially struck me as a rather _____ premise turned out to be the basis for a thoroughly _____ novel.', 'How does “turned out to be” signal a change of mind?'],
        ['The author has a knack for making even a shopping list sound _____.', 'What does “a knack for” tell you about the author?'],
        ['I was prepared for the ending to be _____, but nothing could have prepared me for how _____ the final paragraph was.', 'How does repeating “prepared” build emphasis?'],
        ['Far from being a distraction, the footnotes are arguably the most _____ part of the book.', 'What does “arguably” do to the strength of the claim?'],
        ['The novel is at its most _____ when the detective stops looking for clues and starts baking.', 'Which concrete detail gives this judgement credibility?'],
        ['If the opening chapters seem _____, stick with it, as the second half is _____.', 'What reason does the reviewer give for persevering?'],
        ['Few writers could make a diary kept by a houseplant quite so _____.', 'How does “Few writers could” convey praise indirectly?'],
        ['The dialogue is _____ without ever becoming _____, a balance few novelists manage to strike.', 'Which two qualities make a convincing contrast here?'],
        ['Readers in search of a tidy resolution may find the last chapter _____.', 'How does “may find” soften a warning to readers?'],
        ['On the strength of the first chapter alone, I expected something _____, yet the book as a whole felt _____.', 'What kind of evidence would support the second judgement?']
    ]),
    food: reviewDeck('🍽️ Food & cafés', 'Meals, service and dubious desserts', [
        ['On paper, a café run by robots sounds _____, but in practice the experience is _____.', 'What contrast is created by “on paper” and “in practice”?'],
        ['What I found particularly _____ was the waiter’s insistence on singing the menu.', 'Why put the reaction before the explanation?'],
        ['The setting is _____, the service is _____ and the less said about the soup, the better.', 'What judgement does the reviewer leave unsaid?'],
        ['For a place that bills itself as a haven of tranquillity, the atmosphere was remarkably _____.', 'What expectation does “bills itself as” set up?'],
        ['The food may be _____, but is it really _____ enough to justify a two-hour queue?', 'Would this question persuade a reader on a tight schedule?'],
        ['I have to admit that the idea of serving pudding in a flowerpot struck me as _____.', 'What does “I have to admit” suggest about the reviewer’s expectations?'],
        ['It was the little touches, from handwritten menus to blankets on the terrace, that made the evening _____.', 'How do the examples make the verdict more specific?'],
        ['Those who find the main dining room _____ may well find the terrace _____.', 'Who could benefit from this comparison?'],
        ['Were it not for the queue, I would describe the whole experience as _____.', 'Try starting with “If it weren’t for”. Which wording suits a magazine review?'],
        ['There is a fine line between _____ and _____, and the chef’s attempt at garlic ice cream crosses it.', 'Which choice turns the second half into a punchline?']
    ]),
    events: reviewDeck('🎤 Live events', 'Concerts, festivals and theatre', [
        ['Never before have I seen a one-person show quite so _____.', 'Why does “have” come before “I” after “Never before”?'],
        ['The support act was _____, which made the headline performance seem all the more _____ by comparison.', 'How does the first act affect your expectations of the second?'],
        ['It is to the cast’s credit that even the scene in which nobody speaks is _____.', 'What is the effect of “to the cast’s credit”?'],
        ['At times _____ and at others _____, the show is anything but predictable.', 'Which changes of tone would justify “anything but predictable”?'],
        ['The band sounded _____ in rehearsal yet were at their most _____ during an unexpected power cut.', 'How might the power cut have changed the performance?'],
        ['The staging, though undeniably _____, occasionally made the action seem _____.', 'How do “undeniably” and “occasionally” qualify the verdict?'],
        ['If the thought of audience participation strikes you as _____, steer clear of the front row.', 'Who is being warned, and how forceful is “steer clear”?'],
        ['The first act left me cold, but the second was so _____ that I found myself on my feet.', 'Which part of the sentence shows a reaction instead of naming it?'],
        ['What might have been _____ in a smaller venue felt decidedly _____ in a stadium.', 'How does the imagined alternative help evaluate the venue?'],
        ['For anyone new to opera, the prospect of a four-hour performance may seem _____.', 'Write a follow-up sentence that reassures a first-time visitor.']
    ]),
    trips: reviewDeck('🧳 Days out', 'Museums, attractions and city breaks', [
        ['A guided tour of a car park may sound _____, yet ours proved to be _____.', 'Which words set the expectation and which reverse it?'],
        ['The guide has a gift for making even the history of drainage seem _____.', 'What anecdote might illustrate “a gift for”?'],
        ['Visitors who find the main gallery _____ are likely to find the rooftop exhibition _____.', 'Which type of visitor are you advising?'],
        ['What makes this museum so _____ is that visitors are actively encouraged to touch the exhibits.', 'How does the second half support the opinion?'],
        ['The walk is every bit as _____ as the brochure suggests, though the journey there is _____.', 'Which part confirms the brochure’s claim and which adds a reservation?'],
        ['I was struck by how _____ the city felt just a stone’s throw from the station.', 'What does “a stone’s throw” help readers picture?'],
        ['The prospect of getting lost was _____ at first, but the experience turned out to be _____.', 'How has the reviewer’s attitude changed?'],
        ['Few attractions live up to the hype, but this one really is _____.', 'What evidence would stop this from sounding like an advert?'],
        ['For families on a tight budget, the free walking tour is easily the most _____ option in town.', 'What does “easily” add to this comparison?'],
        ['In stark contrast to the _____ entrance hall, the gardens are _____.', 'Do your two choices justify the word “stark”?']
    ]),
    gadgets: reviewDeck('📱 Apps & gadgets', 'Useful tools and terrible inventions', [
        ['Could an app that reminds you to put down your phone be any more _____?', 'Does the question sound enthusiastic or ironic?'],
        ['At first glance the design looks _____, although a week of daily use proved it to be _____.', 'Why mention the length of the trial?'],
        ['What I found most _____ was the watch congratulating me on a workout while I was eating crisps.', 'Which concrete detail gives the judgement a comic twist?'],
        ['The free version is _____ in its own right, but the paid upgrade is _____.', 'What does “in its own right” acknowledge?'],
        ['The makers claim that revising with this app is _____, a claim best taken with a pinch of salt.', 'How does the final phrase signal scepticism?'],
        ['The tutorial manages to be both _____ and _____, no mean feat for a guide to spreadsheets.', 'Does “no mean feat” sound sincere here?'],
        ['Students who find conventional revision guides _____ may find this alternative _____.', 'How does the sentence target a particular reader?'],
        ['For all its clever features, the app is nowhere near as _____ as its predecessor.', 'What does “nowhere near as” suggest about the size of the difference?'],
        ['As a study aid it is _____, but as a way of putting off actual work it is _____.', 'How does the repeated structure make the joke work?'],
        ['If you want a gadget that makes even brushing your teeth feel _____, look no further.', 'Who might take this recommendation seriously?']
    ]),
    music: reviewDeck('🎧 Music', 'Albums, singles and unlikely duets', [
        ['How often can you honestly say that the sound of a kettle boiling is _____?', 'What answer does the opening question invite?'],
        ['The verses are _____, the chorus _____, and the less you know about the video the better.', 'What word has been left out after “chorus”, and how does that affect the rhythm?'],
        ['I defy anyone to listen to the closing track twice without finding it _____.', 'Does “I defy anyone” sound playful or overconfident here?'],
        ['By stripping the song back to a single voice, the singer turns something _____ into something _____.', 'What specific change explains the difference between the two judgements?'],
        ['The album is never more _____ than when the twins abandon their perfect harmonies and start arguing.', 'Which moment would you pick to illustrate the album at its best?'],
        ['It would be easy to dismiss the new single as _____ were the lyrics not so _____.', 'What saves the single from being dismissed?'],
        ['Listen on headphones and the barely audible conversation in the background becomes _____.', 'How does the instruction give the reader a way to test your opinion?'],
        ['To my ears, the original sounds _____ alongside a remix that is, by any standards, _____.', 'Which judgement is presented as personal and which as general?'],
        ['One track in particular struck a chord with me, largely because its account of leaving home felt _____.', 'How does “largely because” justify a personal response?'],
        ['If your idea of the perfect playlist is something _____ rather than _____, give the deluxe edition a miss.', 'What kind of listener would prefer the shorter edition?']
    ]),
    podcasts: reviewDeck('🎙️ Podcasts', 'Investigations, interviews and audio stories', [
        ['It takes some doing to make a forty-minute discussion about roundabouts sound _____.', 'What does “takes some doing” imply about the presenter’s skill?'],
        ['The presenter’s habit of interrupting guests is _____ in a debate but _____ in a personal interview.', 'Why might the same habit have a different effect in each format?'],
        ['What stayed with me was how _____ a few seconds of silence could be.', 'How does “What stayed with me” shift the focus from summary to response?'],
        ['The further the team dig into the mystery, the more _____ the clues become and the more _____ the official account seems.', 'How does the repeated comparative convey a developing story?'],
        ['In a field crowded with celebrity interviews, this series stands out for making the questions themselves _____.', 'Which question would you quote to support this claim?'],
        ['Listeners expecting something _____ may be in for a shock, as the first episode alone is _____.', 'What expectations might the publicity have created?'],
        ['I had my doubts about an entire series devoted to a missing spoon, yet the opening instalment proved _____.', 'Where does the reviewer start to change their mind?'],
        ['The host comes across as _____ in the studio and _____ out on the street.', 'How does “comes across as” distinguish an impression from a fact?'],
        ['For once, the bonus episode merits a listen in its own right, if only because the outtakes are _____.', 'What does “if only because” offer the reader?'],
        ['My advice would be to skip the _____ trailer and go straight to the first interview, which is _____.', 'Does the second judgement give listeners a reason to follow the advice?']
    ]),
    games: reviewDeck('🎲 Games', 'Board games, video games and friendly rivalries', [
        ['Whoever decided to put a goose in charge of the tutorial deserves a medal for making the first five minutes _____.', 'What does the reviewer praise without using the word “good”?'],
        ['Played alone, the campaign feels _____, but add a friend and it becomes _____.', 'What condition changes the experience for the player?'],
        ['There is something oddly _____ about running a hotel for monsters who insist on sleeping under the beds.', 'What does “oddly” suggest about the reviewer’s own reaction?'],
        ['A rule that looks _____ on the page turns out to be _____ once the dice start rolling.', 'When is the reviewer in a position to judge the rule fairly?'],
        ['It says a great deal about the design that even losing can be _____.', 'How does the choice of “even” help to make the point?'],
        ['The puzzles walk a fine line between _____ and _____, particularly once the lights go out.', 'Which of your words marks the point where a challenge stops being fun?'],
        ['Parents wondering whether the game will keep everyone occupied may find the ten-minute time limit _____.', 'Why is a precise playing time useful to these readers?'],
        ['For a game that prides itself on being _____, the opening level is surprisingly _____.', 'What gap does the reviewer spot between the marketing and the experience?'],
        ['The real test of a party game is whether it still feels _____ after the novelty wears off.', 'Which personal example would show that you played it more than once?'],
        ['Much depends on your fellow players, who can make an otherwise _____ evening utterly _____.', 'Who is responsible for the final verdict here?']
    ]),
    stays: reviewDeck('🛎️ Places to stay', 'Treehouses, hotels and budget escapes', [
        ['As introductions to a luxury hotel go, being handed a torch and a map was _____.', 'What expectations does “luxury” set up for the joke?'],
        ['The view from the balcony was _____, as was the discovery that we shared it with six goats and a remarkably _____ dog.', 'What does “as was” avoid repeating?'],
        ['I can think of few places where waking up at five would feel quite so _____.', 'What detail would explain why an early start was worth it?'],
        ['The cabin seemed _____ by daylight and positively _____ once the wind got up.', 'How does the change in conditions support a second impression?'],
        ['What makes this hostel a cut above the rest is how _____ it feels for someone travelling alone.', 'What evidence could justify calling this hostel “a cut above the rest”?'],
        ['While the rooms are a touch _____ for my taste, the shared spaces are _____.', 'How do “a touch” and “for my taste” soften the criticism?'],
        ['Had I known how _____ the train carriage would be, I might have booked a second night.', 'What does the unreal past tell us about the length of the stay?'],
        ['If you find the idea of sleeping under glass _____, the cheaper alternative is equally _____.', 'What would the reader still need to know about the cheaper option?'],
        ['The owner’s knack for anticipating what guests need made an already memorable stay all the more _____.', 'Name a small favour that would bring the owner’s character to life.'],
        ['The brochure makes the climb to the treehouse sound _____, a description I found _____ by the third ladder.', 'How does the last detail invite the reader to question the brochure?']
    ]),
    courses: reviewDeck('🖌️ Classes & courses', 'Lessons, workshops and new skills', [
        ['Until last Saturday, I would never have imagined that learning to repair a bicycle could be _____.', 'Why might a sceptical reader trust a former sceptic?'],
        ['The tutor made juggling look _____, which made my own encounter with three oranges all the more _____.', 'How does the contrast between watching and doing create humour?'],
        ['What took me by surprise was how _____ it felt to share a first draft with complete strangers.', 'What does this reveal about the atmosphere of the workshop?'],
        ['The pace, though _____ for an absolute beginner, struck my more experienced partner as _____.', 'How does a second perspective help readers choose the right level?'],
        ['If the thought of speaking in public leaves you cold, you may find this tutor’s approach _____.', 'How could the next sentence reassure a nervous speaker?'],
        ['There is no denying that the demonstrations are _____, but the individual feedback is every bit as _____.', 'What does “every bit as” add to this comparison?'],
        ['To judge by the queue for the next session, I was by no means alone in finding the workshop _____.', 'What observation supports the claim about other people’s opinions?'],
        ['The course promises to make grammar _____, a claim that seemed _____ until the teacher brought out a puppet theatre.', 'What event changed the reviewer’s attitude to the promise?'],
        ['For anyone tempted to take up pottery, the chance to try the wheel before paying for a term is _____.', 'Which practical consideration matters most to a newcomer?'],
        ['Whether you come away thinking the class was _____ or _____ may depend on how much flour you have to wash out of your hair.', 'How does the last detail qualify the verdict with humour?']
    ]),
    shops: reviewDeck('🛍️ Shops & services', 'Bargains, deliveries and customer care', [
        ['There is a lot to be said for a bookshop that makes browsing feel _____.', 'How does this opening give praise a conversational tone?'],
        ['The window display promised something _____, yet the moment I stepped inside the atmosphere felt _____.', 'What could the reviewer have seen inside to justify the shift?'],
        ['A delivery service that asks you to collect your own parcel strikes me as _____.', 'Which words make this sound like a personal judgement?'],
        ['Helpful though the staff were, I found the returns policy _____ and the paperwork _____.', 'What does the opening concession protect the staff from?'],
        ['It was only when my zip broke that I realised just how _____ the repair service was.', 'Why is a problem a useful test of a service?'],
        ['Bargain hunters may find the market _____, whereas anyone in a hurry is likely to find it _____.', 'How do the two groups of shoppers differ in what they value?'],
        ['What really sold me on the rental scheme was how _____ it made trying a new instrument feel.', 'What does “sold me on” mean when nothing has been bought?'],
        ['Judged purely on speed, the service was _____, but as an exercise in customer care it was _____.', 'Which criterion should carry more weight in the final verdict?'],
        ['Few things sum up this shop better than the _____ sight of its owner gift-wrapping a single grape.', 'What does the anecdote imply about the owner?'],
        ['If you can put up with a checkout process that feels _____, the selection on offer is _____.', 'Is the reward worth the inconvenience for your intended reader?']
    ])
};

/*
 * Each pattern pairs a specific scene with a writing question. Each theme
 * gets one version of the pattern. Only the five-underscore gaps are played.
 */
function addFrame(sentence, tip, scenes) {
    for (const [topic, scene] of Object.entries(scenes)) {
        const [a, b] = Array.isArray(scene) ? scene : [scene];
        const text = sentence.replace('{a}', a).replace('{b}', b);
        blackCardDecks[topic].cards.push({ text, tip });
    }
}

// Hooks and first impressions

addFrame(
    'I went in expecting very little, so how did {a} end up being _____?',
    'What makes the change of heart worth reading about?',
    {
        film: 'a documentary about lost umbrellas',
        books: 'a memoir told through receipts',
        food: 'a lunch made entirely from leftovers',
        events: 'a lunchtime recital in a tram depot',
        trips: 'a visit to an abandoned pumping station',
        gadgets: 'a week with an electronic shopping list',
        music: 'a record made on a broken piano',
        podcasts: 'an interview with a professional queue manager',
        games: 'an evening spent arranging virtual furniture',
        stays: 'a night in a converted signal box',
        courses: 'a crash course in bookbinding',
        shops: 'a trip to the city’s smallest second-hand shop'
    }
);

addFrame(
    'It takes a certain amount of nerve to {a}, but the result is _____.',
    'Does your choice make the risk sound worthwhile?',
    {
        film: 'open a thriller with twelve minutes of knitting',
        books: 'give the family hamster the final chapter',
        food: 'serve breakfast on a garden shovel',
        events: 'invite the audience to rewrite the ending',
        trips: 'let visitors choose the route by tossing a coin',
        gadgets: 'replace every button with a whistle command',
        music: 'record a love song in a laundrette',
        podcasts: 'hand the microphone to the person being investigated',
        games: 'make the player negotiate with the final boss over tea',
        stays: 'turn a lighthouse into a honeymoon suite',
        courses: 'teach a dance routine without playing any music',
        shops: 'let customers put a price on their own haircut'
    }
);

addFrame(
    'On the face of it, {a} sounds _____, yet {b} makes the whole idea seem _____.',
    'What does the second detail reveal that the first impression misses?',
    {
        film: ['a musical set in a library', 'the whispered opening number'],
        books: ['a novel with no letter “e”', 'the narrator’s obsession with spelling'],
        food: ['a menu with no prices', 'the waiter’s offer to accept a drawing'],
        events: ['a ballet on roller skates', 'the sight of the sloping stage'],
        trips: ['a night tour of the zoo', 'the guide’s collection of night-vision goggles'],
        gadgets: ['a toothbrush with its own social network', 'the weekly brushing league'],
        music: ['an album of nursery rhymes', 'the addition of a brass band'],
        podcasts: ['a show about abandoned hobbies', 'the host’s failed attempt at beekeeping'],
        games: ['a game with no winners', 'the final round of mutual compliments'],
        stays: ['a bedroom built into a cliff', 'the glass floor'],
        courses: ['a silent cookery class', 'the tutor’s extraordinary range of facial expressions'],
        shops: ['a shop with no tills', 'the honesty box by the door']
    }
);

addFrame(
    'You know you’re in for something _____ when {a}.',
    'What clues does the opening incident give about the rest of the experience?',
    {
        film: 'the opening credits list a pigeon as executive producer',
        books: 'the dedication asks the reader for an alibi',
        food: 'the bread basket arrives wearing a seat belt',
        events: 'the conductor hands out earplugs',
        trips: 'your guide introduces herself as a former escape artist',
        gadgets: 'your new alarm clock asks you to justify hitting snooze',
        music: 'the first note is played on a bicycle pump',
        podcasts: 'the presenter starts by apologising to an entire village',
        games: 'the instructions tell you to hide the instructions',
        stays: 'the receptionist asks whether you are afraid of heights',
        courses: 'the tutor writes “Failure welcome” across the board',
        shops: 'the assistant measures your feet before selling you a hat'
    }
);

addFrame(
    'Given {a}, I had braced myself for something _____, only to find the experience _____.',
    'How does “only to find” signal an unexpected outcome?',
    {
        film: 'the three-hour running time',
        books: 'the family tree spread over four pages',
        food: 'the warning printed beside the chilli symbol',
        events: 'the stern announcement about audience participation',
        trips: 'the number of steps marked on the map',
        gadgets: 'the size of the instruction manual',
        music: 'the singer’s reputation for ten-minute solos',
        podcasts: 'the rather grim title of the series',
        games: 'the tiny army of cardboard accountants in the box',
        stays: 'the hostel’s midnight curfew',
        courses: 'the list of equipment we were told to bring',
        shops: 'the maze of ropes outside the fitting rooms'
    }
);

addFrame(
    'If ever there was a test of whether {a} could be _____, this was it.',
    'How would you answer the implied question in the very next sentence?',
    {
        film: 'a sequel without its original cast',
        books: 'a biography of someone who never left home',
        food: 'a five-course meal on a student budget',
        events: 'a magic show in broad daylight',
        trips: 'a rainy afternoon at the seaside',
        gadgets: 'a phone stripped of all its apps',
        music: 'an entire album of drum solos',
        podcasts: 'a debate between two people who agree',
        games: 'a detective game in which everyone knows the culprit',
        stays: 'a hotel room without a window',
        courses: 'an online lesson in stage presence',
        shops: 'a supermarket run at midnight'
    }
);

addFrame(
    'There’s a world of difference between making {a} look _____ and making it feel _____.',
    'Which word describes surface appeal and which describes the actual experience?',
    {
        film: 'a journey through space',
        books: 'life in a medieval village',
        food: 'a meal for one',
        events: 'an improvised dance routine',
        trips: 'a walk along the cliff edge',
        gadgets: 'a new piece of software',
        music: 'a band’s first music video',
        podcasts: 'a recording studio tour',
        games: 'a virtual roller coaster',
        stays: 'a weekend in a shepherd’s hut',
        courses: 'a woodworking project',
        shops: 'a visit to the flagship store'
    }
);

addFrame(
    'I can see why {a} might find {b} _____, although to me it felt _____.',
    'How does acknowledging another audience make the verdict sound fairer?',
    {
        film: ['fans of the original', 'the new voice cast'],
        books: ['regular readers of the series', 'the return of a minor character'],
        food: ['diners with a sweet tooth', 'the chocolate tasting menu'],
        events: ['opera lovers', 'the modern setting'],
        trips: ['keen photographers', 'the ban on tripods'],
        gadgets: ['experienced editors', 'the stripped-back toolbar'],
        music: ['long-standing fans', 'the change of direction'],
        podcasts: ['listeners who enjoy a mystery', 'the absence of a clear answer'],
        games: ['competitive players', 'the cooperative ending'],
        stays: ['light sleepers', 'the sound of waves outside'],
        courses: ['absolute beginners', 'the lack of a fixed syllabus'],
        shops: ['regular customers', 'the new self-service system']
    }
);

// Concrete evidence and details

addFrame(
    'What makes {a} feel so _____ is {b}.',
    'Which specific detail earns the adjective you chose?',
    {
        film: ['the final shot', 'the empty chair in the foreground'],
        books: ['the prose', 'the absence of punctuation'],
        food: ['the signature dish', 'a faint hint of woodsmoke'],
        events: ['the set', 'a single door that leads nowhere'],
        trips: ['the old harbour', 'the sound of ropes tapping against masts'],
        gadgets: ['the interface', 'the use of hand-drawn icons'],
        music: ['the title track', 'a recording of the singer’s childhood street'],
        podcasts: ['the opening monologue', 'the faint ticking of a clock'],
        games: ['the underwater level', 'the way voices fade into bubbles'],
        stays: ['the courtyard', 'the scent of jasmine after dark'],
        courses: ['the opening exercise', 'the fact that nobody knows whose work they are judging'],
        shops: ['the window display', 'the use of objects rescued from the local tip']
    }
);

addFrame(
    'Take {a}, for instance, which starts off _____ and grows increasingly _____.',
    'Why might a reviewer move from a broad claim to a single example?',
    {
        film: 'the dinner scene',
        books: 'the chapter on the expedition',
        food: 'the chef’s mystery menu',
        events: 'the exchange between the two clowns',
        trips: 'the climb to the summit',
        gadgets: 'the daily fitness challenge',
        music: 'the six-minute instrumental',
        podcasts: 'the conversation with the lighthouse keeper',
        games: 'the race against the postman',
        stays: 'the walk from reception to the tents',
        courses: 'the debate on school uniforms',
        shops: 'the automated exchange over a missing delivery'
    }
);

addFrame(
    'Even {a} seems _____ once {b}.',
    'What later discovery changes the meaning of an earlier detail?',
    {
        film: ['a glimpse of a red scarf', 'we learn who knitted it'],
        books: ['the title of the first chapter', 'the narrator’s identity is revealed'],
        food: ['the empty fish tank', 'the chef announces the catch of the day'],
        events: ['a cough from the back row', 'the lights come up on a second stage'],
        trips: ['the rusty bell at the entrance', 'the guide explains the evacuation drill'],
        gadgets: ['the tiny lock symbol', 'you discover which files the app can share'],
        music: ['the distant sound of a train', 'you read the dedication on the sleeve'],
        podcasts: ['the gap in the recording', 'the producer explains what was cut'],
        games: ['the mirror on the landing', 'your reflection starts moving independently'],
        stays: ['the pair of boots beside the bed', 'you see the path to the bathroom'],
        courses: ['the pile of old newspapers', 'the instructor hands everyone a tin of paint'],
        shops: ['the handwritten sign by the door', 'you learn how the shop got its name']
    }
);

addFrame(
    'It’s one thing to describe {a} as _____ and quite another to explain why it feels so _____.',
    'Give an example that would turn this judgement into an explanation.',
    {
        film: 'the unlikely friendship at the heart of the film',
        books: 'the narrator’s account of the storm',
        food: 'the ritual of pouring tea at the table',
        events: 'the entrance of the masked dancers',
        trips: 'the view through the old telescope',
        gadgets: 'the experience of using a folding phone',
        music: 'the final chord of the album',
        podcasts: 'the account of a family reunion',
        games: 'the moment you open the last envelope',
        stays: 'the silence in a snowbound cabin',
        courses: 'the first attempt at drawing a live model',
        shops: 'the personal attention you receive here'
    }
);

addFrame(
    'A case in point is {a}, where {b} makes the experience _____.',
    'What general claim could “a case in point” be illustrating?',
    {
        film: ['the wedding sequence', 'the lack of music'],
        books: ['the final diary entry', 'a sudden switch to the present tense'],
        food: ['the dessert counter', 'a live commentary from the pastry chef'],
        events: ['the second act', 'the disappearance of the orchestra'],
        trips: ['the butterfly house', 'the freedom to wander off the path'],
        gadgets: ['the calendar screen', 'a running total of meetings avoided'],
        music: ['the acoustic version', 'the crackle of an old record player'],
        podcasts: ['the episode on city life', 'a recording made inside a lift'],
        games: ['the practice arena', 'the freedom to invent your own rules'],
        stays: ['the roof terrace', 'the sight of planes passing overhead'],
        courses: ['the feedback session', 'the use of anonymous examples'],
        shops: ['the collection desk', 'a display showing exactly who is next']
    }
);

addFrame(
    'It is {a} that makes {b} seem _____ rather than _____.',
    'Read the sentence without “It is … that”. What gets less emphasis?',
    {
        film: ['the actor’s perfect timing', 'a familiar joke'],
        books: ['a scattering of spelling mistakes', 'the child’s letter'],
        food: ['the chef’s explanation', 'an unusual combination of flavours'],
        events: ['the warmth of the applause', 'a visibly nervous debut'],
        trips: ['the choice of an old railway track', 'the cycling route'],
        gadgets: ['the gentle vibration', 'a reminder to take a break'],
        music: ['the tremor in the singer’s voice', 'a familiar line'],
        podcasts: ['the interviewer’s refusal to rush', 'a long pause'],
        games: ['the ability to rewind', 'a tricky jump'],
        stays: ['the basket of local produce', 'a self-catering stay'],
        courses: ['the tutor’s willingness to make mistakes', 'a public demonstration'],
        shops: ['the staff’s attention to detail', 'a simple gift']
    }
);

addFrame(
    'There are moments of genuine brilliance, most notably when {a}, with _____ results.',
    'How does “most notably” guide the reader towards the strongest evidence?',
    {
        film: 'a routine weather forecast turns into a confession',
        books: 'the same argument is retold by the family dog',
        food: 'the chef pairs strawberries with black pepper',
        events: 'the chorus suddenly starts singing from the balconies',
        trips: 'the guide projects old photographs onto the buildings',
        gadgets: 'the camera removes the crowd from your holiday photo',
        music: 'the choir takes over the guitar solo',
        podcasts: 'a caller corrects the expert live on air',
        games: 'the map folds itself into a boat',
        stays: 'the ceiling slides back to reveal the stars',
        courses: 'the teacher swaps roles with the youngest pupil',
        shops: 'the tailor turns an old curtain into a jacket'
    }
);

addFrame(
    'For sheer impact, {a} is _____, but it’s {b} that I found _____.',
    'Which detail is likely to stay with the reviewer longest?',
    {
        film: ['the avalanche', 'the silence afterwards'],
        books: ['the opening line', 'the final handwritten note'],
        food: ['the towering wedding cake', 'the tiny lemon biscuit'],
        events: ['the fireworks display', 'the lone violinist'],
        trips: ['the glass bridge', 'the walk beneath it'],
        gadgets: ['the giant screen', 'the way it adapts to sunlight'],
        music: ['the wall of sound', 'the unaccompanied vocal'],
        podcasts: ['the dramatic reconstruction', 'the witness’s unedited account'],
        games: ['the battle with the giant', 'the walk home through the empty village'],
        stays: ['the marble staircase', 'the note left on my pillow'],
        courses: ['the demonstration', 'the tutor’s quiet word of advice'],
        shops: ['the neon shopfront', 'the craftsperson working in the window']
    }
);

// Concessions and criticism

addFrame(
    'With the possible exception of {a}, I found the whole thing _____.',
    'Does naming one exception make the verdict more convincing?',
    {
        film: 'the rather long dream sequence',
        books: 'the appendix on family finances',
        food: 'a curious experiment with beetroot',
        events: 'the compère’s running commentary',
        trips: 'the obligatory stop at the souvenir shop',
        gadgets: 'the initial pairing process',
        music: 'a cover of an old football chant',
        podcasts: 'the weekly phone-in',
        games: 'the section in which you play as a potato',
        stays: 'the breakfast arrangements',
        courses: 'a lecture on the history of glue',
        shops: 'the business of finding a parking space'
    }
);

addFrame(
    'I would have been tempted to call {a} _____ had it not been for {b}.',
    'Which single reservation stops the reviewer making a stronger claim?',
    {
        film: ['the film', 'the last-minute change of tone'],
        books: ['the collection', 'the inclusion of three unfinished stories'],
        food: ['the tasting menu', 'a rather ambitious use of anchovies'],
        events: ['the performance', 'an unfortunate incident with a trapdoor'],
        trips: ['the excursion', 'the journey back in a leaking boat'],
        gadgets: ['the translation tool', 'its treatment of my surname'],
        music: ['the band’s comeback', 'the decision to release two tracks early'],
        podcasts: ['the investigation', 'the absence of a second opinion'],
        games: ['the board game', 'the sheer amount of time needed to set it up'],
        stays: ['the campsite', 'the constant hum of a generator'],
        courses: ['the workshop', 'the shortage of materials'],
        shops: ['the booking service', 'the string of unexpected charges']
    }
);

addFrame(
    'Admittedly, {a} is _____, but that hardly excuses {b} being _____.',
    'How much sympathy does “hardly excuses” leave for the first point?',
    {
        film: ['the animation', 'the dialogue'],
        books: ['the historical research', 'the central character'],
        food: ['the presentation', 'the food itself'],
        events: ['the choreography', 'the recorded soundtrack'],
        trips: ['the scenery', 'the commentary'],
        gadgets: ['the camera', 'the battery life'],
        music: ['the production', 'the songwriting'],
        podcasts: ['the research', 'the editing'],
        games: ['the artwork', 'the rule book'],
        stays: ['the location', 'the state of the bathroom'],
        courses: ['the subject matter', 'the course material'],
        shops: ['the range of products', 'the after-sales service']
    }
);

addFrame(
    'I wouldn’t go so far as to call {a} _____, although I can see why others might.',
    'Make the verdict firmer by removing the polite qualification.',
    {
        film: 'the director’s first attempt at comedy',
        books: 'the novelist’s treatment of grief',
        food: 'the chef’s take on a traditional pie',
        events: 'the decision to cast a child as the mayor',
        trips: 'the much-advertised “secret” beach',
        gadgets: 'the latest update',
        music: 'the sudden change of lead singer',
        podcasts: 'the decision to release the interviews in full',
        games: 'the introduction of a time limit',
        stays: 'the hotel’s policy on pets',
        courses: 'the emphasis on working in pairs',
        shops: 'the new points scheme'
    }
);

addFrame(
    'For all that {a} looks _____, I found it _____ to {b}.',
    'What does the reviewer learn by trying something out?',
    {
        film: ['the director’s cut', 'sit through a fourth ending'],
        books: ['the illustrated edition', 'follow the story across the folds'],
        food: ['the chocolate sculpture', 'watch the waiter break it up'],
        events: ['the stage extension', 'see the actors from the cheap seats'],
        trips: ['the new viewing platform', 'get a clear photograph from it'],
        gadgets: ['the portable keyboard', 'type a long message on it'],
        music: ['the limited edition', 'get the record out of its sleeve'],
        podcasts: ['the episode guide', 'work out where the story begins'],
        games: ['the control panel', 'land a spaceship using only two keys'],
        stays: ['the rooftop pool', 'swim with the whole city watching'],
        courses: ['the finished basket', 'make one without help'],
        shops: ['the automatic checkout', 'persuade it to recognise a banana']
    }
);

addFrame(
    '{a} is by turns _____ and _____, sometimes within the space of {b}.',
    'What effect does the short time span have on this assessment?',
    {
        film: ['The relationship between the leads', 'a single glance'],
        books: ['The narrator’s voice', 'a single paragraph'],
        food: ['The table service', 'one course'],
        events: ['The comedian’s delivery', 'a single sentence'],
        trips: ['The coastal scenery', 'a few hundred metres'],
        gadgets: ['The voice assistant', 'one conversation'],
        music: ['The arrangement', 'a few bars'],
        podcasts: ['The guest’s account', 'a single breath'],
        games: ['The mood of the game', 'a single move'],
        stays: ['The atmosphere in the dormitory', 'a few minutes'],
        courses: ['The pace of the lesson', 'one exercise'],
        shops: ['The advice on offer', 'a single fitting']
    }
);

addFrame(
    'What might, in less capable hands, have seemed _____ works remarkably well here thanks to {a}.',
    'How does the phrase between the commas give credit to the people involved?',
    {
        film: 'the chemistry between the two leads',
        books: 'a translator with a fine ear for slang',
        food: 'a chef who knows exactly when to stop',
        events: 'a director with a flair for physical comedy',
        trips: 'the ranger’s easy manner with children',
        gadgets: 'the designers’ attention to how people hold a phone',
        music: 'the restraint of the string section',
        podcasts: 'the producer’s use of archive recordings',
        games: 'the designers’ willingness to laugh at themselves',
        stays: 'a host who knows when to leave guests alone',
        courses: 'a tutor who remembers what being a beginner feels like',
        shops: 'the assistant’s eye for colour'
    }
);

addFrame(
    'I could have done without {a}, which I found _____ even by the standards of {b}.',
    'How does “could have done without” express a reservation?',
    {
        film: ['the slow-motion farewell', 'a romantic comedy'],
        books: ['the glossary of invented vegetables', 'a fantasy novel'],
        food: ['the speech about the origins of each potato', 'a tasting menu'],
        events: ['the half-hour sound check', 'a school reunion concert'],
        trips: ['the compulsory group photograph', 'a package tour'],
        gadgets: ['the pop-up reminding me to breathe', 'a wellness app'],
        music: ['the eight-minute triangle solo', 'an experimental album'],
        podcasts: ['the advert read in a whisper', 'a late-night show'],
        games: ['the rules about imaginary currency', 'a strategy game'],
        stays: ['the towel-folding demonstration', 'a themed hotel'],
        courses: ['the competition to name every bone in the foot', 'a dance class'],
        shops: ['the countdown over the loudspeaker', 'a closing-down sale']
    }
);

addFrame(
    'To give credit where it’s due, {a} is _____, even if {b} remains _____.',
    'Which half of the sentence would you expect to follow a critical paragraph?',
    {
        film: ['the plot twist', 'the motive behind it'],
        books: ['the new translation', 'the ending'],
        food: ['the welcome', 'the ordering system'],
        events: ['the lighting', 'the set'],
        trips: ['the new trail', 'the road leading to it'],
        gadgets: ['the redesigned screen', 'the menu system'],
        music: ['the opening track', 'the rest of the album'],
        podcasts: ['the presenter’s apology', 'the explanation'],
        games: ['the new level', 'the scoring system'],
        stays: ['the renovated lobby', 'the lift'],
        courses: ['the revised textbook', 'the marking scheme'],
        shops: ['the speed of the refund', 'the complaints procedure']
    }
);

addFrame(
    'What one person might consider _____, another could easily find _____, especially {a}.',
    'How could you make “one person” more specific for your target audience?',
    {
        film: 'in a film promoted as suitable for the whole family',
        books: 'in a novel aimed at reluctant readers',
        food: 'when the bill comes to half a week’s wages',
        events: 'in a show advertised as an evening of light entertainment',
        trips: 'on a tour that starts before sunrise',
        gadgets: 'in a device designed for daily use',
        music: 'on a record intended to help people sleep',
        podcasts: 'in a series intended for the morning commute',
        games: 'in a game aimed at young children',
        stays: 'in a room advertised as a quiet retreat',
        courses: 'on a course with no entry requirements',
        shops: 'when the service costs more than the product'
    }
);

// Comparisons and changes of view

addFrame(
    'For me, {a} tipped the balance in favour of {b}, which felt _____ throughout.',
    'What other factor could reasonably have tipped the balance the other way?',
    {
        film: ['the more convincing dialogue', 'the subtitled version'],
        books: ['the quality of the illustrations', 'the hardback'],
        food: ['the chance to watch the cooks at work', 'the counter service'],
        events: ['the smaller audience', 'the matinee'],
        trips: ['the promise of a swim', 'the riverside route'],
        gadgets: ['the absence of adverts', 'the paid version'],
        music: ['the warmth of the vocals', 'the live recording'],
        podcasts: ['the shorter running time', 'the edited interview'],
        games: ['the freedom to explore', 'the story mode'],
        stays: ['the shared kitchen', 'the smaller hostel'],
        courses: ['the daily contact with a tutor', 'the intensive course'],
        shops: ['the option to try before buying', 'the in-store experience']
    }
);

addFrame(
    '{a} has the edge over {b} in one respect at least, since it manages to be _____ without being _____.',
    'How does “in one respect at least” limit the scope of the comparison?',
    {
        film: ['The pilot', 'the rest of the series'],
        books: ['The graphic adaptation', 'the original novel'],
        food: ['The street stall', 'the restaurant next door'],
        events: ['The touring version', 'the original production'],
        trips: ['The ferry ride', 'the coach trip'],
        gadgets: ['The desktop version', 'the mobile app'],
        music: ['The acoustic set', 'the studio album'],
        podcasts: ['The weekly edition', 'the daily bulletin'],
        games: ['The card game', 'the digital version'],
        stays: ['The guesthouse', 'the hotel across the road'],
        courses: ['The evening class', 'the online course'],
        shops: ['The independent shop', 'the national chain']
    }
);

addFrame(
    'Just as {a} can be _____, so too can {b}.',
    'What does the analogy tell the reader that a plain description would leave out?',
    {
        film: ['a faded family photograph', 'this grainy home movie'],
        books: ['a conversation overheard on a train', 'this collection of letters'],
        food: ['a slightly lopsided birthday cake', 'the handmade pasta'],
        events: ['a rehearsal caught on camera', 'this deliberately unfinished show'],
        trips: ['a hand-drawn map', 'the winding route through the old town'],
        gadgets: ['an old typewriter', 'the noisy mechanical keyboard'],
        music: ['an out-of-tune pub piano', 'the singer’s cracked voice'],
        podcasts: ['a late-night chat with a friend', 'the rambling final episode'],
        games: ['a rainy afternoon with a jigsaw', 'this slow-paced puzzle'],
        stays: ['a weekend at a favourite aunt’s', 'this family-run guesthouse'],
        courses: ['a session of doodling in the margins', 'the drawing class'],
        shops: ['a rummage through an attic', 'the jumble of objects in the basement']
    }
);

addFrame(
    'I came away with the distinct impression that {a} mattered more than {b}, which I found _____.',
    'How does “the distinct impression” signal confidence without claiming proof?',
    {
        film: ['looking impressive', 'telling a coherent story'],
        books: ['sounding clever', 'creating believable characters'],
        food: ['photographing the food', 'eating it'],
        events: ['getting a laugh', 'staying in character'],
        trips: ['keeping to the schedule', 'enjoying the view'],
        gadgets: ['collecting data', 'helping the user'],
        music: ['reaching the charts', 'finding a distinctive sound'],
        podcasts: ['being first with the story', 'checking the facts'],
        games: ['collecting badges', 'solving the mystery'],
        stays: ['looking good in the brochure', 'getting a decent night’s sleep'],
        courses: ['passing the final test', 'enjoying the subject'],
        shops: ['selling extras', 'solving my problem']
    }
);

addFrame(
    'Compared with {a}, {b} feels less _____ but considerably more _____.',
    'Which of these qualities matters more to the reader you have in mind?',
    {
        film: ['the explosive opening', 'the last half-hour'],
        books: ['the author’s adult fiction', 'her first novel for teenagers'],
        food: ['the elaborate evening menu', 'the set lunch'],
        events: ['the opening speech', 'the unscripted question session'],
        trips: ['the main square', 'the market hidden behind it'],
        gadgets: ['the expensive flagship model', 'the budget alternative'],
        music: ['the original release', 'the new mix'],
        podcasts: ['the scripted introduction', 'the conversation that follows'],
        games: ['the first-person view', 'the view from above'],
        stays: ['the main hotel', 'the annex next door'],
        courses: ['the private lesson', 'the group class'],
        shops: ['the high-street showroom', 'the warehouse outlet']
    }
);

addFrame(
    'There is little to choose between the two until {a}, at which point one seems _____ and the other _____.',
    'Name both alternatives in a sentence that could come immediately before this one.',
    {
        film: 'you see how each director handles the same scene',
        books: 'you hear the two narrators attempt the local accent',
        food: 'you sample the house speciality at each restaurant',
        events: 'the two singers attempt the encore',
        trips: 'the paths reach the edge of the forest',
        gadgets: 'you try to use both cameras in poor light',
        music: 'the two versions reach the chorus',
        podcasts: 'the presenters tackle the same difficult question',
        games: 'you try both versions with six players',
        stays: 'you ask each hotel about late arrivals',
        courses: 'you compare the tutors’ comments on the same essay',
        shops: 'you try to return an unwanted gift'
    }
);

addFrame(
    'Nothing quite prepared me for how _____ {a} would be, especially {b}.',
    'Which of the two details narrows the focus of the judgement?',
    {
        film: ['the film’s soundtrack', 'the lullaby in the lift'],
        books: ['the illustrations', 'the fold-out map of the mind'],
        food: ['the first course', 'the frozen cucumber soup'],
        events: ['the interval entertainment', 'the tap-dancing usher'],
        trips: ['the old town at dawn', 'the riverside fish market'],
        gadgets: ['the vibration feature', 'the simulated heartbeat'],
        music: ['the percussion', 'the rhythm tapped out on a suitcase'],
        podcasts: ['the final recording', 'the voices of the volunteers'],
        games: ['the scenery', 'the city built on the back of a whale'],
        stays: ['the welcome', 'the handwritten poem on the door'],
        courses: ['the first lesson', 'the exercise involving a blindfold'],
        shops: ['the packaging', 'the tiny suit for the spare button']
    }
);

addFrame(
    'At first, this exercise in {a} seems _____, but it gradually turns into something far more _____.',
    'How does “gradually” change the pace of this miniature account?',
    {
        film: 'visual storytelling',
        books: 'historical reconstruction',
        food: 'combining sweet and savoury flavours',
        events: 'comic timing',
        trips: 'map reading',
        gadgets: 'tracking your spending',
        music: 'mixing musical styles',
        podcasts: 'tracing a family tree',
        games: 'keeping a virtual village alive',
        stays: 'living without electricity',
        courses: 'writing from memory',
        shops: 'comparing prices'
    }
);

addFrame(
    'What a pity, then, that {a} should be so _____.',
    'What praise would make sense immediately before the word “then”?',
    {
        film: 'the villain’s long-awaited entrance',
        books: 'the explanation of the central mystery',
        food: 'the choice of vegetarian dishes',
        events: 'the finale to an otherwise lively evening',
        trips: 'the visitor centre at the top',
        gadgets: 'the one feature you use every day',
        music: 'the only duet on the record',
        podcasts: 'the answer to the opening question',
        games: 'the reward for completing every challenge',
        stays: 'the room reserved for families',
        courses: 'the only practical assignment',
        shops: 'the process of cancelling an order'
    }
);

addFrame(
    'One minute {a} seems _____ and the next it feels _____, and therein lies much of the appeal.',
    'Does the sudden change account for the appeal or undermine it?',
    {
        film: 'the deserted seaside town',
        books: 'the world seen through the child’s eyes',
        food: 'the atmosphere at the communal table',
        events: 'the banter between the two performers',
        trips: 'the landscape beyond the train window',
        gadgets: 'the experience of exploring the virtual gallery',
        music: 'the melody from the old music box',
        podcasts: 'the story of the anonymous letter',
        games: 'the prospect of another round',
        stays: 'the sound of the storm on the tent',
        courses: 'the challenge of speaking without notes',
        shops: 'the hunt for a bargain'
    }
);

addFrame(
    'Had {a} been even half as _____ as {b}, I’d have been singing its praises.',
    'Which part actually earns the praise in this conditional sentence?',
    {
        film: ['the sequel', 'its trailer'],
        books: ['the story', 'its opening sentence'],
        food: ['the food', 'the view from our table'],
        events: ['the script', 'the cast'],
        trips: ['the destination', 'the journey'],
        gadgets: ['the software', 'the advertising campaign'],
        music: ['the album', 'the first single'],
        podcasts: ['the interview', 'the teaser'],
        games: ['the gameplay', 'the artwork'],
        stays: ['the room', 'its description online'],
        courses: ['the teaching', 'the introductory talk'],
        shops: ['the service', 'the shopfront']
    }
);

addFrame(
    'If {a} seems _____ at first, give it {b} and see whether it still strikes you as _____.',
    'How long is the reader being asked to reserve judgement?',
    {
        film: ['the film’s unusual visual style', 'ten minutes'],
        books: ['the narrator’s voice', 'a chapter'],
        food: ['the house blend', 'a second sip'],
        events: ['the pace of the play', 'another scene'],
        trips: ['the unfamiliar street plan', 'a short walk'],
        gadgets: ['the new control system', 'a couple of days'],
        music: ['the rhythm', 'a few bars'],
        podcasts: ['the presenter’s sense of humour', 'an episode'],
        games: ['the scoring system', 'two rounds'],
        stays: ['the idea of sharing a kitchen', 'one evening'],
        courses: ['the method', 'a week of practice'],
        shops: ['the layout', 'a second visit']
    }
);

addFrame(
    'I’d happily {a} all over again, if only for the chance to see whether {b} still seemed _____.',
    'How strongly does the promise of a repeat visit or experience recommend it?',
    {
        film: ['sit through the trilogy', 'the very first scene'],
        books: ['read the series', 'the detective’s first mistake'],
        food: ['queue for an hour', 'the famous sandwich'],
        events: ['buy a ticket', 'the unscripted ending'],
        trips: ['make the climb', 'the view at sunrise'],
        gadgets: ['borrow the headset', 'the sensation of flying'],
        music: ['play the album', 'the hidden track'],
        podcasts: ['listen to the whole investigation', 'the suspect’s first answer'],
        games: ['start from scratch', 'the first challenge'],
        stays: ['book the same room', 'the view of the harbour'],
        courses: ['take the course', 'the final exam'],
        shops: ['visit the market', 'the search for the perfect coat']
    }
);

addFrame(
    'Some will find {a} _____, others _____, but few are likely to forget {b}.',
    'Which point does the reviewer expect both sides to agree on?',
    {
        film: ['the director’s humour', 'the job interview in a canoe'],
        books: ['the author’s use of dialect', 'the grandmother’s last words'],
        food: ['the dinner entertainment', 'the exploding chocolate globe'],
        events: ['the lead singer’s costume', 'the moment it lit up'],
        trips: ['the sculpture trail', 'the enormous bronze snail'],
        gadgets: ['the built-in coach', 'its daily pep talk'],
        music: ['the choice of instruments', 'the solo on a garden hose'],
        podcasts: ['the guest’s bluntness', 'his verdict on the royal biscuits'],
        games: ['the game’s sense of humour', 'the trial of the missing sock'],
        stays: ['the house rules', 'the compulsory sunrise whistle'],
        courses: ['the tutor’s style', 'her way of teaching fractions with pizza'],
        shops: ['the new uniforms', 'the hats shaped like teapots']
    }
);

// Audience and recommendations

addFrame(
    'Anyone on the lookout for something _____ would do well to {a}.',
    'How does “would do well to” differ in tone from a direct command?',
    {
        film: 'catch the late screening before it leaves the cinema',
        books: 'borrow this slim volume from the library',
        food: 'venture beyond the tourist strip for lunch',
        events: 'keep an eye out for the next tour',
        trips: 'set aside a morning for the riverside trail',
        gadgets: 'try the free demo before committing to a subscription',
        music: 'seek out the original vinyl release',
        podcasts: 'start with the special on disappearing languages',
        games: 'round up three friends and give this a go',
        stays: 'ask for the room above the bakery',
        courses: 'sign up for the Saturday workshop',
        shops: 'pay the weekend makers’ market a visit'
    }
);

addFrame(
    'As long as you don’t mind {a}, you’ll find {b} _____ enough to warrant a second look.',
    'Which objection does the reviewer anticipate before making a recommendation?',
    {
        film: ['reading subtitles', 'this small-budget thriller'],
        books: ['keeping track of three different timelines', 'this debut novel'],
        food: ['sharing a bench with strangers', 'the lunchtime deal'],
        events: ['standing for the entire performance', 'this new production'],
        trips: ['getting a little mud on your shoes', 'the nature reserve'],
        gadgets: ['charging it every evening', 'the pocket projector'],
        music: ['a little background hiss', 'the restored concert footage'],
        podcasts: ['listening out of sequence', 'the illustrated episode guide'],
        games: ['a steep learning curve', 'the expansion pack'],
        stays: ['climbing four flights of stairs', 'the top-floor studio'],
        courses: ['doing some reading in advance', 'the summer programme'],
        shops: ['sifting through boxes', 'the collection of vintage records']
    }
);

addFrame(
    '{a} alone makes this worth {b}, provided you enjoy something a little _____.',
    'Would moving “provided” to the start change the emphasis of the advice?',
    {
        film: ['The rooftop chase', 'seeing on the big screen'],
        books: ['The chapter on imaginary friends', 'reading'],
        food: ['The chef’s secret sauce', 'the detour'],
        events: ['The opening number', 'the price of admission'],
        trips: ['The upside-down house', 'a visit'],
        gadgets: ['The personalised map', 'downloading'],
        music: ['The unexpected duet', 'a listen'],
        podcasts: ['The interview with the twins', 'adding to your playlist'],
        games: ['The guessing round', 'taking to a party'],
        stays: ['The outdoor bath', 'booking for a weekend'],
        courses: ['The group project', 'signing up for'],
        shops: ['The selection of handmade shoes', 'a trip across town']
    }
);

addFrame(
    'For {a}, the appeal is obvious, but those looking for something _____ might be better off {b}.',
    'Which alternative makes the warning genuinely useful?',
    {
        film: ['fans of slow-burning dramas', 'choosing the action film next door'],
        books: ['readers who love historical detail', 'starting with the author’s short stories'],
        food: ['adventurous eaters', 'ordering from the lunch menu'],
        events: ['devotees of traditional theatre', 'trying the fringe festival'],
        trips: ['visitors fascinated by industrial history', 'taking the river cruise'],
        gadgets: ['people who like to customise every setting', 'sticking with the basic model'],
        music: ['listeners who enjoy long instrumental passages', 'trying the radio edit'],
        podcasts: ['anyone who follows local politics', 'sampling the weekly highlights'],
        games: ['players who thrive under pressure', 'switching off the timer'],
        stays: ['guests who like to socialise', 'booking a private cottage'],
        courses: ['learners who prefer a fixed routine', 'joining the drop-in sessions'],
        shops: ['collectors of rare editions', 'trying the charity shop opposite']
    }
);

addFrame(
    'It’s a measure of how _____ {a} is that {b}.',
    'Does the reaction in the second half support or contradict your choice?',
    {
        film: ['the final twist', 'the entire row behind me gasped'],
        books: ['the story', 'I read straight through my lunch break'],
        food: ['the bread', 'we asked for a third basket before ordering'],
        events: ['the opening routine', 'the audience copied it on the way out'],
        trips: ['the miniature village', 'we spent twenty minutes looking for our own street'],
        gadgets: ['the notification sound', 'I kept hearing it long after I switched the device off'],
        music: ['the chorus', 'my neighbour was humming it the next morning'],
        podcasts: ['the conversation', 'I stayed in the parked car to hear the end'],
        games: ['the final level', 'we missed the last bus trying to beat it'],
        stays: ['the bed', 'I checked the label on the mattress'],
        courses: ['the tutor’s enthusiasm', 'I bought a set of brushes on the way home'],
        shops: ['the wrapping service', 'I felt guilty opening the parcel']
    }
);

addFrame(
    'I went looking for something _____ and came away with something altogether more _____, thanks in large part to {a}.',
    'Where does the sentence give a reason for the unexpected verdict?',
    {
        film: 'a superb performance from the youngest member of the cast',
        books: 'a subplot about two rival chess clubs',
        food: 'a suggestion from the couple at the next table',
        events: 'a surprise appearance by a local choir',
        trips: 'a wrong turn outside the station',
        gadgets: 'a feature buried deep in the settings',
        music: 'an inspired choice of guest vocalist',
        podcasts: 'a chance encounter caught on tape',
        games: 'a rule we had all overlooked',
        stays: 'an invitation to join the owners for supper',
        courses: 'an unexpectedly frank discussion with my partner',
        shops: 'a recommendation from the person behind the counter'
    }
);

addFrame(
    '{a} is _____ enough to {b}, yet never so _____ that it outstays its welcome.',
    'What limits does the “enough to … yet never so …” structure set?',
    {
        film: ['The subplot', 'carry a film of its own'],
        books: ['The running joke', 'survive several retellings'],
        food: ['The tableside performance', 'draw a small crowd'],
        events: ['The audience participation', 'get even the back row involved'],
        trips: ['The introductory film', 'hold the children’s attention'],
        gadgets: ['The welcome animation', 'raise a smile'],
        music: ['The guitar solo', 'stand out on a first listen'],
        podcasts: ['The opening sketch', 'set the tone for the episode'],
        games: ['The training level', 'make you want to carry on'],
        stays: ['The welcome ceremony', 'put strangers at ease'],
        courses: ['The warm-up activity', 'get the whole group talking'],
        shops: ['The sales pitch', 'make you stop and listen']
    }
);

addFrame(
    'In the end, whether {a} is _____ or merely _____ comes down to {b}.',
    'Which of your two words does “merely” make sound like faint praise?',
    {
        film: ['the twist', 'how closely you followed the opening scene'],
        books: ['the ending', 'what you make of the narrator'],
        food: ['the set menu', 'how fond you are of mushrooms'],
        events: ['the new choreography', 'what you expect from a classic'],
        trips: ['the guided walk', 'who happens to be leading it'],
        gadgets: ['the extra screen', 'how often you work on the move'],
        music: ['the remix', 'how attached you are to the original'],
        podcasts: ['the unscripted format', 'the chemistry between the guests'],
        games: ['the final round', 'who you play with'],
        stays: ['the lack of Wi-Fi', 'your willingness to switch off'],
        courses: ['the group work', 'the effort each participant puts in'],
        shops: ['the personal shopping service', 'how much advice you actually want']
    }
);

addFrame(
    'I’d stop short of calling {a} _____, but {b} is as _____ as anything I’ve encountered this year.',
    'How can a cautious overall verdict sit alongside such strong praise for one part?',
    {
        film: ['the film as a whole', 'the final sequence'],
        books: ['the novel', 'the portrait of the two sisters'],
        food: ['the restaurant', 'the seafood platter'],
        events: ['the production', 'the lighting design'],
        trips: ['the park', 'the maze at its centre'],
        gadgets: ['the phone', 'the portrait mode'],
        music: ['the album', 'the closing ballad'],
        podcasts: ['the series', 'the episode on lost property'],
        games: ['the game', 'the soundtrack'],
        stays: ['the hotel', 'the breakfast buffet'],
        courses: ['the course', 'the accompanying workbook'],
        shops: ['the shop', 'the range of local crafts']
    }
);

addFrame(
    'For all its faults, I’d sooner {a} than settle for something _____ but entirely _____.',
    'What trade-off is the reviewer willing to make in the final recommendation?',
    {
        film: 'watch this strange little comedy again',
        books: 'reread this eccentric family saga',
        food: 'return to this chaotic little café',
        events: 'queue for this show a second time',
        trips: 'spend another afternoon in this peculiar museum',
        gadgets: 'keep this temperamental little camera',
        music: 'listen to this uneven debut again',
        podcasts: 'recommend this rather rambling series',
        games: 'play this ambitious first release',
        stays: 'stay another night in this draughty old inn',
        courses: 'take this unconventional class again',
        shops: 'shop at this cluttered little store'
    }
);

const LEVEL_ORDER = ['B1', 'B2', 'C1'];
const WRITE_IN = '✎ Write your own';
const whiteCardDecks = {
    B1: [
        'active', 'amazing', 'amusing', 'angry', 'annoying', 'artistic', 'attractive', 'badly made',
        'badly written', 'beautiful', 'beautiful to watch', 'boring', 'bright', 'bright and sunny',
        'brilliant', 'busy', 'calm', 'charming', 'cheap', 'cheap and cheerful', 'cheap to run',
        'cheerful', 'classic', 'clean', 'clean and tidy', 'clear', 'clear and simple', 'clever',
        'cold', 'colourful', 'comfortable', 'common', 'confusing', 'cool', 'cosy', 'crazy', 'creative',
        'crowded', 'cute', 'dark', 'delicious', 'different', 'difficult', 'dirty', 'disappointing',
        'dull', 'easy', 'easy to find', 'easy to follow', 'easy to miss', 'easy to read',
        'easy to use', 'easy to watch', 'empty', 'enjoyable', 'entertaining', 'excellent', 'exciting',
        'exhausting', 'expensive', 'fair', 'false', 'familiar', 'fantastic', 'far too long',
        'far too short', 'fascinating', 'fashionable', 'fast', 'fine', 'fresh', 'friendly',
        'frightening', 'full of action', 'full of colour', 'full of energy', 'full of life',
        'full of surprises', 'fun', 'fun to play', 'fun to watch', 'funny', 'gentle',
        'good for a laugh', 'good for beginners', 'good value', 'great', 'great for families',
        'great fun', 'happy', 'hard', 'hard to believe', 'hard to explain', 'hard to follow',
        'hard to forget', 'hard to hear', 'hard to read', 'hard to use', 'hard to watch', 'heavy',
        'helpful', 'honest', 'horrible', 'hot', 'huge', 'important', 'impossible', 'impressive',
        'interesting', 'just right', 'kind', 'light', 'lively', 'lonely', 'long', 'loud', 'lovely',
        'lovely to hear', 'lucky', 'made for children', 'messy', 'modern', 'moving', 'much too loud',
        'natural', 'nice', 'nice and quiet', 'nice to look at', 'noisy', 'normal', 'nothing special',
        'old-fashioned', 'ordinary', 'original', 'out of date', 'over the top', 'peaceful', 'perfect',
        'pleasant', 'poor', 'poorly made', 'popular', 'powerful', 'pretty', 'quick', 'quick and easy',
        'quiet', 'rather boring', 'ready to use', 'real', 'really annoying', 'really useful',
        'relaxing', 'rich', 'romantic', 'rude', 'sad', 'safe', 'scary', 'serious', 'shocking', 'short',
        'silly', 'simple', 'simple to learn', 'slow', 'slow to start', 'smart', 'soft', 'special',
        'strange', 'strong', 'surprising', 'surprisingly cheap', 'sweet', 'terrible', 'thrilling',
        'tiny', 'tiring', 'too good to miss', 'too hot to eat', 'too loud', 'too much fun',
        'too noisy', 'too sweet', 'traditional', 'true to life', 'ugly', 'uncomfortable', 'unfair',
        'unfriendly', 'unhappy', 'unpleasant', 'unusual', 'useful', 'useless', 'very funny', 'warm',
        'warm and friendly', 'weak', 'weird', 'well made', 'well organised', 'well planned',
        'well worth it', 'well written', 'wet', 'wild', 'wonderful', 'worth a visit', 'worth reading',
        'worth seeing', 'worth trying', 'worth watching', 'wrong', 'wrong for me'
    ],
    B2: [
        'a bit much', 'a little forced', 'a little rushed', 'a little uneven', 'a touch too sweet',
        'absolutely awful', 'absolutely gorgeous', 'absorbing', 'absurd', 'acceptable', 'accessible',
        'accurate', 'action-packed', 'addictive', 'affordable', 'aggressive', 'aimed at adults',
        'alarming', 'almost believable', 'almost perfect', 'almost silent', 'amateur', 'ambitious',
        'ancient-looking', 'angry but funny', 'annoyingly loud', 'anxious', 'anything but dull',
        'appealing', 'appealing at first', 'artificial', 'as good as ever', 'as good as new',
        'astonishing', 'astonishingly cheap', 'at its best live', 'at times confusing', 'authentic',
        'average', 'awful', 'awkward', 'awkward at first', 'badly acted', 'badly edited', 'badly lit',
        'badly organised', 'badly paced', 'badly put together', 'badly timed', 'barely audible',
        'basic', 'bearable', 'beautifully acted', 'beautifully filmed', 'beautifully made',
        'believable', 'better than ever', 'beyond belief', 'big on style', 'bitter', 'bitterly cold',
        'bizarre', 'bold', 'brave', 'breathtaking', 'bright and bold', 'brightly coloured',
        'brightly lit', 'brilliantly funny', 'brilliantly simple', 'brutal', 'built to last',
        'calm and confident', 'calming', 'carefully chosen', 'carefully planned', 'careless', 'casual',
        'casual and relaxed', 'challenging', 'characterful', 'charming at first', 'cheaply made',
        'child-friendly', 'childish', 'chilly', 'clearly explained', 'closely observed', 'clumsy',
        'colourful and loud', 'colourless', 'comfortably familiar', 'comic', 'commercial', 'compact',
        'competitive', 'complete', 'completely mad', 'complex', 'complicated', 'contemporary',
        'convenient', 'convincing', 'cool and calm', 'cool under pressure', 'costly', 'crazy but true',
        'crowded at times', 'cruel', 'curious', 'dangerous', 'daring', 'darkly funny', 'decent',
        'deep', 'deeply emotional', 'deeply personal', 'deeply serious', 'delightful',
        'delightfully silly', 'demanding', 'depressing', 'designed for two', 'detailed',
        'difficult to judge', 'difficult to like', 'disappointingly thin', 'disgusting', 'dishonest',
        'disorganised', 'distracting', 'disturbing', 'double-edged', 'down to earth', 'downright rude',
        'dramatic', 'dramatic at times', 'dreadful', 'dry', 'dull in places', 'easily forgotten',
        'easy on the eye', 'easy to ignore', 'easy to love', 'easy to put down', 'easy to spot',
        'easy to understand', 'effective', 'effective at first', 'elegant', 'elegant and simple',
        'embarrassing', 'emotional', 'encouraging', 'endlessly amusing', 'energetic', 'engaging',
        'enjoyable at times', 'enjoyable in parts', 'enormous', 'entirely believable',
        'entirely convincing', 'entirely fictional', 'entirely new', 'entirely pointless',
        'especially helpful', 'essential', 'exactly right', 'excellent for kids', 'excellent value',
        'exceptional', 'exciting to watch', 'exotic', 'expensive to run', 'experimental',
        'extraordinary', 'extreme', 'extremely moving', 'eye-catching', 'fairly ordinary',
        'fairly priced', 'fake', 'family-friendly', 'fancy', 'far from boring', 'far from clear',
        'far from ideal', 'far from perfect', 'far too busy', 'far too familiar',
        'far too predictable', 'fast and furious', 'fast-paced', 'fearless', 'fine in small doses',
        'fit for a king', 'flat', 'flexible', 'foolish', 'formal', 'free of charge',
        'frightfully cold', 'frustrating', 'full of character', 'full of charm', 'full of detail',
        'full of drama', 'full of feeling', 'full of fun', 'full of holes', 'full of ideas',
        'full of promise', 'full of tension', 'fun for all ages', 'funny in places', 'generous',
        'genuine', 'genuinely funny', 'genuinely scary', 'glamorous', 'glorious', 'good in parts',
        'good on paper', 'good to look at', 'good-looking', 'gorgeous', 'graceful', 'grand',
        'grand in scale', 'great for sharing', 'great to listen to', 'great value', 'greedy',
        'gripping', 'handy', 'hard to avoid', 'hard to beat', 'hard to describe', 'hard to dislike',
        'hard to ignore', 'hard to imagine', 'hard to put down', 'hard to resist', 'hard to take in',
        'hardly surprising', 'harmless', 'healthy', 'heartbreaking', 'heartless', 'heavy going',
        'highly enjoyable', 'highly technical', 'hilarious', 'historic', 'honest and direct',
        'hopeless', 'hopelessly lost', 'humorous', 'ideal', 'imaginative', 'impossible to hate',
        'impossible to miss', 'impossible to use', 'impractical', 'impressively fast',
        'in a class of its own', 'in poor taste', 'inaccurate', 'inappropriate', 'incredible',
        'incredibly cheap', 'incredibly noisy', 'incredibly useful', 'independent', 'informal',
        'informative', 'innocent', 'inspiring', 'instantly familiar', 'intelligent', 'intense',
        'interactive', 'interesting to see', 'intriguing', 'inventive', 'irresponsible', 'irritating',
        'joyful', 'just plain silly', 'keenly priced', 'lacking in detail', 'larger than life', 'lazy',
        'lifelike', 'light and fresh', 'light on detail', 'light-hearted', 'like a dream',
        'likely to surprise', 'limited', 'logical', 'long and slow', 'lost in translation',
        'loud and clear', 'lovely to look at', 'low on energy', 'low-cost', 'luxurious',
        'made for sharing', 'magical', 'magnificent', 'marvellous', 'massive', 'meaningful',
        'meaningless', 'memorable', 'mild', 'mildly amusing', 'miles better', 'misleading',
        'modern in style', 'more fun than work', 'much too crowded', 'mysterious', 'narrow',
        'near perfect', 'nearly impossible', 'neatly organised', 'negative', 'nicely done',
        'no great surprise', 'nothing like home', 'obvious', 'obviously fake', 'odd', 'oddly familiar',
        'oddly relaxing', 'offensive', 'old but gold', 'old-school', 'open to debate',
        'open to everyone', 'out of place', 'out of the ordinary', 'out of this world', 'outstanding',
        'over in a flash', 'overpriced', 'overrated', 'packed with action', 'packed with detail',
        'painful', 'painfully obvious', 'painfully slow', 'passionate', 'perfect for a date',
        'perfect for winter', 'perfectly clear', 'perfectly fine', 'perfectly ordinary', 'personal',
        'playful', 'pleasantly quiet', 'pleasing to the eye', 'pointless', 'polished', 'poor value',
        'poorly acted', 'poorly designed', 'poorly explained', 'poorly lit', 'poorly organised',
        'poorly written', 'positive', 'practical', 'predictable', 'pretty convincing',
        'pretty impressive', 'private', 'professional', 'promising', 'quite simply awful',
        'rather charming', 'rather childish', 'rather disappointing', 'rather limited',
        'rather special', 'readable', 'realistic', 'reasonable', 'reasonably priced', 'refreshing',
        'reliable', 'remarkable', 'repetitive', 'respectful', 'rewarding', 'rich in colour',
        'rich in detail', 'ridiculous', 'risky', 'rough', 'safe but boring', 'safe for children',
        'satisfying', 'sensible', 'sensitive', 'seriously funny', 'sharp', 'short and sweet',
        'short of ideas', 'simple but effective', 'sincere', 'slightly confusing', 'slightly dated',
        'slightly odd', 'slightly strange', 'slightly worrying', 'slow in places',
        'small but beautiful', 'smooth', 'smooth and quiet', 'soft and gentle', 'sophisticated',
        'spectacular', 'speedy', 'spicy', 'spooky', 'strangely quiet', 'stressful', 'striking',
        'strong on detail', 'stunning', 'stylish', 'stylish but simple', 'successful', 'suitable',
        'superb', 'surprisingly dark', 'surprisingly easy', 'surprisingly good', 'surprisingly moving',
        'surprisingly quick', 'surprisingly tasty', 'suspiciously cheap', 'sweet and sour', 'tasty',
        'tempting', 'tense', 'terribly dull', 'terribly sad', 'terrific', 'terrifying', 'thoughtful',
        'timeless', 'tiny but useful', 'too good to be true', 'too long by half', 'too loud for me',
        'too nice to share', 'too slow for words', 'totally different', 'totally pointless',
        'totally unexpected', 'touching', 'tragic', 'true to the book', 'truly awful',
        'truly impressive', 'truly memorable', 'truly original', 'typical', 'typical of its time',
        'unattractive', 'unbelievable', 'unclear', 'unconvincing', 'unexpected', 'unexpectedly funny',
        'unexpectedly gentle', 'unfairly criticised', 'unfairly ignored', 'unforgettable',
        'unfortunate', 'unique', 'unnecessary', 'unpredictable', 'unrealistic', 'unreliable',
        'unremarkable', 'unsuitable', 'up to date', 'upsetting', 'useful in practice',
        'very much of its time', 'violent', 'visually impressive', 'visually striking',
        'visually stunning', 'warm and cosy', 'warm and generous', 'warm-hearted', 'weak in places',
        'weak on detail', 'welcoming', 'well acted', 'well balanced', 'well built', 'well cast',
        'well chosen', 'well designed', 'well directed', 'well edited', 'well explained',
        'well filmed', 'well illustrated', 'well known', 'well lit', 'well paced', 'well presented',
        'well produced', 'well researched', 'well suited', 'well told', 'well worth a visit',
        'well worth the wait', 'witty', 'wonderfully clear', 'wonderfully strange', 'wonderfully warm',
        'worrying', 'worth a detour', 'worth a look', 'worth a second look', 'worth every penny',
        'worth the effort', 'worth the money', 'worth the trip', 'worth your time', 'worthwhile'
    ],
    C1: [
        'a cut above the rest', 'a little steep', 'a little too daring', 'a shade too salty',
        'abrasive', 'abstract', 'absurdly ambitious', 'absurdly fiddly', 'absurdly good value',
        'absurdly overpriced', 'absurdly pompous', 'accomplished', 'achingly beautiful',
        'achingly familiar', 'achingly slow', 'achingly tender', 'acidic', 'acutely observed',
        'adaptable', 'addictive by design', 'admirable', 'admirably concise', 'admirably restrained',
        'adventurous', 'affecting', 'airy', 'alarmingly frank', 'alarmingly lifelike', 'alienating',
        'all too brief', 'all too predictable', 'all-consuming', 'alluring', 'almost beyond parody',
        'almost comical', 'almost dreamlike', 'almost hypnotic', 'almost inaudible',
        'almost too intimate', 'almost too polished', 'almost unbearably sad', 'almost worth the hype',
        'aloof', 'amateurish', 'ambiguous', 'ambivalent', 'amusingly awkward', 'amusingly blunt',
        'anachronistic', 'anarchic', 'anarchic in spirit', 'angry yet tender', 'animated',
        'anticlimactic', 'appalling', 'apparently effortless', 'apparently serious',
        'appealingly rough', 'arbitrary', 'arresting', 'artful', 'artfully arranged',
        'as good as it gets', 'assured', 'astonishingly fluid', 'astonishingly vivid', 'astute',
        'at best forgettable', 'at once sad and funny', 'atmospheric', 'attractively absurd',
        'attractively priced', 'audacious', 'audacious in scope', 'audibly out of tune',
        'authentic in tone', 'authoritative', 'autobiographical', 'avant-garde', 'awash with colour',
        'awfully moving', 'awkward to navigate', 'awkward to reach', 'bad in a good way',
        'badly misjudged', 'badly overcrowded', 'baffling', 'balanced', 'bare-bones',
        'barely affordable', 'barely coherent', 'barely edible', 'barely watchable',
        'barely worth a glance', 'beautifully arranged', 'beautifully balanced', 'beautifully bleak',
        'beautifully composed', 'beautifully crafted', 'beautifully intuitive', 'beautifully judged',
        'beautifully kept', 'beautifully lit', 'beautifully paced', 'beautifully plated',
        'beautifully realised', 'beautifully shot', 'beautifully spare', 'beautifully staged',
        'beautifully sung', 'beautifully told', 'beautifully voiced', 'beguiling',
        'beguilingly simple', 'belated', 'beneath contempt', 'better in hindsight',
        'better in small doses', 'better on paper', 'better than expected', 'bewildering',
        'bewilderingly complex', 'bewitching', 'beyond comparison', 'beyond my budget',
        'beyond parody', 'beyond reproach', 'biased', 'biting', 'bitingly funny', 'bittersweet',
        'bittersweet at best', 'bland', 'bleak', 'bleak but hopeful', 'blissfully ad-free',
        'blissfully calm', 'blissfully daft', 'blissfully mellow', 'blissfully quiet',
        'blissfully remote', 'blissfully simple', 'bloated', 'blunt but heartfelt', 'bold and brash',
        'bold in conception', 'boldly experimental', 'boldly irreverent', 'boldly original',
        'boldly spiced', 'bombastic', 'bone dry', 'brash', 'brazen', 'brazenly silly', 'breathless',
        'breathlessly exciting', 'breathtakingly bold', 'breezy', 'bright and airy',
        'brilliant in bursts', 'brilliantly cast', 'brilliantly deadpan', 'brilliantly executed',
        'brilliantly lit', 'brilliantly observed', 'brilliantly realised', 'brilliantly staged',
        'brimming with charm', 'brimming with warmth', 'brisk', 'brisk and witty', 'briskly paced',
        'brittle', 'brooding', 'brutal yet tender', 'brutally expensive', 'brutally honest',
        'budget-friendly', 'burdensome', 'bursting with flavour', 'bursting with ideas',
        'businesslike', 'calculated', 'calm on the surface', 'candid', 'captivating',
        'captivatingly odd', 'carefree', 'carefully crafted', 'carefully curated', 'carefully layered',
        'carefully restored', 'carefully structured', 'casually elegant', 'catchy beyond belief',
        'cathartic', 'cerebral', 'challenging in parts', 'chaotic', 'charismatic',
        'charmingly chaotic', 'charmingly shabby', 'cheerfully absurd', 'cheerfully chaotic',
        'childishly funny', 'chilling', 'chillingly plausible', 'chilly at best', 'cinematic',
        'claustrophobic', 'clean and uncluttered', 'clever but smug', 'cleverly constructed',
        'cleverly disguised', 'cleverly edited', 'cleverly integrated', 'cleverly paced', 'clinical',
        'cloyingly sweet', 'clumsily handled', 'clumsily written', 'clunky', 'clunky at best',
        'cluttered', 'coarse', 'coherent', 'cohesive', 'cold and calculated', 'coldly efficient',
        'colourful in parts', 'colourfully staged', 'comfortably spacious', 'comforting',
        'comfortingly familiar', 'comfortingly rich', 'comically inept', 'comically overblown',
        'commendable', 'commercially slick', 'compact and neat', 'compassionate', 'compelling',
        'competitively priced', 'complacent', 'completely bonkers', 'compulsively readable', 'concise',
        'condescending', 'confidently directed', 'confrontational', 'consistently engaging',
        'consistently strong', 'constantly surprising', 'contemporary in tone', 'contrived',
        'controversial', 'conveniently located', 'conventional', 'convincingly acted',
        'convincingly staged', 'coolly detached', 'coolly efficient', 'corny', 'cosmopolitan',
        'cost-effective', 'courageous', 'cramped', 'cramped and stuffy', 'creepy', 'criminally bland',
        'criminally underrated', 'cringe-inducing', 'crisp', 'crisp and clear', 'crowd-pleasing',
        'crowded with detail', 'crude', 'cruelly funny', 'curiously addictive', 'curiously distant',
        'curiously flat', 'curiously lifeless', 'curiously moving', 'curiously muted', 'cutting',
        'cynical', 'daft', 'dangerously moreish', 'daring in scope', 'daunting', 'dazzling',
        'dazzlingly inventive', 'deadpan', 'deafening', 'deafeningly loud', 'deceptive',
        'deceptively calm', 'deceptively complex', 'deceptively gentle', 'deceptively light',
        'deceptively modest', 'deceptively simple', 'deceptively spacious', 'deceptively tricky',
        'decidedly niche', 'decorative', 'deeply affecting', 'deeply divisive', 'deeply flawed',
        'deeply humane', 'deeply moving', 'deeply nostalgic', 'deeply satisfying', 'deeply unsettling',
        'defiant', 'deliberately corny', 'deliberately vague', 'delicate', 'delicately balanced',
        'delicately flavoured', 'delicately handled', 'delicately spiced', 'deliciously absurd',
        'deliciously crisp', 'deliciously dark', 'deliciously dry', 'deliciously tactile',
        'delightful throughout', 'delightfully cosy', 'delightfully daft', 'delightfully odd',
        'delightfully offbeat', 'delightfully secluded', 'delightfully tactile', 'delightfully warm',
        'delightfully weird', 'demanding at times', 'dense', 'depressingly familiar', 'derivative',
        'deserving of praise', 'desolate', 'desperately unfunny', 'detached', 'devastating',
        'devilishly tricky', 'didactic', 'difficult to put down', 'dignified', 'directionless',
        'disappointingly brief', 'disappointingly dry', 'disappointingly slow', 'disappointingly tame',
        'disarming', 'disarmingly direct', 'disarmingly funny', 'disarmingly honest',
        'disarmingly simple', 'disarmingly sweet', 'disconcerting', 'disjointed',
        'disjointed at times', 'dismal', 'dismally lit', 'disorientating', 'disposable', 'distinctive',
        'distinctly fishy', 'distinctly low-tech', 'distinctly odd', 'distinctly unhelpful',
        'distractingly busy', 'distractingly loud', 'disturbingly real', 'divinely smooth', 'divisive',
        'divisive by design', 'downright bizarre', 'dreamlike', 'dry as dust', 'dryly amusing',
        'dynamic', 'earnest', 'earthy', 'easily overlooked', 'easy to navigate', 'eccentric',
        'eclectic', 'economical', 'edgy', 'eerily calm', 'eerily deserted', 'eerily empty',
        'eerily familiar', 'eerily lifelike', 'eerily quiet', 'eerily silent', 'effortless',
        'effortlessly chic', 'effortlessly cool', 'effortlessly funny', 'effortlessly readable',
        'elaborate', 'electrifying', 'elegantly designed', 'elegantly simple', 'elegantly staged',
        'elegantly understated', 'eloquent', 'embarrassingly bad', 'eminently practical',
        'emotionally charged', 'emotionally flat', 'emotionally honest', 'emotionally raw',
        'emotionally rich', 'emotionally thin', 'empathetic', 'empowering', 'enchanting', 'endearing',
        'endearingly awkward', 'endearingly clumsy', 'endearingly silly', 'endlessly adaptable',
        'endlessly engaging', 'endlessly inventive', 'endlessly patient', 'endlessly quotable',
        'endlessly uplifting', 'engrossing', 'enigmatic', 'enlightening', 'entertaining enough',
        'enthralling', 'enticing', 'entirely absorbing', 'entirely foolproof', 'entirely forgettable',
        'entirely joyless', 'entirely unscripted', 'epic', 'erratic', 'evasive', 'evocative',
        'evocative of home', 'exacting', 'exceedingly clumsy', 'exceptionally clear',
        'exceptionally vivid', 'excessive', 'excessively earnest', 'excessively long',
        'excessively ornate', 'excessively rich', 'exhausting to watch', 'exhaustive', 'exhilarating',
        'exorbitantly priced', 'exotic in flavour', 'expertly crafted', 'expertly guided',
        'expertly seasoned', 'explicit', 'exploitative', 'expressive', 'exquisite',
        'exquisitely delicate', 'exquisitely detailed', 'exquisitely filmed', 'exquisitely timed',
        'extravagant', 'exuberant', 'eye-opening', 'faintly absurd', 'faintly discordant',
        'faintly disturbing', 'faintly ridiculous', 'faintly sinister', 'far from essential',
        'far from flawless', 'far from idyllic', 'far from intuitive', 'far too oily', 'far-fetched',
        'farcical at times', 'fashionably bleak', 'fast-moving', 'fastidious', 'fatally flawed',
        'faultlessly cooked', 'faultlessly polite', 'fearsomely clever', 'ferociously paced',
        'fiendishly difficult', 'fierce', 'fiercely honest', 'filled with longing', 'finely balanced',
        'finely crafted', 'finely drawn', 'finely textured', 'finely tuned', 'first-rate',
        'fit for purpose', 'fitfully enjoyable', 'flamboyant', 'flawed but rewarding', 'flawless',
        'flawlessly executed', 'fleeting', 'fleeting but intense', 'flimsy', 'fluid',
        'fluid and graceful', 'foolproof', 'forgettable', 'formally daring', 'formulaic',
        'frankly unaffordable', 'frankly unusable', 'frantic', 'frequently hilarious', 'fresh-faced',
        'freshly prepared', 'frivolous', 'frustratingly brief', 'frustratingly buggy',
        'frustratingly remote', 'frustratingly slow', 'full of depth', 'full of glitches',
        'full of heart', 'full of momentum', 'full of quiet anger', 'full of regret',
        'full of suspense', 'full of swagger', 'full of visual wit', 'full-bodied', 'functional',
        'fundamentally flawed', 'funny by accident', 'funny despite itself', 'funny in hindsight',
        'futuristic', 'garish', 'generously portioned', 'gently mocking', 'genuinely affecting',
        'genuinely chilling', 'genuinely gripping', 'genuinely haunting', 'genuinely heartfelt',
        'genuinely tense', 'genuinely uplifting', 'genuinely welcoming', 'genuinely witty', 'gimmicky',
        'gleefully chaotic', 'gleefully sarcastic', 'gloomy', 'gloriously camp',
        'gloriously colourful', 'gloriously daft', 'gloriously escapist', 'gloriously frantic',
        'gloriously garish', 'gloriously gooey', 'gloriously inventive', 'gloriously loud',
        'gloriously messy', 'gloriously overdone', 'gloriously peaceful', 'gloriously silly', 'glossy',
        'good by any standard', 'good for a giggle', 'gorgeously shot', 'graceful in motion',
        'gracefully written', 'graphic', 'gratifying', 'greasy in places', 'grim', 'gritty',
        'groundbreaking', 'gruelling', 'hammy', 'hard to anticipate', 'hard to fault',
        'hard to follow live', 'hard to live up to', 'hard to recommend', 'hard to shake off',
        'hard to sit through', 'hard-hitting', 'hardly groundbreaking', 'hardly revolutionary',
        'harmonious', 'harrowing', 'haunting', 'hauntingly beautiful', 'heart-rending', 'heartfelt',
        'heartfelt but clumsy', 'heartwarming', 'heavenly', 'heavy on irony', 'heavy on spectacle',
        'heavy-handed', 'hectic', 'high on style', 'highly addictive', 'highly distinctive',
        'highly polished', 'highly responsive', 'highly stylised', 'highly topical',
        'hilariously awkward', 'hit-and-miss', 'hollow', 'homely', 'honest to a fault',
        'hopelessly crowded', 'hopelessly dated', 'hopelessly earnest', 'hopelessly unreliable',
        'horrendous', 'hugely overrated', 'hypnotic', 'ideal for beginners', 'ideally situated',
        'idiosyncratic', 'idyllic', 'immaculate', 'immaculately clean', 'immediately engaging',
        'immersive', 'impeccably cast', 'impeccably designed', 'impeccably paced', 'impeccably played',
        'impeccably run', 'impersonal', 'implausible', 'impossible to ignore', 'impossible to master',
        'impossible to predict', 'impossibly bleak', 'impossibly cramped', 'impossibly tender',
        'impressively robust', 'impressively silly', 'impressively staged', 'in dire need of work',
        'in need of editing', 'inaccessible', 'inadequate', 'incoherent', 'inconclusive',
        'inconsistent', 'inconvenient', 'incredibly slick', 'incredibly versatile', 'indispensable',
        'indulgent', 'indulgently creamy', 'ineffective', 'infectiously upbeat', 'infuriatingly slow',
        'ingenious', 'innovative', 'insightful', 'instantly absorbing', 'instantly accessible',
        'instantly appealing', 'instantly dated', 'instantly hummable', 'intensely personal',
        'intentionally bad', 'intimate', 'intimidating', 'intricate', 'intricately plotted',
        'intricately woven', 'intrusive', 'intuitive', 'intuitively laid out', 'inventive in flashes',
        'invitingly warm', 'ironic', 'irrelevant', 'irresistible', 'irresistibly catchy',
        'irresistibly crisp', 'irresistibly quirky', 'irreverent', 'irritatingly catchy',
        'irritatingly fiddly', 'isolating', 'jarring', 'jarringly loud', 'jaw-dropping', 'joyous',
        'just about workable', 'just shy of greatness', 'just shy of parody', 'knowingly ridiculous',
        'laboured', 'laced with irony', 'laced with sadness', 'laced with wit', 'lacking in suspense',
        'lacklustre', 'largely forgettable', 'laugh-out-loud funny', 'laughably bad',
        'laughably earnest', 'laughably pompous', 'lavish', 'lavishly decorated',
        'lavishly illustrated', 'lavishly staged', 'leisurely', 'less than convincing', 'liberating',
        'lifeless', 'light on amenities', 'light on laughs', 'light on plot', 'light on sentiment',
        'light on substance', 'lightning-fast', 'literal-minded', 'little short of magic',
        'locally sourced', 'long overdue', 'long-winded', 'loosely structured', 'lopsided',
        'lovingly restored', 'low-key', 'ludicrous', 'lush', 'lyrical', 'lyrical in places',
        'lyrically inventive', 'macabre', 'maddeningly catchy', 'magnetic', 'masterful',
        'masterfully told', 'melancholy', 'melodramatic', 'melt-in-the-mouth', 'mercifully brief',
        'mercifully uncrowded', 'mercilessly funny', 'mesmerising', 'mesmerising at times',
        'mesmerising to watch', 'meticulous', 'meticulously planned', 'mildly unsettling',
        'miles from anywhere', 'mind-numbingly dull', 'minimalist', 'minutely detailed', 'mischievous',
        'misguided', 'moderately priced', 'modest', 'monotonous', 'more daft than deft',
        'more fun than most', 'more grim than funny', 'more sweet than sour', 'mouth-watering',
        'much too safe', 'muddled', 'mundane', 'musically ambitious', 'musically rich',
        'muted in tone', 'naive', 'narrative-driven', 'nearly unwatchable', 'neatly constructed',
        'needlessly complex', 'nerve-racking', 'nostalgic', 'not for everyone', 'notably restrained',
        'notoriously tricky', 'nuanced', 'obscure', 'obtrusive', 'oddly absorbing', 'oddly chewy',
        'oddly comforting', 'oddly disjointed', 'oddly drawn out', 'oddly endearing',
        'oddly forgettable', 'oddly haunting', 'oddly hilarious', 'oddly hypnotic', 'oddly impersonal',
        'oddly reassuring', 'oddly satisfying', 'oddly touching', 'off-putting', 'offbeat', 'ominous',
        'one-dimensional', 'oppressive', 'ornate', 'out of focus', 'outlandish', 'outrageous',
        'outrageously funny', 'over far too soon', 'overambitious', 'overblown', 'overcomplicated',
        'overcooked', 'overhyped', 'overlong', 'overlong in places', 'overly elaborate',
        'overly familiar', 'overly polished', 'overly technical', 'overly theatrical', 'overpowering',
        'overpoweringly sour', 'overrun with tourists', 'overstated', 'overwhelming',
        'overwhelmingly sad', 'overwrought', 'packed with twists', 'painfully awkward',
        'painfully candid', 'painfully cheesy', 'painfully cramped', 'painfully drab',
        'painfully drawn out', 'painfully earnest', 'painfully honest', 'painfully intimate',
        'painfully overpriced', 'painfully repetitive', 'painstakingly made', 'patchy', 'patronising',
        'perceptive', 'perfectly balanced', 'perfectly cast', 'perfectly deadpan', 'perfectly framed',
        'perfectly in sync', 'perfectly located', 'perfectly paced', 'perfectly pitched',
        'perfectly seasoned', 'perfectly timed', 'persuasive', 'picturesque', 'pitch-perfect',
        'plausible', 'playfully absurd', 'playfully ironic', 'pleasantly brisk', 'pleasantly secluded',
        'pleasantly tangy', 'pleasingly raw', 'pleasingly simple', 'plodding', 'poignant',
        'poignant in places', 'pointed', 'politely sarcastic', 'poor value for money',
        'poorly conceived', 'poorly executed', 'poorly presented', 'poorly signposted',
        'poorly thought out', 'positively electric', 'positively palatial', 'predictably bland',
        'predictably chaotic', 'preposterous', 'pretentious', 'priceless', 'pricelessly silly',
        'profound', 'prohibitively costly', 'prone to crashing', 'provocative', 'pulsating', 'punchy',
        'puzzling', 'quaint', 'quietly affecting', 'quietly devastating', 'quietly disturbing',
        'quietly efficient', 'quietly elegant', 'quietly gripping', 'quietly hilarious',
        'quietly moving', 'quietly powerful', 'quietly reassuring', 'quietly triumphant', 'quirky',
        'rarely convincing', 'rarely matched', 'rather run-down', 'raw', 'raw and immediate',
        'razor-sharp', 'razor-sharp in places', 'reasonably enjoyable', 'reassuring', 'rebellious',
        'refined', 'refreshingly direct', 'refreshingly frank', 'refreshingly human',
        'refreshingly modest', 'refreshingly raw', 'refreshingly spare', 'refreshingly unusual',
        'relentless', 'relentlessly grim', 'relentlessly noisy', 'relentlessly upbeat', 'relevant',
        'remarkably assured', 'remarkably candid', 'remarkably lifelike', 'remarkably powerful',
        'remarkably subtle', 'remarkably tender', 'remarkably unspoilt', 'remarkably witty', 'remote',
        'restrained', 'retro', 'rich in dry humour', 'rich in emotion', 'rich in history',
        'rich in texture', 'rich yet delicate', 'richly atmospheric', 'richly detailed',
        'richly layered', 'richly textured', 'ridiculously cheap', 'ridiculously clever',
        'ridiculously easy', 'riotously funny', 'ripe for a revival', 'risk-free', 'riveting',
        'robust', 'rooted in reality', 'rough at the edges', 'rousing', 'ruinously expensive',
        'rushed', 'rustic', 'sadly underdeveloped', 'satirical', 'savage', 'scathing', 'seamless',
        'seamlessly edited', 'seamlessly integrated', 'second best', 'second to none', 'second-rate',
        'self-aware', 'self-conscious', 'self-deprecating', 'self-indulgent', 'sentimental',
        'seriously flawed', 'shabby but spotless', 'shallow', 'shambolic', 'shamelessly cheesy',
        'shamelessly flashy', 'sharp and satirical', 'sharp-witted', 'sharply bittersweet',
        'sharply drawn', 'sharply observed', 'short on atmosphere', 'short on detail',
        'short on substance', 'short on subtlety', 'short on warmth', 'short-lived',
        'showy but hollow', 'side-splitting', 'silky smooth', 'simplistic', 'simply unmissable',
        'sincere to a fault', 'skilfully handled', 'skilfully woven', 'sleek and intuitive', 'slick',
        'slick but shallow', 'slick but soulless', 'slickly produced', 'slow but absorbing',
        'slow to get going', 'slow to respond', 'sluggish', 'slyly amusing', 'smug', 'sneakily clever',
        'soaked in nostalgia', 'soaring', 'soft at heart', 'sombre in tone', 'soothing',
        'sorely lacking', 'soulful', 'soulless', 'spacious', 'spare', 'sparse yet effective',
        'spectacularly scenic', 'spectacularly staged', 'spellbinding', 'spontaneous', 'stale',
        'stark', 'starkly beautiful', 'startling', 'steeped in history', 'stiflingly hot', 'stilted',
        'stirring', 'straight-faced', 'straightforward', 'strangely addictive', 'strangely comforting',
        'strangely moving', 'strangely peaceful', 'strangely soothing', 'strikingly bold',
        'strikingly different', 'strikingly lifelike', 'strikingly modern', 'strikingly original',
        'strikingly simple', 'strikingly sparse', 'stunningly beautiful', 'stylised',
        'stylish yet hollow', 'stylistically daring', 'subdued', 'substantial', 'subtle',
        'subtly layered', 'subtly smoky', 'subtly unsettling', 'subversive', 'sumptuous',
        'superbly acted', 'superbly cast', 'superbly designed', 'superbly directed',
        'superbly executed', 'superbly written', 'superficial', 'surprisingly bleak',
        'surprisingly central', 'surprisingly filling', 'surprisingly robust', 'surprisingly subtle',
        'surprisingly tender', 'surprisingly witty', 'surreal', 'suspenseful', 'sweeping',
        'sweet but never silly', 'tactful', 'tantalisingly close', 'tastefully done', 'tasteless',
        'taut', 'technically assured', 'technically dazzling', 'technically flawless',
        'technically sound', 'tedious', 'tedious in stretches', 'temptingly priced', 'tender',
        'tender and funny', 'terribly earnest', 'theatrical', 'thorough', 'thoroughly absurd',
        'thought-provoking', 'thoughtfully designed', 'thoughtfully written', 'thrillingly original',
        'tightly constructed', 'tightly controlled', 'tightly edited', 'tightly plotted',
        'timeless in appeal', 'timely', 'tinged with regret', 'tinged with sadness', 'tiresome',
        'tonally consistent', 'tonally uneven', 'too clever by half', 'too close to home',
        'too good to share', 'too long for comfort', 'too neat by half', 'too silly for words',
        'too slick by far', 'topical', 'touchingly honest', 'touchingly sincere', 'transcendent',
        'tricky to master', 'trivial', 'troubling', 'tucked away', 'tuneful', 'unapologetically odd',
        'unashamedly bold', 'unashamedly retro', 'unashamedly silly', 'unashamedly touristy',
        'unassuming', 'uncanny', 'uncompromising', 'unconventional', 'unconvincing at best',
        'undemanding', 'undercooked', 'underrated', 'understated', 'underwhelming', 'uneven',
        'uneven but promising', 'uneven but witty', 'unevenly paced', 'unexpectedly mellow',
        'unexpectedly moving', 'unexpectedly pleasing', 'unexpectedly spacious', 'unexpectedly spicy',
        'unexpectedly tender', 'unexpectedly tense', 'unfailingly polite', 'unfailingly warm',
        'unfairly overlooked', 'unflinching', 'unfocused', 'unhelpful at best', 'uninspired',
        'unintentionally funny', 'uninviting', 'unjustifiably pricey', 'unnecessarily rushed',
        'unnerving', 'unnervingly calm', 'unpleasantly bitter', 'unpolished', 'unpretentious',
        'unsentimental', 'unsettling', 'unsparingly honest', 'unusually polished',
        'unusually versatile', 'unworthy of the hype', 'uplifting', 'user-friendly',
        'utterly absorbing', 'utterly deadpan', 'utterly gripping', 'utterly heartless',
        'utterly hypnotic', 'utterly idyllic', 'utterly implausible', 'utterly tasteless',
        'utterly unmissable', 'vague', 'vastly overrated', 'versatile', 'vibrant', 'viciously funny',
        'virtually effortless', 'visceral', 'visually arresting', 'visually cluttered',
        'visually dazzling', 'visually extravagant', 'visually incoherent', 'visually inventive',
        'visually rich', 'visually sumptuous', 'vivid', 'vocally demanding', 'warm without fuss',
        'warmly affectionate', 'warmly lit', 'warmly nostalgic', 'warmly welcoming',
        'well worth a taste', 'well worth revisiting', 'well worth the climb', 'well worth the effort',
        'whimsical', 'wholehearted', 'wholly impractical', 'wickedly funny', 'wickedly sharp',
        'wildly energetic', 'wildly imaginative', 'wildly inappropriate', 'wildly inventive',
        'wildly uneven', 'wistful', 'woefully inadequate', 'woefully overlooked',
        'wonderfully evocative', 'wonderfully humane', 'wonderfully melodic', 'wonderfully vivid',
        'wonderfully wry', 'world-class', 'worryingly plausible', 'worth crying over',
        'worth persisting with', 'worth queuing for', 'worth seeking out', 'worth the journey',
        'worthy of its name', 'worthy of the hype', 'written with flair', 'wry', 'wryly amusing'
    ]
};

// Each level extends the previous pool, so a printed card has the same
// position at every level where it can be dealt.
const whitePools = new Map(LEVEL_ORDER.map((level, index) => [
    level, LEVEL_ORDER.slice(0, index + 1).flatMap(key => whiteCardDecks[key])
]));

function getWhitePoolForLevel(levelLimit = 'C1') {
    return whitePools.get(levelLimit) || [];
}

const whiteCardIds = new Map(getWhitePoolForLevel().map((word, id) => [word, id]));

function getAllBlackCards() {
    return Object.values(blackCardDecks).flatMap(deck => deck.cards);
}

function getBlackCardsForRoom(room) {
    return blackCardDecks[room.selectedCategory]?.cards || getAllBlackCards();
}

// Only send the current sentence and a compact history of deck positions to
// the other players. The selected pool stays fixed until the next game.
function drawBlackCard(room) {
    const pool = getBlackCardsForRoom(room);
    // Older saved rooms kept the whole sentence in the history.
    const history = (room.usedBlackCards || []).map(item =>
        typeof item === 'number' ? item : pool.findIndex(card => card.text === item)
    ).filter(index => pool[index]);
    const seen = new Set(history);
    const recentTips = new Set(history.slice(-24).map(index => pool[index].tip));
    if (seen.size === pool.length) {
        history.length = 0;
        seen.clear();
    }

    // A mixed game can contain twelve versions of the same writing pattern.
    // Prefer a fresh pattern, but always finish the deck before recycling it.
    const remaining = [];
    const fresh = [];
    pool.forEach((card, index) => {
        if (seen.has(index)) return;
        remaining.push(index);
        if (!recentTips.has(card.tip)) fresh.push(index);
    });
    const choices = fresh.length ? fresh : remaining;
    const index = choices[Math.floor(Math.random() * choices.length)];
    history.push(index);
    room.usedBlackCards = history;
    room.blackCard = pool[index];
}

function gapCount(card) {
    return card.text.split('_____').length - 1;
}
