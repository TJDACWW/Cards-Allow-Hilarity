import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { firebaseRooms } from '../firebase-rooms.mjs';

// Model only the Firebase calls used for transactions. Reject any attempt to
// reach the database root, the other game's rooms or a different room code.
function fixture() {
    const room = 'cardsAllowHilarity/rooms/ABCD';
    const database = new Map([['rooms/ABCD', 'other game']]);
    const snapshot = path => ({ val: () => structuredClone(database.get(path) ?? null) });
    const listeners = new Set();
    const sdk = {
        ref(db, path) {
            assert.equal(db, database);
            assert.ok(path === room || path === '.info/serverTimeOffset', path);
            return path;
        },
        get: snapshot,
        onValue(path, callback) {
            listeners.add(path);
            callback(snapshot(path));
            return () => listeners.delete(path);
        },
        serverTimestamp: Date.now,
        async runTransaction(path, update, options) {
            assert.ok(listeners.has(path));
            assert.equal(options.applyLocally, false);
            const value = update(snapshot(path).val());
            if (value) database.set(path, value);
            return { committed: !!value, snapshot: snapshot(path) };
        }
    };
    const open = client => firebaseRooms(sdk, database, client, 60000);
    return { open, database, room, sdk };
}

test('hosted create and join isolate game codes, preserve hands and reject duplicate creation', async () => {
    const { open, database, room } = fixture();
    const host = open('host');
    const guest = open('guest');
    const create = existing => existing ? undefined : {
        players: { Jo: {} }, host: 'Jo', deck: [], turnId: null, hands: { Jo: ['✎ Write your own'] }
    };
    assert.ok((await host.transact('ABCD', create)).committed);
    assert.equal((await guest.transact('ABCD', create)).committed, false);
    database.get(room).connections = { host: 'Jo' };
    const join = await guest.transact('ABCD', data => {
        data.players['1'] = {};
        return data;
    });
    assert.ok(join.committed);
    const data = await host.read('ABCD');
    assert.equal(data.players.Jo.online, true);
    assert.ok(Object.hasOwn(data.players, '1'));
    assert.deepEqual(data.deck, []);
    assert.deepEqual(data.hands.Jo, ['✎ Write your own']);
    assert.equal(data.turnId, null);
    assert.equal(database.get('rooms/ABCD'), 'other game');
    await assert.rejects(guest.read('../rooms/ABCD'), /Invalid room code/);
});

test('hosted rooms expire only after disconnection and surface denied access', async () => {
    const { open, database, room, sdk } = fixture();
    const api = open('host');
    const record = {
        state: JSON.stringify({ players: { Jo: {} } }),
        updatedAt: Date.now() - 61000,
        connections: { old: 'Jo', refreshed: 'Jo' }
    };
    database.set(room, record);
    delete record.connections.old;
    assert.equal((await api.read('ABCD')).players.Jo.online, true);
    delete record.connections.refreshed;
    assert.equal(await api.read('ABCD'), null);
    sdk.onValue = (path, callback, reject) => {
        reject(Error('PERMISSION_DENIED'));
        return () => {};
    };
    await assert.rejects(api.transact('ABCD', () => assert.fail()), /PERMISSION_DENIED/);
});
