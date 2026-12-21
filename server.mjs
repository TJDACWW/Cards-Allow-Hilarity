import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { networkInterfaces } from 'node:os';
import { roomRequest, ROOM_LIFETIME } from './room-store.js';

// Serve just the app. Repository files and other workspace contents stay private.
const assets = new Map();
for (const name of ['index.html', 'styles.css', 'tailwind.css', 'cards.js', 'christmas.js', 'effects.js', 'room-store.js', 'rooms.js', 'app.js']) {
    let source = readFileSync(new URL(name, import.meta.url), 'utf8');
    if (name === 'index.html') source = source.replace('<html ', '<html data-classroom ');
    const type = name.endsWith('.html') ? 'text/html' : name.endsWith('.css') ? 'text/css' : 'text/javascript';
    assets.set('/' + name, { type, source });
}
const rooms = new Map();
setInterval(() => {
    for (const [code, room] of rooms) {
        if (Date.now() - room.touched > ROOM_LIFETIME) rooms.delete(code);
    }
}, 60000).unref();

const server = createServer(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
    const path = req.url.split('?')[0];
    const asset = assets.get(path === '/' ? '/index.html' : path);
    if (asset && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': asset.type + '; charset=utf-8' });
        return res.end(asset.source);
    }
    if (path === '/favicon.ico') return res.writeHead(204).end();
    const match = /^\/rooms\/([A-Z2-9]{4})$/.exec(path);
    if (!match || req.method !== 'POST') return res.writeHead(404).end();
    const { origin, host } = req.headers;
    if (req.headers['content-type'] !== 'application/json' ||
        (origin && origin !== 'http://' + host && origin !== 'https://' + host)) {
        return res.writeHead(403).end();
    }
    try {
        let body = '';
        req.setEncoding('utf8');
        for await (const chunk of req) {
            body += chunk;
            if (body.length > 256000) return res.writeHead(413).end();
        }
        const code = match[1];
        const room = rooms.get(code) || { version: 0 };
        const result = roomRequest(room, JSON.parse(body));
        if (room.data) rooms.set(code, room);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(result));
    } catch {
        res.writeHead(400).end();
    }
});

const lan = process.argv.includes('--lan');
const port = Number(process.env.CAH_PORT || 8765);
server.listen(port, lan ? '0.0.0.0' : '127.0.0.1', () => {
    const actual = server.address().port;
    console.log('Open http://127.0.0.1:' + actual + '/ on this computer.');
    if (lan) {
        for (const ip of Object.values(networkInterfaces()).flat()) {
            if (ip.family === 'IPv4' && !ip.internal) console.log('Classroom address  http://' + ip.address + ':' + actual + '/');
        }
    }
    console.log('Keep this window open during play. Press Control-C to close all rooms.');
});
