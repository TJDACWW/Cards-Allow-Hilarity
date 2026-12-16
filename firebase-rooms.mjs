// Only loaded on HTTPS static hosts. Use a named app and a separate database
// branch so even identical four-character codes cannot overlap the other game.
export async function connectFirebase(client, lifetime) {
    const [{ initializeApp }, sdk] = await Promise.all([
        import('https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js'),
        import('https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js')
    ]);
    const app = initializeApp({
        projectId: 'feelings-against-causes',
        databaseURL: 'https://feelings-against-causes-default-rtdb.europe-west1.firebasedatabase.app'
    }, 'cards-allow-hilarity');
    return firebaseRooms(sdk, sdk.getDatabase(app), client, lifetime);
}

export function firebaseRooms(sdk, database, client, lifetime) {
    let offset = 0;
    sdk.onValue(sdk.ref(database, '.info/serverTimeOffset'), snapshot => {
        offset = snapshot.val() || 0;
    });
    const now = () => Date.now() + offset;

    function roomRef(code) {
        if (!/^[A-Z2-9]{4}$/.test(code)) throw Error('Invalid room code');
        return sdk.ref(database, 'cardsAllowHilarity/rooms/' + code);
    }

    function unpack(record) {
        if (!record?.state) return null;
        const online = new Set(Object.values(record.connections || {}));
        if (!online.size && now() - record.updatedAt > lifetime) return null;
        // JSON preserves empty arrays, null turn fields and numeric player names.
        const data = JSON.parse(record.state);
        for (const [name, player] of Object.entries(data.players)) player.online = online.has(name);
        return data;
    }

    async function read(code) {
        return unpack((await sdk.get(roomRef(code))).val());
    }

    async function transact(code, change) {
        const room = roomRef(code);
        // Keep the initial snapshot cached while starting the transaction.
        // Otherwise a joining player can see a cold cache as a missing room.
        let stop;
        let timer;
        try {
            await new Promise((resolve, reject) => {
                timer = setTimeout(() => reject(Error('Room connection timed out')), 12000);
                stop = sdk.onValue(room, resolve, reject);
            });
            const result = await sdk.runTransaction(room, record => {
                const current = unpack(record);
                const updated = change(current);
                if (!updated) return;
                return {
                    state: JSON.stringify(updated),
                    connections: current ? record.connections || {} : {},
                    updatedAt: sdk.serverTimestamp()
                };
            }, { applyLocally: false });
            return { committed: result.committed, data: unpack(result.snapshot.val()) };
        } finally {
            clearTimeout(timer);
            stop?.();
        }
    }

    function watch(code, player, render, onError) {
        const room = roomRef(code);
        // A refreshed tab gets a new connection. A delayed disconnect from
        // the previous tab must only remove that tab's own presence.
        const connection = sdk.child(room, 'connections/' + client);
        let active = true;
        const stopRoom = sdk.onValue(room, snapshot => {
            const data = unpack(snapshot.val());
            queueMicrotask(() => { if (active) render(data); });
        }, onError);
        const stopPresence = sdk.onValue(sdk.ref(database, '.info/connected'), async snapshot => {
            if (!snapshot.val()) return;
            try {
                await sdk.onDisconnect(connection).remove();
                if (active) await sdk.set(connection, player);
            } catch (error) {
                if (active) onError(error);
            }
        });
        return () => {
            active = false;
            stopRoom();
            stopPresence();
            sdk.remove(connection).catch(onError);
        };
    }

    return { read, transact, watch, now };
}
