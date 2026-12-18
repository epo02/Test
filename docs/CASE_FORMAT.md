# Cold Files case format

Each case is one JavaScript file in `app/cases/cNN.js` plus one asset list in `content/cases/cNN.assets.json`.

Read these two working examples first:

- `app/cases/c01.js`: the short training case (one chapter, no phone). Use it as the template for structure.
- `app/cases/c02.js`: the full case (three chapters, a seized phone, timed messages, a post-closure twist).

The engine is `app/game.js`. Do not edit it; if something you need is missing, say so in your report.

## File shell

```js
window.CASES = window.CASES || [];
window.CASES.push({ id: "c03", order: 3, media: "media/c03/", chapters: 2, ... });
```

## Top-level fields

| Field | Notes |
|---|---|
| `id`, `order` | `"cNN"` and the number NN |
| `media` | `"media/cNN/"`. Every media file name below is relative to it |
| `chapters` | number of main chapters (not counting a twist chapter) |
| `length` | `{en, es}` such as `"25 min"` |
| `title`, `tagline` | `{en, es}`; tagline is one sentence that hooks |
| `cover` | `"cover.jpg"` |
| `intro` | `"opening.mp4"` (the opening video) |
| `advisory` | `{en: [...], es: [...]}` short content warnings |
| `disclaimer` | copy the one in c01 |
| `briefing` | `{en, es}`: Sgt. Okafor's spoken briefing, 60 to 90 words, addresses the player only as "detective" |
| `goodLine` | optional `{en, es}` headline shown on a correct accusation |
| `evidence`, `locations`, `people`, `dispatch`, `deductions`, `accuse`, `debrief` | see below |
| `phone` | optional, see below |
| `twist`, `accuse2`, `debrief2` | optional post-closure twist, see c02 |
| `open: true` | only for an unsolved "open file" case, see below |

Every player-facing text is bilingual `{en, es}`. Character briefs for the AI (`persona`, `story`, `deny`, secret `brief`) are English only.

## evidence

Keyed by id (`ev_...`). Fields: `ch` (chapter where it can first be found), `start: true` (in the file from the start), `kind` (`image`, `doc`, `statement`, `clip`, `device`), `media` (image file, only for `image`), `level` (0 general, 1 mild, 2 graphic: blurred behind a warning; give level 2 an `alt` text description), `name`, `text`, optional `hidden` (revealed by "Look closer"), optional `lab: {secs, result}` (player sends it to the lab and the result arrives after `secs`).

`doc` text is shown as typed paper: use `\n` line breaks and real document layout (headers, fields).

Do not use `audio` or `video` evidence kinds.

## locations

`{id, ch, img?, hideImg?, level?, name, note?, lockedNote?, needsLab?, actions: [{label, gives?: [ids], needs?: [ids], note?, meet?: personId}]}`

- An action with `needs` is disabled until those items are found. A location with `needsLab: evId` stays locked until that lab result is back.
- `hideImg: true` hides the location image when it would give away the find.
- `meet` reveals a person marked `hidden: true`.

## people

Keyed by id. `{ch, hidden?, img, loops: {calm, nervous?}, voice, name, age, role, persona, story, deny, composure, secrets: [...], quick: [...]}`

- `img` is `"<id>.jpg"`. `loops` are short silent interview videos: `"<id>_calm.mp4"`, and `"<id>_nervous.mp4"` for people who get rattled. Only the main suspect(s) get a nervous loop; witnesses get a calm loop or none.
- `voice`: one of `buttery`, `airy`, `glassy`, `rounded`.
- `composure`: starting value 60 to 100.
- `secrets`: `{id, on: [evidence ids], count?, needs?: [secret ids], gives?: [evidence ids], brief, line: {en, es}}`. Presenting any item in `on` (or `count` of them) unlocks the secret: the character's acted line `line` plays and the AI is told `brief`. Chain secrets with `needs`.
- `quick`: 2 to 4 suggested questions `{q: {en, es}, a: {en, es}}`, answered in character from the story.

Every case needs at least one innocent suspect with a solid alibi the player can confirm.

## dispatch (messages that arrive on the detective's phone)

`{id, when, delay, from, text, gives?: [ids], twist?: true}` where `when` is one of `{started: true}`, `{ch: N}`, `{found: evId}`, `{labDone: evId}`, `{recovered: true}`, `{secret: secretId}`, `{solved: deductionId}`, `{closed: true}` (only for a twist). `delay` is seconds after the condition. `from` is a string or `{en, es}`. 3 to 5 per case; at least one should deliver evidence with `gives`.

## deductions (the case board)

`{id (unique integer), ch, q, concl, needs: [ids], hints: [nudge, direction, reveal]}`. The player proves a question by attaching exactly the `needs` items (one extra item is tolerated). Each chapter needs at least one deduction. The next chapter opens when every deduction of the current chapter is proven. 2 or 3 items per deduction. The third hint names the exact items to attach.

## phone (optional)

Requires one evidence item of `kind: "device"`. Fields: `owner`, `code` (4 digits, with a clue findable in the case), `warrantNeeds` (2), `warrantFrom` (ids that justify a warrant), `warrantBody` `{en, es}`, and any of: `threads` (messages; one thread may be `{name, deleted: true, recoverSecs, clip}`), `calls` `{rows, note, clip, clipLabel}`, `photos` `[{clip}]` (clip must be an `image` evidence), `browser` (search lines), `activity` `{clip}`. Do not use `voicemail`. Only the apps you define are shown.

## accuse

`{labels?: {who, weapon, entry}, suspects: [{id, name}], guilty: [ids], motives: [{id, ok?, label}], weapon: evId, entry: [evIds]}`. `weapon` and `entry` are evidence items the player picks from their evidence; use `labels` to rename the two questions to fit the case (for example "How she died" and "Where she was hidden"). Include decoy suspects and decoy motives.

### Open file (unsolved) cases

`open: true` on the case and on `accuse`. Suspects and motives get `pts` instead of `ok` (best theory around 40 + 30), `weaponOk: [evIds]` and `entry: [evIds]` give 15 each. No accusation is ever rejected; the debrief explains what investigators still do not know.

## debrief

`{happened, real, fact}`, each `{en, es}`. `real` describes the real case that inspired it: year, city or region, what happened, how it was solved, outcome. Never name the real victims, suspects or investigators. Only state facts you are confident of and that are widely documented; hedge anything uncertain. `fact` lists what came from the real case and what was invented.

## Rules for every case

- "Inspired by real events": present-day setting, fictional town, every name changed, nobody shown is real.
- Real source cases must be at least 50 years old, with the culprit convicted (except the open file).
- No minors as victims. No sexual violence. Violence is described, never lingered on; remains are described in restrained clinical terms.
- The detective is never seen and never gendered. People call the player "detective".
- Spanish is natural, neutral Latin American Spanish.

## Asset list: `content/cases/cNN.assets.json`

```json
{
  "case": "c03",
  "images": [ { "file": "cover.jpg", "prompt": "..." } ],
  "videos": [
    { "file": "opening.mp4", "duration": 8, "prompt": "..." },
    { "file": "alfie_calm.mp4", "duration": 4, "ref": "alfie.jpg", "prompt": "..." }
  ]
}
```

List every media file the case references. Budget per case: at most 10 images and at most 4 videos (one 8 second opening, the rest 4 second interview loops).

Prompt style, matching the existing cases:

- Photorealistic documentary or forensic photography, on-camera flash for evidence, muted cold colours, 16:9, no readable text, no logos.
- Portraits: "Photorealistic still from a police interview room camera, seen from the interviewer's seat across a plain metal table", then age, build, hair, clothes, expression. Witnesses met elsewhere can be photographed at their door or workplace, from the visitor's eye level.
- Opening video: first person point of view of the detective arriving at the scene. No part of the detective is ever visible (no hands, body, shadow or reflection). Include natural sound, no speech, no music, no on-screen text.
- Interview loops: `ref` is the person's portrait. Describe only behaviour: static camera from the interviewer's seat, the person does not speak, mouth closed, calm or nervous body language, "maintain exact appearance from the reference image".
- Never show a body, blood pools, wounds or gore. A covered shape or evidence markers is the limit.
