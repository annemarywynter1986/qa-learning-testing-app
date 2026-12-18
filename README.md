# QA Testing Quiz

A Duolingo-style study app for QA testing types. 216 scenario-based questions
across 24 categories, arranged into a learning path you work through lesson by
lesson — and every question explains *why* the answer is right.

Built with Expo (SDK 57) / React Native, TypeScript, and Expo Router.

**Tested at three layers:** 172 unit tests (Jest), 73 end-to-end specs on the web
target (Playwright), and 18 native iOS specs (Appium / XCUITest) — all passing on
an iPhone 17 Pro simulator, iOS 26.5.

<p align="center">
  <img src="docs/screenshots/demo.gif" width="300" alt="Playing a lesson: a correct answer, a miss with its explanation, the missed question asked again, and the lesson completing">
</p>

## Screenshots

<p align="center">
  <img src="docs/screenshots/learn.jpg" width="220" alt="Learn tab: hearts, streak, XP and crowns, the daily goal, Up next, and the jump-to-a-chapter bar">
  <img src="docs/screenshots/wrong-answer.jpg" width="220" alt="A wrong answer: the correct choice, the explanation, and a heart spent">
  <img src="docs/screenshots/lesson-complete.jpg" width="220" alt="Lesson complete: XP earned, first-try accuracy, hearts left and a crown">
</p>
<p align="center">
  <img src="docs/screenshots/practice.jpg" width="220" alt="Practice tab: the mistakes deck, the timed challenge, and free play by type">
  <img src="docs/screenshots/scores.jpg" width="220" alt="Scores tab: the local leaderboard podium">
  <img src="docs/screenshots/profile.jpg" width="220" alt="Profile tab: streak, total XP, crowns, lessons cleared and hearts">
</p>
<p align="center">
  <img src="docs/screenshots/ai-section.jpg" width="220" alt="Section 5, AI quality, opened from the jump bar, with the AI Output Validation unit in progress">
  <img src="docs/screenshots/shipping-section.jpg" width="220" alt="Section 6, Shipping with confidence: the harbour launch banner and the Compliance & Governance unit in progress">
  <img src="docs/screenshots/browser-section.jpg" width="220" alt="Section 7, Backend through the browser: the DevTools workshop banner and The Network Tab unit in progress">
</p>
<p align="center">
  <img src="docs/screenshots/building-ai-section.jpg" width="220" alt="Section 8, Building with AI: the robot workshop banner, Prompt & Context Engineering finished and Test Harnesses for AI in progress">
  <img src="docs/screenshots/profile-chapters.jpg" width="220" alt="Profile: what to work on next, and progress for every chapter">
</p>

**Dark mode**

<p align="center">
  <img src="docs/screenshots/learn-dark.jpg" width="220" alt="Learn tab in dark mode">
  <img src="docs/screenshots/wrong-answer-dark.jpg" width="220" alt="A wrong answer in dark mode">
  <img src="docs/screenshots/profile-dark.jpg" width="220" alt="Profile tab in dark mode">
</p>

Captured from the native iOS build in the simulator, driven by Appium.

## What's in it

### The learning path

- **8 sections → 24 units → 96 lessons.** A unit is one testing type. Its three
  lessons ramp easy → medium → hard, then a **unit review** mixes the whole type
  back together.
- **Unlocking.** Section 1, *Core checks*, is mandatory and walked in order.
  Once it is cleared, every other section opens at once and the learner picks
  which chapter to take next. Inside a chapter, a node still opens only once the
  one before it has been cleared.
- **Jump to a chapter.** A bar at the top of the path scrolls straight to any
  section, so a long path never means a long swipe.
- **Crowns.** Every lesson levels up to 3 crowns by replaying it; a unit is
  gilded when all of its lessons are maxed. 288 crowns in total.
- **Hearts.** 5 lives, one spent per wrong answer, and the lesson ends when they
  run out. One comes back every 30 minutes, or immediately for a clean round of
  practice.
- **Untimed lessons.** No clock, and a missed question is re-asked later in the
  same lesson — you cannot finish without seeing it again.
- **XP and a daily goal.** XP per lesson plus a bonus for a flawless run, against
  a goal of 10/20/30/50 XP a day.
- **A streak that tracks the goal**, not merely opening the app, and that lapses
  once a day is skipped.

### Practice and challenge

- **Mistakes deck.** Anything you miss lands here and needs two correct practice
  answers to retire. Practice never costs a heart.
- **Timed challenge.** 12 questions on the clock, scored by level
  (10/20/30 points; 25/35/45 seconds), feeding a local leaderboard.
- **Free play by type** — any category at any level, no hearts, no unlocking.

### Throughout

- **24 categories in 8 chapters:**
  1. *Core checks* — Smoke & Sanity, Functional, Regression
  2. *Under the hood* — Integration, API, End-to-End
  3. *Real users* — Exploratory, Acceptance & UAT, Accessibility
  4. *The hard parts* — Performance, Security, Bugs & Triage
  5. *AI quality* — AI Output Validation (hallucinations, grounding, golden
     datasets, LLM-as-judge, eval metrics), Testing AI Features
     (nondeterminism, schema checks, stubbing the model, drift, agent tool
     calls), AI Safety & Risk (prompt injection, PII leakage, bias,
     over-refusal, least privilege)
  6. *Shipping with confidence* — Compliance & Governance (audit evidence,
     traceability, test data privacy, separation of duties, risk-based
     controls), Release Readiness (exit criteria, go/no-go, feature flags,
     canaries, readiness reports), Change Management (rollback, emergency and
     standard changes, migrations, config changes) — all from the angle of
     keeping QA from becoming the bottleneck
  7. *Backend through the browser* — The Network Tab (filtering, payloads,
     status codes, timing, race conditions, double submits, over-sharing
     APIs), Console, Storage & Cookies (JS errors, cookie flags, tokens after
     logout, CORS, IDOR), Breaking It on Purpose (throttling, offline,
     request blocking, local overrides, copy as cURL, replaying edited
     requests, HAR files)
  8. *Building with AI* — Prompt & Context Engineering (system prompts,
     few-shot examples, structured output, context windows, retrieval size,
     stale context, memory), Test Harnesses for AI (eval harnesses, record and
     replay, grading beyond exact match, run-to-run noise, CI gates, grader
     drift, eval leakage), Agent Loops (step limits, stuck loops, tool errors,
     safe retries, long-task context, success rates, approval gates in code)
- **An explanation for every question**, shown whether you were right or wrong.
- **Progress tracking** — XP, crowns, lessons cleared, hearts, streak, overall
  accuracy, accuracy per category and per level, and the questions you miss most.
- **Chapters and what to work on.** The profile lists every chapter as locked,
  not started, in progress or complete, with lessons, crowns and accuracy — and
  suggests what to do next: the weakest topics (3+ answers, under 80%), the
  mistakes deck, and chapters left half-done, each one tap away.
- Native iOS feel: SF Symbols, haptics, spring transitions, chunky pressable
  buttons, a native tab bar, and full light/dark support.

Everything is stored on-device via `AsyncStorage`. There is no account, no
network call, and no analytics.

## Layout

```
src/
├── app/                        Expo Router routes
│   ├── _layout.tsx             Root stack + providers
│   ├── (tabs)/                 Learn · Practice · Scores · Profile
│   │   ├── index.tsx           The learning path
│   │   ├── practice.tsx        Mistakes deck, timed challenge, free play
│   │   ├── leaderboard.tsx     Saved scores
│   │   └── stats.tsx           Profile: XP, crowns, hearts, goal, accuracy
│   ├── category/[id].tsx       Level picker for one category
│   ├── lesson.tsx              A path lesson, or a practice round
│   ├── lesson-complete.tsx     Celebration, or the out-of-hearts screen
│   ├── practice-complete.tsx   Practice round summary
│   ├── quiz.tsx                The timed challenge
│   └── results.tsx             Score, misses review, save
├── components/                 Design-system primitives
├── constants/theme.ts          Colour, type, spacing, radius tokens
├── data/
│   ├── questions/              Question bank (one file per category)
│   └── path.ts                 Sections → units → lessons, derived from the bank
├── quiz/
│   ├── quiz-machine.ts         Pure run reducer (hearts, re-asks, scoring)
│   └── quiz-runner.tsx         The shared answering surface
└── store/                      Persistence + derived progress
e2e/
├── playwright/                 Web-target end-to-end specs
└── appium/                     iOS simulator specs (XCUITest)
```

The run engine (`src/quiz/quiz-machine.ts`), the path derivation
(`src/data/path.ts`) and the progress layer (`src/store/progress-state.ts`) are
pure functions, which is why they carry the bulk of the unit tests.

One `QuizRunner` serves lessons, practice and the timed challenge; the
differences between them live entirely in a `QuizConfig` (`timed`, `hearts`,
`requeueMistakes`).

## Setup

Requires **Node 18+**. This repo pins Node 22 via `.nvmrc`, and the machine's
global default is older, so run `nvm use` first.

```bash
nvm use
npm install
```

## Running

```bash
npm run ios     # build and run on the iOS simulator (needs CocoaPods, see below)
npm run web     # run in a browser via react-native-web
npm start       # Expo dev server
```

> **Expo Go does not work for this app.** Expo Go 57 segfaults on launch inside
> `react-native-worklets` — a Reanimated 4 incompatibility in Expo Go itself, not
> in this code. Use a development build (`npm run ios`), which is what App Store
> submission requires anyway.

### CocoaPods prerequisite

Every React Native iOS build needs CocoaPods. On this machine Ruby is 2.6, which
is too old (CocoaPods needs 3.1+), and Homebrew's directories are not
user-writable. One-time fix:

```bash
sudo chown -R $(whoami) /usr/local/bin /usr/local/share /usr/local/share/man /usr/local/share/man/man8
brew install cocoapods
```

Then:

```bash
npm run prebuild:ios
npm run ios
```

## Testing

Three layers, each covering something the others cannot.

### Unit tests — Jest

```bash
npm test
npm run test:coverage
```

172 tests over the run reducer (scoring, timeouts, hearts, re-asked misses,
double-tap guards, progress arithmetic), the progress layer (XP and daily goals,
goal-driven streaks, heart refill over time, crowns, unlocking and free chapter choice after section 1, chapter progress and focus suggestions, the mistakes
deck, accuracy selectors, corrupt-payload handling, v1 → v2 migration, leaderboard
ranking and caps), the path derivation (every category reachable, no empty
lessons, review sampling and ramp), question-bank integrity (unique ids, answer
indices in range, no duplicate choices, full difficulty coverage), and the
presentational components.

### End-to-end — Playwright

```bash
npm run test:web        # 73 specs
npm run test:web:ui     # interactive
```

Drives the app through Expo's **web target**, which runs the same screens,
router, and store as the native build. Covers the path (units, locked nodes,
unlocking, locked chapters, the jump bar, the daily goal), the profile's chapter
list and focus suggestions, a lesson end to end (hearts spent, misses re-asked,
XP and crowns awarded, running out of hearts), the mistakes deck, and the timed
journey: category → level → answer → explanation → results → save score →
leaderboard → profile → reset, plus persistence across reloads and the timer.

Playwright cannot drive a native binary, so it does not cover SF Symbols,
haptics, or the native tab bar — that is the Appium layer's job.

### iOS automation — Appium / XCUITest

Runs the app as a real iOS binary in the simulator. Needs the CocoaPods step
above first.

```bash
npm run ios:pods
npm run ios:build:sim
npm run appium            # leave running in another terminal
npm run test:ios          # 18 specs
```

`testID` in React Native becomes the iOS accessibility identifier, so the Appium
specs address elements by the same names the Playwright specs use.

Verified with Xcode 26.6 on an iPhone 17 Pro simulator (iOS 26.5), the default
target. Override it with `IOS_DEVICE="iPhone Air"`, or point at a prebuilt
artefact with `APP_PATH=/path/to/QATestingQuiz.app`.

Notes from running on iOS 26, where the native UI behaves differently from what
a web-first spec expects:

- The tab buttons sit one level deeper under the tab bar, so they are matched at
  any depth rather than as direct children.
- A view taller than the screen is reported as not visible even when it plainly
  is (the answer panel with a long explanation, tiles below the fold), so those
  waits check that the element exists rather than that it is displayed.
- Taps made during an animation — a question fading in, a modal closing — can
  be dropped, so the helpers confirm each tap took effect and retry if not.

### Everything at once

```bash
npm run test:all        # typecheck + unit + web e2e
```

## Shipping to the App Store (iOS)

1. **Apple Developer Program** membership ($99/year) — required to submit.
2. **Set your identifiers.** `app.json` uses
   `com.annemarywynter.qatestingquiz`; change `ios.bundleIdentifier` if you want
   a different one. It must match the App ID in App Store Connect.
3. **Create the app record** in App Store Connect, then put its Apple ID and your
   Team ID into `eas.json` under `submit.production.ios`.
4. **Build and submit** with EAS — no local Xcode signing needed:
   ```bash
   npx eas-cli@latest login
   npx eas-cli@latest build --platform ios --profile production
   npx eas-cli@latest submit --platform ios --profile production
   ```
5. **Store assets you still need to produce:**
   - 6.7" iPhone screenshots (1290×2796), at least three. The screens worth
     showing are Practice, a revealed quiz question, and Progress.
   - Description, keywords, support URL, and a privacy policy URL.
   - App Privacy answers: the app collects **no data** — nothing leaves the
     device — so every category is "Not Collected".
   - Age rating questionnaire.

`ITSAppUsesNonExemptEncryption: false` is already set in `app.json`, which skips
the export-compliance prompt on every upload.

The app is currently **iPhone-only** (`ios.supportsTablet: false`). Setting that
to `true` enables iPad, but App Store Connect then also requires iPad
screenshots.

## Shipping to Google Play (Android)

The codebase is already cross-platform — React Native, and no iOS-only APIs
outside the `Icon` component, which degrades to blank space rather than breaking.
Two things need doing before an Android build is presentable:

1. **`app.json` needs an `android` block** — at minimum a `package` identifier
   (e.g. `com.annemarywynter.qatestingquiz`), an adaptive icon, and
   `edgeToEdgeEnabled`.
2. **Icons.** SF Symbols do not exist on Android, so every glyph in the app would
   render as empty space. `src/components/icon.tsx` is the single place to fix
   this: map each `SFSymbol` name to a Material or Lucide equivalent there and
   the whole app picks it up.

Then:

```bash
npx eas-cli@latest build --platform android --profile production
npx eas-cli@latest submit --platform android --profile production
```

Google Play also needs a **Play Console** account (one-off $25), a signing key
(EAS manages one for you), a feature graphic (1024×500), phone screenshots, and
the same privacy-policy URL and data-safety declaration as the App Store — again
all "no data collected", since nothing leaves the device.

## Notes

- SF Symbols are iOS-only, so on the web target the icon slots render as empty
  space. That is expected and does not affect the iOS app.
