let myName = "";
let roomCode = "";
let isHost = false;
let currentHand = [];
let renderedHand = [];
let pendingDrawIndices = new Set();
let selectedBaseCard = null;
let latestRoomData = null;
let unsubscribeRoom = null;
let timerInterval = null;
let expiredHandledTurnId = null;
let lastCelebratedTurnId = null;
let lastPickedSfxTurnId = null;
let lastCelebratedGameId = null;
let isActionBusy = false;
let displayedTurnId = null;
let firstCard = null;
let pendingWinner = null;
let pendingAward = '';
const SWAPS = 2;
const EDITION = 5;
const drafts = new Map();

function serverNow() { return Rooms.now(); }

function reportRoomError(error, fallback) {
    if (/permission[ _-]?denied/i.test(error?.code || '') || /permission[ _-]?denied/i.test(error?.message || '')) {
        alert('Firebase denied access to this game. Ask the site owner to check read and write permissions for cardsAllowHilarity/rooms.');
    } else {
        alert(fallback);
    }
}

function changeRoom(change) {
    const turn = latestRoomData?.turnId;
    return Rooms.transact(roomCode, data => {
        if (!data || !Object.hasOwn(data.players, myName) || data.turnId !== turn) return;
        return change(data);
    }).catch(error => {
        reportRoomError(error, 'Could not update the room. Check your connection and try again.');
        return { committed: false };
    });
}

function updateSettings(patch) {
    if (!isHost || latestRoomData?.phase !== 'lobby') return;
    return changeRoom(data => {
        if (data.host !== myName || data.phase !== 'lobby') return;
        // A second tap can arrive before Firebase has echoed the first one.
        Object.assign(data.settings, patch(data.settings));
        return data;
    });
}

function sanitizeName(raw) {
    const name = raw.replace(/[.#$\[\]\/'"\\<>]/g, '').trim().slice(0, 16);
    return Object.hasOwn(Object.prototype, name) ? '' : name;
}
function escHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;").replace(/</g, "&lt;")
        .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function generateRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
}

function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function isPlayerOnline(roomData, playerName) {
    return roomData?.players?.[playerName]?.online !== false;
}

function getOnlinePlayers(roomData) {
    const players = roomData.players || {};
    return Object.keys(players).filter(p => players[p]?.online !== false);
}

// Keep two spare copies of each tone. A double play can be replaced
// before either original goes back, even when a class fills the room.
const SPARES = 2;

function toneCounts(keys) {
    const counts = Object.fromEntries(TONES.map(t => [t, 0]));
    for (const key of keys) {
        const tone = toneFor(key);
        if (tone) counts[tone]++;
    }
    return counts;
}

// Cards stay in shuffled order within their tone. The prompt, current
// topic, judge and player scores never enter this calculation.
function takeCards(deck, pool, count, kept = [], returning = [], largeDeal = false) {
    const counts = toneCounts(kept);
    const stock = toneCounts([...deck.map(id => pool[id]), ...returning]);
    const drawn = [];
    const size = count + Object.values(counts).reduce((a, b) => a + b, 0);
    const required = TONES.slice(0, largeDeal || size >= 5 ? 4 : Math.min(size, 3));
    while (drawn.length < count) {
        const missing = required.filter(t => counts[t] === 0);
        const forced = missing.length >= count - drawn.length;
        let choices = (forced ? missing : TONES).filter(t => counts[t] < 2 && stock[t] > SPARES);
        if (!choices.length) break;
        // For exceptionally large opening deals, spread extra cards evenly
        // across the room so the last players have the same range of choices.
        if (largeDeal) {
            if (missing.length) choices = choices.filter(t => missing.includes(t));
            const highest = Math.max(...choices.map(t => stock[t]));
            choices = choices.filter(t => stock[t] === highest);
        }
        const weights = choices.map(t => (counts[t] ? 1 : 4) * (t === 'wild' ? 0.75 : 1));
        let ticket = Math.random() * weights.reduce((sum, w) => sum + w, 0);
        const tone = choices.find((t, i) => (ticket -= weights[i]) < 0) || choices[0];
        const index = deck.findIndex(id => toneFor(pool[id]) === tone);
        if (index < 0) break;
        const [id] = deck.splice(index, 1);
        drawn.push(pool[id]);
        counts[tone]++;
        stock[tone]--;
    }
    return drawn;
}

function drawUniqueCardsFromRoom(room, count, kept = [], returning = []) {
    const pool = poolFor(room.settings);
    const ids = idsFor(room.settings);
    const seen = new Set(Object.values(room.hands || {}).flat().map(word => ids.get(word)));
    const deck = [];
    for (const entry of room.deck || []) {
        const id = typeof entry === 'string' ? ids.get(entry) : entry;
        if (!Number.isInteger(id) || !pool[id] || seen.has(id)) continue;
        deck.push(id);
        seen.add(id);
    }
    const refill = [...pool.keys()].filter(id => !seen.has(id));
    deck.push(...shuffleArray(refill));
    return { drawn: takeCards(deck, pool, count, kept, returning), remainingDeck: deck };
}

const recognitions = {
    wit: ['Wit', 'Sharp mind'],
    humour: ['Humour', 'Class comedian'],
    originality: ['Originality', 'Original thinker'],
    eloquence: ['Eloquence', 'Silver tongue'],
    criticism: ['Savage criticism', 'Fearless critic'],
    subtlety: ['Subtlety', 'Master of subtlety']
};

const letterAwards = {
    wit: recognitions.wit, humour: recognitions.humour, originality: recognitions.originality,
    understatement: ['Understatement', 'Master of understatement'],
    boast: ['Humblebrag', 'Modesty champion'],
    warmth: ['Christmas spirit', 'Heart of Christmas']
};
function awardsFor(settings) {
    return isLetter(settings) ? letterAwards : recognitions;
}

function achievements(players, awards = recognitions) {
    return Object.entries(awards).flatMap(([key, [, title]]) => {
        const count = player => Number(players[player].awards?.[key]) || 0;
        const names = Object.keys(players);
        const best = Math.max(0, ...names.map(count));
        return best ? [{ key, title, best, names: names.filter(name => count(name) === best) }] : [];
    });
}

function getEligibleCrowdVoters(roomData) {
    const submissions = roomData.submissions || {};
    const validSubmitters = Object.keys(submissions);
    return Object.keys(roomData.players || {}).filter(p => {
        if (p === roomData.judge) return false;
        if (roomData.players[p]?.online === false) return false;
        return validSubmitters.filter(s => s !== p).length >= 2;
    });
}

// With two entries and no independent voters, the old compulsory
// reciprocal votes always tied. Preserve the points without the taps.
function sharedCrowdPoint(room) {
    return Object.keys(room.submissions || {}).length === 2 &&
        !Object.keys(room.crowdVotes || {}).length && !getEligibleCrowdVoters(room).length;
}

function finaliseTurnResultsInData(roomData) {
    if (roomData.phase === 'round_end' || roomData.phase === 'game_over') return;
    const submissions = roomData.submissions || {};
    const validSubmitters = Object.keys(submissions);

    const jPickName = roomData.judgePick;
    let judgeWinner = null;
    if (jPickName && roomData.players?.[jPickName] && submissions[jPickName]) {
        roomData.players[jPickName].score = (roomData.players[jPickName].score || 0) + 5;
        judgeWinner = { name: jPickName, word: submissions[jPickName].word };
        const key = roomData.judgeAward;
        if (Object.hasOwn(awardsFor(roomData.settings), key)) {
            const awards = roomData.players[jPickName].awards ||= {};
            awards[key] = (awards[key] || 0) + 1;
            judgeWinner.award = key;
        }
    }

    const votes = roomData.crowdVotes || {};
    const shared = sharedCrowdPoint(roomData);
    const tally = Object.create(null);
    Object.entries(votes).forEach(([voter, target]) => {
        if (Object.hasOwn(roomData.players, voter) && voter !== roomData.judge && voter !== target && validSubmitters.includes(target) && validSubmitters.filter(p => p !== voter).length >= 2) {
            tally[target] = (tally[target] || 0) + 1;
        }
    });

    let maxVotes = 0;
    Object.values(tally).forEach(cnt => { if (cnt > maxVotes) maxVotes = cnt; });

    let crowdWinners = [];
    let crowdPoints = 0;
    let crowdIsTie = false;

    if (shared) {
        crowdPoints = 1;
        crowdIsTie = true;
        for (const name of validSubmitters) {
            roomData.players[name].score = (roomData.players[name].score || 0) + 1;
            crowdWinners.push({ name, word: submissions[name].word, votes: 0 });
        }
    } else if (maxVotes > 0) {
        const topPlayers = Object.keys(tally).filter(p => tally[p] === maxVotes);
        crowdIsTie = topPlayers.length > 1;
        crowdPoints = crowdIsTie ? 1 : 3;
        topPlayers.forEach(p => {
            if (roomData.players?.[p]) {
                roomData.players[p].score = (roomData.players[p].score || 0) + crowdPoints;
            }
            crowdWinners.push({ name: p, word: submissions[p].word, votes: maxVotes });
        });
    }

    roomData.roundResult = { judgeWinner, crowdWinners, crowdPoints, crowdIsTie, shared, skipped: !judgeWinner };
    roomData.phase = 'round_end';
}

// ==========================================
// SESSION, PRESENCE, THEME & SOUND
// ==========================================
const SESSION_KEY = 'cah_review_v5_session';

function saveSession(name, code) {
    const saved = JSON.stringify({ name, code });
    try {
        sessionStorage.setItem(SESSION_KEY, saved);
        localStorage.setItem(SESSION_KEY, saved);
    } catch {}
}

function clearSession() {
    try {
        const saved = sessionStorage.getItem(SESSION_KEY);
        if (localStorage.getItem(SESSION_KEY) === saved) localStorage.removeItem(SESSION_KEY);
        sessionStorage.removeItem(SESSION_KEY);
    } catch {}
}

function enterGame() {
    saveSession(myName, roomCode);
    enterRoomUI();
    listenToRoom();
}

window.toggleSound = function() {
    const enabled = toggleSoundPreference();
    document.getElementById('soundToggleBtn').innerText = enabled ? '🔊' : '🔇';
};

window.leaveRoom = async function() {
    clearSession();
    if (unsubscribeRoom) unsubscribeRoom();
    stopTimerLoop();
    try {
        await Rooms.transact(roomCode, data => {
            if (!data?.players?.[myName]) return;
            if (data.phase === 'lobby' && data.host !== myName) delete data.players[myName];
            else data.players[myName].online = false;
            return data;
        });
    } finally { location.reload(); }
};

window.changeTheme = function(themeName) {
    try { localStorage.setItem('cah_review_v2_theme', themeName); } catch(e){}
    applyTheme(themeName);
};
function applyTheme(themeName) {
    const valid = ['slate', 'emerald', 'purple', 'sunset', 'parchment'].includes(themeName) ? themeName : 'slate';
    document.getElementById('bodyRoot').setAttribute('data-theme', valid);
    document.getElementById('themeSelector').value = valid;
}

function initApp() {
    let savedTheme = 'slate';
    try { savedTheme = localStorage.getItem('cah_review_v2_theme') || 'slate'; } catch(e){}
    applyTheme(savedTheme);
    previewMode(document.getElementById('newGameMode').value);

    const soundOn = initSoundPreference();
    document.getElementById('soundToggleBtn').innerText = soundOn ? '🔊' : '🔇';

    try {
        const tabSession = sessionStorage.getItem(SESSION_KEY);
        const session = JSON.parse(tabSession || localStorage.getItem(SESSION_KEY));
        if (!session?.name || !session.code) return;
        Rooms.read(session.code).then(data => {
            const player = data?.players?.[session.name];
            // Rejoin a refreshed tab. A new tab can join as a separate player.
            if (data?.edition === EDITION && player && (tabSession || !player.online) && !roomCode) {
                myName = session.name;
                roomCode = session.code;
                isHost = data.host === myName;
                enterGame();
            } else if (!player) clearSession();
        }).catch(() => {});
    } catch {}
}

if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// ==========================================
// LOBBY, SETTINGS & PRESENCE RESCUE
// ==========================================
function modeSettings(mode, current = {}) {
    const christmas = mode === 'christmas';
    return {
        mode: christmas ? 'christmas' : 'reviews',
        levelLimit: christmas ? 'C1+' : current.reviewLevel || 'C1',
        reviewLevel: isLetter(current) ? current.reviewLevel || 'C1' : current.levelLimit || 'C1',
        useAllBlackCards: christmas || !!current.reviewMix,
        reviewMix: isLetter(current) ? !!current.reviewMix : !!current.useAllBlackCards
    };
}

window.previewMode = function(mode) {
    const christmas = mode === 'christmas';
    document.getElementById('bodyRoot').classList.toggle('christmas', christmas);
    document.getElementById('samplePrompt').textContent = christmas ? 'We’re so proud of…' : 'Five stars for…';
    document.getElementById('sampleAnswer').textContent = christmas ? 'a goose with diplomatic immunity' : 'a rare moment of honesty';
    document.getElementById('tagline').textContent = christmas
        ? 'Write the family Christmas letter. Make the relatives talk.'
        : 'Finish the review. Win over the judge.';
};

window.changeGameMode = function(mode) {
    if (!isHost || latestRoomData?.phase !== 'lobby') return;
    return updateSettings(settings => modeSettings(mode, settings));
};

window.createRoom = async function() {
    if (isActionBusy) return;
    myName = sanitizeName(document.getElementById('playerName').value);
    if (!myName) return alert('Please enter a valid name!');
    isActionBusy = true;
    try {
        for (let attempt = 0; attempt < 10; attempt++) {
            roomCode = generateRoomCode();
            const result = await Rooms.transact(roomCode, existing => existing ? undefined : {
                edition: EDITION,
                host: myName,
                phase: 'lobby',
                settings: {
                    ...modeSettings(document.getElementById('newGameMode').value),
                    rounds: 3,
                    handSize: 7,
                    timerEnabled: false,
                    timerSeconds: 60
                },
                players: { [myName]: { score: 0, joinedAt: serverNow(), online: true } }
            });
            if (result.committed) {
                isHost = true;
                enterGame();
                return;
            }
        }
        throw Error('Room codes busy');
    } catch (error) {
        reportRoomError(error, 'Could not create a room. Check your connection and browser storage.');
    } finally { isActionBusy = false; }
};

window.joinRoom = function() {
    if (isActionBusy) return;
    myName = sanitizeName(document.getElementById('playerName').value);
    roomCode = document.getElementById('roomCodeInput').value.trim().toUpperCase();
    if(!myName || !/^[A-Z2-9]{4}$/.test(roomCode)) return alert("Enter a valid name and a 4-letter room code!");

    isActionBusy = true;
    Rooms.transact(roomCode, roomData => {
        if (!roomData) return;
        if (roomData.edition !== EDITION) throw Error('older edition');
        if (!roomData.players) roomData.players = {};

        if (!roomData.players[myName]) {
            roomData.players[myName] = { score: 0, joinedAt: serverNow(), online: true };
            if (roomData.phase !== 'lobby') {
                if (!roomData.judgeOrder) roomData.judgeOrder = [];
                if (!roomData.judgeOrder.includes(myName)) roomData.judgeOrder.push(myName);
                const hSize = roomData.settings?.handSize || 7;
                const { drawn, remainingDeck } = drawUniqueCardsFromRoom(roomData, hSize - 1);
                if (drawn.length !== hSize - 1) throw Error('full');
                if (!roomData.hands) roomData.hands = {};
                roomData.hands[myName] = [...drawn, WRITE_IN];
                roomData.deck = remainingDeck;
            }
        } else {
            roomData.players[myName].online = true;
        }
        return roomData;
    }).then((result) => {
        if (!result.committed) return alert("Room not found! Check the 4-letter code.");
        isHost = result.data.host === myName;
        enterGame();
    }).catch(error => {
        if (error.message === 'full') return alert('This room is full.');
        if (error.message === 'older edition') return alert('This room uses a different deck. Refresh the game and ask the host for a new code.');
        reportRoomError(error, 'Could not join this room. Check your connection and room code.');
    }).finally(() => { isActionBusy = false; });
};

function enterRoomUI() {
    document.getElementById('screen-lobby').classList.add('hidden');
    document.getElementById('screen-room').classList.remove('hidden');
    document.getElementById('leaveBtn').classList.remove('hidden');
    document.getElementById('displayRoomCode').innerText = roomCode;
}

window.claimHost = function() {
    changeRoom((roomData) => {
        if (!roomData || !roomData.players?.[myName]) return;
        if (isPlayerOnline(roomData, roomData.host)) return;
        roomData.host = myName;
        return roomData;
    });
};

window.kickLobbyPlayer = function(targetPlayer) {
    if (!isHost || targetPlayer === myName) return;
    changeRoom((roomData) => {
        if (!roomData || roomData.phase !== 'lobby' || roomData.host !== myName) return;
        if (!roomData.players?.[targetPlayer]) return;
        if (Object.keys(roomData.players).length <= 1) return;
        delete roomData.players[targetPlayer];
        return roomData;
    });
};

window.adjustSetting = function(key, delta) {
    if(!isHost || !latestRoomData || latestRoomData.phase !== 'lobby') return;
    const limits = { rounds: [1, 10], handSize: [5, 7], timerSeconds: [30, 120] };
    if (!Object.hasOwn(limits, key)) return;
    const [min, max] = limits[key];
    return updateSettings(s => ({ [key]: Math.min(max, Math.max(min, s[key] + delta)) }));
};

window.toggleTimerSetting = function() {
    return updateSettings(s => ({ timerEnabled: !s.timerEnabled }));
};

window.toggleLevelLimit = function() {
    return updateSettings(s => isLetter(s) ? {} : {
        levelLimit: LEVEL_ORDER[(LEVEL_ORDER.indexOf(s.levelLimit) + 1) % LEVEL_ORDER.length]
    });
};

window.toggleDeckMode = function() {
    return updateSettings(s => ({ useAllBlackCards: !s.useAllBlackCards }));
};

function formatSeconds(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function showScreen(screenId) {
    ['screen-lobby', 'screen-room', 'screen-catvote', 'screen-game', 'screen-gameover'].forEach(id => {
        document.getElementById(id).classList.toggle('hidden', id !== screenId);
    });
}

function getNextOnlineJudgeInfo(data) {
    const players = data.players || {};
    const order = data.judgeOrder || Object.keys(players);
    if (order.length === 0) return { nextTurnIdx: 0, nextRound: data.currentRound || 1, nextJudge: '' };

    let nextTurnIdx = (data.turnIndex || 0);
    let nextRound = data.currentRound || 1;
    let found = false;

    for (let step = 1; step <= order.length; step++) {
        const prevIdx = nextTurnIdx;
        nextTurnIdx = (nextTurnIdx + 1) % order.length;
        if (nextTurnIdx <= prevIdx || order.length === 1) {
            nextRound += 1;
        }
        const cand = order[nextTurnIdx];
        if (players[cand] && players[cand].online !== false) {
            found = true;
            break;
        }
    }

    if (!found) {
        nextTurnIdx = ((data.turnIndex || 0) + 1) % order.length;
        nextRound = (data.currentRound || 1) + (nextTurnIdx <= (data.turnIndex || 0) ? 1 : 0);
    }

    return { nextTurnIdx, nextRound, nextJudge: order[nextTurnIdx] || '' };
}

// ==========================================
// REAL-TIME ROOM LISTENER
// ==========================================
function listenToRoom() {
    if (unsubscribeRoom) unsubscribeRoom();
    unsubscribeRoom = Rooms.watch(roomCode, myName, data => {
        if (!data?.players?.[myName]) {
            clearSession();
            unsubscribeRoom();
            location.reload();
            return;
        }
        latestRoomData = data;
        isHost = data.host === myName;

        const players = data.players || {};
        const sortedPlayerNames = Object.keys(players).sort((a, b) => (players[a].joinedAt || 0) - (players[b].joinedAt || 0));

        const settings = data.settings || { levelLimit: 'C1', useAllBlackCards: false, rounds: 3, handSize: 7, timerEnabled: false, timerSeconds: 60 };
        document.getElementById('settingRoundsVal').innerText = settings.rounds || 3;
        document.getElementById('settingHandVal').innerText = settings.handSize || 7;
        document.getElementById('settingTimerVal').innerText = formatSeconds(settings.timerSeconds || 60);
        
        const christmas = isLetter(settings);
        const picker = document.getElementById('roomGameMode');
        picker.value = christmas ? 'christmas' : 'reviews';
        picker.disabled = !isHost || data.phase !== 'lobby';
        document.getElementById('bodyRoot').classList.toggle('christmas', christmas);
        document.getElementById('letterBrief').hidden = !christmas;
        document.getElementById('promptLabel').innerText = christmas ? 'Round robin' : 'Scenario';
        document.getElementById('discussionTitle').innerText = christmas ? 'Discuss the letter' : 'Discuss the review';
        document.getElementById('deckLabel').innerText = christmas ? 'Newsletter sections' : 'Scenario Deck';
        document.getElementById('gameFooter').innerText = christmas ? 'C1+ · Christmas round robin' : 'B2 & C1 · Review writing';
        const lvl = settings.levelLimit || 'C1';
        const lvlBtn = document.getElementById('levelToggleBtn');
        const lvlPoolSize = poolFor(settings).length.toLocaleString('en-GB');
        lvlBtn.innerText = lvl;
        lvlBtn.disabled = christmas || !isHost;
        document.getElementById('levelLimitDesc').innerText = `${lvlPoolSize} printed cards`;
        lvlBtn.classList.toggle('opacity-70', !isHost);
        lvlBtn.classList.toggle('pointer-events-none', !isHost);

        const allCardsMode = settings.useAllBlackCards || false;
        const dBtn = document.getElementById('deckModeToggleBtn');
        dBtn.disabled = !isHost;
        dBtn.innerText = allCardsMode ? 'All Cards' : 'Vote Theme';
        dBtn.className = allCardsMode
            ? "px-2.5 py-1.5 rounded-lg font-black text-[11px] uppercase tracking-wide border transition bg-emerald-600 border-emerald-500 text-white"
            : "px-2.5 py-1.5 rounded-lg font-black text-[11px] uppercase tracking-wide border transition theme-panel";
        document.getElementById('deckModeDesc').innerText = allCardsMode ? (christmas ? 'Mix all four sections' : 'Use all scenario cards') : 'Vote 1 of 3 themes';
        dBtn.classList.toggle('opacity-70', !isHost);
        dBtn.classList.toggle('pointer-events-none', !isHost);

        const tBtn = document.getElementById('timerToggleBtn');
        tBtn.disabled = !isHost;
        tBtn.innerText = settings.timerEnabled ? 'ON' : 'OFF';
        tBtn.className = settings.timerEnabled
            ? "px-3 py-1 rounded-lg font-black text-xs uppercase tracking-wider border transition bg-amber-500 border-amber-400 text-slate-950"
            : "px-3 py-1 rounded-lg font-black text-xs uppercase tracking-wider border transition theme-panel";
        tBtn.classList.toggle('opacity-70', !isHost);
        tBtn.classList.toggle('pointer-events-none', !isHost);

        document.getElementById('timerDurationRow').classList.toggle('hidden', !settings.timerEnabled);
        document.querySelectorAll('.host-ctrl').forEach(el => el.classList.toggle('hidden', !isHost));
        document.getElementById('hostSettingsHint').innerText = isHost ? 'You can edit' : 'Host controls';

        if (data.phase === 'lobby') {
            stopTimerLoop();
            renderedHand = [];
            currentHand = [];
            pendingDrawIndices = new Set();
            selectedBaseCard = null;
            showScreen('screen-room');

            const hostOffline = !isPlayerOnline(data, data.host);
            document.getElementById('claimHostBtn').classList.toggle('hidden', !hostOffline || isHost);

            const onlineCount = getOnlinePlayers(data).length;
            document.getElementById('playerCount').innerText = `${onlineCount} online / ${sortedPlayerNames.length}`;

            const listEl = document.getElementById('playerList');
            listEl.innerHTML = '';
            sortedPlayerNames.forEach(p => {
                const online = isPlayerOnline(data, p);
                const li = document.createElement('li');
                li.className = `py-1 flex justify-between items-center ${online ? 'theme-text' : 'theme-muted opacity-60'}`;
                
                const leftSpan = document.createElement('span');
                leftSpan.innerHTML = `${online ? '🟢' : '🔴'} ${escHtml(p)} ${p === data.host ? '<span class="text-[10px] text-amber-500 font-bold">(Host)</span>' : ''}`;
                li.appendChild(leftSpan);

                if (isHost && p !== myName && !online) {
                    const kickBtn = document.createElement('button');
                    kickBtn.type = 'button';
                    kickBtn.className = "text-[10px] font-bold bg-rose-600/80 text-white px-2 py-0.5 rounded card-press";
                    kickBtn.innerText = "Remove";
                    kickBtn.onclick = () => kickLobbyPlayer(p);
                    li.appendChild(kickBtn);
                } else {
                    const statusSpan = document.createElement('span');
                    statusSpan.className = "text-xs theme-muted font-mono";
                    statusSpan.innerText = online ? 'Ready' : 'Offline';
                    li.appendChild(statusSpan);
                }
                listEl.appendChild(li);
            });

            document.getElementById('startBtn').classList.toggle('hidden', !isHost);
            document.getElementById('waitingText').classList.toggle('hidden', isHost);
            return;
        }

        if (data.phase === 'category_vote') {
            stopTimerLoop();
            showScreen('screen-catvote');
            renderCategoryVoteView(data);
            return;
        }

        if (data.phase === 'game_over') {
            stopTimerLoop();
            showScreen('screen-gameover');
            renderLeaderboard(players);
            const hostOffline = !isPlayerOnline(data, data.host);
            document.getElementById('playAgainBtn').classList.toggle('hidden', !(isHost || hostOffline));
            document.getElementById('waitingPlayAgainText').classList.toggle('hidden', isHost || hostOffline);

            const topScore = Math.max(...Object.values(players).map(p => p.score || 0));
            if (topScore > 0 && (players[myName]?.score || 0) === topScore && lastCelebratedGameId !== data.gameId) {
                lastCelebratedGameId = data.gameId;
                playSfxWinSplash();
                triggerSingleCelebrationEffect();
            }
            return;
        }

        showScreen('screen-game');
        document.getElementById('roundIndicator').innerText = `${data.currentRound || 1}/${settings.rounds}`;
        document.getElementById('currentJudge').innerText = data.judge || '';
        document.getElementById('currentScore').innerText = players[myName]?.score || 0;

        const judgeOffline = data.judge && !isPlayerOnline(data, data.judge);
        document.getElementById('judgeOfflineTag').classList.toggle('hidden', !judgeOffline);

        const catPill = document.getElementById('activeCategoryPill');
        if (data.selectedCategory && data.selectedCategory !== 'ALL' && decksFor(settings)[data.selectedCategory]) {
            catPill.innerText = decksFor(settings)[data.selectedCategory].title;
        } else {
            catPill.innerText = decksFor(settings)[data.blackCard.topic]?.title || 'All themes';
        }

        if (displayedTurnId !== data.turnId) {
            displayedTurnId = data.turnId;
            pendingWinner = null;
            pendingAward = '';
            drafts.clear();
            document.querySelector('main').scrollTop = 0;
            document.getElementById('discussion').open = false;
            firstCard = null;
            selectedBaseCard = null;
            document.getElementById('customAnswer').value = '';
        }
        if (data.phase === 'playing' && myName !== data.judge) {
            const newHand = data.hands?.[myName] || [];
            if (JSON.stringify(newHand) !== JSON.stringify(renderedHand)) {
                const newlyDrawn = new Set();
                newHand.forEach((word, idx) => {
                    if (renderedHand[idx] !== word) newlyDrawn.add(idx);
                });
                pendingDrawIndices = newlyDrawn;
                renderedHand = [...newHand];
                selectedBaseCard = null;
                if (newlyDrawn.size > 0 && !data.submissions?.[myName]) {
                    playSfxDraw(newlyDrawn.size);
                }
            }
            currentHand = newHand;
        }

        renderPrompt(data);
        document.getElementById('reviewTip').innerText = data.blackCard.tip;
        const judgeBadge = document.getElementById('judgeExpectedBadge');
        judgeBadge.innerText = gapCount(data.blackCard) === 2 ? 'Two gaps' : 'One gap';
        judgeBadge.className = myName === data.judge && data.phase === 'playing'
            ? "text-[10px] uppercase font-black tracking-wider px-2.5 py-0.5 rounded-full border bg-indigo-950 border-indigo-400/60 text-indigo-200"
            : 'hidden';

        // Absent Judge Banner in 'playing' phase (visible to anyone if Judge left, or Host if needed)
        const absentPlayingBanner = document.getElementById('absentJudgePlayingBanner');
        const showPlayingRescue = (data.phase === 'playing') && (myName !== data.judge) && (judgeOffline || isHost);
        absentPlayingBanner.classList.toggle('hidden', !showPlayingRescue);
        if (showPlayingRescue) {
            document.getElementById('absentJudgePlayingMsg').innerText = judgeOffline
                ? `Judge (${data.judge}) disconnected!`
                : `Host control: Judge (${data.judge}) stuck?`;
        }

        if (data.phase === 'playing' && settings.timerEnabled && data.turnDeadline) {
            startTimerLoop(data.turnDeadline, data.turnId);
        } else {
            stopTimerLoop();
        }

        const pView = document.getElementById('playerView');
        const cView = document.getElementById('crowdVoteView');
        const jView = document.getElementById('judgeView');
        const rView = document.getElementById('roundEndView');

        if (data.phase === 'round_end') {
            pView.classList.add('hidden');
            cView.classList.add('hidden');
            jView.classList.add('hidden');
            rView.classList.remove('hidden');

            const rr = data.roundResult || {};
            const jWin = rr.judgeWinner;
            const cWins = rr.crowdWinners || [];
            const wonJudge = jWin && jWin.name === myName;
            const wonCrowdMajority = !rr.crowdIsTie && cWins.some(c => c.name === myName);
            const wonCrowdTie = rr.crowdIsTie && cWins.some(c => c.name === myName);
            const isMajorWinner = wonJudge || wonCrowdMajority;

            const splashBox = document.getElementById('winnerSplashBox');
            const splashBanner = document.getElementById('winnerSplashBanner');
            const splashSub = document.getElementById('winnerSplashSub');

            if (rr.skipped && cWins.length === 0) {
                document.getElementById('judgeResultBlock').classList.add('hidden');
                document.getElementById('crowdResultBlock').classList.add('hidden');
                splashBox.classList.add('hidden');
            } else {
                if (jWin) {
                    document.getElementById('judgeResultBlock').classList.remove('hidden');
                    const recognition = document.getElementById('winningWordText');
                    recognition.hidden = !Object.hasOwn(awardsFor(settings), jWin.award);
                    recognition.textContent = recognition.hidden ? '' : '★ ' + awardsFor(settings)[jWin.award][0];
                    document.getElementById('winningSummaryLine').innerHTML = `<span class="text-emerald-500">${escHtml(jWin.name || '')}</span> wins 5 points!`;
                } else {
                    document.getElementById('judgeResultBlock').classList.add('hidden');
                }

                const crowdBlock = document.getElementById('crowdResultBlock');
                if (cWins.length > 0) {
                    crowdBlock.classList.remove('hidden');
                    const cTitle = document.getElementById('crowdResultTitle');
                    const cSum = document.getElementById('crowdResultSummary');
                    if (rr.crowdIsTie) {
                        cTitle.innerText = rr.shared ? 'Two writers · 1 point each' : 'Crowd vote tie (+1 pt each)';
                        cSum.innerText = rr.shared ? cWins.map(c => c.name).join(' & ') : cWins.map(c => `${c.name} ("${c.word}")`).join(' & ');
                    } else {
                        cTitle.innerText = `⭐ Crowd Vote Winner (+3 pts)`;
                        cSum.innerText = `${cWins[0].name} with "${cWins[0].word}" (${cWins[0].votes} vote${cWins[0].votes > 1 ? 's' : ''})`;
                    }
                } else {
                    crowdBlock.classList.add('hidden');
                }

                if (isMajorWinner) {
                    splashBox.classList.remove('hidden');
                    const totalPtsWon = (wonJudge ? 5 : 0) + (wonCrowdMajority ? 3 : wonCrowdTie ? 1 : 0);
                    if (lastCelebratedTurnId !== data.turnId) {
                        lastCelebratedTurnId = data.turnId;
                        const splash = pickRandomWinnerSplash();
                        splashBanner.className = `bg-gradient-to-r ${splash.gradient} font-black text-sm tracking-wide py-2 px-3 rounded-xl shadow-lg animate-bounce`;
                        splashBanner.innerText = (wonJudge && wonCrowdMajority) ? "👑 DOUBLE WINNER! 👑" : christmas ? (wonJudge ? 'Judge’s choice!' : 'Crowd favourite!') : splash.title;
                        splashSub.innerText = `You earned +${totalPtsWon} points this turn!`;
                        playSfxWinSplash();
                        triggerSingleCelebrationEffect();
                    }
                } else {
                    splashBox.classList.add('hidden');
                    if (lastPickedSfxTurnId !== data.turnId && (jWin || cWins.length > 0)) {
                        lastPickedSfxTurnId = data.turnId;
                        playSfxPick();
                    }
                }
            }

            const { nextRound, nextJudge } = getNextOnlineJudgeInfo(data);
            const isFinalTurnOfGame = nextRound > settings.rounds;
            const nextBtn = document.getElementById('nextTurnBtn');

            if (isFinalTurnOfGame) {
                nextBtn.innerText = 'See Final Scores ➔';
            } else if (judgeOffline) {
                nextBtn.innerText = `Judge Left • Pass Role to ${nextJudge} ➔`;
            } else {
                nextBtn.innerText = `Pass Judge Role to ${nextJudge} ➔`;
            }

            // Anyone online can click nextTurnBtn if Judge disconnected!
            const canAdvance = (myName === data.judge) || judgeOffline;
            nextBtn.classList.toggle('hidden', !canAdvance);
            document.getElementById('waitingNextText').classList.toggle('hidden', canAdvance);
            document.getElementById('hostForcePassBtn').classList.toggle('hidden', !isHost || canAdvance);
            return;
        }

        rView.classList.add('hidden');

        if (myName === data.judge) {
            pView.classList.add('hidden');
            cView.classList.add('hidden');
            jView.classList.remove('hidden');
            renderJudgeView(data);
        } else if (data.phase === 'judging') {
            pView.classList.add('hidden');
            jView.classList.add('hidden');
            cView.classList.remove('hidden');
            renderCrowdVoteView(data, judgeOffline);
        } else {
            jView.classList.add('hidden');
            cView.classList.add('hidden');
            pView.classList.remove('hidden');

            const mySub = data.submissions?.[myName];
            if (mySub) {
                showSubmittedUI(mySub.word, false);
            } else {
                showActiveHandUI();
                renderHand();
            }
        }
    }, error => reportRoomError(error, 'Room updates stopped. Check your connection and reload the page.'));
}

// ==========================================
// TIMER
// ==========================================
function startTimerLoop(deadline, turnId) {
    if (timerInterval) clearInterval(timerInterval);
    const badge = document.getElementById('timerBadge');
    badge.classList.remove('hidden');

    const tick = () => {
        const remaining = Math.max(0, Math.ceil((deadline - serverNow()) / 1000));
        badge.innerText = formatSeconds(remaining);
        badge.className = remaining <= 10
            ? "bg-rose-600 text-white px-2 py-0.5 rounded-md font-mono font-black animate-pulse"
            : "bg-amber-500 text-slate-950 px-2 py-0.5 rounded-md font-mono font-black";

        if (remaining <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            const onlinePlayers = getOnlinePlayers(latestRoomData || {});
            if (expiredHandledTurnId !== turnId && (myName === latestRoomData?.judge || isHost || onlinePlayers[0] === myName)) {
                expiredHandledTurnId = turnId;
                handleTimerExpired(turnId);
            }
        }
    };
    timerInterval = setInterval(tick, 250);
    tick();
}

function stopTimerLoop() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    document.getElementById('timerBadge').classList.add('hidden');
}

function handleTimerExpired(turnId) {
    changeRoom((roomData) => {
        if (!roomData || roomData.phase !== 'playing' || roomData.turnId !== turnId) return;
        roomData.phase = 'judging';
        return roomData;
    });
}

// ==========================================
// CATEGORY VOTE
// ==========================================
function launchFirstTurnWithCategory(roomData, catId) {
    const settings = roomData.settings || { timerEnabled: false, timerSeconds: 60 };
    roomData.selectedCategory = catId;
    roomData.phase = 'playing';
    roomData.usedBlackCards = [];
    drawBlackCard(roomData);
    roomData.submissions = null;
    roomData.exchanged = null;
    roomData.judgePick = null;
    roomData.judgeAward = null;
    roomData.crowdVotes = null;
    roomData.roundResult = null;
    roomData.categoryTieCandidates = null;
    roomData.turnId = Date.now();
    roomData.turnDeadline = settings.timerEnabled ? (serverNow() + settings.timerSeconds * 1000) : null;
}

function resolveCategoryVotesInData(roomData) {
    const choices = roomData.categoryChoices || [];
    const votes = roomData.categoryVotes || {};
    const tally = {};
    choices.forEach(c => tally[c] = 0);
    Object.values(votes).forEach(cat => { if (tally[cat] !== undefined) tally[cat] += 1; });

    let maxVotes = 0;
    Object.values(tally).forEach(v => { if (v > maxVotes) maxVotes = v; });

    const topCats = maxVotes > 0 ? choices.filter(c => tally[c] === maxVotes) : [...choices];
    if (topCats.length === 1) launchFirstTurnWithCategory(roomData, topCats[0]);
    else roomData.categoryTieCandidates = topCats;
}

function renderCategoryVoteView(data) {
    const choices = data.categoryChoices || [];
    const votes = data.categoryVotes || {};
    const tieCandidates = data.categoryTieCandidates || null;
    const firstJudge = data.judge;
    const firstJudgeOffline = !isPlayerOnline(data, firstJudge);
    const hostOffline = !isPlayerOnline(data, data.host);
    const myVote = votes[myName] || null;
    const onlinePlayers = getOnlinePlayers(data);
    const totalVotesCast = Object.keys(votes).length;

    const eyebrow = document.getElementById('catVoteEyebrow');
    const title = document.getElementById('catVoteTitle');
    const sub = document.getElementById('catVoteSub');
    const list = document.getElementById('catVoteList');
    const lockBtn = document.getElementById('hostLockCatVotesBtn');

    list.innerHTML = '';

    if (tieCandidates && tieCandidates.length > 1) {
        const canBreakTie = (myName === firstJudge) || firstJudgeOffline;
        eyebrow.innerText = "Category Tie-Breaker";
        title.innerText = "It's a Tie!";
        sub.innerText = (myName === firstJudge)
            ? "As the First Judge, pick the winning category:"
            : firstJudgeOffline
                ? `First Judge (${firstJudge}) left — any player can break the tie:`
                : `Waiting for First Judge (${firstJudge}) to break the tie...`;
        lockBtn.classList.add('hidden');

        tieCandidates.forEach(catId => {
            const deck = decksFor(data.settings)[catId];
            if (!deck) return;
            const count = Object.values(votes).filter(v => v === catId).length;

            const card = document.createElement(canBreakTie ? 'button' : 'div');
            if (canBreakTie) card.type = 'button';
            card.className = `w-full p-3.5 rounded-2xl border-2 text-left flex justify-between items-center gap-2 transition ${
                canBreakTie ? 'theme-inset hover:opacity-90 border-amber-500 card-press cursor-pointer' : 'theme-inset opacity-85'
            }`;
            card.innerHTML = `
                <div class="min-w-0">
                    <p class="font-black text-sm theme-text">${escHtml(deck.title)}</p>
                    <p class="text-[11px] theme-muted">${escHtml(deck.desc)} (${count} vote${count === 1 ? '' : 's'})</p>
                </div>
                ${canBreakTie ? '<span class="bg-amber-500 text-slate-950 px-3 py-1 rounded-lg text-xs font-black uppercase shrink-0">Choose</span>' : ''}
            `;
            if (canBreakTie) card.onclick = () => breakCategoryTie(catId);
            list.appendChild(card);
        });
        return;
    }

    eyebrow.innerText = isLetter(data.settings) ? "Christmas round robin" : "Choose Scenario Theme";
    title.innerText = isLetter(data.settings) ? "Choose a newsletter section" : "Vote for a Category";
    sub.innerText = myVote
        ? `Vote recorded! Waiting for others (${totalVotesCast}/${onlinePlayers.length})...`
        : `Pick 1 of these 3 decks (${totalVotesCast}/${onlinePlayers.length} voted):`;

    choices.forEach(catId => {
        const deck = decksFor(data.settings)[catId];
        if (!deck) return;
        const count = Object.values(votes).filter(v => v === catId).length;
        const isMyVote = (myVote === catId);

        const btn = document.createElement(myVote ? 'div' : 'button');
        if (!myVote) btn.type = 'button';
        btn.className = `w-full p-3.5 rounded-2xl border-2 text-left flex justify-between items-center gap-2 transition ${
            isMyVote
                ? 'theme-inset border-emerald-500 ring-2 ring-emerald-500/30'
                : myVote ? 'theme-inset opacity-75' : 'theme-inset border-white/15 card-press cursor-pointer'
        }`;
        btn.innerHTML = `
            <div class="min-w-0">
                <p class="font-black text-sm theme-text">${escHtml(deck.title)}</p>
                <p class="text-[11px] theme-muted">${escHtml(deck.desc)}</p>
            </div>
            <span class="px-2.5 py-1 rounded-lg text-xs font-mono font-black shrink-0 ${
                isMyVote ? 'bg-emerald-600 text-white' : 'theme-panel border theme-accent-text'
            }">${isMyVote ? '✓ ' : ''}${count}</span>
        `;
        if (!myVote) btn.onclick = () => castCategoryVote(catId);
        list.appendChild(btn);
    });

    lockBtn.classList.toggle('hidden', !(isHost || hostOffline) || totalVotesCast === 0);
}

window.castCategoryVote = function(catId) {
    if (isActionBusy) return;
    playSfxSelect();
    isActionBusy = true;

    changeRoom((roomData) => {
        if (!roomData || roomData.phase !== 'category_vote' || roomData.categoryTieCandidates) return;
        if (roomData.categoryVotes?.[myName]) return;
        if (!(roomData.categoryChoices || []).includes(catId)) return;

        if (!roomData.categoryVotes) roomData.categoryVotes = {};
        roomData.categoryVotes[myName] = catId;

        const onlinePlayers = getOnlinePlayers(roomData);
        if (onlinePlayers.every(p => roomData.categoryVotes[p])) {
            resolveCategoryVotesInData(roomData);
        }
        return roomData;
    }).finally(() => { isActionBusy = false; });
};

window.hostForceLockCategoryVotes = function() {
    if (isActionBusy) return;
    isActionBusy = true;
    changeRoom((roomData) => {
        if (!roomData || roomData.phase !== 'category_vote' || roomData.categoryTieCandidates) return;
        if (roomData.host !== myName && isPlayerOnline(roomData, roomData.host)) return;
        resolveCategoryVotesInData(roomData);
        return roomData;
    }).finally(() => { isActionBusy = false; });
};

window.breakCategoryTie = function(catId) {
    if (isActionBusy) return;
    playSfxSelect();
    isActionBusy = true;

    changeRoom((roomData) => {
        if (!roomData || roomData.phase !== 'category_vote' || !roomData.categoryTieCandidates) return;
        const firstJudge = roomData.judge;
        const firstJudgeOffline = !isPlayerOnline(roomData, firstJudge);
        if (myName !== firstJudge && !firstJudgeOffline) return;
        if (!roomData.categoryTieCandidates.includes(catId)) return;
        launchFirstTurnWithCategory(roomData, catId);
        return roomData;
    }).finally(() => { isActionBusy = false; });
};

// ==========================================
// GAMEPLAY, HAND & VOTING ACTIONS
// ==========================================
window.startGame = function() {
    if (!isHost) return;
    changeRoom((roomData) => {
        if (roomData.phase !== 'lobby' || roomData.host !== myName) return;
        const players = roomData.players || {};
        // Start with online players first in judgeOrder (keep offline in case they reconnect)
        const onlineNames = Object.keys(players)
            .filter(p => players[p]?.online !== false)
            .sort((a, b) => (players[a].joinedAt || 0) - (players[b].joinedAt || 0));
        if (onlineNames.length < 2) return;

        const allNames = Object.keys(players).sort((a, b) => (players[a].joinedAt || 0) - (players[b].joinedAt || 0));
        const settings = roomData.settings || { levelLimit: 'C1', useAllBlackCards: false, rounds: 3, handSize: 7, timerEnabled: false, timerSeconds: 60 };
        const handSize = settings.handSize = Math.max(5, Math.min(7, settings.handSize || 7));
        if (isLetter(settings)) settings.levelLimit = 'C1+';
        else if (!LEVEL_ORDER.includes(settings.levelLimit)) settings.levelLimit = 'B2';
        
        const pool = poolFor(settings);
        const deck = shuffleArray(pool.keys());
        if (deck.length < allNames.length * (handSize - 1) + TONES.length * SPARES) return;
        const largeDeal = allNames.length * 2 + SPARES > pool.length / TONES.length;
        const hands = {};
        allNames.forEach(p => {
            hands[p] = [...shuffleArray(takeCards(deck, pool, handSize - 1, [], [], largeDeal)), WRITE_IN];
            players[p].awards = {};
            players[p].score = 0;
        });

        roomData.gameId = Date.now();
        roomData.judgeOrder = allNames;
        roomData.currentRound = 1;
        roomData.turnIndex = allNames.indexOf(onlineNames[0]);
        roomData.judge = onlineNames[0];
        roomData.hands = hands;
        roomData.deck = deck;
        roomData.submissions = null;
        roomData.exchanged = null;
        roomData.judgePick = null;
        roomData.judgeAward = null;
        roomData.crowdVotes = null;
        roomData.roundResult = null;
        roomData.categoryVotes = null;
        roomData.categoryTieCandidates = null;

        if (settings.useAllBlackCards) {
            roomData.categoryChoices = null;
            launchFirstTurnWithCategory(roomData, 'ALL');
        } else {
            roomData.categoryChoices = shuffleArray(Object.keys(decksFor(settings))).slice(0, 3);
            roomData.selectedCategory = null;
            roomData.phase = 'category_vote';
        }
        return roomData;
    }).then((res) => {
        if (!res.committed && getOnlinePlayers(latestRoomData || {}).length >= 2) {
            alert('Try fewer cards per hand or split the class into smaller rooms.');
        } else if (!res.committed) {
            alert("Wait for at least 2 online players before starting!");
        }
    });
};

function fillSentence(el, prompt, words) {
    el.replaceChildren();
    prompt.text.split('_____').forEach((part, i) => {
        if (i) {
            const gap = document.createElement('strong');
            gap.className = 'filled-gap';
            gap.textContent = words[i - 1] || '_____';
            el.append(gap);
        }
        el.append(part);
    });
}

function renderPrompt(data) {
    const winner = data.roundResult?.judgeWinner?.name;
    const sub = data.submissions?.[data.phase === 'round_end' ? winner : myName];
    const editing = data.phase === 'playing' && myName !== data.judge;
    const draft = firstCard ? [firstCard.word] : [];
    if (selectedBaseCard) draft.push(document.getElementById('customAnswer').value.trim());
    const words = data.phase === 'round_end' || editing ? sub?.phrases || (editing ? draft : []) : [];
    fillSentence(document.getElementById('blackCardText'), data.blackCard, words);
}

function showActiveHandUI() {
    const pair = gapCount(latestRoomData.blackCard) === 2;
    const input = document.getElementById('customAnswer');
    const blank = selectedBaseCard === WRITE_IN;
    const submit = document.getElementById('submitCardBtn');
    const swaps = SWAPS - (Number(latestRoomData.exchanged?.[myName]) || 0);
    document.getElementById('undoCardBtn').classList.toggle('hidden', !firstCard);
    const changesForm = pair && latestRoomData.blackCard.slots[0] !== latestRoomData.blackCard.slots[1];
    const canReverse = firstCard && selectedBaseCard && input.value.trim() && !changesForm;
    document.getElementById('reversePair').hidden = !canReverse;
    const second = changesForm ? 'Same cards, new wording. Choose another for gap two.' : 'Choose another card for gap two';
    document.getElementById('handPrompt').textContent = pair
        ? (firstCard ? second : 'Pick a card for the first gap')
        : isLetter(latestRoomData.settings) ? 'Pick a card to preview your letter' : 'Pick a card to preview your review';
    submit.textContent = pair ? (firstCard ? 'Submit both' : 'Fill first gap') : 'Submit';
    submit.disabled = !input.value.trim();
    document.getElementById('submittedState').classList.add('hidden');
    document.getElementById('cardActionPanel').classList.remove('hidden');
    document.getElementById('handFanStage').classList.remove('hidden');
    document.getElementById('noCardSelectedPrompt').classList.toggle('hidden', !!selectedBaseCard);
    document.getElementById('cardSelectedControls').classList.toggle('hidden', !selectedBaseCard);
    if (!selectedBaseCard) return;
    const slot = latestRoomData.blackCard.slots[firstCard ? 1 : 0];
    document.getElementById('selectedWordLabel').textContent = blank
        ? (slot === 'doing' ? 'Write an action starting with an -ing verb' : slot === 'thing' ? 'Name a person or thing' : 'Write your own')
        : 'Use as dealt or edit';
    const swap = document.getElementById('swapBtn');
    swap.hidden = blank;
    swap.disabled = swaps <= 0;
    swap.textContent = swaps > 0 ? 'Swap (' + swaps + ' left)' : 'Swaps used';
    const reset = document.getElementById('resetWord');
    reset.hidden = blank || input.value === reading(selectedBaseCard, latestRoomData.blackCard, firstCard ? 1 : 0);
}

function showSubmittedUI(word, timedOut) {
    document.getElementById('undoCardBtn').classList.add('hidden');
    document.getElementById('cardActionPanel').classList.add('hidden');
    document.getElementById('handFanStage').classList.add('hidden');
    document.getElementById('submittedState').classList.remove('hidden');

    const titleEl = document.getElementById('submittedTitle');
    const subEl = document.getElementById('submittedSubtitle');
    if (timedOut) {
        titleEl.className = "text-amber-500 font-extrabold text-sm";
        titleEl.innerHTML = "Time's up!";
        subEl.innerText = "Moving to voting & judging...";
    } else {
        titleEl.className = "text-emerald-500 font-extrabold text-sm";
        titleEl.innerHTML = `Played: "<span class="theme-text">${escHtml(word)}</span>"`;
        subEl.innerText = "Waiting for the remaining online players to submit...";
    }
}

function renderHand() {
    const container = document.getElementById('handFanContainer');
    container.replaceChildren();
    currentHand.forEach((base, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = base === WRITE_IN ? 'hand-card write-in' : 'hand-card';
        btn.disabled = firstCard?.base === base;
        btn.setAttribute('aria-pressed', String(base === selectedBaseCard));
        btn.textContent = btn.disabled ? firstCard.word : reading(base, latestRoomData.blackCard, firstCard ? 1 : 0);
        if (pendingDrawIndices.has(idx)) btn.classList.add('animate-card-draw');
        btn.onclick = () => selectBaseCard(base);
        container.appendChild(btn);
    });
    pendingDrawIndices.clear();
}

// Edits belong to the gap as well as the card, and never enter the room
// before submission. A presence update must not overwrite work in progress.
function draftKey(base) { return (firstCard ? '2:' : '1:') + base; }

window.selectBaseCard = function(base) {
    if (isActionBusy || firstCard?.base === base || !currentHand.includes(base)) return;
    playSfxSelect();
    selectedBaseCard = selectedBaseCard === base ? null : base;
    const input = document.getElementById('customAnswer');
    const printed = base === WRITE_IN ? '' : reading(base, latestRoomData.blackCard, firstCard ? 1 : 0);
    input.value = selectedBaseCard ? drafts.get(draftKey(base)) ?? printed : '';
    showActiveHandUI();
    renderPrompt(latestRoomData);
    renderHand();
    if (selectedBaseCard === WRITE_IN) input.focus();
    else if (selectedBaseCard) document.getElementById('blackCardText').scrollIntoView({ block: 'nearest' });
};

document.getElementById('customAnswer').addEventListener('input', event => {
    if (!selectedBaseCard) return;
    drafts.set(draftKey(selectedBaseCard), event.target.value);
    showActiveHandUI();
    renderPrompt(latestRoomData);
});

window.restorePrinted = function() {
    if (!selectedBaseCard || selectedBaseCard === WRITE_IN) return;
    drafts.delete(draftKey(selectedBaseCard));
    document.getElementById('customAnswer').value = reading(selectedBaseCard, latestRoomData.blackCard, firstCard ? 1 : 0);
    showActiveHandUI();
    renderPrompt(latestRoomData);
};

window.exchangeSelectedCard = function() {
    if (!selectedBaseCard || selectedBaseCard === WRITE_IN || isActionBusy || firstCard?.base === selectedBaseCard) return;
    if (Number(latestRoomData.exchanged?.[myName]) >= SWAPS) return;
    isActionBusy = true;
    const targetCard = selectedBaseCard;

    changeRoom((roomData) => {
        if (!roomData || roomData.phase !== 'playing') return;
        if (roomData.judge === myName || roomData.submissions?.[myName]) return;
        const swaps = Number(roomData.exchanged?.[myName]) || 0;
        if (swaps >= SWAPS) return;
        const hand = roomData.hands?.[myName];
        if (!Array.isArray(hand)) return;
        const idx = hand.indexOf(targetCard);
        if (idx === -1) return;

        const { drawn, remainingDeck } = drawUniqueCardsFromRoom(
            roomData, 1, hand.filter(key => key !== targetCard), [targetCard]
        );
        if (drawn.length === 0) return;

        hand[idx] = drawn[0];
        remainingDeck.push(idsFor(roomData.settings).get(targetCard));
        roomData.hands[myName] = hand;
        roomData.deck = remainingDeck;
        if (!roomData.exchanged) roomData.exchanged = {};
        roomData.exchanged[myName] = swaps + 1;
        return roomData;
    }).then(result => {
        if (result.committed) {
            drafts.delete('1:' + targetCard);
            drafts.delete('2:' + targetCard);
        } else alert('No other cards available to swap.');
    })
      .finally(() => { isActionBusy = false; });
};

window.reversePair = function() {
    if (isActionBusy || !firstCard || !selectedBaseCard || latestRoomData.phase !== 'playing') return;
    const [a, b] = latestRoomData.blackCard.slots;
    const input = document.getElementById('customAnswer');
    if (a !== b || !input.value.trim()) return;
    const prior = firstCard;
    firstCard = { base: selectedBaseCard, word: input.value.trim() };
    selectedBaseCard = prior.base;
    input.value = prior.word;
    drafts.set('1:' + firstCard.base, firstCard.word);
    drafts.set('2:' + prior.base, prior.word);
    renderPrompt(latestRoomData);
    showActiveHandUI();
    renderHand();
};

window.undoFirstCard = function() {
    if (isActionBusy || !firstCard) return;
    selectedBaseCard = firstCard.base;
    const previous = firstCard.word;
    firstCard = null;
    document.getElementById('customAnswer').value = previous;
    renderPrompt(latestRoomData);
    showActiveHandUI();
    renderHand();
};

window.playSelectedCard = function() {
    if (!selectedBaseCard || isActionBusy || latestRoomData?.phase !== 'playing') return;
    const input = document.getElementById('customAnswer');
    const word = input.value.replace(/\s+/g, ' ').trim();
    if (word.length > 80) return;
    if (!word) return input.focus();
    playSfxSelect();
    const card = { word, base: selectedBaseCard };
    if (gapCount(latestRoomData.blackCard) === 2 && !firstCard) {
        firstCard = card;
        input.value = '';
        selectedBaseCard = null;
        renderPrompt(latestRoomData);
        showActiveHandUI();
        renderHand();
        return;
    }
    const played = firstCard ? [firstCard, card] : [card];
    isActionBusy = true;
    changeRoom(roomData => {
        if (roomData.phase !== 'playing' || roomData.judge === myName || roomData.submissions?.[myName]) return;
        const bases = played.map(entry => entry.base);
        if (played.length !== gapCount(roomData.blackCard) || new Set(bases).size !== played.length ||
            played.some(entry => !entry.word?.trim() || entry.word.length > 80) ||
            !bases.every(base => roomData.hands[myName].includes(base))) return;
        const phrases = played.map(entry => entry.word);
        roomData.submissions ||= {};
        roomData.submissions[myName] = { bases, phrases, word: phrases.join(' / ') };
        const writers = getOnlinePlayers(roomData).filter(p => p !== roomData.judge);
        if (writers.every(p => roomData.submissions[p])) roomData.phase = 'judging';
        return roomData;
    }).then(result => {
        if (result.committed) {
            firstCard = null;
            selectedBaseCard = null;
            input.value = '';
        }
    }).finally(() => { isActionBusy = false; });
};

document.getElementById('customAnswer').addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing) {
        event.preventDefault();
        playSelectedCard();
    }
});

function renderCrowdVoteView(data, judgeOffline) {
    const submissions = data.submissions || {};
    const subKeys = Object.keys(submissions);
    const myVote = data.crowdVotes?.[myName] || null;
    const eligibleVoters = getEligibleCrowdVoters(data);
    const canIVote = eligibleVoters.includes(myName);

    const promptEl = document.getElementById('crowdVotePrompt');
    const listEl = document.getElementById('crowdVoteList');
    const rescueBtn = document.getElementById('rescueAbsentJudgeVoteBtn');
    listEl.innerHTML = '';
    document.getElementById('voteHeading').innerText = canIVote ? 'Crowd vote (+3 pts / +1 tie)' : 'Entries';

    rescueBtn.classList.toggle('hidden', !(judgeOffline || isHost));
    rescueBtn.innerText = data.judgePick ? 'Close voting and reveal results' :
        judgeOffline ? 'Judge offline · Finish with crowd votes' : 'Host override · Finish without a judge’s pick';

    if (subKeys.length === 0) {
        promptEl.innerText = "Nobody submitted a card this turn.";
        return;
    }

    promptEl.innerText = sharedCrowdPoint(data) && !judgeOffline
        ? 'Both writers get 1 point. The judge picks the winner for 5 more.'
        : myVote
        ? (judgeOffline ? "Vote cast! Judge disconnected — anyone can continue below." : "Vote locked in! Waiting for Judge & remaining voters...")
        : !canIVote
            ? (judgeOffline ? "Judge disconnected — anyone can finalise below." : "Waiting for the judge and any remaining voters…")
            : "Vote for your favourite answer from someone else:";

    const sortedSubKeys = [...subKeys].sort((a, b) => submissions[a].word.localeCompare(submissions[b].word));

    sortedSubKeys.forEach(player => {
        const sub = submissions[player];
        const isMine = (player === myName);
        const isMyVote = (myVote === player);

        const row = document.createElement('div');
        row.className = `bg-white text-slate-900 p-3 rounded-xl shadow-md border-2 ${isMyVote ? 'border-amber-500 ring-2 ring-amber-400/50' : 'border-slate-300'} flex justify-between items-center gap-2`;

        const leftBox = document.createElement('div');
        leftBox.className = "flex flex-col items-start min-w-0";

        const wordSpan = document.createElement('span');
        wordSpan.className = 'review-entry';
        fillSentence(wordSpan, data.blackCard, sub.phrases || [sub.word]);
        leftBox.appendChild(wordSpan);

        if (isMine) {
            const mineTag = document.createElement('span');
            mineTag.className = "mt-0.5 text-[10px] font-bold uppercase text-slate-500";
            mineTag.innerText = "Your card";
            leftBox.appendChild(mineTag);
        }

        row.appendChild(leftBox);

        if (!isMine && canIVote) {
            if (myVote) {
                if (isMyVote) {
                    const badge = document.createElement('span');
                    badge.className = "bg-amber-400 text-slate-950 px-3 py-1 rounded-lg text-xs font-black uppercase shrink-0";
                    badge.innerText = "Voted ★";
                    row.appendChild(badge);
                }
            } else {
                const voteBtn = document.createElement('button');
                voteBtn.type = 'button';
                voteBtn.className = "theme-btn-primary px-3.5 py-1.5 rounded-lg text-xs font-black tracking-wide uppercase shadow-sm card-press shrink-0";
                voteBtn.innerText = "Vote ★";
                voteBtn.onclick = () => castCrowdVote(player);
                row.appendChild(voteBtn);
            }
        }

        listEl.appendChild(row);
    });
}

window.castCrowdVote = function(targetPlayer) {
    if (isActionBusy) return;
    playSfxSelect();
    isActionBusy = true;

    changeRoom((roomData) => {
        if (!roomData || roomData.phase !== 'judging') return;
        if (!getEligibleCrowdVoters(roomData).includes(myName) || targetPlayer === myName) return;
        if (roomData.crowdVotes?.[myName]) return;

        if (!Object.hasOwn(roomData.submissions || {}, targetPlayer)) return;

        if (!roomData.crowdVotes) roomData.crowdVotes = {};
        roomData.crowdVotes[myName] = targetPlayer;

        const eligible = getEligibleCrowdVoters(roomData);
        if (roomData.judgePick && eligible.every(v => roomData.crowdVotes && roomData.crowdVotes[v])) {
            finaliseTurnResultsInData(roomData);
        }
        return roomData;
    }).finally(() => { isActionBusy = false; });
};

function renderJudgeView(data) {
    const submissions = data.submissions || {};
    const container = document.getElementById('submissionsContainer');
    const promptEl = document.getElementById('judgePromptText');
    const forceBtn = document.getElementById('judgeForceBtn');
    const finishVotesBtn = document.getElementById('judgeFinishVotesBtn');
    const skipBtn = document.getElementById('judgeSkipBtn');
    const awardPanel = document.getElementById('awardPanel');
    awardPanel.hidden = true;

    container.innerHTML = '';
    const onlineNonJudges = Object.keys(data.players || {})
        .filter(p => p !== data.judge && data.players[p]?.online !== false);
    const subKeys = Object.keys(submissions);

    if (data.phase === 'playing') {
        skipBtn.classList.add('hidden');
        finishVotesBtn.classList.add('hidden');
        if (onlineNonJudges.length === 0) {
            promptEl.innerText = "No other online players right now.";
            container.innerHTML = `<div class="p-5 text-center theme-muted text-xs italic theme-inset rounded-2xl border border-dashed">Waiting for teammates to reconnect, or skip this turn.</div>`;
            skipBtn.innerText = "Skip Turn ➔";
            skipBtn.classList.remove('hidden');
            skipBtn.onclick = () => skipAbsentJudgeTurn();
            forceBtn.classList.add('hidden');
            return;
        }
        promptEl.innerText = `Waiting for online players (${subKeys.length}/${onlineNonJudges.length} submitted)...`;
        container.innerHTML = `<div class="p-5 text-center theme-muted text-xs italic theme-inset rounded-2xl border border-dashed">Submissions stay hidden until online players submit (or time runs out).</div>`;
        forceBtn.classList.toggle('hidden', subKeys.length === 0);
        return;
    }

    forceBtn.classList.add('hidden');

    if (subKeys.length === 0) {
        finishVotesBtn.classList.add('hidden');
        promptEl.innerText = "Time's up! Nobody submitted a card this turn.";
        skipBtn.innerText = `Pass Judge Role to ${getNextOnlineJudgeInfo(data).nextJudge} ➔`;
        skipBtn.classList.remove('hidden');
        skipBtn.onclick = () => nextTurn();
        return;
    }

    const eligibleVoters = getEligibleCrowdVoters(data);
    const votesCount = eligibleVoters.filter(v => data.crowdVotes && data.crowdVotes[v]).length;
    const judgePicked = data.judgePick;

    const sortedSubKeys = [...subKeys].sort((a, b) => submissions[a].word.localeCompare(submissions[b].word));

    sortedSubKeys.forEach(player => {
        const sub = submissions[player];
        const isMyPick = ((judgePicked || pendingWinner) === player);

        const row = document.createElement('div');
        row.className = `bg-white text-slate-900 p-3.5 rounded-xl shadow-md border-2 ${isMyPick ? 'border-emerald-500 ring-2 ring-emerald-400/50' : 'border-slate-300'} flex justify-between items-center gap-2`;

        const leftBox = document.createElement('div');
        leftBox.className = "flex flex-col items-start min-w-0";

        const wordSpan = document.createElement('span');
        wordSpan.className = 'review-entry';
        fillSentence(wordSpan, data.blackCard, sub.phrases || [sub.word]);
        leftBox.appendChild(wordSpan);

        row.appendChild(leftBox);

        if (judgePicked) {
            if (isMyPick) {
                const chosenTag = document.createElement('span');
                chosenTag.className = "bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-black uppercase shrink-0";
                chosenTag.innerText = "Your Pick ✓";
                row.appendChild(chosenTag);
            }
        } else {
            const pickBtn = document.createElement('button');
            pickBtn.type = 'button';
            pickBtn.className = "bg-emerald-600 active:bg-emerald-700 text-white px-4 py-2 rounded-lg text-xs font-black tracking-wide uppercase transition shadow-sm card-press shrink-0";
            pickBtn.innerText = isMyPick ? 'Selected' : 'Pick';
            pickBtn.setAttribute('aria-pressed', String(isMyPick));
            pickBtn.onclick = () => {
                if (isActionBusy) return;
                playSfxSelect();
                pendingWinner = player;
                pendingAward = '';
                renderJudgeView(latestRoomData);
                awardPanel.scrollIntoView({ block: 'nearest' });
            };
            row.appendChild(pickBtn);
        }

        container.appendChild(row);
    });

    if (!judgePicked && pendingWinner && submissions[pendingWinner]) {
        awardPanel.hidden = false;
        fillSentence(document.getElementById('chosenEntry'), data.blackCard, submissions[pendingWinner].phrases);
        const choices = document.getElementById('awardChoices');
        choices.replaceChildren();
        for (const [key, [label]] of Object.entries(awardsFor(data.settings))) {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = label;
            button.setAttribute('aria-pressed', String(pendingAward === key));
            button.onclick = () => {
                pendingAward = pendingAward === key ? '' : key;
                for (const child of choices.children) {
                    child.setAttribute('aria-pressed', String(button === child && pendingAward === key));
                }
            };
            choices.append(button);
        }
        document.getElementById('confirmWin').onclick = () => judgePickWinner(pendingWinner, pendingAward);
    }

    if (judgePicked) {
        promptEl.innerText = `Your pick is locked! Waiting for Crowd Votes (${votesCount}/${eligibleVoters.length})...`;
        finishVotesBtn.classList.remove('hidden');
        skipBtn.classList.add('hidden');
    } else {
        promptEl.innerText = sharedCrowdPoint(data)
            ? 'Both writers get 1 point. Pick your winner for 5 more.'
            : eligibleVoters.length ? `Pick your winner (+5 pts). Crowd votes: ${votesCount}/${eligibleVoters.length}`
                : 'One entry this turn. Pick it to award 5 points.';
        finishVotesBtn.classList.add('hidden');
        skipBtn.classList.add('hidden');
    }
}

window.forceJudgePhase = function() {
    changeRoom((roomData) => {
        if (!roomData || roomData.phase !== 'playing') return;
        if (roomData.judge !== myName) return;
        roomData.phase = 'judging';
        return roomData;
    });
};

window.skipAbsentJudgeTurn = function() {
    if (isActionBusy) return;
    isActionBusy = true;

    changeRoom((roomData) => {
        if (!roomData || roomData.phase !== 'playing') return;
        const judgeOffline = !isPlayerOnline(roomData, roomData.judge);
        if (!judgeOffline && roomData.host !== myName && roomData.judge !== myName) return;

        // Pass turn immediately without consuming any submitted cards!
        const settings = roomData.settings || { rounds: 3, timerEnabled: false, timerSeconds: 60 };
        const { nextTurnIdx, nextRound, nextJudge } = getNextOnlineJudgeInfo(roomData);

        if (nextRound > settings.rounds) {
            roomData.phase = 'game_over';
            roomData.submissions = null;
            return roomData;
        }

        roomData.phase = 'playing';
        roomData.turnIndex = nextTurnIdx;
        roomData.currentRound = nextRound;
        roomData.judge = nextJudge;
        drawBlackCard(roomData);
        roomData.submissions = null;
        roomData.exchanged = null;
        roomData.judgePick = null;
        roomData.judgeAward = null;
        roomData.crowdVotes = null;
        roomData.roundResult = null;
        roomData.turnId = Date.now();
        roomData.turnDeadline = settings.timerEnabled ? (serverNow() + settings.timerSeconds * 1000) : null;
        return roomData;
    }).finally(() => { isActionBusy = false; });
};

window.resolveWithoutJudge = function() {
    if (isActionBusy) return;
    isActionBusy = true;

    changeRoom((roomData) => {
        if (!roomData || roomData.phase !== 'judging') return;
        const judgeOffline = !isPlayerOnline(roomData, roomData.judge);
        if (!judgeOffline && roomData.host !== myName) return;

        finaliseTurnResultsInData(roomData);
        return roomData;
    }).finally(() => { isActionBusy = false; });
};

window.judgePickWinner = function(winnerName, award = '') {
    if (award && !Object.hasOwn(awardsFor(latestRoomData?.settings), award)) return;
    if (isActionBusy) return;
    playSfxSelect();
    isActionBusy = true;

    changeRoom((roomData) => {
        if (!roomData || roomData.phase !== 'judging' || roomData.judgePick) return;
        if (roomData.judge !== myName || winnerName === myName ||
            !roomData.players?.[winnerName] || !roomData.submissions?.[winnerName]) return;
        roomData.judgeAward = award || null;

        roomData.judgePick = winnerName;
        const eligible = getEligibleCrowdVoters(roomData);
        if (eligible.every(v => roomData.crowdVotes && roomData.crowdVotes[v])) {
            finaliseTurnResultsInData(roomData);
        }
        return roomData;
    }).finally(() => { isActionBusy = false; });
};

window.finaliseJudgingNow = function() {
    if (isActionBusy) return;
    isActionBusy = true;
    changeRoom((roomData) => {
        if (!roomData || roomData.phase !== 'judging' || roomData.judge !== myName || !roomData.judgePick) return;
        finaliseTurnResultsInData(roomData);
        return roomData;
    }).finally(() => { isActionBusy = false; });
};

window.nextTurn = function() {
    if (isActionBusy) return;
    isActionBusy = true;

    changeRoom((roomData) => {
        if (!roomData) return;
        const empty = roomData.phase === 'judging' && !Object.keys(roomData.submissions || {}).length;
        if (roomData.phase !== 'round_end' && !empty) return;
        if (roomData.judge !== myName && roomData.host !== myName && isPlayerOnline(roomData, roomData.judge)) return;

        const settings = roomData.settings || { levelLimit: 'C1', rounds: 3, handSize: 7, timerEnabled: false, timerSeconds: 60 };
        const players = roomData.players || {};
        const submissions = roomData.submissions || {};
        const hands = roomData.hands || {};

        Object.keys(players).forEach(p => {
            if (!Array.isArray(hands[p])) hands[p] = [];
            const hand = hands[p];
            const used = submissions[p]?.bases || [];
            // Draw both replacements before returning either played card.
            const spent = used.filter(base => base !== WRITE_IN && hand.includes(base));
            if (!spent.length) return;
            const { drawn, remainingDeck } = drawUniqueCardsFromRoom(
                roomData, spent.length, hand.filter(key => !spent.includes(key)), spent
            );
            drawn.forEach((word, i) => {
                hand[hand.indexOf(spent[i])] = word;
                remainingDeck.push(idsFor(roomData.settings).get(spent[i]));
            });
            roomData.deck = remainingDeck;
        });
        roomData.hands = hands;

        const { nextTurnIdx, nextRound, nextJudge } = getNextOnlineJudgeInfo(roomData);

        if (nextRound > settings.rounds) {
            roomData.phase = 'game_over';
            roomData.submissions = null;
            roomData.exchanged = null;
            roomData.judgePick = null;
            roomData.judgeAward = null;
            roomData.crowdVotes = null;
            roomData.roundResult = null;
            return roomData;
        }

        roomData.phase = 'playing';
        roomData.turnIndex = nextTurnIdx;
        roomData.currentRound = nextRound;
        roomData.judge = nextJudge;
        drawBlackCard(roomData);
        roomData.submissions = null;
        roomData.exchanged = null;
        roomData.judgePick = null;
        roomData.judgeAward = null;
        roomData.crowdVotes = null;
        roomData.roundResult = null;
        roomData.turnId = Date.now();
        roomData.turnDeadline = settings.timerEnabled ? (serverNow() + settings.timerSeconds * 1000) : null;
        return roomData;
    }).finally(() => { isActionBusy = false; });
};

function renderLeaderboard(players) {
    const awards = awardsFor(latestRoomData.settings);
    const list = document.getElementById('finalLeaderboard');
    const score = name => Number(players[name].score) || 0;
    const sorted = Object.keys(players).sort((a, b) => score(b) - score(a));
    list.innerHTML = sorted.map(name => {
        const rank = sorted.findIndex(other => score(other) === score(name)) + 1;
        const counts = Object.entries(awards).flatMap(([key, [label]]) => {
            const n = Number(players[name].awards?.[key]) || 0;
            return n > 0 ? [label + ' × ' + n] : [];
        });
        return `<li class="standing ${rank === 1 ? 'top-score' : ''}">
            <span class="rank">${rank}</span>
            <div><b>${escHtml(name)}</b><small>${counts.join(' · ')}</small></div>
            <strong>${score(name)} pts</strong>
        </li>`;
    }).join('');
    const honours = document.getElementById('honours');
    const results = achievements(players, awards);
    honours.hidden = !results.length;
    honours.innerHTML = '<h3>Judge’s awards</h3>' + results.map(({ key, title, names, best }) =>
        `<div class="honour"><div><b>${title}</b><small>${awards[key][0]} × ${best}</small></div>
        <strong>${names.map(escHtml).join(' &amp; ')}</strong></div>`
    ).join('');
}

window.playAgain = function() {
    changeRoom((roomData) => {
        if (!roomData) return;
        const hostOffline = !isPlayerOnline(roomData, roomData.host);
        if (roomData.phase !== 'game_over' || (roomData.host !== myName && !hostOffline)) return;

        // If original host left, promote first online player
        if (hostOffline) roomData.host = myName;

        Object.keys(roomData.players || {}).forEach(p => {
            roomData.players[p].score = 0;
            roomData.players[p].awards = {};
        });
        roomData.phase = 'lobby';
        roomData.hands = null;
        roomData.deck = null;
        roomData.submissions = null;
        roomData.exchanged = null;
        roomData.judgePick = null;
        roomData.judgeAward = null;
        roomData.crowdVotes = null;
        roomData.roundResult = null;
        roomData.usedBlackCards = null;
        roomData.categoryChoices = null;
        roomData.categoryVotes = null;
        roomData.categoryTieCandidates = null;
        roomData.selectedCategory = null;
        return roomData;
    });
};
