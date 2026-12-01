# Cold Files MVP (web build)

Playable pilot case "The Quiet House". Plain HTML, CSS and JavaScript, no build step.

- `index.html`: styles and page shell (written as an Artifact page fragment)
- `data.js`: all case content in English and Spanish
- `game.js`: game engine (evidence, AI interviews, seized phone, case board, hints, co-op, accusation)
- `media/`: generated images, video and audio

Run locally: `python3 -m http.server 8765` inside `app/`, then open `http://localhost:8765/index.html`.

Live AI interviews, voice input, spoken replies and co-op use the Claude Artifact runtime
(`sample`, `dictation`, `tts`, `room`). Outside that runtime the game falls back to scripted
questions and single player.
