# Cold Files: Game Plan

Working title: **Cold Files**.
A mobile detective game where the player works real solved crimes and real unsolved cases as an investigator: reading files, examining evidence, interviewing witnesses and suspects, building a theory and defending it.

Platforms: Android first, then iOS. Business model: subscription with a free entry case.

---

## 1. Product pillars

1. **You are the detective, not the audience.** Nothing is narrated to the player that they did not find. The story advances only through actions: opening a file, asking a question, linking two pieces of evidence.
2. **Grounded in the record.** Every case starts from documented facts. Anything invented to fill a gap is tracked internally and disclosed to the player.
3. **Play it with someone.** Any case can be shared with a partner who joins the same investigation.
4. **One more lead.** Each session ends with a new open thread, so there is always a reason to come back.
5. **Respect for the people involved.** These are real victims. The tone is investigative, never sensational.

---

## 2. Two kinds of cases (the key design decision)

A real unsolved case has no answer to check the player against, so the two case types need different win conditions.

| | **Closed Files** (solved cases) | **Open Files** (unsolved cases) |
|---|---|---|
| Goal | Reach the documented solution | Build the strongest theory |
| Ending | Accusation is checked against the court record, followed by a "what really happened" debrief | No verdict. The theory is scored on evidence coverage, contradictions left unresolved, and logic |
| Scoring | Accuracy, time, hints used, wrong accusations | Theory strength score, plus comparison with what other players concluded |
| Role in the game | Core levels, teach the mechanics | Endgame and community content, high replay value |
| Legal risk | Low (facts are in the public record) | High (see section 9), so suspects are composites or anonymized |

Open Files never tell the player "person X did it". They end with: here is how well your theory holds up, here is what investigators still do not know, and here is the official tip line if the case is still active.

---

## 3. Core gameplay loop

```
Briefing -> Collect -> Examine -> Interview -> Connect -> Theorize -> Accuse/Submit -> Debrief
    ^                                                                                  |
    +------------------------- next case / next chapter -------------------------------+
```

### Screens and mechanics

- **Case desk.** The home of each case: file folder, evidence locker, contact list, map, timeline, case board.
- **Evidence locker.** Photos, documents, autopsy summaries, phone records, receipts, audio tapes, CCTV clips. Each item can be zoomed, annotated and tagged. Some items hide details that only appear on close inspection (a timestamp, a reflection, a second handwriting).
- **Interviews and interrogations.** The central mechanic, driven by live AI (full design in section 8.5).
  - **Speak or type any question** and the character answers in their own voice, in character. A text chat mode is always available for players who prefer not to talk.
  - Suggested question chips remain on screen as an optional shortcut, and grow as evidence is found.
  - **Present evidence** to catch a contradiction. A successful confrontation unlocks new testimony.
  - Subjects have a **composure meter**. Push too hard without proof and they stop talking or ask for a lawyer (on higher difficulties this is permanent for that chapter).
  - Statements are saved automatically as transcript lines that can be pinned to the board.
- **Seized devices: phone access.** See section 3A. The victim's or a suspect's phone is a fully explorable device and one of the richest evidence sources in each case.
- **Case board.** Cork board with pins and string. The player links people, places, items and statements. Valid links unlock deductions; this is how the game checks understanding without multiple choice.
- **Timeline builder.** Drag events into order. Conflicts between two testimonies light up, pointing to who is lying.
- **Lab and records requests.** Send an item for fingerprints, DNA, ballistics, phone tower data. Results arrive after a real time delay (minutes to hours), which creates a natural reason to return.
- **Field visits.** Scene exploration through panoramic stills or short video walkthroughs with tappable hotspots.
- **The accusation.** Name the suspect, motive, means and opportunity, and attach supporting evidence to each. Weak support gets the case rejected by the prosecutor character, with feedback.
- **Debrief.** A short documentary style ending: what happened in reality, what the player got right, and which parts of the game were reconstructed.

---

## 3A. Phone access and other digital evidence

Most modern investigations are solved on a phone, so each case from Tier 2 up includes at least one seized device that the player operates like a real handset.

**Getting in**

- **Warrant first.** The player must show probable cause to a judge character by attaching evidence to the request. Weak request, no warrant. This makes the phone a reward for good work instead of a free handout.
- **Unlocking.** The phone is locked. The code comes from the case itself: a birthday in a file, a date on a photo frame, a smudge pattern on the screen, a pet's name mentioned in an interview. On easier difficulties the lab can crack it after a real time delay.

**What is inside**

| App | What the player finds |
|---|---|
| Messages and chat apps | Full threads with contacts, group chats, deleted gaps, unsent drafts |
| Calls and voicemail | Call log with durations, and voicemails the player listens to (voiced with ElevenLabs) |
| Photos and videos | Gallery with date, time and location data on each item; screenshots; a hidden album |
| Maps and location history | Where the phone was, hour by hour, to check against alibis |
| Email, notes, calendar | Appointments, passwords written down, half finished letters |
| Browser | Search history and open tabs |
| Banking and payments | Transfers, withdrawals, ride and delivery receipts |
| Social media | Posts, private messages, who blocked whom |
| Health and smart home | Step counts, door lock logs, alarm events with timestamps |

**How it plays**

- Any message, photo or log entry can be **clipped as evidence** and sent to the case board or presented in an AI interview ("You told me you were home. Your phone was at the marina at 11:42 pm.").
- **Deleted data.** Missing messages show as gaps. Sending the phone to the forensic lab recovers them after a delay.
- **Cross checking.** Location history and timestamps drop directly into the timeline builder, where they collide with witness statements.
- **Live moments.** While the player holds the phone, a new message or call can arrive from someone who does not know the owner is dead or in custody. The player decides whether to answer, and the reply is an AI conversation.
- **More devices in later tiers:** laptops, car GPS units, doorbell cameras, smartwatches, a burner phone with almost nothing on it.
- **Co-op:** only one partner can hold a device at a time, so one reads the messages while the other works the bank records.

**The detective's own phone.** The game's main menu is also styled as the player's work phone: calls from the mentor, texts from witnesses and the lab, the case list, and settings.

**Privacy line.** All of this is simulated game content. The app never reads the player's real messages, contacts, photos or location. The only real permissions it asks for are the microphone (voice interviews) and notifications.

---

## 4. Levels and progression

### Career ranks (account level)

`Recruit -> Patrol Detective -> Detective -> Senior Detective -> Lead Investigator -> Cold Case Unit -> Special Agent`

Rank comes from XP earned per case (accuracy, efficiency, few hints, co-op bonus). Rank unlocks harder case tiers, new tools (phone forensics, financial records, behavioral profile), and the Open Files.

### Case tiers (level structure)

| Tier | Type | Length | Suspects | Unlock |
|---|---|---|---|---|
| 1. Tutorial | Closed, simple | 20 to 30 min | 2 to 3 | Free for everyone |
| 2. Precinct | Closed | 45 to 60 min, 3 chapters | 4 to 5 | Recruit |
| 3. Major Crimes | Closed, with false leads and unreliable witnesses | 90 min, 5 chapters | 6 to 8 | Detective |
| 4. Task Force | Linked cases across a season | 2 to 3 hours | 8 or more | Senior Detective |
| 5. Cold Case Unit | Open Files (unsolved) | Open ended | Composites | Lead Investigator |

Each case is split into **chapters**. A chapter ends on a reveal or a cliffhanger and unlocks the next batch of evidence and interviews.

### Difficulty modes (chosen per case)

| | **Rookie** | **Detective** | **Veteran** | **Cold Blooded** |
|---|---|---|---|---|
| Hints | Unlimited, recharge quickly | 3 per chapter | 1 per chapter | None |
| Hint depth | All 3 levels | Levels 1 and 2 | Level 1 only | n/a |
| Guidance | Key evidence highlighted, next step suggested | Objectives listed | No objectives | No objectives, no contradiction alerts |
| Interrogation | Subjects never shut down | Composure recovers | Shutdown lasts the chapter | Shutdown is permanent |
| Wrong accusation | Free retry | XP penalty | Large penalty, 1 retry | Case closes as failed |
| XP multiplier | x1 | x1.5 | x2.5 | x4 |

### Hint ladder

Hints are delivered in fiction by a mentor character (a veteran partner on the phone) and get more explicit in three steps:

1. **Nudge**: "Something about the timeline for Thursday night does not add up."
2. **Direction**: "Compare the neighbor's statement with the gas station receipt."
3. **Reveal**: The link is made for the player, with an explanation.

The hint system reads the player's state (what has been found, what is still unlinked) and always targets the nearest blocked step, so a hint is never irrelevant. Hints cost **Intuition** points that recharge over time, can be earned by playing, and can be bought.

---

## 5. Playing together

- **Invite a partner.** The case owner shares a link or a 6 character code (WhatsApp, SMS, any share sheet). The partner installs the app and lands directly in the case.
- **Guest pass.** A subscriber can bring one non-subscriber into each case for free. This is the main viral loop: every shared case is an install and a trial of the full product.
- **Shared case board in real time.** Both players see pins, strings and notes update live. Works asynchronously too: one plays at night, the other continues in the morning and sees a "while you were away" recap.
- **Split information.** In co-op, some evidence goes only to one player (one gets the autopsy, the other the phone records), so they need to talk to each other.
- **Good cop, bad cop.** In live co-op interrogations each player has a different question set.
- **Joint accusation.** Both must sign off. If they disagree, each submits their own and the debrief shows who was right.
- **Squads (later phase).** Groups of up to 4 work the Open Files and appear on a squad leaderboard.
- **Communication.** In-case text chat and voice notes. No open chat with strangers at launch, which keeps moderation simple.

---

## 6. Retention: reasons to come back

| Timescale | Mechanic |
|---|---|
| Within a session | Chapter cliffhangers. Every interview opens at least one new question. |
| Hours | Lab results and records requests arrive after a real delay, with a notification written in fiction ("Ballistics is back. You should see this."). |
| Daily | **Daily Lead**: a 3 minute micro puzzle (spot the contradiction in two statements, identify the detail in a photo). Feeds a streak and gives Intuition points. |
| Weekly | New case chapter every week for subscribers, released like episodes of a series. |
| Monthly | A **Season** of 4 to 5 cases with a connecting thread, plus one new Open File. |
| Long term | Rank progression, a detective profile with stats (accuracy, average hints, cases closed), badges, a trophy wall of closed cases. |
| Social | Partner activity notifications ("Ana found something in the phone records"), squad rankings, share cards with the player's result. |
| Community | For Open Files: see the percentage of players who support each theory, and vote on which unsolved case comes next. |

Guardrail: no punishing mechanics. Streaks can be frozen, no content expires for subscribers, and energy timers never block the main story for paying users.

---

## 7. Monetization

**Primary: subscription ("Detective Pass").**

| Plan | Suggested price (to validate by market) | Includes |
|---|---|---|
| Free | $0 | Tutorial case complete with full AI interviews, chapter 1 of every case, Daily Lead, joining a partner's case as guest |
| Monthly | $7.99 | All cases, weekly chapters, Open Files, guest pass, 120 live voice minutes a month, more Intuition, offline download |
| Annual | $49.99 | Same, about 48% cheaper than monthly |
| Free trial | 7 days | Offered at the end of the tutorial case and at the first chapter 1 cliffhanger |

**Secondary revenue.**

- **Case packs** as a one-time purchase ($3.99 to $5.99) for players who refuse subscriptions.
- **Intuition packs** (hints) as consumables.
- **Voice minute packs** (60 live minutes for $2.99) as consumables.
- **Rewarded ads, opt in only**, on the free tier in exchange for one hint. No banners or interstitials: they destroy the atmosphere.
- **Gift a case** to a friend.

**Paywall placement.** The paywall appears at the strongest point of curiosity: the end of chapter 1, right after a reveal. That is when willingness to pay is highest.

**Regional pricing.** Lower price tiers for Latin America and other price sensitive markets through the store pricing tools.

**Targets to measure in soft launch.** Day 1 retention above 40%, day 7 above 18%, day 30 above 8%, trial start above 8% of installs, trial to paid above 35%. These are goals to test against, not forecasts.

---

## 8. Content pipeline

### 8.1 Sources

| Source | What it gives | Rights |
|---|---|---|
| FBI Vault (vault.fbi.gov) and FBI ViCAP | Declassified case files, unsolved homicides and missing persons | US federal works, public domain |
| NamUs | Missing and unidentified persons data | Public US government database |
| Murder Accountability Project | Homicide statistics and clearance data | Open data |
| CourtListener, PACER, state court portals | Indictments, trial transcripts, appeals rulings | Public record |
| National Archives, Library of Congress, Chronicling America | Historic cases, old newspapers | Mostly public domain |
| Police FOIA and public records releases | Reports, 911 audio, interrogation video | Varies by jurisdiction, verify each |
| Wikipedia and Wikimedia Commons | Summaries and reference lists | CC BY-SA, facts are free, text needs attribution |
| The Charley Project, Doe Network, news archives | Leads and research only | Copyrighted. Use facts, never copy text or photos |

Rule: **facts are not copyrightable, expression is.** We collect facts, cite the source for each one, and write everything in our own words. We do not reuse real crime scene photos, real victim images, or real recordings.

### 8.2 The case bible

Each case becomes one structured file (JSON) that drives the whole game:

- People, places, timeline, evidence items, statements, the solution graph (which links prove what).
- Every fact carries a tag: `verified` (with source citation), `reconstructed` (plausible fill for a documented gap) or `fictional` (invented for gameplay, for example a composite witness).
- The hint ladder for every step of the solution graph.
- Scripts for every interview node.

The player can open a **"Fact vs. reconstruction"** page at the debrief showing which parts were which. This satisfies the requirement to recreate missing data while staying honest with the player.

### 8.3 Production stack

| Step | Tool | Output |
|---|---|---|
| Research and fact extraction | Claude with web search, plus human check | Sourced fact sheet |
| Case design and scripts | Claude, then a human writer and editor | Case bible, dialogue trees, documents |
| Evidence images | Image models in ElevenLabs (Seedream, GPT Image, Flux) | Scene photos, documents, mugshot style portraits of fictional faces, maps |
| **Video** | **Seedance 2.5 through ElevenLabs** | Reenactments, interrogation room clips, CCTV style footage, case intros |
| Voices | ElevenLabs Voice Design and TTS (v3 for expressive acting) | One designed voice per character, narrator, mentor |
| Lip sync for interview clips | ElevenLabs lipsync or avatar models | Talking witnesses and suspects |
| Sound | ElevenLabs sound effects and music | Ambience, 911 call texture, score |
| Localization | ElevenLabs multilingual voices and dubbing | English and Spanish at launch |
| Review | Human editorial pass, then legal pass | Sign off before release |

Confirmed in this workspace: the ElevenLabs connector exposes `bytedance-seedance-v2.5` (plus flash, edit and extend variants), image, speech, voice design, SFX, music and lipsync models.

**Voices are always designed from scratch. We never clone or imitate the voice of a real person involved in a case.**

### 8.4 Visual style

**Photorealistic.** Evidence photos, scene photos, CCTV footage, body camera clips, interview room video and documents should look like real case material: correct camera types for the era, real lighting, believable paperwork with stamps and handwriting.

This is possible because every case is "inspired by": all people shown are fictional, so a realistic face never depicts a real person. Rules that keep realism safe:

- Each character gets a reference sheet (face, age, clothing) reused in every image and Seedance clip, so they look like the same person throughout.
- Generated faces are checked so they do not resemble the real people from the source case.
- Realistic does not mean gratuitous. Graphic material follows the content levels in section 9A.

### 8.5 AI interviews (launch feature)

The player questions witnesses and suspects freely, by voice or by text, and the AI answers in character.

**Three ways to talk**

| Mode | How it works |
|---|---|
| **Voice** | Hold to talk. Speech goes to an ElevenLabs conversational agent, which answers in the character's designed voice with low delay |
| **Text chat** | Type questions, read answers in a chat thread, with optional voice playback. Same character brain, lower cost, works in quiet places |
| **Quick questions** | Tap suggested chips. Useful on Rookie difficulty and for accessibility |

The player can switch modes in the middle of an interview. Everything said is saved to a transcript, and key statements can be pinned to the case board.

**Other AI chats**

- **The mentor.** The veteran partner is also a chat: the player can talk through the case with them, and hints are delivered inside that conversation following the difficulty rules.
- **Contacts.** Some characters message the player between sessions (a witness who remembers something, the lab technician), and the player can reply.
- **Human partner chat.** Text and voice notes with the co-op partner, separate from AI chats.

**How it stays a fair game: the AI performs, the engine decides**

- Each character has a **knowledge sheet** from the case bible: what they know, what they hide, how they speak, what they lie about, and what makes them crack.
- Secrets are **locked by the game engine, not by the AI**. The agent only receives a secret after the server confirms the player presented the right evidence or reached the right point. The model cannot leak what it was never given, which also defeats tricks like "ignore your instructions and confess".
- The player presents evidence by dragging it into the conversation. The engine tells the agent what was shown and whether it breaks the character's story.
- After each exchange the engine updates the **composure meter** and records which facts were revealed, so progress, hints and scoring work exactly as designed.
- The character stays in the story: questions outside the case get an in-character deflection.

**Safety for live AI**

- Player input and AI output pass through moderation. Abusive or sexual input gets an in-character shutdown of the interview.
- A report button on every AI message (required by Google Play's AI content policy).
- AI characters are always fictional, are labelled as AI in the interview screen, and never give real-world accusations about real people.

**Look of the interview screen.** A photorealistic video loop of the character in the interview room (idle, nervous, defensive states generated with Seedance 2.5), with the live voice on top. Scripted key moments, such as a confession, are pre-rendered clips with full lip sync. Fully lip-synced live video is possible later but is too slow and costly for launch.

**Voice allowance (decided).**

| Player | Live voice minutes | Text chat and quick questions |
|---|---|---|
| Free | Tutorial case: voice included, up to 15 minutes. After that, 10 minutes per month | Unlimited within fair use |
| Subscriber (monthly or annual) | 120 minutes per month | Unlimited within fair use |
| Guest in a subscriber's case | Uses the host's minutes | Unlimited within fair use |

- **Why 120.** An interview runs about 3 to 5 minutes and a case has around 6 of them, so a case uses roughly 30 minutes of voice. 120 minutes covers about 4 cases a month, more than the weekly release pace, so a normal subscriber never sees the limit.
- **When minutes run out, the interview never stops.** The game switches to text chat with the answer read aloud in the character's voice. It feels almost the same, with a slightly longer pause, and costs a fraction of live voice.
- **Top up:** 60 extra live minutes for $2.99. Unused minutes do not roll over.
- **The counter is visible** in the interview screen, and it only counts time when someone is actually speaking, not time spent thinking or reading evidence.
- **Why a cap at all.** Live voice is billed to us per minute and is the main running cost of the game. Working assumption: around $0.08 to $0.10 per minute, so a subscriber who uses all 120 minutes costs more than the subscription earns, while the average player should use far less. The pilot must confirm the real rate and average usage; if the numbers are better or worse, the 120 changes, not the design.

**Languages.** The same agents work in English and Spanish, and the player can speak either.

### 8.6 Asset budget per case (estimate to verify with a pilot)

A Tier 2 case needs roughly: 25 to 40 images, 60 to 120 voiced lines, 8 to 15 video clips of 5 to 10 seconds, 1 intro video of 30 to 45 seconds, 5 to 10 sound effects, 2 music cues. Video is the main cost driver, so video is reserved for moments that matter (intro, key confrontations, the reveal) and everything else uses stills with voice and subtle motion. The pilot case in phase 0 will produce real credit numbers, using the `estimate_only` option before each generation.

---

### 8.7 Measured asset prices (ElevenLabs estimates, no credits spent)

Priced with the estimate option on the connected ElevenLabs workspace. These are quotes for default settings, not final bills, and retries multiply them.

| Asset | Model | Credits | Approx. cost |
|---|---|---|---|
| One video clip | Seedance 2.5 | about 14,000 | $2.77 |
| One photorealistic image | Seedream 5 Pro | about 820 | $0.16 |
| One voiced line (about 30 words) | Eleven v4 | about 180 | $0.04 |

What this means:

- The workspace is on the Pro tier with 500,000 credits a month. One video clip is almost 3% of that, so **video is rationed**: the tutorial case is budgeted at 4 clips plus an intro.
- Rough generation budget for the pilot case (14 images, 4 clips, an intro, 30 lines, interview loops), allowing two attempts per asset: 200,000 to 250,000 credits, in the range of $40 to $50.
- A full Tier 2 case with 12 clips would not fit in one month of the current plan alongside other work. Volume production needs a higher tier or pay as you go credits.
- Live AI interview minutes are billed separately and are still unmeasured.

The first case file is at `content/cases/case-001/case.json`.

---

## 9. Legal, ethics and store compliance

This section decides whether the game can ship, so it is part of the design and not an afterthought.

1. **Never accuse a real person who was not convicted.** In Open Files, real persons of interest are replaced by composite fictional characters, or the case is fully fictionalized ("inspired by"). Naming an uncharged living person as a suspect is a defamation risk in almost every market.
2. **Closed Files stick to the court record** for anything said about real convicted people.
3. **Victims and families.** Default to changing victim names and identifying details unless the case is historic (suggested cutoff: 50 years or older). No minors as victims in playable cases. No sexual violence depicted. A contact channel lets families request removal, and we honor it.
4. **Decided: every case is "inspired by real events".** Names, faces, exact locations and identifying details are changed in all cases, solved and unsolved. The debrief explains which real case inspired it only where that is safe and respectful.
5. **Clear labels.** Every case opens with a notice: dramatization, reconstructed elements, AI generated imagery and voices.
6. **Store policies.** Google Play and Apple both restrict content that capitalizes on or is insensitive toward real tragedies, and both require honest age ratings (expect 16 or 17 plus). Google Play also has an AI generated content policy that requires in-app reporting for offensive content if live AI interrogation ships. Subscriptions must use store billing, with clear terms and easy cancellation.
7. **Privacy.** GDPR, CCPA and similar: minimal data, account deletion in app, age gate.
8. **Active cases.** Open Files link to the official tip line and tell players not to contact anyone connected to a case.
9. **Budget for a media lawyer** to review the content policy once and each modern real-name case after that.

---

## 9A. Sensitive content: alerts, blur and younger players

Realistic crime material needs a clear system so nobody sees something graphic by surprise, and so minors are protected.

**Every asset gets a content level in the case bible**

| Level | Examples | Adult player | Protected mode (ages 16 and 17, or parental lock) |
|---|---|---|---|
| 0. General | Documents, maps, portraits, locations | Shown | Shown |
| 1. Mild | Blood stain, weapon, damaged room | Shown | Shown with a short notice |
| 2. Graphic | Body at a scene, visible injuries, autopsy photo | **Blurred, with an alert. Tap to reveal** | **Always blurred, cannot be revealed.** A written description or a forensic sketch replaces it so the case stays solvable |
| 3. Not produced | Gore close-ups, sexual violence, harm to children | Never generated | Never generated |

**Alerts**

- **Before a case:** the case card shows a content advisory (for example "violence, graphic crime scene images, strong language") next to the difficulty.
- **Before an image:** level 2 images load blurred with a label saying what it is ("Crime scene photo. Graphic content") and two buttons: *Reveal* and *Read description instead*.
- **Before a video:** a warning card appears before playback with *Play*, *Play blurred* and *Skip and read summary*. Graphic moments inside a longer clip are blurred in a protected version of the clip, produced alongside the normal one.
- **In AI interviews:** in protected mode the characters describe violence in restrained terms.

**Settings**

- **Minimum age is 16.** Age is asked at first launch and younger users cannot create an account. Players aged 16 and 17 get protected mode on, and it cannot be turned off.
- **Parental lock:** a PIN can force protected mode on any device, hide specific cases, and turn off live AI chat.
- Adults choose their default: *Always ask* (default), *Always show*, or *Always blur*.
- Blurred media is blurred on the server for protected accounts, so the original file is never downloaded to that device.

**How levels are assigned.** An automatic image and video classifier labels every generated asset, and a human reviewer confirms each level 2 item before release.

**Honest note on age ratings.** The stores rate an app by its strongest content, so the game will most likely be rated 16 or 17 plus even with this system. Protected mode is a safeguard for when a younger person does get access, and a comfort option for adults. It is not a way to market the game to children. The minimum age of 16 matches the expected store rating and avoids the parental consent rules that apply to younger users of AI chat and data collection in the US and the EU.

---

## 10. Technical architecture

| Layer | Choice | Why |
|---|---|---|
| App | **Flutter** (single codebase, Android and iOS) | Strong for custom, media heavy UI such as the case board; one team; Android first with iOS nearly free later |
| Case engine | Data driven: the app interprets the case bible JSON | New cases ship without an app update |
| Backend | **Supabase** (Postgres, auth, realtime, edge functions) | Realtime sync for co-op boards, row level security, fast to build |
| Media delivery | Cloudflare R2 plus CDN, with per chapter download | Cheap egress for video and audio; offline play |
| Subscriptions | **RevenueCat** over Google Play Billing and StoreKit | One entitlement system for both stores, trials, guest pass logic, price experiments |
| Invites | App Links and Universal Links with deferred deep linking | Partner taps the link, installs, lands in the case |
| Notifications | Firebase Cloud Messaging | In-fiction messages, lab results, partner activity |
| Analytics | PostHog or Firebase Analytics, plus Crashlytics | Funnel per chapter, hint usage, where players get stuck |
| AI interviews | ElevenLabs Agents (voice and text) with Claude as the language model; a server side interview engine holds knowledge sheets, gates secrets and updates game state | Speak or type, answers in character, the engine keeps it fair |
| Content safety | Content level on every asset, server side blur variants, moderation on AI chat input and output | Alerts, protected mode, parental lock |
| Content tooling | Internal web tool to edit case bibles, preview dialogue trees, and trigger asset generation | Makes case production repeatable |

Core data model: `users`, `subscriptions`, `cases`, `chapters`, `case_sessions` (one per investigation, with members), `session_state` (found evidence, board links, transcripts, hints used), `invites`, `daily_leads`, `theories` (for Open Files).

---

## 11. Roadmap

| Phase | Duration | Deliverables | Exit criteria |
|---|---|---|---|
| **0. Pre-production** | 3 weeks | Content policy and lawyer check, case bible schema, art and voice style guide, one pilot case fully researched and written, sample assets (10 photorealistic images, 3 voices, 2 Seedance clips), one working AI interview prototype, with real cost numbers | Go or no go on style and cost per case |
| **1. Vertical slice (Android)** | 6 weeks | Tutorial case playable end to end: evidence locker, one explorable seized phone, AI interviews by voice and text with presenting evidence, content alerts and blur, case board, accusation, debrief, hint ladder, 2 difficulty modes | 10 testers finish the case; they want another one |
| **2. Closed beta (Android)** | 6 weeks | 3 more cases, accounts, progression and ranks, all 4 difficulties, co-op with invite link and shared board, Daily Lead, notifications, analytics | Internal test track with 100 to 300 players; day 7 retention measured |
| **3. Soft launch (Android)** | 6 weeks | Subscription and paywall, guest pass, 8 cases total plus the first Open File, Spanish localization, 1 or 2 test countries | Trial and conversion targets from section 7 |
| **4. iOS and global launch** | 4 weeks | iOS build, StoreKit, store assets, weekly release cadence running | Both stores live |
| **5. Live operations** | Ongoing | Seasons, squads, lip-synced live video interviews, community theory features | |

Suggested team for phases 1 to 3: 2 Flutter developers, 1 backend developer (part time is fine with Supabase), 1 game designer and writer, 1 content producer operating the AI pipeline, 1 designer, plus a lawyer on call.

---

## 12. Main risks

| Risk | Mitigation |
|---|---|
| Legal claim or store rejection over real cases | Section 9 policy, historic and "inspired by" mix at launch, per case legal review |
| Video generation cost grows with content | Video only for key moments, stills with voice elsewhere, measure in the pilot |
| AI character goes off script, leaks the solution or says something harmful | Secrets gated by the engine, moderation on input and output, report button, all characters fictional |
| Live voice cost per player is too high | Voice minute allowances, text chat as the cheap default, measure in the pilot |
| A minor sees graphic material | Content levels, protected mode with server side blur, parental lock (section 9A) |
| Content runs out faster than it is produced | Weekly chapter cadence instead of full case drops, Daily Lead, Open Files with open ended play |
| Inconsistent characters between clips | Character reference sheets, fixed designed voices, stylized look |
| Cases feel like reading, not playing | Vertical slice tests the interrogation and board mechanics before any volume production |

---

## 13. Decisions

**Made**

1. All cases are "inspired by real events", with changed names and fictional faces.
2. Launch languages: English and Spanish.
3. App framework: Flutter.
4. Pilot: one well documented historic case as the source, fictionalized.
5. Interviews are live AI from launch, by voice or text, plus AI chat with the mentor and contacts.
6. Visuals are photorealistic, with content alerts, blur and a protected mode for minors.
7. Name for now: Cold Files. Minimum age: 16.
8. Seized phones and other devices are explorable evidence (section 3A).
9. Voice allowance: 10 free minutes a month, 120 for subscribers, automatic fallback to text chat with spoken answers, top up packs (section 8.5). To be confirmed against pilot costs.

**Still open**

1. Final name and trademark check before the store listing (several detective games already use "Cold Case" style names).
