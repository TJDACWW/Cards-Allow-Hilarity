# Cards Allow Hilarity

A multiplayer game for practising C1 Advanced review writing. There are 720 black cards across 12 themes, 2,016 printed words and phrases and a write-in card. Each theme has 30 one-gap prompts and 30 two-gap prompts.

## GitHub Pages and other HTTPS static sites

Use these nine files together in the published directory. There is no build step and the static site runs in the browser.

- `index.html`, `styles.css` and `tailwind.css` provide the interface.
- `app.js`, `cards.js` and `effects.js` handle play, content and effects.
- `rooms.js`, `room-store.js` and `firebase-rooms.mjs` handle multiplayer. Serve the module as JavaScript.

Everyone opens the same HTTPS site. The host chooses **Create New Room** and shares the four-character code. Students enter their names and use **Join Room**. Rooms previously saved in one browser stay local. Create a fresh room after switching to Firebase.

The static site loads the Firebase web SDK from `www.gstatic.com` on first use. It shares the `feelings-against-causes` Realtime Database but only stores games and connection records under `cardsAllowHilarity/rooms/<CODE>`. It never uses the other game's `rooms/<CODE>`. Both games share project quotas. Disconnected rooms become unavailable six hours after the last game update. Expiry does not delete database records.

If Firebase denies access, check whether the existing rules allow this game's clients to read and write an individual room at the new path, including its connection records. Keep any rule changes scoped to that branch. Do not replace project-wide rules or open the database root.

This game assumes a trusted class. It uses names and room codes without accounts. Clients receive the full room state, including hands, and submit game updates. Room codes do not authenticate players. Avoid sensitive information and review access controls before wider use.

## Classroom server on a local network

The optional server runs with Node.js 24 and no package installation. It uses the eight browser files above excluding `firebase-rooms.mjs`, plus `server.mjs`. Its rooms live in one process and are independent of Firebase. Restarting it clears its rooms.

1. Select Node.js 24 (`nvm use` if installed through nvm) and run `node server.mjs --lan` from the project directory.
2. Keep Terminal open. Everyone opens the same **Classroom address** printed there. If there are multiple addresses, choose the one for the Wi-Fi network shared by the class. The address starting with 127.0.0.1 only works on the host computer.
3. Enter a name, choose **Create New Room** and share the four-character code. Students use different names and select **Join Room**. Two players can start. Three or more allow a choice of submissions.
4. To finish, press Control-C in Terminal. Stopping the server clears its rooms.

Use a local network where devices can reach each other. Guest Wi-Fi may block connections between devices. The server runs on port 8765 unless `CAH_PORT` is set.

## Try it on one computer

Run `npm start` or `node server.mjs` for loopback-only play. Open the printed address in two or more fresh tabs. Create a room in one and join it from the others. Opening `index.html` directly or using a plain HTTP static preview uses browser storage only. Tabs can share these rooms if the browser shares storage between them.

## Play a round

- The host sets the vocabulary limit, deck mode, rounds, hand size and optional timer. Each level includes the easier cards. B1 offers 216 printed choices, B2 offers 756 and C1 offers all 2,016. In voting mode, players pick from three topics and the first judge settles ties.
- Everyone except the judge picks from their fan. One of the 2–7 cards is **✎ Write your own**. Tap it to type a phrase of up to 80 characters. Players can swap one card per turn.
- For two gaps, fill the first, then choose a different card for the second. **Change first card** lets you revise before submitting. A partial answer stays on your device.
- The judge awards five points. Other players can vote for someone else's entry. A crowd favourite earns three points, or one each in a tie. Use the question below the winning entry to discuss the writer’s choice.
- The judge passes the role. One round gives each player a turn as judge. **Play Again** resets the scores in the same room.

For a writing follow-up, ask students to reuse a winning sentence structure in their own review. Have them add a detail to justify their opinion and recommend the subject to a specific reader.

## Development

- `cards.js` contains 10 individual prompts per theme and 50 writing patterns with a tailored example for each theme. The 170 discussion questions cover opening hooks, specific evidence, balanced criticism, comparisons and recommendations. In mixed games, the draw favours patterns absent from the last 24 turns and deals all sentences before repeating one.
- Use five underscores per playable gap. In `addFrame`, `{a}` and `{b}` are details supplied by the topic, such as a particular scene and its soundtrack. Only the underscores take player cards.
- `app.js` handles gameplay and the interface. `rooms.js` selects the backend. The classroom server marks its pages with `data-classroom`, which takes priority over HTTPS. Local file and classroom modes work without the Firebase SDK.
- The game uses its own `cah_review_` storage keys. Saved sessions, themes and sound settings stay on the device. A browser refresh can rejoin the room.
- Run `npm test` or `node --test` on Node.js 24 for local checks. The server test uses a temporary loopback port. Tests do not connect to a live Firebase project.
- The compiled stylesheet is included. When adding utility classes, rebuild it with Tailwind CSS 3.4.17 using `tailwindcss --content ./index.html,./app.js,./effects.js --minify -o tailwind.css`.
