# Cards Allow Hilarity

[Play Cards Allow Hilarity](https://tjdacww.github.io/Cards-Allow-Hilarity/)

A multiplayer classroom game with two writing modes. Choose **Game to host** before creating a room, or change **Game** in Room Settings before starting. Guests join with the code and get the host’s selection automatically.

- **Reviews · B2 / C1** includes 720 prompts across 12 themes and 320 printed cards with two wordings each. Each theme has 30 one-gap and 30 two-gap prompts.
- **Christmas round robin · C1+** is the annual family newsletter sent to friends and relatives. It has 80 one- and two-gap prompts and 160 separate white cards. Mix all four sections by default or vote on one of three. Each white card has three readings. The same hand can describe what happened, name a person or thing, or describe an action. The seasonal vocabulary level is fixed.

For example, “Our youngest came home with a certificate for **disturbing the peace during Silent Night**. We understand it’s the first time the school has felt the need to issue one.”

**Upgrading from an earlier version?** Refresh the page on every device and create a fresh room. Earlier clients don’t know about the new deck. The Firebase path and record format are unchanged.

## GitHub Pages and other HTTPS static sites

Use these ten files together in the published directory. There is no build step and the static site runs in the browser.

- `index.html`, `styles.css` and `tailwind.css` provide the interface.
- `app.js`, `cards.js`, `christmas.js` and `effects.js` handle play, content and effects.
- `rooms.js`, `room-store.js` and `firebase-rooms.mjs` handle multiplayer. Serve the module as JavaScript.

Everyone opens the same HTTPS site. The host chooses **Create New Room** and shares the four-character code. Students enter their names and use **Join Room**. Rooms previously saved in one browser stay local. Create a fresh room after switching to Firebase.

The static site loads the Firebase web SDK from `www.gstatic.com` on first use. It shares the `feelings-against-causes` Realtime Database but only stores games and connection records under `cardsAllowHilarity/rooms/<CODE>`. It never uses the other game's `rooms/<CODE>`. Both games share project quotas. Disconnected rooms become unavailable six hours after the last game update. Expiry does not delete database records.

If Firebase denies access, check whether the existing rules allow this game's clients to read and write an individual room at the new path, including its connection records. Keep any rule changes scoped to that branch. Do not replace project-wide rules or open the database root.

This game assumes a trusted class. It uses names and room codes without accounts. Clients receive the full room state, including hands, and submit game updates. Room codes do not authenticate players. Avoid sensitive information and review access controls before wider use.

## Classroom server on a local network

The optional server runs with Node.js 24 and no package installation. It uses the nine browser files above excluding `firebase-rooms.mjs`, plus `server.mjs`. Its rooms live in one process and are independent of Firebase. Restarting it clears its rooms.

1. Select Node.js 24 (`nvm use` if installed through nvm) and run `node server.mjs --lan` from the project directory.
2. Keep Terminal open. Everyone opens the same **Classroom address** printed there. If there are multiple addresses, choose the one for the Wi-Fi network shared by the class. The address starting with 127.0.0.1 only works on the host computer.
3. Enter a name, choose **Create New Room** and share the four-character code. Students use different names and select **Join Room**. Two players can start. Three or more allow a choice of submissions.
4. To finish, press Control-C in Terminal. Stopping the server clears its rooms.

Use a local network where devices can reach each other. Guest Wi-Fi may block connections between devices. The server runs on port 8765 unless `CAH_PORT` is set.

## Try it on one computer

Run `npm start` or `node server.mjs` for loopback-only play. Open the printed address in two or more fresh tabs. Create a room in one and join it from the others. Opening `index.html` directly or using a plain HTTP static preview uses browser storage only. Tabs can share these rooms if the browser shares storage between them.

## Play a round

1. Set the rounds, hand size and optional timer. In Reviews, B2 gives 160 printed cards. C1 adds 160 more. The level setting controls answer vocabulary. Both levels share the review prompts. The host can mix all 12 themes or offer a vote on three. The first judge settles a tie.
2. Everyone except the judge picks a card. You can use the words as dealt, edit them or write your own phrase of up to 80 characters. Restore returns an edit to the printed wording. You can swap two printed cards per turn. The write-in stays available.
3. For two gaps, fill the first and then choose a different card. Change first card lets you revise before submission. If both gaps take the same form you can reverse them to try the other punchline. The preview and drafts stay on your device until you submit. A reload loses unsubmitted edits.
4. The judge and other players read the completed entries. The judge picks a winner, can add one optional recognition and confirms. The choice earns five points. The other players can vote for someone else’s entry. A crowd favourite earns three points, or one each in a tie. Only players with two or more other entries to choose from get a ballot. If there are two entries and no independent voters, each writer gets the usual tie point automatically. A sole entry is eligible for the judge’s points only.
5. The judge passes the role. Everyone judges once per round. Open **Discuss the review** or **Discuss the letter** for an optional writing question. A timer only limits the writing stage.
6. The leaderboard ranks players by score. The highest non-zero count in each award category earns a title, shared in a tie. Both games offer wit, humour and originality. Reviews adds eloquence, savage criticism and subtlety. Christmas adds understatement, humblebrag and Christmas spirit. Awards never change points. **Play Again** resets both points and recognitions in the same room.

### How the hand works

Each player has five to seven cards including a permanent write-in. In Reviews, a printed card is one idea with two readings. For example, “a rare moment of honesty” can become “refreshingly honest”. The wording follows the grammar of the gap. A change of topic never triggers a new deal. Only swapped or submitted cards are replaced, even if you edited the wording.

The dealer keeps praise, criticism and an open interpretation available. Six- and seven-card hands also guarantee an unexpected detail. Other slots use weighted draws with a maximum of two cards of one tone. The categories describe the intended use of the printed phrase. Players can use it ironically or change its meaning. No algorithm can guarantee that every pair of phrases will sound natural or funny.

The room keeps two spare cards per tone for replacements. With seven cards per hand the initial deal supports 25 players at B2 or in the Christmas edition and 52 in C1 Reviews. Use smaller hands for a larger group. Offline players keep their hands. A late join needs enough cards left in the relevant categories.

For a Christmas follow-up, read the winning entry aloud with a perfectly straight face. Write the next two sentences, making the family sound as respectable as possible.

For a review-writing follow-up, ask students to reuse a winning sentence structure in their own review. Have them add a detail to justify their opinion and recommend the subject to a specific reader.

## Development

- `christmas.js` stores newsletter lines and their discussion questions separated by a vertical bar. Each row of answers contains three wordings in the order `idea|thing|doing`. Mark the gaps with `[idea]`, `[thing]` or `[doing]` to select the wording. Its four equally sized tone groups use their own pool of card IDs.
- `cards.js` contains 10 individual prompts per theme and 50 writing patterns with a tailored example for each theme. The 170 discussion questions cover opening hooks, specific evidence, balanced criticism, comparisons and recommendations. In mixed games, the draw favours patterns absent from the last 24 turns and deals all sentences before repeating one.
- For Reviews, write one or two gaps using `[idea]` for a noun phrase or `[view]` for a description. In `addFrame`, `{a}` and `{b}` are details supplied by the topic. In `addPairs` each line is `idea|view`. Keep the two wordings distinct and under the 80-character limit. The idea is the stable identity used in a hand. Keep B2 entries first so that cumulative deck indices remain stable.
- `app.js` handles gameplay and the interface. `rooms.js` selects the backend. The classroom server marks its pages with `data-classroom`, which takes priority over HTTPS. Local file and classroom modes work without the Firebase SDK.
- The game uses its own `cah_review_` storage keys. Saved sessions, themes and sound settings stay on the device. A browser refresh can rejoin the room.
- Run `npm test` or `node --test` on Node.js 24 for local checks. The multiplayer test starts a temporary classroom server and runs three and four clients with lightweight stand-ins for the DOM. Firebase tests use a simulated SDK. The tests do not contact the live database or measure visual layout.
- The compiled stylesheet is included. When adding utility classes, rebuild it with Tailwind CSS 3.4.17 using `tailwindcss --content ./index.html,./app.js,./effects.js --minify -o tailwind.css`.
