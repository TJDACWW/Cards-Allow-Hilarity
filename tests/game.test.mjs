import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import store from '../room-store.js';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const { roomRequest, ROOM_LIFETIME } = store;

// Load the same classic scripts used by file:// and the classroom server.
function game(room = {}) {
    const window = { addEventListener() {} };
    const custom = { addEventListener() {}, value: '', focus() {} };
    const document = { readyState: 'loading', getElementById: () => custom };
    const Rooms = {
        now: Date.now,
        async transact(code, change) { return { committed: !!change(room) }; }
    };
    return runInNewContext(read('cards.js') + '\n' + read('app.js') + `
        latestRoomData = fixture;
        myName = "Jo";
        roomCode = "ABCD";
        isHost = fixture.host === myName;
        ({
            window, input: document.getElementById('customAnswer'), blackCardDecks, getAllBlackCards, gapCount, drawBlackCard,
            getWhitePoolForLevel, drawUniqueCardsFromRoom, WRITE_IN,
            getEligibleCrowdVoters, finaliseTurnResultsInData,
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
    `, { window, document, Rooms, fixture: room, playSfxSelect() {}, alert: assert.fail });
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

const poolSizes = { B1: 216, B2: 756, C1: 2016 };

test('printed cards are distinct, short enough for the fan and cumulative by level', () => {
    const api = game();
    const words = api.getWhitePoolForLevel();
    const normalise = word => word.toLowerCase().replace(/[ -]/g, '');
    assert.equal(new Set(words.map(normalise)).size, words.length);
    for (const word of words) {
        assert.ok(word.length <= 21 && word.trim() === word && word !== api.WRITE_IN, word);
        assert.doesNotMatch(word, /_{2}|\s{2}/);
    }
    for (const [level, size] of Object.entries(poolSizes)) {
        assert.deepEqual(api.getWhitePoolForLevel(level), words.slice(0, size));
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
    const pool = api.getWhitePoolForLevel(room.settings.levelLimit);
    const held = Object.values(room.hands).flat().filter(word => word !== api.WRITE_IN);
    assert.ok(room.deck.every(Number.isInteger));
    const all = held.concat(room.deck.map(id => pool[id]));
    assert.equal(all.length, pool.length);
    assert.deepEqual(new Set(all), new Set(pool));
}

test('all levels deal hands of 2–7 with one write-in and every printed card accounted for', () => {
    for (const level of Object.keys(poolSizes)) {
        for (let size = 2; size <= 7; size++) {
            const room = lobby(size);
            room.settings.levelLimit = level;
            const api = game(room);
            api.window.startGame();
            assert.equal(room.phase, 'playing');
            const hands = Object.values(room.hands);
            assert.ok(hands.every(h => h.length === size && h.at(-1) === api.WRITE_IN));
            checkPrintedCards(room, api);
        }
    }
});

test('older phrase piles preserve order and refill within the level without repeating held cards', () => {
    const room = lobby();
    room.settings.levelLimit = 'B1';
    const api = game(room);
    room.hands = { Jo: ['amazing', api.WRITE_IN] };
    room.deck = ['amazing', 'funny', 'funny', 'wildly inventive', 'boring'];
    const { drawn, remainingDeck } = api.drawUniqueCardsFromRoom(room, 3);
    assert.deepEqual([...drawn.slice(0, 2)], ['funny', 'boring']);
    room.hands.Sam = drawn;
    room.deck = remainingDeck;
    checkPrintedCards(room, api);
});

test('swaps and two printed answers return cards to the pile and restore a swapped blank', async () => {
    for (const swapBlank of [true, false]) {
        const room = lobby();
        const api = game(room);
        api.window.startGame();
        room.judge = 'Max';
        const hand = room.hands.Jo;
        const target = swapBlank ? api.WRITE_IN : hand[0];
        api.swap(target);
        await new Promise(resolve => setImmediate(resolve));
        assert.ok(!hand.includes(target));
        checkPrintedCards(room, api);
        const bases = hand.slice(0, 2);
        room.submissions = { Jo: { bases } };
        room.phase = 'round_end';
        api.window.nextTurn();
        assert.equal(hand.length, 5);
        assert.equal(hand.at(-1), api.WRITE_IN);
        assert.ok(bases.every(word => !hand.includes(word)));
        checkPrintedCards(room, api);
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
        api.submit(used, { base: used, word: used });
        assert.ok(!room.submissions);
        const player = game(room);
        player.input.value = custom;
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
        room.submissions = { Sam: { word: 'quietly devastating' }, Max: { word: 'wildly inventive' } };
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
