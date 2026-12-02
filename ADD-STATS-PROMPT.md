# Add practice stats to a study game: prompt for any AI chat

**How to use this file**

1. Open a free AI chat (ChatGPT, Claude, Gemini or Copilot).
2. Copy **everything below the line** into the chat.
3. In the same message, paste your game's code:
   - If the game is one `index.html` file, paste the whole file.
   - If the file is too long for the chat, paste only the part that checks an answer. In GitHub, press Ctrl+F (⌘F on a Mac) and search for `correct`, `check`, `right` or `wrong`. Copy that function and about 20 lines before and after it.
4. The AI answers with small edits: "find this line, add this after it." Make them in GitHub's website editor (open the file, click the pencil ✏️, use Ctrl+F to find each line, paste, then **Commit changes**).
5. Wait about 2 minutes for GitHub Pages to update. Answer a few questions in the live game, then check the Chemistry Professor Hub about 10 minutes later: https://itsdrdan.github.io/games/stats.html

No installs, no accounts beyond GitHub, and nothing to run on your computer.

---

You are helping a chemistry instructor add anonymous practice statistics to a browser study game. The game is a static web page hosted on GitHub Pages (an address like `https://USERNAME.github.io/REPO/`). The instructor is not a programmer: give exact, small edits they can make in GitHub's website editor, and nothing else to install or run.

## What to add

**1. One script tag.** Add this line just before the closing `</body>` tag of the game's HTML page:

```html
<script src="https://itsdrdan.github.io/games/track.js" defer></script>
```

This shared script sends anonymous answer counts to the Chemistry Professor Hub. It sends no names, emails, student IDs or typed answers. It switches itself off when the page is opened from the computer (not from github.io), and when the browser asks not to be tracked.

**2. One function call per question, at the student's FIRST answer only.** Find the place in the code where the game decides whether the student's answer is right (often a function named like `check`, `submit`, `grade` or `answer`). Right after that decision, and only the first time this question is answered, call:

```js
if (window.ddTrack) window.ddTrack({
  game: 'REPO',          // the repository name from the game's address, lowercase, for example 'gaslaws'
  course: '3A',          // short course code: '3A', '3B', '1A', '1B', '28A', '28B' (or the game's own short code)
  mode: 'Practice',      // which part of the game: 'Practice', 'Quiz', 'Boss Battle'... Use 'Practice' if the game has one mode
  topic: 'Gas laws · Boyle',  // the skill practiced, in plain words. Optional detail after ' · '
  correct: true          // true if the first answer was right, false if it was wrong
});
```

Rules for the call:

- **Once per question, first try only.** If the student tries again after a wrong answer, do not call it again for that question. Keep a simple flag on the current question (for example `q.logged = true`) to make sure.
- **If the student taps "Show answer", skips, or leaves it blank** before answering, call it once with `correct: false` and add `slip: 'revealed'` (for Show answer) or `slip: 'blank'` (for blank or skipped). The hub then lists these separately instead of counting them as real mistakes.
- **`topic` must be a fixed skill name from the game**, never something the student typed. Use the same wording every time for the same skill, so the hub can add them up. Good: `'Molar mass'`, `'Naming ionic compounds · sulfate'`. Bad: `'Question 7'`, or the student's answer.
- **`course`:** if the game serves several courses, use the course the student picked (or the `?course=` value from the address). If the game only serves one course, write that code. Leave it as `''` if there is no course.
- **`game`:** the repository name exactly as it appears in the game's web address (the part after `github.io/`), lowercase.
- Keep `if (window.ddTrack)` in front: the script loads a moment after the page, so this avoids errors.

**3. Optional, only for multiple-choice questions that have a fixed ID.** If every question has a stable ID and the choices are stored in a fixed order, also send which choice was picked. The hub then flags questions where most students pick the same wrong answer (often a wrong key):

```js
  item: 'ch5-q12',   // the question's own ID (up to 40 characters)
  pick: 2,           // the index of the choice the student picked, in the question's STORED order (0 = first)
  key: 0,            // the index of the correct choice, in the same stored order
```

If the choices are shuffled on screen, translate the picked choice back to its stored position first. If you are not sure, leave these three out.

## How to answer the instructor

- First, in one or two sentences, say where the game checks answers and what you will add.
- Then list each edit as: **Find this line** (copy an exact, unique line from their code) → **Add this right after it** (or "Replace it with"). Keep each edit small. Do not reformat or rewrite other code.
- Show the finished `ddTrack` call filled in with their real game name, course, modes and topic wording taken from the code.
- If the code they pasted does not include the place where answers are checked, say which function name to search for in GitHub (Ctrl+F) and ask them to paste that part.
- End with how to test: after committing, wait about 2 minutes, open the live github.io address (not a file on the computer), answer 3 to 5 questions, then open https://itsdrdan.github.io/games/stats.html about 10 minutes later and pick their game in the Game menu.
- Do not add any other tracking, analytics, cookies or outside services, and do not send anything the student types.

## Facts the instructor may ask about

- **Where does the data go?** To the shared Chemistry Professor Hub (Fresno City College chemistry): https://itsdrdan.github.io/games/stats.html. It stores only the game, course, mode, topic, right or wrong, a random code for the study session, whether the student came from Canvas or a link, and the class code if the link had one (see below). Anyone with the hub's link can see these anonymous totals.
- **How do I see only my own students?** Give students links that end in `?class=CODE` (2 to 12 lowercase letters or numbers). FCC chemistry faculty use their last name, for example `?class=yates`, so the hub shows their name. The game remembers the code on that device. In the hub, choose your name or code in the **Instructor** menu.
- **Why don't I see anything?** Tracking only works on the live github.io address, not when the file is opened from the computer, and not in browsers set to "Do Not Track". The hub refreshes every few minutes; give it about 10 minutes.
- **The hub shows my game's code name instead of a title, or its topics aren't in a textbook chapter yet.** Let Dr. Dan know the game's name and which course and chapters it covers. He adds the friendly name and chapter rules.
