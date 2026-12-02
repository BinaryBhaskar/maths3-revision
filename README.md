# Maths-III revision site

A local revision site for the Maths-III (Numerical Methods) end-sem paper (GGV Bilaspur, B.Tech Sem III, ITUCTE1 / CSUCTE1). It covers topic-wise notes with videos, all three past papers solved (2023-24 to 2025-26), a marks planner, C, C++, Python and Kotlin programs you can run, and an optional AI tutor.

## Run it on a Mac

1. Install [Node.js](https://nodejs.org) 18 or newer (`brew install node` also works).
2. Clone the repo and start the site:

   ```sh
   git clone https://github.com/BinaryBhaskar/maths3-revision.git
   cd maths3-revision
   ./start.command
   ```

   You can also double-click `start.command` in Finder. The first run installs three small npm packages. The site opens at http://localhost:5174.
3. To stop the site, run `./stop.command`.

Optional extras:

| For | Install |
|---|---|
| Running C in the Code tab | `xcode-select --install` (gives you `clang`) |
| Running C++ in the Code tab | the same Xcode tools (gives you `c++`) |
| Running Python in the Code tab | `python3` (included with the Xcode tools above) |
| Running Kotlin in the Code tab | `brew install kotlin` (also installs a JDK). The first compile takes a few seconds. |
| On-device voice typing | `brew install whisper-cpp` plus a Whisper model, e.g. `mkdir -p site/models && curl -L -o site/models/ggml-small.en.bin https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-small.en.bin`. The server also finds models in `~/.cache/whisper`, other apps' `Application Support/*/whisper` folders, or `WHISPER_MODEL=/path/to/ggml-*.bin`. |
| The **Ask agy** chat tutor | The `agy` CLI on your PATH, signed in. Without it, everything except the chat still works. |

The site runs on Linux too: run `cd site && npm install && node server.mjs`.

## What's inside

| Tab | What it does |
|---|---|
| Today | Countdown to the exam (set your date), expected marks out of 60, and what to study next for the most marks per hour |
| Marks map | One line per unit; click a station to set your readiness. The paper blueprint highlights your best 5 questions |
| 2-day plan | Timed study blocks with checkboxes |
| Checklist | Every topic with its past-paper questions. Ticking a question raises that topic's readiness |
| Quick revision | Formula cards, paper tricks, 2-mark flashcards and rapid-fire quizzes |
| Code | 18 Unit 1–3 programs in C, C++, Python and Kotlin with syntax colours, all giving the same output. Tick **Done** on a program (or in the checklist): each one fills a segment of the Programs bar and adds a little to the expected marks. Use Run, Practice from memory, and Check against the reference. `site/code/test.sh` checks all four agree |
| Notes | Notes for each topic, each with YouTube videos, its past-paper questions and worked solutions, and related programs. Also the 2-mark answers, the three solved papers and a formula sheet |

**Right-click** any topic, past-paper question, program or unit on any tab (Today, Marks map, plan, checklist, notes, revision, code) for a menu: open its notes, Teach me / 2-minute recap / Quiz me / practise a past-paper question with agy, the unit's 2-mark answers and formula sheet, and its readiness. Right-click selected text to explain or search it.

**Search:** press `/` or `⌘K` from any tab to search the notes, formulas, programs, 2-mark answers and every solved past-paper question. Picking a result jumps straight to that section or question.

**Chat:** drag the chat panel's left edge to resize it (double-click the edge to reset); the expand icon makes it full screen (Esc to exit). The bin icon next to **＋ New** deletes the open chat (with Undo). Hover a message to **Edit**, **Rewind** or **Fork** it (with Undo), or press **retry** / **fork** under an answer. The 🎤 button types what you say. The **˄** arrow next to it opens a menu to choose between **on-device** (Whisper, private and offline; the text appears when you stop) and **browser** (live words as you speak; Chrome, Edge or Safari, needs internet).

**On your phone:** click the phone icon at the top (on the Mac) and scan the QR code with a phone on the same Wi‑Fi. `start.command` also prints the link and QR code in the terminal. The link has a private key in it (kept in `site/data/lan-key`), so other people on the network can't open the site, which can run code on your Mac. Delete that file and restart to make a new key. To keep the site on this Mac only, start it with `LAN=0`. Voice typing doesn't work on the phone, because the phone connects without HTTPS.

**Android app:** `phone-app/` is a tiny full-screen WebView app for the site. With the phone connected by USB or wireless debugging, run `phone-app/build.sh`: it builds with the Android SDK tools (no Gradle), puts in this Mac's Wi‑Fi address and key, then installs and opens the app. If the Mac's address changes, the app shows a box to paste the new link (phone icon → Copy link), or you can just run `build.sh` again. A toolbar on the camera side (left in landscape, top in portrait) has Back, Reload, **agy** (opens the chat full screen), a rotate button (switches portrait/landscape), page scale − / % / + (tap the % to reset) and the site address. The agy chat keeps its own rotation and scale, separate from the rest of the site.

**Hosted copy:** `node site/tools/build-static.mjs` builds a static copy into `hosted/dist` (no agy, no running code, no voice, progress kept in each browser; nothing from `site/data`). `cd hosted && vercel deploy --prod` publishes it. `hosted/vercel.json` sends `noindex` headers and blocks known crawlers, and `robots.txt` disallows everything.

Progress (readiness, ticks, plan, code) is kept in `site/data/state.json`, which is not committed, and syncs live between every open page (Mac and phone): each change is sent on its own and pushed to the other devices straight away. agy chats sync the same way; which chat is open stays per device.

## Layout

```
parts/              notes source (HTML with LaTeX maths)
site/server.mjs     tiny Node server: static files, code runner, agy bridge
site/tools/         build-notes.mjs turns parts/ into public/notes.json (KaTeX pre-rendered)
site/public/        the web app (no build step)
site/code/          reference programs (c/, cpp/, py/, kt/, programs.json, test.sh)
site/agy/           tutor workspace: GEMINI.md prompt, notes.md, sources/
```

After editing anything in `parts/`, run `cd site && npm run build-notes` (`start.command` does this automatically).

Videos are YouTube embeds (youtube-nocookie) owned by their creators. The site only links to them.
