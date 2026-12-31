# Dr. Dan’s Chemistry Study Hub

Live at **https://itsdrdan.github.io/games/**

One place for Fresno City College chemistry students to find what to study for **CHEM 3A, 1A, 1B, and 3B**:
pick a course → pick a chapter → get the textbook reading, Dr. Dan’s video lessons, and the games that practice it.
Or search any topic (“limiting reactant”, “buffers”, “3A chapter 8”).

## Files

| File | What it is |
|---|---|
| `index.html` | The hub itself (no build step). |
| `data/hub.js` | **The course map.** Courses → chapters → concepts, reading links, games, videos. Edit this by hand. |
| `data/youtube.json` | *(optional, generated)* every video on the channel, its playlists, and chapter markers. |
| `data/transcripts.json` | *(optional, generated)* searchable caption snippets, so students can find the exact moment you explain something. |
| `tools/update_youtube.py` | Builds the two generated files from the YouTube channel. |

## Daily 5 (`daily.js`)

`#/daily/1A` (also `#/daily/3A`, `1B`, `3B`) gives five questions a day from the shared question bank
(`itsdrdan.github.io/questionbank`): one each from five chapters, weighted toward the chapter the class is on this week
(from `data/now.js` / the syllabus), chapters missed in the last 7 days, and chapters not seen in a while. Chapters the
class hasn't reached yet are almost never used. Only `mc`, `number` and `text` questions are shown, and questions that
refer to a table or figure they don't carry are skipped. When `data/now.js` has a plan for the course
(Dr. Dan's classes, or a course that is starting over), those five planned picks come first; `?ch=all` mixes every chapter. Finishing the five keeps a day streak in
`localStorage["itsdrdan-daily-streak"]`, which every ItsDrDan game on this origin can share (`window.ddDaily.done()`).
Each answer is logged through `track.js` as game `hub`, mode `Daily 5`, with the chapter as the topic and, when a
mistake-catcher recognizes the first wrong answer, a `slip` label (x1000, sign, 273, inverted, sigfigs…).

## Common edits (all in `data/hub.js`)

- **Add a new game to a chapter:** add the game to the `games` list (`id` = repo name), then put that id in the chapter’s `"games": [...]`.
  New repos that have GitHub Pages and a `meta.json` also appear on **All games** automatically, even before you add them to a chapter.
  - **Game logos:** card logos live in `assets/games/<game id>.webp` (set as `"logo"` in `data/hub.js`). A brand-new game can show its logo automatically by adding `"logo": "logo.png"` to its `meta.json` (a file in that game's repo).
- **Add a Watch It Happen animation to a chapter:** put its id in that chapter’s line in `data/watch.js` (ids are in `brand/watch.v1.js`), then change the `data/watch.js?v=` stamp in `index.html` and `3b.html`. Chapter pages and `3b.html` pick it up. Animations never go in `data/hub.js`.
- **Add a video to a chapter:** add it to `videos` (`id` = the part after `watch?v=`), then put the id in the chapter’s `"videos": [...]`.
  Add `"moments": [[seconds, "label"], ...]` to give it jump-to buttons.
- **Link a whole playlist to a chapter:** put the playlist id in the chapter’s `"playlists": [...]`. Once `youtube.json` exists, every video in that playlist shows up on the chapter automatically.
- **CHEM 3B textbook:** when the LibreTexts book is published, set `book.url` for course `3B` and add a `read` block (`url` + `sections`) to each unit.
- **Hide a repo from the catalog:** add its name to `hide`.
- **Help search find a game:** each game has `"topics"`: the skills it practices, in the words students type
  ("limiting reactant (limiting reagent)", "grams to moles"). Search uses them to send a topic straight to that game.
- **Prerequisites:** a chapter can list `"needs": ["5", "10"]` (earlier chapter ids in the same course). The chapter
  page shows them as "Builds on".
- **Search synonyms** live in the `SYN` list near the top of the script in `index.html` (for example "limiting reagent"
  → "limiting reactant", "mol/L" → "molarity"). Keep each pair narrow: only wordings that mean the same thing.

## Chemistry Professor Hub (`stats.html`)

- `guide.html`: how professors use the hub (reading the numbers, reteach lists, SLO reports, class codes) and how to add stats to their own game.
- `ADD-STATS-PROMPT.md`: a self-contained prompt a professor pastes into any free AI chat with their game's code; the AI returns small
  find-and-add edits for GitHub's web editor (the `track.js` script tag plus one `ddTrack` call per first answer). Tested with a small model on a sample game.
- `node tools/check_prof_hub.js [--links]` (from `github/`, with `NODE_PATH=$PWD/node_modules`): recounts the hub's numbers from the live data at phone and laptop width.

## Check your edits before pushing

```bash
node tools/check_hub.js            # quick: missing games/videos/chapters, bad ids, missing logos, stale "this week"
node tools/check_hub.js --online   # also opens every game, video, textbook and playlist link
```

`ERROR` lines are broken things; `WARN` lines are gaps worth a look (a chapter with no game yet, and so on).

## What is saved in a student's browser

Nothing needs an account. The hub keeps a few things in `localStorage` on the student's own device: the last course
(`hub-course`), recently opened chapters and games (`hub-recent`, shown as "Pick up where you left off"), exam checklist
ticks (`hub-check-*`), and the Daily 5 keys described below. `study-privacy.html` explains this, and the anonymous
practice stats, to students. (`privacy.html` and `terms.html` belong to the separate TikTok uploader tool.)

## Updating transcript search from your saved captions (what we use now)

Your Descript caption files live in `~/Desktop/YouTube Production/Subtitles `. To rebuild after adding new ones:

1. Export the video list from YouTube Studio (Analytics → Advanced mode → Content → download) and turn it into
   `tools/channel_videos.tsv` (`VIDEO_ID<TAB>Title<TAB>seconds`), or just ask Claude to do it.
2. `python3 tools/build_transcripts.py "~/Desktop/YouTube Production/Subtitles " tools/channel_videos.tsv`

Files are matched to videos by title and by length. Hand pairings live in `tools/caption_overrides.tsv`.

## Alternative: pulling everything straight from YouTube

YouTube blocks most cloud servers, so run this on your own computer from the repo folder:

```bash
pip3 install --upgrade yt-dlp
python3 tools/update_youtube.py --limit 5     # quick test with the 5 newest videos
python3 tools/update_youtube.py               # whole channel (re-runs only fetch new videos)
```

Then commit the `data/` folder. The hub picks it up on the next page load:
video chapter markers become “key moments,” playlist videos attach to their chapters, and search gains a
**“Said in Dr. Dan’s videos”** section that jumps straight to the timestamp.

Tip: chapter markers come from timestamps in each video’s description (`0:00 Intro`, `5:17 Combined gas law`, …),
so adding those in YouTube Studio makes the “key moments” richer.

## Syllabus calendar ("This week in CHEM 3A")

`data/syllabus.json` holds the weekly calendar from Dr. Dan's public Simple Syllabus pages. The hub uses it to show
"This week" (lecture topic, skill check, next exam) and exam weeks. Refresh it each semester, or when TBD skill checks
are filled in, by asking Claude to "update the hub from my syllabus" or by running `python3 tools/update_syllabus.py`.

CHEM 3A is automatic: `data/now.js` holds the whole term (`PLAN_3A`, one row per week) and moves to the next row every
Sunday, for both "This week" and the Daily 5. The calendar itself lives in `syllabus/chem3a/weeks.js`. After changing a week
there, change the same row in `data/now.js` and run `node tools/sync-3a-weeks.js --write`, which reports any difference and
rebuilds the 3A part of `data/syllabus.json`. Courses that aren't running start over at their first chapter (`START`).
