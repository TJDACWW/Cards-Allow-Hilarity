import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import store from '../room-store.js';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const { roomRequest, ROOM_LIFETIME } = store;

// Load the same classic scripts used by file:// and the classroom server.
function game(room = {}, name = 'Jo') {
    const window = { addEventListener() {} };
    const custom = { addEventListener() {}, value: '', focus() {} };
    const document = { readyState: 'loading', getElementById: () => custom };
    const Rooms = {
        now: Date.now,
        async transact(code, change) { return { committed: !!change(room) }; }
    };
    return runInNewContext(read('cards.js') + '\n' + read('christmas.js') + '\n' + read('app.js') + `
        latestRoomData = fixture;
        myName = playerName;
        roomCode = "ABCD";
        isHost = fixture.host === myName;
        ({
            window, input: document.getElementById('customAnswer'), blackCardDecks, getAllBlackCards, gapCount, drawBlackCard,
            getWhitePoolForLevel, drawUniqueCardsFromRoom, WRITE_IN, whiteCards, reading, TONES, LEVEL_ORDER, achievements,
            getEligibleCrowdVoters, finaliseTurnResultsInData, letterDecks, letterPool, letterWhites, toneFor, poolFor, awardsFor,
            swap(base) {
                selectedBaseCard = base;
                window.exchangeSelectedCard();
            },
            submit(base, earlier) {
                selectedBaseCard = base;
                firstCard = earlier;
                window.playSelectedCard();
            }
        });
    `, { window, document, Rooms, playerName: name, fixture: room, playSfxSelect() {}, alert: assert.fail });
}

function lobby(size = 5) {
    return {
        host: 'Jo', phase: 'lobby',
        players: { Jo: { online: true }, Sam: { online: true }, Max: { online: true } },
        settings: { handSize: size, levelLimit: 'C1', useAllBlackCards: true, rounds: 2 }
    };
}

test('all twelve decks have sixty distinct prompts, balanced gap counts and a cue per card', () => {
    const api = game();
    const decks = Object.values(api.blackCardDecks);
    assert.equal(decks.length, 12);
    assert.equal(new Set(api.getAllBlackCards().map(c => c.text)).size, 720);
    for (const { title, desc, cards } of decks) {
        assert.ok(title && desc);
        assert.equal(cards.length, 60, title);
        assert.equal(new Set(cards.map(card => card.tip)).size, 60, title);
        for (const count of [1, 2]) {
            assert.equal(cards.filter(card => api.gapCount(card) === count).length, 30, title);
        }
        for (const { text, tip } of cards) {
            assert.match(text, /^[A-Z].*[?.]$/);
            assert.match(tip, /^[A-Z].*[?.]$/);
            assert.doesNotMatch(text.replaceAll('_____', 'engaging') + tip, /[{}_]|undefined|  /);
        }
    }
});

const poolSizes = { B2: 160, C1: 320 };

test('both readings are distinct, editable and cumulative by level', () => {
    const api = game();
    const words = api.getWhitePoolForLevel();
    const normalise = word => word.toLowerCase().replace(/[ -]/g, '');
    assert.equal(new Set(words.map(normalise)).size, words.length);
    assert.equal(words.length, poolSizes.C1);
    assert.deepEqual([...api.LEVEL_ORDER], Object.keys(poolSizes));
    const forms = [...api.whiteCards.values()].flatMap(card => [card.idea, card.view]);
    assert.equal(new Set(forms).size, 640);
    for (const word of forms) {
        assert.ok(word.length <= 80 && word.trim() === word && word !== api.WRITE_IN, word);
        assert.doesNotMatch(word, /_{2}|\s{2}/);
    }
    for (const [level, size] of Object.entries(poolSizes)) {
        assert.deepEqual(api.getWhitePoolForLevel(level), words.slice(0, size));
        for (const tone of api.TONES) {
            assert.equal(words.slice(0, size).filter(word => api.whiteCards.get(word).tone === tone).length, size / 4);
        }
    }
});

test('every theme and All Cards run to exhaustion without repeats, including across a reshuffle', () => {
    const api = game();
    for (const selectedCategory of [...Object.keys(api.blackCardDecks), 'ALL']) {
        const cards = api.blackCardDecks[selectedCategory]?.cards || api.getAllBlackCards();
        const remaining = new Set(cards.map(card => card.text));
        const room = { selectedCategory };
        const recent = [];
        for (let turn = 0; turn < cards.length; turn++) {
            api.drawBlackCard(room);
            assert.ok(remaining.delete(room.blackCard.text), selectedCategory);
            if (turn < 60) assert.ok(!recent.includes(room.blackCard.tip));
            recent.push(room.blackCard.tip);
            if (recent.length > 24) recent.shift();
        }
        assert.equal(remaining.size, 0);
        assert.ok(room.usedBlackCards.every(Number.isInteger));
        const previous = room.blackCard;
        api.drawBlackCard(room);
        assert.notEqual(previous.text, room.blackCard.text);
        assert.equal(room.usedBlackCards.length, 1);
    }
});

test('a saved room using sentence history still skips previously played cards', () => {
    const api = game();
    const { cards } = api.blackCardDecks.film;
    const room = { selectedCategory: 'film', usedBlackCards: cards.slice(0, -1).map(card => card.text) };
    api.drawBlackCard(room);
    assert.equal(room.blackCard.text, cards.at(-1).text);
});

function checkPrintedCards(room, api) {
    const pool = api.poolFor(room.settings);
    const held = Object.values(room.hands).flat().filter(word => word !== api.WRITE_IN);
    assert.ok(room.deck.every(Number.isInteger));
    const all = held.concat(room.deck.map(id => pool[id]));
    assert.equal(all.length, pool.length);
    assert.deepEqual(new Set(all), new Set(pool));
}

test('all levels deal hands of 5–7 with one write-in and every printed card accounted for', () => {
    for (const level of Object.keys(poolSizes)) {
        for (let size = 5; size <= 7; size++) {
            const room = lobby(size);
            room.settings.levelLimit = level;
            const api = game(room);
            api.window.startGame();
            assert.equal(room.phase, 'playing');
            const hands = Object.values(room.hands);
            assert.ok(hands.every(h => h.length === size && h.at(-1) === api.WRITE_IN));
            hands.forEach(h => checkBalance(h, api));
            checkPrintedCards(room, api);
        }
    }
});

function checkBalance(hand, api) {
    const counts = Object.fromEntries(api.TONES.map(t => [t, 0]));
    for (const id of hand.slice(0, -1)) counts[api.toneFor(id)]++;
    assert.equal(hand.at(-1), api.WRITE_IN);
    assert.ok(counts.praise && counts.criticism && counts.open);
    if (hand.length >= 6) assert.ok(counts.wild);
    assert.ok(Math.max(...Object.values(counts)) <= 2);
}

test('every prompt has exactly one supported reading per gap and works with every printed card', () => {
    const api = game();
    for (const card of api.getAllBlackCards()) {
        assert.equal(api.gapCount(card), card.slots.length);
        assert.ok(api.blackCardDecks[card.topic].cards.includes(card));
        assert.doesNotMatch(card.text, /[{}\[\]]|undefined/);
        card.slots.forEach((slot, i) => {
            assert.ok(['idea', 'view'].includes(slot));
            for (const [base, pair] of api.whiteCards) {
                assert.equal(api.reading(base, card, i), pair[slot]);
            }
        });
    }
});

test('a depleted pile refills within the level without repeating a held card', () => {
    const room = lobby();
    room.settings.levelLimit = 'B2';
    const api = game(room);
    const [held, other] = api.getWhitePoolForLevel();
    room.hands = { Jo: [held, api.WRITE_IN] };
    room.deck = [held, other, other, 306, 'unknown', 0];
    const { drawn, remainingDeck } = api.drawUniqueCardsFromRoom(room, 4);
    room.hands.Sam = [...drawn, api.WRITE_IN];
    room.deck = remainingDeck;
    checkPrintedCards(room, api);
    checkBalance(room.hands.Sam, api);
});

const flush = () => new Promise(resolve => setImmediate(resolve));

test('two swaps per turn protect the write-in and return both spent cards to the deck', async () => {
    const room = lobby();
    const api = game(room);
    api.window.startGame();
    room.judge = 'Max';
    const hand = room.hands.Jo;
    api.swap(api.WRITE_IN);
    await flush();
    assert.equal(hand.at(-1), api.WRITE_IN);
    for (let i = 0; i < 2; i++) {
        const target = hand[i];
        api.swap(target);
        await flush();
        assert.ok(!hand.includes(target));
        checkBalance(hand, api);
        checkPrintedCards(room, api);
    }
    assert.equal(room.exchanged.Jo, 2);
    const bases = hand.slice(0, 2);
    const retained = hand.slice(2);
    room.submissions = { Jo: { bases } };
    room.phase = 'round_end';
    api.window.nextTurn();
    await flush();
    assert.equal(hand.length, 5);
    assert.deepEqual(hand.slice(2), retained);
    assert.ok(bases.every(word => !hand.includes(word)));
    assert.equal(room.exchanged, null);
    checkBalance(hand, api);
    checkPrintedCards(room, api);
});

test('targeting the same tone for 1,200 turns preserves choice and the complete printed deck', async () => {
    for (const level of Object.keys(poolSizes)) {
        for (const size of [5, 6, 7]) {
            const room = lobby(size);
            room.settings.levelLimit = level;
            room.settings.rounds = 1000;
            const api = game(room);
            api.window.startGame();
            for (let i = 0; i < 200; i++) {
                const tone = i < 100 ? 'praise' : 'criticism';
                room.submissions = {};
                for (const [player, hand] of Object.entries(room.hands)) {
                    checkBalance(hand, api);
                    if (player === room.judge) continue;
                    const bases = hand.filter(key => api.whiteCards.get(key)?.tone === tone);
                    if (bases.length === 1 && i % 2) bases.push(hand.find(k => k !== bases[0]));
                    room.submissions[player] = { bases };
                }
                room.phase = 'round_end';
                api.window.nextTurn();
                await flush();
                assert.equal(room.phase, 'playing');
                checkPrintedCards(room, api);
            }
        }
    }
});

test('a write-in can complete either gap, and played cards refill on rotation', async () => {
    for (const firstBlank of [false, true]) {
        const room = lobby();
        const api = game(room);
        api.window.startGame();
        room.blackCard = api.getAllBlackCards().find(card => api.gapCount(card) === 2);
        room.judge = 'Max';
        room.turnIndex = 2;
        const [used, retained] = room.hands.Jo;
        const custom = 'delightfully <odd>';
        const earlier = firstBlank ? { base: api.WRITE_IN, word: custom } : { base: used, word: used };
        api.input.value = used;
        api.submit(used, { base: used, word: used });
        assert.ok(!room.submissions);
        const player = game(room);
        player.input.value = firstBlank ? used : custom;
        player.submit(firstBlank ? used : api.WRITE_IN, earlier);
        await new Promise(resolve => setImmediate(resolve));
        assert.deepEqual([...room.submissions.Jo.phrases], firstBlank ? [custom, used] : [used, custom]);
        room.phase = 'round_end';
        player.window.nextTurn();
        assert.equal(room.hands.Jo.length, 5);
        assert.ok(room.hands.Jo.includes(retained) && !room.hands.Jo.includes(used));
        assert.ok(room.hands.Jo.includes(api.WRITE_IN));
    }
});

test('judge awards 5, majority awards 3, crowd ties award 1 each', () => {
    for (const tie of [true, false]) {
        const room = lobby();
        room.players.Pat = { online: true };
        room.judge = 'Jo';
        room.submissions = { Sam: { word: 'quietly devastating' }, Max: { word: 'wildly inventive' }, Pat: {word: 'excellent'} };
        room.judgePick = 'Sam';
        room.crowdVotes = { Sam: 'Max', Max: 'Sam' };
        if (!tie) room.crowdVotes.Pat = 'Sam';
        const api = game(room);
        assert.deepEqual([...api.getEligibleCrowdVoters(room)], ['Sam', 'Max', 'Pat']);
        api.finaliseTurnResultsInData(room);
        assert.equal(room.players.Sam.score, tie ? 6 : 8);
        assert.equal(room.players.Max.score || 0, tie ? 1 : 0);
        assert.equal(room.phase, 'round_end');
    }
});

test('stale commits cannot overwrite newer votes and presence recovers on reconnect', () => {
    const room = { version: 0 };
    const first = roomRequest(room, { action: 'commit', version: 0, data: lobby() }, 1000);
    assert.equal(roomRequest(room, { action: 'commit', version: 0, data: lobby() }, 1001).conflict, true);
    const watch = { action: 'watch', player: 'Jo', client: 'a', version: first.version };
    assert.equal(roomRequest(room, watch, 1100).data, undefined);
    roomRequest(room, { ...watch, client: 'b' }, 1500);
    roomRequest(room, { ...watch, action: 'disconnect' }, 1550);
    assert.ok(room.data.players.Jo.online);
    roomRequest(room, watch, 50000);
    assert.equal(room.data.players.Max.online, false);
    roomRequest(room, { ...watch, player: 'Max' }, 50010);
    assert.ok(room.data.players.Max.online);
    assert.equal(roomRequest(room, { action: 'read' }, ROOM_LIFETIME + 50011).data, null);
});

test('edits never replace the base card ID or leak to the next hand', async () => {
    const room = lobby();
    const api = game(room);
    api.window.startGame();
    room.judge = 'Max';
    room.blackCard = api.getAllBlackCards().find(c => c.slots.join() === 'view,idea');
    const [one, two, saved] = room.hands.Jo;
    api.input.value = 'an edit of my own';
    api.submit(two, { base: one, word: 'a little too close to home' });
    await flush();
    assert.deepEqual([...room.submissions.Jo.bases], [one, two]);
    assert.equal(room.submissions.Jo.word, 'a little too close to home / an edit of my own');
    room.phase = 'round_end';
    api.window.nextTurn();
    await flush();
    assert.equal(room.hands.Jo[2], saved);
    assert.ok(!room.hands.Jo.includes(one) && !room.hands.Jo.includes(two));
    checkPrintedCards(room, api);
});

test('only the judge can recognise an entry, and the final crowd vote awards it exactly once', async () => {
    const room = lobby();
    room.phase = 'judging';
    room.judge = 'Jo';
    room.submissions = { Sam: { word: 'first' }, Max: { word: 'second' } };
    room.players.Pat = { online: true };
    room.submissions.Pat = { word: 'third' };
    const host = game(room);
    const guest = game(room, 'Max');
    guest.window.judgePickWinner('Sam', 'wit');
    await flush();
    assert.equal(room.judgePick, undefined);
    host.window.judgePickWinner('Sam', 'missing');
    assert.equal(room.judgePick, undefined);
    host.window.judgePickWinner('Sam', 'wit');
    await flush();
    assert.equal(room.phase, 'judging');
    assert.equal(room.players.Sam.awards, undefined);
    room.crowdVotes = { Sam: 'Max', Pat: 'Sam' };
    guest.window.castCrowdVote('Sam');
    await flush();
    host.finaliseTurnResultsInData(room);
    assert.equal(room.roundResult.judgeWinner.award, 'wit');
    assert.equal(room.players.Sam.awards.wit, 1);
    assert.equal(room.players.Sam.score, 8);
    assert.equal(room.players.Max.score || 0, 0);
    room.players.Max.awards = { wit: 1 };
    const [award] = host.achievements(room.players);
    assert.deepEqual([...award.names], ['Sam', 'Max']);
    room.phase = 'game_over';
    host.window.playAgain();
    await flush();
    assert.equal(host.achievements(room.players).length, 0);
    assert.equal(room.players.Sam.score, 0);
    assert.equal(room.phase, 'lobby');
});

test('two players can finish without crowd votes or recognition', async () => {
    const room = lobby();
    delete room.players.Max;
    room.phase = 'judging';
    room.judge = 'Jo';
    room.submissions = { Sam: { word: 'only entry' } };
    const api = game(room);
    api.window.judgePickWinner('Sam');
    await flush();
    assert.equal(room.phase, 'round_end');
    assert.equal(room.players.Sam.score, 5);
    assert.equal(api.achievements(room.players).length, 0);
});

test('large B2 and C1 classes keep balanced hands right up to the reserve', async () => {
    for (const [level, total] of Object.entries(poolSizes)) {
        for (const size of [5, 6, 7]) {
            const room = lobby(size);
            room.settings.levelLimit = level;
            const capacity = Math.floor((total - 8) / (size - 1));
            for (let i = 3; i < capacity; i++) room.players['Player ' + i] = { online: true };
            const api = game(room);
            api.window.startGame();
            for (let i = 0; i < 10; i++) {
                room.submissions = {};
                for (const [name, hand] of Object.entries(room.hands)) {
                    assert.equal(hand.length, size);
                    checkBalance(hand, api);
                    room.submissions[name] = { bases: hand.slice(0, 2) };
                }
                checkPrintedCards(room, api);
                room.phase = 'round_end';
                api.window.nextTurn();
                await flush();
            }
        }
    }
});

test('Christmas has four sections and a separate balanced bank of three-form answers', () => {
    const api = game();
    const cards = Object.values(api.letterDecks).flatMap(d => d.cards);
    assert.equal(Object.keys(api.letterDecks).length, 4);
    assert.equal(new Set(cards.map(c => c.text)).size, 80);
    assert.equal(new Set(cards.map(c => c.tip)).size, 80);
    assert.equal(new Set(api.letterPool).size, 160);
    for (const tone of api.TONES) assert.equal(api.letterPool.filter(k => api.toneFor(k) === tone).length, 40);
    for (const key of api.letterPool) {
        assert.ok(!api.whiteCards.has(key) && key.length <= 80 && key.trim() === key, key);
        assert.doesNotMatch(key, /[|_]|  /);
    }
    for (const deck of Object.values(api.letterDecks)) {
        assert.equal(deck.cards.length, 20);
        for (const n of [1,2]) assert.ok(deck.cards.some(c => c.slots.length === n));
        for (const card of deck.cards) {
            assert.match(card.tip, /^[A-Z].*[?.]$/);
            assert.ok([1,2].includes(api.gapCount(card)));
            assert.equal(api.gapCount(card), card.slots.length);
            assert.doesNotMatch(card.text.replaceAll('_____', 'detail'), /[|_{}\[\]]|  /);
            card.slots.forEach((slot, i) => {
                assert.ok(['idea', 'doing', 'thing'].includes(slot));
                for (const key of api.letterPool) {
                    const value = api.reading(key, card, i);
                    assert.equal(value, api.letterWhites.get(key)[slot]);
                    assert.ok(value.trim() === value && value.length <= 80 && value.length > 3, value);
                    assert.doesNotMatch(value, /[|_]|  /);
                    if (slot === 'doing') assert.match(value, /^[a-z-]+ing /);
                }
            });
        }
    }
});

test('Christmas keeps all 160 cards balanced through repeated plays and draws 80 distinct prompts', async () => {
    for (const size of [5,6,7]) {
        const room = lobby(size);
        Object.assign(room.settings, { mode: 'christmas', levelLimit: 'B2', rounds: 100 });
        const api = game(room);
        api.window.startGame();
        assert.equal(room.settings.levelLimit, 'C1+');
        const seen = new Set();
        for (let i = 0; i < 80; i++) {
            assert.equal(room.phase, 'playing');
            assert.ok(api.letterDecks[room.blackCard.topic]);
            assert.ok(!seen.has(room.blackCard.text));
            seen.add(room.blackCard.text);
            room.submissions = {};
            for (const [name, hand] of Object.entries(room.hands)) {
                checkBalance(hand, api);
                if (name !== room.judge) room.submissions[name] = {bases: hand.slice(0, room.blackCard.slots.length)};
            }
            checkPrintedCards(room, api);
            room.phase = 'round_end';
            api.window.nextTurn();
            await flush();
        }
    }
});

test('two writers never have to trade compulsory votes, and a late observer has a real vote', async () => {
    for (const extra of [false,true]) {
        const room = lobby();
        room.phase = 'judging';
        room.judge = 'Jo';
        room.submissions = { Sam: {word:'one'}, Max:{word:'two'} };
        if (extra) room.players.Pat = {online:true};
        const host = game(room);
        const sam = game(room, 'Sam');
        assert.deepEqual([...host.getEligibleCrowdVoters(room)], extra ? ['Pat'] : []);
        sam.window.castCrowdVote('Max');
        await flush();
        assert.equal(room.crowdVotes, undefined);
        host.window.judgePickWinner('Sam', 'wit');
        await flush();
        if (extra) {
            assert.equal(room.phase, 'judging');
            game(room, 'Pat').window.castCrowdVote('Max');
            await flush();
        }
        assert.equal(room.phase, 'round_end');
        assert.equal(room.roundResult.shared, !extra);
        assert.equal(room.players.Sam.score, extra ? 5 : 6);
        assert.equal(room.players.Max.score, extra ? 3 : 1);
    }
});

test('each newsletter section cycles without immediate repeats, even with a short deck', () => {
    const api = game();
    for (const selectedCategory of Object.keys(api.letterDecks)) {
        const room = {settings:{mode:'christmas'}, selectedCategory};
        for (let cycle=0; cycle<10; cycle++) {
            const seen = new Set();
            for (let n=0; n<20; n++) {
                const previous = room.blackCard;
                api.drawBlackCard(room);
                assert.notEqual(room.blackCard, previous);
                assert.equal(room.blackCard.topic, selectedCategory);
                seen.add(room.blackCard.text);
            }
            assert.equal(seen.size, 20);
        }
    }
});

test('host settings respect limits and guests cannot change them during the lobby or game', async () => {
    const r = lobby();
    const host = game(r).window;
    const visitor = game(r,'Sam').window;
    for (const [key, min, max] of [['handSize',5,7],['rounds',1,10],['timerSeconds',30,120]]) {
        r.settings[key] = min;
        await visitor.adjustSetting(key, 1);
        assert.equal(r.settings[key], min);
        await host.adjustSetting(key, 200);
        assert.equal(r.settings[key], max);
        await host.adjustSetting(key, -200);
        assert.equal(r.settings[key], min);
    }
    await host.toggleTimerSetting();
    await host.changeGameMode('christmas');
    host.startGame();
    assert.ok(r.turnDeadline > Date.now());
    await host.changeGameMode('reviews');
    await host.toggleTimerSetting();
    assert.equal(r.settings.mode, 'christmas');
    assert.equal(r.settings.timerEnabled, true);
});
