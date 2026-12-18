import type { Question } from '../types';

export const releaseQuestions: readonly Question[] = [
  {
    id: 'release-e1',
    categoryId: 'release',
    difficulty: 'easy',
    prompt: 'What is the purpose of agreeing exit criteria before testing starts?',
    choices: [
      'So the release decision rests on conditions everyone accepted up front, not on a last-minute opinion',
      'So QA can stop testing early',
      'So developers know which bugs to ignore',
      'So the release date can be moved',
    ],
    answer: 0,
    explanation:
      'Exit criteria — for example "no open P1s, every P2 has a documented decision, core journeys pass" — turn "is it ready?" into a check against an agreement. That removes the end-of-sprint argument and keeps QA from being cast as the gatekeeper.',
  },
  {
    id: 'release-e2',
    categoryId: 'release',
    difficulty: 'easy',
    prompt: 'At a go/no-go meeting, what is QA’s role?',
    choices: [
      'QA alone decides whether the release ships',
      'QA stays silent unless asked',
      'QA presents the quality picture — what was tested, what was not, open risks — so the business owner can make an informed decision',
      'QA approves only if there are zero open bugs',
    ],
    answer: 2,
    explanation:
      'QA informs the decision; the accountable owner makes it. A clear, honest risk summary is far more useful than a veto. A team where QA is the only one who can say "go" turns QA into a bottleneck and spreads accountability thin.',
  },
  {
    id: 'release-e3',
    categoryId: 'release',
    difficulty: 'easy',
    prompt: 'Right after a deployment to production, the team runs a short set of checks on the critical flows. Why?',
    choices: [
      'To repeat the full regression suite',
      'To confirm the deployment itself is healthy, so a bad deploy is caught and rolled back within minutes',
      'To test new features for the first time',
      'To measure developer productivity',
    ],
    answer: 1,
    explanation:
      'A post-deploy smoke test checks what pre-release testing cannot: the real environment, configuration and data. Keep it short and on the paths that matter most, and agree in advance what result triggers a rollback.',
  },
  {
    id: 'release-m1',
    categoryId: 'release',
    difficulty: 'medium',
    prompt:
      'The day before release, three bugs are open: a P2 layout glitch on the settings page and two cosmetic P3s. The exit criteria say "no open P1s; each P2 needs a documented decision." What should QA do?',
    choices: [
      'Block the release until all three are fixed',
      'Summarise each bug’s impact and workaround, recommend shipping with the P2 documented as a known issue, and get the owner’s sign-off',
      'Downgrade the P2 to a P3 so the criteria pass',
      'Say nothing and let the release go',
    ],
    answer: 1,
    explanation:
      'This is what exit criteria are for: a P2 needs a decision, not a block. QA makes the decision easy with impact, workaround and a recommendation. Quietly changing a priority to pass the gate destroys trust in every future report.',
  },
  {
    id: 'release-m2',
    categoryId: 'release',
    difficulty: 'medium',
    prompt:
      'A risky new feature is built but not fully tested, and the release goes out today. Which option keeps both quality and the schedule?',
    choices: [
      'Delay the whole release by a week',
      'Ship it switched on and monitor closely',
      'Remove the code from the release by hand',
      'Ship it behind a feature flag that is off, finish testing in a production-like environment, then enable it gradually',
    ],
    answer: 3,
    explanation:
      'Feature flags separate deploying code from releasing a feature. The rest of the release ships on time, the unfinished feature carries no user risk, and turning it on later can be staged — internal users first, then a small percentage, then everyone.',
  },
  {
    id: 'release-m3',
    categoryId: 'release',
    difficulty: 'medium',
    prompt:
      'Every sprint, QA receives most stories in the last two days and becomes the reason releases slip. What is the most effective fix?',
    choices: [
      'Test stories as each one is finished, join refinement to agree acceptance criteria early, and automate regression in CI so the release candidate is mostly verified already',
      'Add more testers for the last two days',
      'Ask developers to work faster',
      'Make the sprint longer',
    ],
    answer: 0,
    explanation:
      'The bottleneck is the batch, not the testers. Shifting testing left — into refinement and alongside development — spreads the work across the sprint and finds problems when they are cheap. More people at the end only makes the crunch more expensive.',
  },
  {
    id: 'release-h1',
    categoryId: 'release',
    difficulty: 'hard',
    prompt:
      'A release goes to 5% of users as a canary. Within 20 minutes the error rate in the canary group rises from 0.2% to 1.5%, above the agreed 0.5% threshold. What should happen?',
    choices: [
      'Continue the rollout, since 98.5% of requests still succeed',
      'Wait a day to see whether the errors settle',
      'Halt the rollout and roll the canary back, as the threshold agreed in advance says — then investigate',
      'Roll out to everyone so the data is clearer',
    ],
    answer: 2,
    explanation:
      'This is the canary doing its job: a small group hit the problem instead of everyone. Rollback thresholds are agreed before the release so the call is automatic, not a debate under pressure. Investigate after users are safe.',
  },
  {
    id: 'release-h2',
    categoryId: 'release',
    difficulty: 'hard',
    prompt: 'Which release readiness report is the most useful to the people deciding?',
    choices: [
      '"97% of test cases passed."',
      '"QA is happy with this release."',
      'A list of every test case with its status',
      'What was tested and what was not, open defects with user impact and workarounds, the main remaining risks, and a recommendation',
    ],
    answer: 3,
    explanation:
      'A pass rate hides what matters: 3% failing could be harmless or could be checkout. Decision-makers need coverage, known gaps, impact and a clear recommendation — in a page, not a spreadsheet. Saying what was not tested is as important as saying what was.',
  },
  {
    id: 'release-h3',
    categoryId: 'release',
    difficulty: 'hard',
    prompt:
      'The full regression suite takes 14 hours, so the team cannot release more than once a week. What strategy removes QA as the bottleneck without dropping coverage?',
    choices: [
      'Delete the slowest half of the tests',
      'Tier the suite: fast smoke and critical-path tests on every commit, risk-based selection for the changed areas, the full suite nightly — run in parallel, with flaky tests quarantined and fixed',
      'Run the suite only before major releases',
      'Replace automation with manual spot checks',
    ],
    answer: 1,
    explanation:
      'Not every test needs to run on every change. Fast feedback on what matters most, targeted runs for what changed and a full nightly net keep coverage while cutting wait time. Parallel runs and dealing with flaky tests stop the suite becoming noise people learn to ignore.',
  },
];
