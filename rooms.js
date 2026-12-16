// The classroom server marks its own pages. Secure static hosts (including
// GitHub Pages) share Firebase rooms. Opening the file never contacts Firebase.
const Rooms = (() => {
    const network = document.documentElement.hasAttribute('data-classroom');
    const client = crypto.getRandomValues(new Uint32Array(4)).join('-');
    if (!network && location.protocol === 'https:') {
        let loading;
        let service;
        async function connect() {
            loading ??= import('./firebase-rooms.mjs')
                .then(module => module.connectFirebase(client, ROOM_LIFETIME))
                .catch(error => {
                    loading = null;
                    throw error;
                });
            service = await loading;
            return service;
        }
        return {
            async read(code) { return (await connect()).read(code); },
            async transact(code, change) { return (await connect()).transact(code, change); },
            // enterGame always follows a successful read or transaction.
            watch(code, player, render, onError) { return service.watch(code, player, render, onError); },
            now: () => service?.now() ?? Date.now()
        };
    }

    const prefix = 'cah_review_v2_room_';
    let nowOffset = 0;
    let active = null;

    async function request(code, message) {
        if (!/^[A-Z2-9]{4}$/.test(code)) throw Error('Invalid room code');
        if (network) {
            const start = Date.now();
            const response = await fetch('/rooms/' + code, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(message),
                signal: AbortSignal.timeout(6000),
                keepalive: message.action === 'disconnect'
            });
            if (!response.ok) throw Error('Room service unavailable');
            const result = await response.json();
            nowOffset = result.now - Math.round((start + Date.now()) / 2);
            return result;
        }

        const key = prefix + code;
        // Serialise read/modify/write across tabs that opened the same file.
        const apply = () => {
            const room = JSON.parse(localStorage.getItem(key)) || { version: 0 };
            const old = room.version;
            const result = roomRequest(room, message);
            if (room.data && (room.version !== old || message.action === 'watch')) {
                localStorage.setItem(key, JSON.stringify(room));
            }
            return result;
        };
        return navigator.locks ? navigator.locks.request(key, apply) : apply();
    }

    async function read(code) {
        return (await request(code, { action: 'read' })).data;
    }

    async function transact(code, change) {
        for (let attempt = 0; attempt < 30; attempt++) {
            const { data, version } = await request(code, { action: 'read' });
            const updated = change(data);
            if (!updated) return { committed: false };
            const result = await request(code, { action: 'commit', version, data: updated });
            if (!result.conflict) {
                if (active?.code === code) active.apply(result);
                return { committed: true, data: result.data };
            }
            await new Promise(resolve => setTimeout(resolve, 10 + Math.random() * 65));
        }
        throw Error('Room busy. Please try again.');
    }

    function watch(code, player, render) {
        let version = -1;
        let timer;
        const subscription = {
            code,
            apply(result) {
                if (active !== subscription || (result.version <= version && result.data !== null)) return;
                version = result.version;
                render(result.data);
            }
        };
        active = subscription;
        const poll = async () => {
            let result;
            try {
                result = await request(code, { action: 'watch', player, client, version });
            } catch {
                // A temporary connection loss should not discard a player’s hand.
            }
            if (active !== subscription) return;
            timer = setTimeout(poll, result ? 550 : 2000);
            if (result) subscription.apply(result);
        };
        function disconnect() {
            clearTimeout(timer);
            request(code, { action: 'disconnect', player, client }).catch(() => {});
        }
        function resume(event) {
            if (event.persisted) poll();
        }
        window.addEventListener('pagehide', disconnect);
        window.addEventListener('pageshow', resume);
        poll();
        return () => {
            active = null;
            clearTimeout(timer);
            window.removeEventListener('pagehide', disconnect);
            window.removeEventListener('pageshow', resume);
        };
    }

    return { read, transact, watch, now: () => Date.now() + nowOffset };
})();
