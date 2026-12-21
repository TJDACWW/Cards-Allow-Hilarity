// Each gap names the grammatical form to display, in order. Never use
// a player's wording as a template. It can contain punctuation or underscores.
function promptCard(line, tip, topic) {
    const slots = [];
    const text = line.replace(/\[(idea|view|thing|doing)\]/g, (_, form) => {
        slots.push(form);
        return '_____';
    });
    return { text, slots, tip, topic };
}

const blackCardDecks = {
    film: { title: '🎬 Film & TV', desc: 'Films, series and plot twists', cards: [
        promptCard('The credits thank 400 people. Personally, I’d give the award to [idea].', 'Who might the reader expect to get the credit?', 'film'),
        promptCard('The trailer promised [idea]. For once, the film delivered [idea].', 'Is the trailer an accurate guide?', 'film'),
        promptCard('The director has somehow made a queue for the post office look [view].', 'What might the camera have focused on?', 'film'),
        promptCard('Much as I admired the cast, I found the plot [view] and the ending [view].', 'What does “much as I admired” concede?', 'film'),
        promptCard('If the sequel needs a villain, may I suggest [idea]?', 'What makes this recommendation sound playful?', 'film'),
        promptCard('The most moving scene involves [idea], [idea] and not a single line of dialogue.', 'How could these two details tell a story?', 'film'),
        promptCard('By the third explosion I was beginning to miss [idea].', 'What does the reviewer imply about the action?', 'film'),
        promptCard('Where the original relied on [idea], the remake puts its faith in [idea].', 'Which version would you choose and why?', 'film'),
        promptCard('I’m still thinking about the final shot. It was [view].', 'What could you add without giving away the ending?', 'film'),
        promptCard('If you like your comedy [view] and your villains [view], this is the film for you.', 'Who is the film aimed at?', 'film'),
    ] },
    books: { title: '📚 Books', desc: 'Novels, memoirs and unlikely heroes', cards: [
        promptCard('I knew I was going to love this novel when the first chapter ended with [idea].', 'How much of the plot would you reveal?', 'books'),
        promptCard('The cover suggests [idea]. The first sentence suggests [idea].', 'What does the cover lead readers to expect?', 'books'),
        promptCard('For a detective story, it spends a remarkable amount of time on [idea].', 'Does “remarkable” sound like praise?', 'books'),
        promptCard('The dialogue is [view] without ever becoming [view], a balance few novelists manage to strike.', 'Which two qualities make a convincing contrast?', 'books'),
        promptCard('The real hero of this memoir is [idea].', 'Whom might you normally expect the hero to be?', 'books'),
        promptCard('It takes [idea] to get through the first chapter, but the reward is [idea].', 'Is the effort justified?', 'books'),
        promptCard('With a title like that, the last thing I expected was [idea].', 'Suggest a title that makes the ending surprising.', 'books'),
        promptCard('Readers hoping for [idea] should turn straight to page 92. Everyone else can look forward to [idea].', 'Who gets the better recommendation?', 'books'),
        promptCard('The author makes even a shopping list sound [view].', 'Which detail could make your claim believable?', 'books'),
        promptCard('The audiobook struck me as [view], largely thanks to the narrator’s fondness for [idea].', 'How does the final detail support your judgement?', 'books'),
    ] },
    food: { title: '🍽️ Food & cafés', desc: 'Meals, service and dubious desserts', cards: [
        promptCard('The restaurant’s greatest achievement was making [idea] seem like a luxury.', 'Is this a compliment or a complaint?', 'food'),
        promptCard('We ordered [idea] for two. The waiter recommended [idea] instead.', 'What do you learn about the service?', 'food'),
        promptCard('I’d go back for [idea] alone.', 'How does “alone” strengthen the recommendation?', 'food'),
        promptCard('The setting is [view], the service is [view] and the less said about the soup, the better.', 'What judgement is left unspoken?', 'food'),
        promptCard('Nothing on the menu prepared us for [idea].', 'Could this work as the opening line of a positive review?', 'food'),
        promptCard('The secret to the house special is [idea], although the chef insists it’s [idea].', 'Which version do you believe?', 'food'),
        promptCard('As for the claim that everything is homemade, I found it [view].', 'What evidence might settle the matter?', 'food'),
        promptCard('There’s a fine line between [idea] and [idea]. The chef crosses it at breakfast.', 'How does the short second sentence work as a punchline?', 'food'),
        promptCard('The bill included a small charge for [idea].', 'What does “small” do to the tone here?', 'food'),
        promptCard('Anyone who enjoys [idea] will find the open kitchen [view].', 'Which diners should book a table elsewhere?', 'food'),
    ] },
    events: { title: '🎤 Live events', desc: 'Concerts, festivals and theatre', cards: [
        promptCard('Of all the things to get a standing ovation, I never expected [idea].', 'What does this imply about the rest of the show?', 'events'),
        promptCard('The warm-up act gave us [idea]. The headline act gave us [idea].', 'How does repeating “gave us” shape the comparison?', 'events'),
        promptCard('It says a lot about the show that the audience joined in without [idea].', 'Is the audience being praised here?', 'events'),
        promptCard('The opening night felt [view], thanks in no small part to [idea].', 'What does “in no small part” emphasise?', 'events'),
        promptCard('Never before have I seen a one-person show I’d describe as [view].', 'How would you rewrite the opening without inversion?', 'events'),
        promptCard('I paid for [idea] and got a front-row seat for [idea].', 'Did the ticket represent good value?', 'events'),
        promptCard('The organisers deserve a medal for [idea].', 'How could you make the praise unmistakably sincere?', 'events'),
        promptCard('In rehearsal the band sounded [view]. In front of a crowd they sounded [view].', 'Which performance would you want to hear?', 'events'),
        promptCard('For anyone nervous about audience participation, the front row is [view].', 'Does this advice reassure or warn?', 'events'),
        promptCard('I’d happily sit through [idea] a second time for another glimpse of [idea].', 'What was worth waiting for?', 'events'),
    ] },
    trips: { title: '🧳 Days out', desc: 'Museums, attractions and city breaks', cards: [
        promptCard('If you only have an hour in town, spend it in search of [idea].', 'Who would find this advice useful?', 'trips'),
        promptCard('The brochure promised [idea]. Our guide had other ideas, starting with [idea].', 'How did the guide change the day?', 'trips'),
        promptCard('I can now say with some confidence that a guided tour of a car park is [view].', 'How does the formal tone affect the joke?', 'trips'),
        promptCard('The free tour includes [idea]. For another ten pounds they’ll throw in [idea].', 'Would you pay for the extra?', 'trips'),
        promptCard('The one thing missing from the museum’s collection is [idea].', 'What would your addition tell visitors?', 'trips'),
        promptCard('On the map, the route looked [view]. On foot, it proved [view].', 'Why compare two different perspectives?', 'trips'),
        promptCard('The city is at its best when you make time for [idea].', 'What should a visitor leave out to make time for this?', 'trips'),
        promptCard('A day out with [idea] is one thing. A whole weekend with [idea] is quite another.', 'What objection is the writer hinting at?', 'trips'),
        promptCard('For anyone travelling on a tight budget, the visitor pass is [view].', 'Which price would help readers judge the value?', 'trips'),
        promptCard('We set off in search of [idea]. What really put this town on the map for us was [idea].', 'What made the detour memorable?', 'trips'),
    ] },
    gadgets: { title: '📱 Apps & gadgets', desc: 'Useful tools and terrible inventions', cards: [
        promptCard('The latest update finally lets me switch off [idea].', 'What did the earlier version get wrong?', 'gadgets'),
        promptCard('The free version offers [idea]. A monthly subscription removes [idea].', 'Does the upgrade sound worthwhile?', 'gadgets'),
        promptCard('The app claims to save an hour a day. I spent mine dealing with [idea].', 'What is implied about the time saved?', 'gadgets'),
        promptCard('As a study aid it is [view], but as a way of putting off actual work it is [view].', 'How does the repeated structure make the joke work?', 'gadgets'),
        promptCard('The developers seem particularly proud of [idea].', 'How much does the reviewer share their enthusiasm?', 'gadgets'),
        promptCard('Apparently all it takes to unlock the phone is [idea] followed by [idea].', 'What does “apparently” suggest about the test?', 'gadgets'),
        promptCard('The watch gave me a medal for [idea].', 'What does this tell us about the watch?', 'gadgets'),
        promptCard('At first the voice assistant seemed [view]. Then it developed a taste for [idea].', 'How does the second sentence change the first?', 'gadgets'),
        promptCard('Whoever designed the help page deserves [idea].', 'What would justify your verdict?', 'gadgets'),
        promptCard('For the price of [idea], you get an app that makes even the simplest task feel [view].', 'What comparison best conveys value for money?', 'gadgets'),
    ] },
    music: { title: '🎧 Music', desc: 'Albums, singles and unlikely duets', cards: [
        promptCard('Only this band could turn [idea] into a love song.', 'Does “only” express admiration or disbelief?', 'music'),
        promptCard('The album opens with [idea] and closes with what sounds suspiciously like [idea].', 'How does “suspiciously” affect your reading?', 'music'),
        promptCard('I keep coming back to this record. Where else would you find a song about [idea]?', 'Which instrument would suit the subject of the song?', 'music'),
        promptCard('The original sounds [view]. Stripped back to a single voice, the same song sounds [view].', 'What changed between the two recordings?', 'music'),
        promptCard('If there’s one thing this album could do with more of, it’s [idea].', 'How would you make this criticism more direct?', 'music'),
        promptCard('The lyrics promise [idea], while the music suggests [idea].', 'Does this tension make the song more interesting?', 'music'),
        promptCard('The last track made the train journey home feel [view].', 'How does a personal memory strengthen a review?', 'music'),
        promptCard('The chorus is [view], although the video is best described as a tribute to [idea].', 'Which part of the release will people remember?', 'music'),
        promptCard('This is the ideal soundtrack for [idea].', 'What would the listener be doing?', 'music'),
        promptCard('For the full effect, listen once with [idea] and once without [idea].', 'Which difference should the listener notice?', 'music'),
    ] },
    podcasts: { title: '🎙️ Podcasts', desc: 'Investigations, interviews and audio stories', cards: [
        promptCard('I came for the interviews. I stayed for [idea].', 'Why use two short sentences here?', 'podcasts'),
        promptCard('The host promised an investigation into [idea]. The trail led straight to [idea].', 'How can you make this sound intriguing without revealing too much?', 'podcasts'),
        promptCard('It takes some doing to make a forty-minute discussion about roundabouts sound [view].', 'Is the phrase “takes some doing” a compliment here?', 'podcasts'),
        promptCard('The presenter’s habit of interrupting guests is [view] in a debate but [view] in a personal interview.', 'Why does the format make a difference?', 'podcasts'),
        promptCard('The most honest answer in the series came after [idea].', 'What does this suggest about the interviewer?', 'podcasts'),
        promptCard('One guest blamed [idea]. The other gave full credit to [idea].', 'Whose account would you trust?', 'podcasts'),
        promptCard('I’d recommend the bonus episode for its surprisingly frank account of [idea].', 'What does “frank” promise the listener?', 'podcasts'),
        promptCard('On paper the format sounds [view]. In practice, each episode feels like [idea].', 'Does the comparison make you more likely to listen?', 'podcasts'),
        promptCard('The best reason to listen with headphones is [idea].', 'What sound would you use as evidence?', 'podcasts'),
        promptCard('Listeners in search of [idea] may find the final episode [view].', 'Who might prefer a different episode?', 'podcasts'),
    ] },
    games: { title: '🎲 Games', desc: 'Board games, video games and friendly rivalries', cards: [
        promptCard('You can learn the rules in a minute. Winning requires [idea].', 'What is the difference between learning and mastering this game?', 'games'),
        promptCard('The box promises [idea] for the whole family. We’re still recovering from [idea].', 'How does “recovering” change the tone?', 'games'),
        promptCard('My winning strategy, if you can call it that, involved [idea].', 'Why question your own choice of word?', 'games'),
        promptCard('Played alone, the campaign feels [view], but add a friend and it becomes [view].', 'What condition changes the experience?', 'games'),
        promptCard('The only thing standing between me and victory was [idea].', 'How might this sentence excuse a defeat?', 'games'),
        promptCard('The designers reward [idea] and punish [idea]. I suspect they’ve got it the wrong way round.', 'What rule would you change?', 'games'),
        promptCard('It says a great deal about the design that even losing can be [view].', 'How does “even” help to make the point?', 'games'),
        promptCard('An evening that began with [idea] ended in a heated debate about [idea].', 'Does the argument sound like part of the fun?', 'games'),
        promptCard('For a game with no instructions, the first level is [view].', 'How might a beginner respond differently?', 'games'),
        promptCard('Anyone who enjoys [idea] will love the final round, provided they can cope with [idea].', 'How does the condition qualify your advice?', 'games'),
    ] },
    stays: { title: '🛎️ Places to stay', desc: 'Treehouses, hotels and budget escapes', cards: [
        promptCard('We were promised a room with a view. Nobody mentioned the view of [idea].', 'What makes the second sentence effective?', 'stays'),
        promptCard('The price includes [idea]. For [idea], you’ll need to ask at reception.', 'Does the second detail add value?', 'stays'),
        promptCard('Of all the things I’ve found on a hotel pillow, my favourite is still [idea].', 'What expectation does the pillow create?', 'stays'),
        promptCard('The cabin seemed [view] by daylight and [view] once the wind got up.', 'Which change of conditions matters here?', 'stays'),
        promptCard('The owners have a remarkable talent for turning a minor inconvenience into [idea].', 'Is the problem solved or made worse?', 'stays'),
        promptCard('I’d trade [idea] for [idea] any day, especially before breakfast.', 'What matters most to this guest?', 'stays'),
        promptCard('My idea of a romantic weekend had never included [idea].', 'What does “had never” imply about the stay?', 'stays'),
        promptCard('The website described the room as [view]. The last guest left a warning about [idea] in the visitors’ book.', 'Which source would you trust?', 'stays'),
        promptCard('I’d book another night just for [idea].', 'What does “just” add to this verdict?', 'stays'),
        promptCard('If you can sleep through [idea], you’ll find this place [view].', 'Who might be better off elsewhere?', 'stays'),
    ] },
    courses: { title: '🖌️ Classes & courses', desc: 'Lessons, workshops and new skills', cards: [
        promptCard('The course promised to change my life. It started with [idea].', 'Does the first lesson live up to the promise?', 'courses'),
        promptCard('I signed up for [idea]. According to my certificate, I’m now qualified to deal with [idea].', 'What did the course actually teach?', 'courses'),
        promptCard('The tutor’s response to my first attempt was [view].', 'What could the tutor have said?', 'courses'),
        promptCard('By lesson three we had mastered [idea] but were still struggling with [idea].', 'What does the contrast suggest about the pace?', 'courses'),
        promptCard('The most useful lesson wasn’t on the programme. It involved [idea].', 'How could you turn this into practical advice?', 'courses'),
        promptCard('The tutor made juggling look [view], which made my own encounter with three oranges seem [view].', 'How does the contrast between watching and doing create humour?', 'courses'),
        promptCard('Beginners will be pleased to hear that the only requirement is [idea].', 'Would this really reassure a beginner?', 'courses'),
        promptCard('The pace struck me as [view], although my more experienced partner found it [view].', 'Why mention a second learner’s opinion?', 'courses'),
        promptCard('If I’d known the final task involved [idea], I’d have brought a friend.', 'What is left for the reader to imagine?', 'courses'),
        promptCard('You can learn [idea] from a book. For [idea], you need this teacher.', 'Which advantage justifies paying for lessons?', 'courses'),
    ] },
    shops: { title: '🛍️ Shops & services', desc: 'Bargains, deliveries and customer care', cards: [
        promptCard('I only went in for a notebook. I left with [idea].', 'What does this suggest about the shop?', 'shops'),
        promptCard('The shop window promised [idea]. The small print promised [idea].', 'Which detail would affect your decision to buy?', 'shops'),
        promptCard('The best thing about the returns policy is [idea].', 'How could this sound like faint praise?', 'shops'),
        promptCard('Judged purely on speed, the service was [view]. As an exercise in customer care it was [view].', 'Which criterion matters more to you?', 'shops'),
        promptCard('Our parcel arrived a day early, accompanied by [idea].', 'How does the extra detail affect your impression?', 'shops'),
        promptCard('Apparently the price of [idea] includes a lifetime supply of [idea].', 'Would you take up this offer?', 'shops'),
        promptCard('I never expected a trip to the checkout to feel [view].', 'What might have happened at the till?', 'shops'),
        promptCard('Bargain hunters may find the market [view], whereas anyone in a hurry is likely to find it [view].', 'How do the two groups of shoppers differ?', 'shops'),
        promptCard('For a shop that claims to sell everything, it’s surprisingly short of [idea].', 'How does the claim set up the criticism?', 'shops'),
        promptCard('What the shop lacks in [idea] it more than makes up for in [idea].', 'Is the compensation enough for you?', 'shops'),
    ] },
};

// Each shared review pattern has a distinct scene for every theme.
function addFrame(sentence, tip, scenes) {
    for (const [topic, scene] of Object.entries(scenes)) {
        const [a, b] = Array.isArray(scene) ? scene : [scene];
        const text = sentence.replace('{a}', a).replace('{b}', b);
        blackCardDecks[topic].cards.push(promptCard(text, tip, topic));
    }
}

addFrame(
    'I went in expecting very little from {a}. I certainly wasn’t expecting [idea].',
    'Which detail could you add to show how your expectations changed?',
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
    'It takes a certain amount of nerve to {a}. The result is [view].',
    'Does the second sentence turn the first into praise or criticism?',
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
    'On the face of it, {a} sounds [view], yet {b} makes the whole idea seem [view].',
    'What does “on the face of it” suggest about first impressions?',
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
    'When {a}, you know you’re in for [idea].',
    'How would you make this opening sound like a warning?',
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
    'Given {a}, I had braced myself for [idea]. What I got instead was [idea].',
    'What expectation does “braced myself” create?',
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
    'The secret ingredient in {a} turns out to be [idea].',
    'What would persuade a reader that this really mattered?',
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
    'I thought {a} called for [idea]. Apparently it called for [idea].',
    'Try reading “apparently” sincerely and then sarcastically. What changes?',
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
    'I can see why {a} might find {b} [view], although to me it felt [view].',
    'How does allowing for a second opinion help the reader decide?',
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

addFrame(
    'Take {a}, for instance. For me, {b} brings to mind [idea].',
    'Which detail would you ask readers to look for?',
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
    'Take {a}, for instance. It begins with [idea] and ends with [idea].',
    'Would reversing the order change your verdict?',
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
    'Even {a} seems [view] once {b}.',
    'Why might the reviewer have chosen the word “even”?',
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
    'I’d describe {a} as [view]. My friend said it reminded her of [idea].',
    'Do the two reviewers agree? What gives it away?',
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
    'A case in point is {a}, where {b} makes the experience [view].',
    'What claim might come just before “a case in point”?',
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
    'Thanks to {a}, {b} turns from [idea] into [idea].',
    'Which part of this sentence gives credit and which shows the result?',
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
    'There’s a moment when {a}. All that’s missing is [idea].',
    'Would this addition improve the experience or spoil it?',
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
    'I expected {a} to be [view], but it was {b} that I found [view].',
    'Why put “it was” before the second detail?',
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

addFrame(
    'With the possible exception of {a}, the whole thing reminded me of [idea].',
    'What does the exception tell the reader?',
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
    'I would have been tempted to call {a} [view] had it not been for {b}.',
    'How would you express this reservation using “if”?',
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
    'Admittedly, {a} is [view], but that hardly excuses {b} being [view].',
    'Which half of this sentence carries more weight?',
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
    'The publicity for {a} makes no mention of [idea].',
    'What does this omission suggest about the publicity?',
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
    'For all that {a} looks [view], it takes [idea] to {b}.',
    'Does the second half contradict the first impression?',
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
    '{a} is by turns [view] and [view], sometimes within the space of {b}.',
    'How does “by turns” differ from “both”?',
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
    'I’d happily put up with [idea] for the sake of {a}.',
    'What does this trade-off tell us about the reviewer?',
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
    'I could have done without {a}. Even by the standards of {b}, it felt [view].',
    'How direct is “I could have done without” as criticism?',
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
    'To give credit where it’s due, {a} is [view], even if {b} remains [view].',
    'What is the writer conceding here?',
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
    'What one person might call [idea], another might call [idea], especially {a}.',
    'How can two reviewers draw opposite conclusions from the same detail?',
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

addFrame(
    'For me, {a} tipped the balance in favour of {b}. It was a victory for [idea].',
    'What other factor could have tipped the balance?',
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
    '{a} has the edge over {b}. It offers [idea] without the risk of [idea].',
    'What sort of reader would appreciate this advantage?',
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
    'What do {a} and {b} have in common? My answer would be [idea].',
    'How does a question make an unlikely comparison work?',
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
    'I came away with the distinct impression that {a} mattered more than {b}, which I found [view].',
    'What evidence would turn an impression into a convincing argument?',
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
    'Compared with {a}, {b} feels [view]. Put that down to [idea].',
    'Is the second sentence an explanation or an excuse?',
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
    'There’s little to choose between the two until {a}. Then one seems [view] and the other [view].',
    'What specific test makes this comparison useful?',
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
    'If you want a taste of [idea], try {a}, especially {b}.',
    'Who would act on this advice?',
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
    'At first, this exercise in {a} seems [view]. Give it time and you’ll discover [idea].',
    'Does the second sentence reward the reader’s patience?',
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
    'What a pity, then, that {a} should remind me of [idea].',
    'What praise could come just before “then”?',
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
    'One minute {a} seems [view] and the next it feels [view]. That’s half the appeal.',
    'How could a sudden change be a selling point?',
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
    'I expected to remember {a}. Instead, I remember {b}, largely because of [idea].',
    'What example would make this distinction clearer?',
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
    'If {a} strikes you as [view], give it {b}. You may well find it [view].',
    'How does “may well” affect the strength of the advice?',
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
    'I’d happily {a} again, if only to see whether {b} still seemed [view].',
    'How much of a recommendation is “if only to see”?',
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
    'Some will find {a} [view], others [view], but few are likely to forget {b}.',
    'Where does the reviewer expect readers to agree?',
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

addFrame(
    'Anyone with a weakness for [idea] would do well to {a}.',
    'How does “a weakness for” establish a connection with the reader?',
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
    'As long as you don’t mind {a}, I’d recommend {b} to anyone in search of [idea].',
    'Which readers have been warned away?',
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
    '{a} alone makes this worth {b}, particularly if you appreciate [idea].',
    'Which single detail is doing most of the persuading?',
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
    'For {a}, the appeal is obvious, but those looking for [idea] might be better off {b}.',
    'Why offer readers an alternative?',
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
    'I can only describe {a} as [view]. To give you some idea, {b}.',
    'Does the example back up the description or make it sound ironic?',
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
    'I went looking for [idea] and came away with [idea], thanks in large part to {a}.',
    'Does “thanks” sound sincere in this context?',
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
    '{a} is supposed to {b}. In our case it led to [idea] and, indirectly, [idea].',
    'What might have happened between the two events?',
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
    'In the end, whether {a} is [view] or [view] comes down to {b}.',
    'Which factor determines who will enjoy it?',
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
    'I’d stop short of calling {a} [view]. As for {b}, picture [idea] and you’re halfway there.',
    'What does the comparison suggest that the reviewer won’t say directly?',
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
    'For all its faults, I’d sooner {a} than settle for [idea] disguised as [idea].',
    'What is the difference between a preference and a recommendation?',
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

// A physical card has one identity and two readings. Only the identity (the
// first phrase) is held or spent. The gap chooses a reading, never a topic.
const LEVEL_ORDER = ['B2', 'C1'];
const WRITE_IN = '✎ Write your own';
const TONES = ['praise', 'criticism', 'open', 'wild'];
const whiteCards = new Map();

function addPairs(level, tone, lines) {
    for (const line of lines.trim().split('\n')) {
        const [idea, view] = line.split('|');
        if (whiteCards.has(idea) || !view || !TONES.includes(tone)) throw Error(line);
        whiteCards.set(idea, { level, tone, idea, view });
    }
}
addPairs('B2', 'praise', `
a second chance to get it right|well worth a second try
a welcome break from routine|refreshingly different
a rare moment of honesty|refreshingly honest
a joke that gets better every time|even funnier the second time
a small act of kindness|unexpectedly kind
a perfect sense of timing|perfectly timed
a clever use of space|cleverly laid out
a chance to feel like a child again|as much fun as being ten again
a surprise worth keeping quiet about|too good to spoil
a little bit of magic|quietly magical
a personal touch|full of thoughtful little touches
a reason to put my phone away|worth putting my phone down for
a warm welcome for beginners|easy to get into
a genuinely fresh idea|unlike anything else I’ve tried
a lesson in how to listen|remarkably sensitive to people’s needs
a laugh when I needed one|funny at just the right moment
a detail you only notice later|even better on closer inspection
a taste of life somewhere else|rich in details of another world
a chance for everyone to shine|good at bringing out the best in people
a new way of seeing an old problem|clever in a way I hadn’t expected
a story I wanted to share|worth telling my friends about
a sense of real adventure|full of adventure
a little peace and quiet|wonderfully peaceful
a very human mistake|all the more charming for its flaws
a reason to come back|worth coming back for
an honest answer to a difficult question|brave enough to be honest
a simple idea that actually works|simple but effective
a brilliant piece of teamwork|beautifully put together
a happy accident|better than anyone had planned
a good ear for everyday speech|natural and easy to follow
an unexpected friendship|surprisingly warm
a chance to try something new|surprisingly encouraging
a moment of pure joy|joyful from start to finish
a problem solved in seconds|wonderfully quick and easy
a promise kept|every bit as good as promised
the best bargain in town|worth every penny
a reminder of home|as comforting as coming home
a reason to stay up late|worth losing sleep over
a burst of colour|full of life and colour
a good excuse to invite a friend|even better with a friend
`);

addPairs('B2', 'criticism', `
a joke with no ending|long past the point of being funny
an excuse nobody believed|hard to take seriously
a price tag with too many zeros|far too expensive
a waste of a perfectly good afternoon|hardly worth staying indoors for
a long wait for very little|hardly worth the wait
a serious lack of practice|badly in need of a rehearsal
a mistake nobody would admit to|wrong in a way nobody would admit
a bad idea made worse|worse than I’d feared
a complete lack of atmosphere|about as lively as an empty lift
a promise nobody kept|nothing like the advert
a problem with no obvious solution|frustratingly difficult to fix
a choice between two bad options|equally bad either way
a complete lack of surprise|painfully predictable
a story I’d heard before|all too familiar
a complete waste of talent|unworthy of the talent involved
a design that gets in the way|awkward to use
a final detail nobody checked|careless in the details
a lack of basic planning|poorly thought out
an extra charge for everything|expensive for all the wrong reasons
a very public argument|deeply uncomfortable to witness
an awkward attempt to sound young|too keen to sound cool
a lack of clear directions|almost impossible to follow
a terrible first impression|off to a dreadful start
a cheap copy of a better idea|sadly short of the original standard
a complete failure to listen|deaf to good advice
a long list of broken promises|deeply disappointing
a refusal to explain the rules|confusing for newcomers
a lack of respect for my time|far longer than necessary
a test of my patience|almost too slow to bear
a slow start and a sudden stop|badly paced
a very poor choice of music|hard on the ears
a lack of anything new|short on fresh ideas
a joke at the customer’s expense|funny only to the people in charge
a small problem that grew and grew|increasingly difficult to ignore
a weak excuse for a surprise|cheap and predictable
a fear of trying anything new|far too safe
a decision made in a hurry|rushed and unfinished
a total lack of privacy|uncomfortably public
a very expensive lesson|far too costly for what I learnt
a complete absence of fun|about as much fun as homework
`);

addPairs('B2', 'open', `
a sudden change of plan|nothing like the original plan
a silence that lasted just long enough|unusually quiet
a return to the old way of doing things|proudly old-fashioned
a taste for danger|a little risky
a chance to be alone|best enjoyed alone
a very personal story|surprisingly personal
a clear set of rules|strict about the rules
a race against the clock|short of time from the start
a very real sense of danger|almost too real
a familiar face|strangely familiar
a change of heart|unexpectedly different in the end
a very serious approach to fun|oddly serious
a strong sense of tradition|steeped in tradition
a sudden burst of energy|full of nervous energy
a surprising amount of detail|detailed down to the last button
a touch of mystery|curiously mysterious
a day without a plan|open to chance
a chance to start again|full of new possibilities
a reminder of my first day at school|oddly like my first day at school
the feeling of being watched|a little too close for comfort
a very different sense of humour|funny in its own way
a reminder that time flies|over before I knew it
a strong opinion about everything|anything but neutral
a change of pace|different in pace from the original
a different ending each time|different every time
a quiet moment in the middle of it all|suddenly very still
a sudden change of subject|almost unrelated to what came before
a decision left to the audience|in the hands of the audience
a chance to take the lead|ideal for people who like taking charge
a great deal of noise|loud enough to wake the neighbours
a close look at real life|close to real life
a few minutes in the dark|dark enough to need a torch
a conversation with a stranger|as awkward as talking to a stranger
a strong family connection|very much a family affair
a choice nobody expected|completely unexpected
a serious question about money|all about the money
a game of luck|largely a matter of luck
an invitation to join in|hard to watch from the sidelines
a single word of advice|short and to the point
a reason to think again|worth thinking about twice
`);

addPairs('B2', 'wild', `
a duck with a very clear plan|oddly well organised for a duck
a birthday cake for the wrong person|as personal as a stranger’s birthday card
a perfectly ordinary Tuesday|as normal as a Tuesday morning
a dog in a very small hat|as charming as a dog in a tiny hat
a family photo with one extra person|one stranger away from a family photo
a cup of tea with three sugars|sweet enough to make my teeth hurt
a grandmother with a spare key|as reliable as Grandma’s spare key
a banana in a glass box|oddly important for a piece of fruit
a single plastic chair|as inviting as a plastic chair
a ten-minute round of applause|worthy of ten minutes of applause
a man who brought his own door|hard to explain without drawing a door
a fridge full of birthday candles|full of candles but short of cake
a perfectly timed sneeze|as well timed as a sneeze in a library
a lost tourist with a better map|better informed than our guide
a love letter to a sandwich|oddly romantic for a sandwich
a secret meeting in a lift|as private as a meeting in a lift
a cat that refused to leave|as determined as a hungry cat
a queue for a second queue|as exciting as joining a second queue
a spare pair of socks|as welcome as dry socks in a storm
a family of four on one bicycle|a little crowded with four people
a free lesson in how to fall over|almost graceful on the way down
a polite round of applause from one person|popular with exactly one person
a school trip without the teachers|as free as a school trip without teachers
a letter from my future self|years ahead of its time
a suitcase full of cheese|a little heavy on the cheese
a crown made of paper|as royal as a paper crown
a parrot with a better memory than mine|impossible to keep secret from a parrot
a sign saying “Please ignore this sign”|as clear as a sign pointing both ways
a tiny model of the entire town|small enough to fit in a shoebox
a very dramatic weather report|almost as dramatic as a weather warning
the first five minutes of a wedding|oddly like the start of a wedding
a lesson in how to fold a towel|about as difficult as folding a towel
a seat next to the window|worth fighting for on a long bus journey
a teenager without a phone|harder to find than a teenager without a phone
a surprise visit from the local football team|big enough for a whole football team
a postcard from next door|almost too local
a very fast game of chess|as tense as chess against the clock
a small problem involving a ladder|hard to reach without a ladder
a Saturday morning in my pyjamas|as comfortable as old pyjamas
an extra hour in bed|almost as good as an extra hour in bed
`);

addPairs('C1', 'praise', `
a knack for making strangers feel at home|instantly disarming
a beautifully judged pause|beautifully understated
a refusal to talk down to the audience|refreshingly free of condescension
a flash of dry wit|deliciously dry
a glimpse of the extraordinary in everyday life|alive to the magic of the everyday
a genuine affection for the subject|shot through with affection
a flair for comic timing|impeccably timed
a small rebellion against good taste|gloriously irreverent
a remarkably light touch|deceptively effortless
a quiet vote of confidence in the reader|generous in what it leaves unsaid
a stroke of inspired casting|perfectly cast
a welcome dose of common sense|remarkably sensible under the circumstances
a willingness to leave well alone|mercifully free of unnecessary extras
a fine eye for the ridiculous|wonderfully alert to the absurd
a refusal to take shortcuts|meticulous without being fussy
a bold departure from the usual formula|brave enough to break the mould
a remarkable economy of words|precise without wasting a word
a moment of unforced tenderness|moving without trying too hard
a well-earned sense of achievement|immensely rewarding
a genuine respect for the audience’s intelligence|intellectually demanding in the best sense
a triumph of imagination over budget|wildly inventive on a shoestring
a surprisingly convincing change of heart|unexpectedly persuasive
a generous helping of self-mockery|endearingly self-aware
a delightful disregard for convention|delightfully unconventional
a sharp eye for what matters|beautifully focused
a rare combination of warmth and wit|as warm as it is witty
a sense of occasion|well worth dressing up for
a refusal to spell out the obvious|all the better for leaving a few gaps
a particularly elegant solution|elegant in its simplicity
a moment of perfect stillness|quietly spellbinding
a painstaking effort to include everyone|genuinely welcoming to all
a well-placed hint of mischief|just mischievous enough
a wonderfully unexpected echo of the opening|satisfyingly close to where it all began
a burst of sheer inventiveness|bursting with invention
a carefully guarded secret worth the wait|well worth the suspense
a sense of scale that took my breath away|breathtaking in its ambition
a welcome reminder of what people can do together|inspiring in its spirit of cooperation
a touching lack of vanity|endearingly modest
a fitting tribute to an unsung hero|deeply respectful of the people behind the scenes
a convincing case for taking the scenic route|worth every minute of the detour
`);

addPairs('C1', 'criticism', `
a triumph of style over substance|better to look at than to experience
an impressive ability to miss the point|spectacularly wide of the mark
a desperate bid to stay relevant|painfully eager to please
a striking lack of self-awareness|blissfully unaware of its own faults
a solution in search of a problem|ingenious but entirely unnecessary
a remarkable waste of a golden opportunity|sadly lacking in ambition
a series of increasingly poor decisions|spectacularly ill-judged
a rather loose grasp of the facts|on shaky ground factually
a regrettable fondness for explaining the joke|determined to explain every punchline
a stubborn refusal to end|at least three endings too long
a total disregard for the laws of physics|hard to defend on scientific grounds
a worrying shortage of common sense|short on common sense
a misplaced air of importance|far too pleased with itself
an awkward silence where the applause should be|met with an awkward silence
an entirely avoidable misunderstanding|needlessly complicated
a complete lack of direction|in desperate need of a compass
a glossy cover for a tired idea|suspiciously familiar beneath the gloss
a rather selective memory|conveniently forgetful
a display of confidence unsupported by evidence|rather more confident than convincing
a poor imitation of last year’s success|barely recognisable after last year’s success
a deeply unconvincing apology|unlikely to win anyone over
a refusal to cut a single word|in urgent need of an editor
a particularly unfortunate choice of words|clumsily phrased
a costly obsession with appearances|all polish and no personality
a failure to read the room|badly out of touch with its audience
a thinly disguised sales pitch|little more than an advert
a curious lack of curiosity|remarkably narrow in scope
a near-total absence of subtlety|about as subtle as a fire alarm
a string of empty gestures|more show than substance
an alarming reliance on luck|one lucky break away from disaster
a lack of ambition that borders on laziness|disappointingly timid
a remarkably short attention span|unable to stick to a single idea
a half-hearted attempt at a grand finale|short of energy when it matters most
a painfully obvious attempt to be original|desperate to stand out
a fine example of how to lose a loyal customer|likely to send customers elsewhere
a collection of badly aged jokes|well past its sell-by date
a spectacular failure to deliver on the hype|disappointing in the light of all the publicity
a complete disregard for personal space|uncomfortably intrusive
an oddly aggressive approach to customer care|hostile to anyone asking for help
a great deal of effort for very little reward|barely worth the trouble
`);

addPairs('C1', 'open', `
a willingness to take risks|risky by design
an almost obsessive attention to detail|detailed to the point of obsession
a generous interpretation of the rules|flexible about the finer points
a refusal to compromise|utterly uncompromising
a fine line between chaos and order|on the verge of chaos
a touch of nostalgia|distinctly nostalgic
a sudden shift in perspective|strikingly different from this angle
a very public change of heart|unexpectedly open to a change of heart
an invitation to draw your own conclusions|wide open to interpretation
a curious mixture of pride and embarrassment|both proud and slightly embarrassed
a remarkable faith in human nature|remarkably trusting
a hint of something going on behind the scenes|full of hints of a bigger story
a slow build-up to a very brief moment|slow to start and quick to finish
a taste for the dramatic|unashamedly theatrical
an unexpected moment of recognition|hauntingly familiar
a break with family tradition|unheard of in my family
a surprising willingness to admit defeat|unexpectedly frank about failure
a refusal to choose sides|careful to stay neutral
a rather intimate glimpse into someone else’s life|almost uncomfortably intimate
a healthy suspicion of experts|openly sceptical of expert advice
a long-overdue conversation|long overdue
a last-minute change of priorities|unexpectedly low on the list of priorities
a fierce sense of loyalty|fiercely loyal to the original
a preference for silence over small talk|ideal for anyone allergic to small talk
a very particular idea of luxury|luxurious in a rather unusual way
a reminder of how little we agree on|likely to divide opinion
a challenge to everything I took for granted|at odds with everything I believed
a sudden attack of doubt|enough to make me think twice
a moment of shared embarrassment|embarrassing for everyone involved
a vote of confidence in the next generation|optimistic about the next generation
a gradual loss of control|increasingly unpredictable
a rare opportunity to do absolutely nothing|perfectly suited to doing absolutely nothing
a desire to make every second count|determined to fill every spare second
a struggle between habit and curiosity|caught between the familiar and the new
a chance to see the other side of the argument|hard to dismiss without a second thought
a surprising degree of freedom|almost entirely up to you
a good deal of unfinished business|far from settled
an echo of a much earlier decision|haunted by the choices of the past
a hint of friendly competition|competitive in the nicest possible way
an unusual approach to the truth|open to more than one version of events
`);

addPairs('C1', 'wild', `
a standing ovation from the cleaning staff|particularly popular with the cleaning staff
a strongly worded letter from a pigeon|likely to offend the local pigeons
an orchestra warming up in the wrong building|as clear as a concert heard through a wall
a minor incident involving a revolving door|slightly hazardous in a revolving door
a sense of duty usually reserved for royal weddings|fit for a minor royal wedding
a perfectly legal quantity of glitter|just within the legal limit for glitter
a treasure hunt organised by someone who lost the map|as challenging as a treasure hunt without a map
a surprisingly moving tribute to the humble potato|unexpectedly touching for a potato
a life-size portrait of the deputy manager|impossible to miss from reception
a lost property office with a gift shop|impossible to tell from lost luggage
a fierce debate over the last biscuit|as tense as a fight over the last biscuit
a receipt long enough to write a novel on|longer than my weekly shopping receipt
a highly trained team of volunteers in slippers|oddly professional for people in slippers
an apology printed in six languages|sorry in six different languages
the sudden arrival of a better idea|interrupted by a better idea
a suspiciously well-informed taxi driver|better informed than the local taxi drivers
a musical number nobody had rehearsed|almost in tune by the end
a survival guide for first-time visitors|essential reading for nervous visitors
a very convincing impression of a locked door|about as welcoming as a locked door
a penguin with a demanding schedule|as busy as a penguin at feeding time
a five-year plan drawn up on a napkin|ambitious for a plan drawn up at lunch
a guided tour of the emergency exits|surprisingly informative about the exits
a rather touching speech from the runner-up|more moving than the winner’s speech
a public vote on what to have for lunch|unexpectedly democratic for a lunch break
a grand opening for a very small cupboard|oddly grand for such a tiny space
a collection of spoons with its own security guard|under unusually close guard for cutlery
a touching belief in the power of sticky tape|held together by faith and sticky tape
a completely unnecessary costume change|on its third outfit in ten minutes
a weather forecast delivered as a love song|surprisingly romantic for a weather forecast
a small but loyal following in my kitchen|wildly popular in my kitchen
a round of applause for the automatic doors|worth applauding on the way out
a private detective hired to find the remote|best investigated from the comfort of the sofa
a tense negotiation with a vending machine|almost worth a fight over a packet of crisps
a remarkable lack of interest from my cat|unlikely to distract a sleeping cat
a polite request to stop being so polite|almost painfully polite
a souvenir nobody could fit in a suitcase|too big for the journey home
a committee set up to choose a shade of beige|remarkably beige even by committee standards
a surprisingly generous offer from my little brother|good enough to tempt even my little brother
a practical demonstration of how gravity works|firmly under the influence of gravity
the quiet satisfaction of finding a matching lid|as satisfying as finding the right lid
`);

const whitePools = new Map(LEVEL_ORDER.map((level, index) => [
    level, [...whiteCards.keys()].filter(key => LEVEL_ORDER.indexOf(whiteCards.get(key).level) <= index)
]));
function getWhitePoolForLevel(level = 'C1') {
    return whitePools.get(level) || [];
}
const whiteCardIds = new Map(getWhitePoolForLevel().map((word, id) => [word, id]));
function reading(base, prompt, gap = 0) {
    const card = whiteCards.get(base) || letterWhites.get(base);
    return card?.[prompt?.slots?.[gap] || 'view'] ?? base;
}

function getAllBlackCards() {
    return Object.values(blackCardDecks).flatMap(deck => deck.cards);
}

function isLetter(settings) {
    return settings?.mode === 'christmas';
}

function decksFor(settings) {
    return isLetter(settings) ? letterDecks : blackCardDecks;
}

function poolFor(settings) {
    return isLetter(settings) ? letterPool : getWhitePoolForLevel(settings?.levelLimit);
}

function idsFor(settings) {
    return isLetter(settings) ? letterIds : whiteCardIds;
}

function toneFor(key) {
    return (whiteCards.get(key) || letterWhites.get(key))?.tone;
}

function getBlackCardsForRoom(room) {
    const decks = decksFor(room.settings);
    return decks[room.selectedCategory]?.cards || Object.values(decks).flatMap(deck => deck.cards);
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
    // A short section can fit entirely inside the recent-tip window.
    const choices = fresh.length ? fresh : remaining.filter(i => pool.length === 1 || pool[i].text !== room.blackCard?.text);
    const index = choices[Math.floor(Math.random() * choices.length)];
    history.push(index);
    room.usedBlackCards = history;
    room.blackCard = pool[index];
}

function gapCount(card) {
    return card.text.split('_____').length - 1;
}
