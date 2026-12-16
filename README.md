# Cards Allow Hilarity

A multiplayer game for practising C1 Advanced review writing. There are 720 black cards across 12 themes, 2,016 printed words and phrases and a write-in card. Each theme has 30 one-gap prompts and 30 two-gap prompts.

## Files for hosting

The Node server needs nine files in the same folder. There is no build or package installation step.

- `server.mjs` runs the room service and serves the eight browser files below.
- `index.html`, `styles.css` and `tailwind.css` provide the interface.
- `app.js`, `cards.js` and `effects.js` handle play, content and effects.
- `rooms.js` and `room-store.js` handle room updates, presence and expiry.

The server only serves the browser files and room endpoint. Keep `README.md`, `tests/` and Git files out of the web root. Static hosting alone cannot synchronise different devices. Rooms live in one server process, so restarting it clears the games.

This version is for a trusted class. Players use names and room codes without accounts. Browsers receive the full room state, including hands, and send game updates. Public internet hosting would require a separate review of access and move validation.

## Play on separate devices

1. Run `node server.mjs --lan` from the project directory with Node.js 20 or newer.
2. Keep Terminal open. Everyone opens the same **Classroom address** printed there. If there are multiple addresses, choose the one for the Wi-Fi network shared by the class. The address starting with 127.0.0.1 only works on the host computer.
3. Enter a name, choose **Create New Room** and share the four-character code. Students use different names and select **Join Room**. Two players can start. Three or more allow a choice of submissions.
4. To finish, press Control-C in Terminal. Stopping the server clears its rooms.

Use a local network where devices can reach each other. Guest Wi-Fi may block connections between devices. The server runs on port 8765 unless `CAH_PORT` is set.

## Try it on one computer

Run `node server.mjs` for loopback-only play. Open the printed address in two or more fresh tabs. Create a room in one and join it from the others. Opening `index.html` directly also supports same-browser play where the browser shares local file storage between tabs.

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
- `app.js` handles gameplay and the interface. `rooms.js` synchronises changes. `room-store.js` handles room versions, presence and expiry. `server.mjs` serves only game assets and keeps classroom rooms in memory. Inactive rooms expire after six hours. File mode uses browser storage.
- The game uses its own `cah_review_` storage keys. Saved sessions, themes and sound settings stay on the device. A browser refresh can rejoin the room. There are no hosted database credentials or external runtime dependencies.
- Run `node --test tests/game.test.mjs` for local checks.
- The compiled stylesheet is included. When adding utility classes, rebuild it with Tailwind CSS 3.4.17 using `tailwindcss --content ./index.html,./app.js,./effects.js --minify -o tailwind.css`.
