import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { runInNewContext } from 'node:vm';
import { setTimeout as pause } from 'node:timers/promises';

// A minimal view double keeps this HTTP multiplayer test dependency-free.
// It exercises real event handlers and room listeners, not CSS or browser layout.
function element() {
    return {
        children: [], value: '', events: {}, attrs: {},
        classList: { add() {}, remove() {}, toggle() {} },
        addEventListener(name, callback) { this.events[name] = callback; },
        setAttribute(name, value) { this.attrs[name] = value; },
        append(...nodes) { this.children.push(...nodes); },
        appendChild(node) { this.append(node); },
        replaceChildren() { this.children = []; },
        set innerHTML(html) { this.html = html; this.replaceChildren(); },
        focus() {}, scrollIntoView() {}
    };
}

async function until(condition, message) {
    for (let i = 0; i < 250; i++) {
        if (condition()) return;
        await pause(20);
    }
    assert.fail(message);
}

for (const mode of ['reviews', 'christmas']) for (const size of [3,4]) test(mode + ' – ' + size + ' clients join, vote, edit, judge, rotate, share results and replay', async t => {
    const server = spawn(process.execPath, ['server.mjs'], {
        cwd: new URL('../', import.meta.url),
        env: { ...process.env, CAH_PORT: '0' }, stdio: ['ignore', 'pipe', 'inherit']
    });
    const clients = [];
    t.after(() => {
        clients.forEach(c => c.stop());
        server.kill();
    });
    const [out] = await once(server.stdout, 'data');
    const origin = String(out).match(/http:\/\/127\.0\.0\.1:\d+/)[0];
    const html = await (await fetch(origin)).text();
    const scripts = await Promise.all([...html.matchAll(/<script src="([^"]+)"/g)]
        .filter(([, path]) => !path.startsWith('effects'))
        .map(async ([, path]) => {
            const response = await fetch(new URL(path, origin));
            assert.ok(response.ok, path);
            return response.text();
        }));
    const script = scripts.join('\n') + `
        ({ state: () => latestRoomData, code: () => roomCode, busy: () => isActionBusy,
           stop: () => unsubscribeRoom?.() })`;
    const noop = () => {};
    for (const name of ['Jo', 'Sam', 'Pat','Ali'].slice(0, size)) {
        const elements = new Map([...html.matchAll(/ id="([^"]+)"/g)].map(([, id]) => [id, element()]));
        const el = id => { assert.ok(elements.has(id), id); return elements.get(id); };
        const document = {
            documentElement: { hasAttribute: k => k === 'data-classroom' },
            readyState: 'loading', getElementById: el, querySelectorAll: () => [],
            querySelector: element, createElement: element
        };
        const context = {
            document, crypto, AbortSignal, setTimeout, clearTimeout, clearInterval,
            fetch: (path, o) => fetch(new URL(path, origin), o), alert: assert.fail,
            playSfxSelect: noop, playSfxDraw: noop, playSfxPick: noop,
            pickRandomWinnerSplash: () => ({}), playSfxWinSplash: noop,
            triggerSingleCelebrationEffect: noop, addEventListener: noop, removeEventListener: noop
        };
        context.window = context;
        const client = runInNewContext(script, context);
        Object.assign(client, { el, ui: context, name });
        el('playerName').value = name;
        clients.push(client);
    }
    const [host, ...guests] = clients;
    const allAt = phase => until(() => clients.every(c => c.state()?.phase === phase && !c.busy()), phase);
    host.el('newGameMode').value = mode;
    await host.ui.createRoom();
    await until(() => host.state(), 'host joined');
    for (const c of guests) {
        c.el('roomCodeInput').value = host.code();
        c.ui.joinRoom();
        await until(() => c.state(), 'guest joined');
    }
    await until(() => clients.every(c => Object.keys(c.state().players).length === size), 'all joined');
    await Promise.all([host.ui.adjustSetting('rounds', -1),host.ui.adjustSetting('rounds', -1)]);
    await until(() => host.state().settings.rounds === 1, 'short game');
    const christmas = mode === 'christmas';
    assert.ok(clients.every(c => c.state().settings.mode === mode));
    assert.ok(guests.every(c => c.el('roomGameMode').disabled));
    guests[0].ui.changeGameMode(christmas ? 'reviews' : 'christmas');
    host.ui.toggleLevelLimit();
    if (christmas) {
        assert.equal(host.state().settings.levelLimit, 'C1+');
        assert.equal(host.state().settings.useAllBlackCards, true);
        host.ui.toggleDeckMode();
        await until(() => !host.state().settings.useAllBlackCards, 'section vote');
    } else await until(() => host.state().settings.levelLimit === 'B2', 'B2');
    host.ui.startGame();
    await allAt('category_vote');
    clients.forEach((c, i) => c.el('catVoteList').children[size === 3 ? i : 1].onclick());
    if (size === 3) {
        await until(() => host.state().categoryTieCandidates?.length === 3 && !host.busy(), 'tie');
        host.el('catVoteList').children[0].onclick();
    }
    const judges = new Set();
    const award = christmas ? 'understatement' : 'wit';
    const awardIndex = christmas ? 3 : 0;
    for (let turn = 0; turn < size; turn++) {
        await allAt('playing');
        assert.equal(host.state().settings.mode, mode);
        assert.equal(['family','travels','festivities','achievements'].includes(host.state().blackCard.topic), christmas);
        const judge = clients.find(c => c.state().judge === c.name);
        judges.add(judge.name);
        const writers = clients.filter(c => c !== judge);
        const hand = c => c.el('handFanContainer').children;
        const editor = c => c.el('customAnswer');
        const first = writers[0];
        hand(first)[0].onclick();
        first.ui.exchangeSelectedCard();
        await until(() => first.state().exchanged?.[first.name] === 1 && !first.busy(), 'swap');
        assert.equal(first.el('blackCardText').children.find(e => e?.className === 'filled-gap').textContent, '_____');
        for (const c of writers) {
            hand(c)[0].onclick();
            const typed = 'a detail <' + turn + '>';
            editor(c).value = typed;
            editor(c).events.input({target:editor(c)});
            if (c.state().blackCard.slots.length === 2) {
                c.ui.playSelectedCard();
                assert.ok(hand(c)[0].disabled);
                c.ui.undoFirstCard();
                assert.equal(editor(c).value, typed);
                c.ui.playSelectedCard();
                hand(c)[1].onclick();
                const [a,b] = c.state().blackCard.slots;
                assert.equal(c.el('reversePair').hidden, a !== b);
                const second = editor(c).value;
                c.ui.reversePair();
                assert.equal(editor(c).value, a === b ? typed : second);
                c.ui.reversePair();
                assert.equal(editor(c).value, second);
            }
            c.ui.playSelectedCard();
        }
        await allAt('judging');
        assert.equal(Object.keys(judge.state().submissions).length, size - 1);
        judge.el('submissionsContainer').children[0].children.at(-1).onclick();
        if (turn !== 1) judge.el('awardChoices').children[awardIndex].onclick();
        assert.equal(judge.state().judgePick, null);
        for (const c of writers) {
            const buttons = c.el('crowdVoteList').children.filter(row => row.children.length === 2);
            assert.equal(buttons.length, size === 4 ? 2 : 0);
        }
        if (size === 4) {
            // Alternate between a clear majority and a three-way tie.
            writers.forEach((c,i) => c.ui.castCrowdVote(writers[turn % 2 ? (i + 1) % 3 : (i ? 0 : 1)].name));
            await until(() => Object.keys(judge.state().crowdVotes || {}).length === 3, 'votes');
        }
        assert.equal(judge.el('awardChoices').children[awardIndex].attrs['aria-pressed'], String(turn !== 1));
        judge.el('confirmWin').onclick();
        await allAt('round_end');
        for (const c of clients) {
            assert.equal(c.state().roundResult.judgeWinner.award, turn === 1 ? undefined : award);
            assert.equal(c.state().roundResult.crowdPoints, size === 4 && turn % 2 === 0 ? 3 : 1);
            assert.equal(c.state().roundResult.shared, size === 3);
            assert.equal(c.state().roundResult.crowdWinners.length, size === 3 ? 2 : turn % 2 ? 3 : 1);
        }
        judge.ui.nextTurn();
    }
    await allAt('game_over');
    assert.equal(judges.size, size);
    const players = Object.values(host.state().players);
    assert.equal(players.reduce((n, p) => n + p.score, 0), size === 3 ? 21 : 32);
    assert.equal(players.reduce((n, p) => n + (p.awards[award] || 0), 0), size - 1);
    clients.forEach(c => assert.match(c.el('honours').html, christmas ? /Master of understatement/ : /Sharp mind/));
    for (const c of clients) {
        assert.equal(c.el('finalLeaderboard').html, host.el('finalLeaderboard').html);
        assert.equal(c.el('honours').html, host.el('honours').html);
        const scores = [...c.el('finalLeaderboard').html.matchAll(/<strong>([0-9]+) pts/g)].map(m=>Number(m[1]));
        assert.deepEqual(scores, players.map(p=>p.score).sort((a,b)=>b-a));
    }
    host.ui.playAgain();
    await allAt('lobby');
    await host.ui.changeGameMode(christmas ? 'reviews' : 'christmas');
    await until(() => clients.every(c => c.state().settings.mode !== mode), 'switch');
    await host.ui.changeGameMode(mode);
    await until(() => clients.every(c => c.state().settings.mode === mode), 'switch back');
    assert.equal(host.state().settings.levelLimit, christmas ? 'C1+' : 'B2');
    clients.forEach(c => assert.ok(Object.values(c.state().players).every(p => !p.score && !p.awards[award])));
});
