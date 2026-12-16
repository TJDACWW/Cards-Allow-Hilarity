// The same versioned room store runs in the classroom server or a local browser.
const ROOM_LIFETIME = 6 * 60 * 60 * 1000;
const PRESENCE_TIMEOUT = 25000;

function roomRequest(room, request, now = Date.now()) {
    const { action, version, player, client } = request;
    if (room.data && now - room.touched > ROOM_LIFETIME) {
        room.data = null;
        room.presence = {};
        room.version++;
    }
    const before = room.version;
    if (action === 'commit') {
        if (version !== before) return { conflict: true, now };
        const data = request.data;
        if (!data || !data.players || !Object.hasOwn(data.players, data.host)) throw Error('Invalid room');
        room.presence ||= {};
        for (const name of Object.keys(data.players)) {
            if (!Object.hasOwn(room.presence, name)) room.presence[name] = { last: now };
        }
        room.data = data;
        room.version++;
    }
    if (room.data) {
        const members = room.data.players;
        if (player && Object.hasOwn(members, player)) {
            const member = members[player];
            if (action === 'watch') {
                room.presence[player] = { last: now, client };
                if (!member.online) {
                    member.online = true;
                    room.version++;
                }
            } else if (action === 'disconnect' && room.presence[player]?.client === client && member.online) {
                member.online = false;
                room.version++;
            }
        }
        for (const [name, member] of Object.entries(members)) {
            if (member.online && now - room.presence[name].last > PRESENCE_TIMEOUT) {
                member.online = false;
                room.version++;
            }
        }
        if (action === 'watch' || room.version !== before) room.touched = now;
    }
    const result = { version: room.version, now };
    if (action !== 'watch' || version !== room.version) result.data = room.data || null;
    return result;
}

if (typeof module !== 'undefined') module.exports = { roomRequest, ROOM_LIFETIME };
