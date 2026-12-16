import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { spawn } from 'node:child_process';
import { once } from 'node:events';

test('the classroom server accepts same-host HTTP and HTTPS room requests', async t => {
    const server = spawn(process.execPath, ['server.mjs'], {
        cwd: new URL('../', import.meta.url),
        env: { ...process.env, CAH_PORT: '0' },
        stdio: ['ignore', 'pipe', 'inherit']
    });
    t.after(() => server.kill());
    const [message] = await once(server.stdout, 'data');
    const url = String(message).match(/http:\/\/127\.0\.0\.1:\d+/)[0];
    const page = await fetch(url);
    assert.match(await page.text(), /<html data-classroom /);
    function request(origin, body) {
        return fetch(url + '/rooms/TSTX', {
            method: 'POST',
            headers: { origin, 'content-type': 'application/json' },
            body: JSON.stringify(body)
        });
    }
    assert.equal((await request('https://unrelated.invalid', { action: 'read' })).status, 403);
    const secure = url.replace('http:', 'https:');
    const data = { host: 'Jo', players: { Jo: { online: true } }, phase: 'lobby' };
    const creation = await request(secure, { action: 'commit', version: 0, data });
    assert.equal(creation.status, 200);
    const read = await request(url, { action: 'read' });
    assert.deepEqual((await read.json()).data, data);
});
