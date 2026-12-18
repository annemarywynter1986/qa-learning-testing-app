import type { Question } from '../types';

export const changeQuestions: readonly Question[] = [
  {
    id: 'change-e1',
    categoryId: 'change',
    difficulty: 'easy',
    prompt: 'What is the main goal of change management for production systems?',
    choices: [
      'To slow down how often software changes',
      'To make sure each change is assessed for risk, approved, tested and can be reversed if it goes wrong',
      'To give managers a list of what developers did',
      'To stop changes during business hours',
    ],
    answer: 1,
    explanation:
      'Change management exists to make change safe, not rare. Knowing the risk, having the right approval, testing proportionate to the risk and a working way back are what let a team change things often without breaking them.',
  },
  {
    id: 'change-e2',
    categoryId: 'change',
    difficulty: 'easy',
    prompt: 'A change request includes a rollback plan. What should QA check about it?',
    choices: [
      'That the plan is written down',
      'That the plan is approved by a manager',
      'That the plan fits on one page',
      'That the rollback has actually been tried and works, ideally in a production-like environment',
    ],
    answer: 3,
    explanation:
      'An untested rollback is a hope, not a plan. Database migrations, cache formats and third-party calls often make "just redeploy the old version" fail. Rehearsing the rollback is one of the highest-value tests for a risky change.',
  },
  {
    id: 'change-e3',
    categoryId: 'change',
    difficulty: 'easy',
    prompt:
      'Production is down and a one-line fix is ready. The normal approval board (CAB) meets in three days. What is the right path?',
    choices: [
      'Use the emergency change process: fast approval from the on-call authority, targeted testing of the fix plus a smoke test, and a review afterwards',
      'Wait three days for the board',
      'Deploy the fix with no testing at all',
      'Deploy the fix and skip recording it, since it is small',
    ],
    answer: 0,
    explanation:
      'Good change processes have an emergency lane. It trades the full process for speed but keeps the essentials — an accountable approver, focused testing and a record — then reviews the change afterwards so the lane does not become a way around the rules.',
  },
  {
    id: 'change-m1',
    categoryId: 'change',
    difficulty: 'medium',
    prompt:
      'Renewing an SSL certificate follows the same documented runbook every quarter and has never caused an incident. How should it be classified?',
    choices: [
      'As a normal change that goes to the approval board every time',
      'As an emergency change',
      'As a standard change: pre-approved because it is low-risk, repeatable and follows a tested procedure',
      'It does not need to be recorded at all',
    ],
    answer: 2,
    explanation:
      'Standard changes are pre-approved once, then run without a board review each time. Sending routine, proven work to a board wastes everyone’s time and teaches people the process is a formality. It is still recorded, so there is a trail.',
  },
  {
    id: 'change-m2',
    categoryId: 'change',
    difficulty: 'medium',
    prompt:
      'Two days before release, the product owner adds a new field to the checkout form. How should QA respond?',
    choices: [
      'Refuse — the scope is frozen',
      'Quietly test it in whatever time is left',
      'Lay out the impact quickly — what needs retesting and the risk — with options (ship without it, ship it behind a flag, or move the date) and let the owner choose',
      'Accept it and skip regression elsewhere to make time',
    ],
    answer: 2,
    explanation:
      'Late changes happen. QA adds value by making the trade-off visible fast, not by blocking or silently absorbing it. A clear "this touches checkout; here is what it costs and here are three options" keeps QA a partner rather than a bottleneck or a scapegoat.',
  },
  {
    id: 'change-m3',
    categoryId: 'change',
    difficulty: 'medium',
    prompt: 'A release includes a database schema migration. What deserves specific testing?',
    choices: [
      'Only the new screens that use the new columns',
      'Nothing extra — the ORM handles migrations',
      'Only that the migration script has no syntax errors',
      'The migration on a production-sized copy of data, how long it takes and whether it locks tables, compatibility with the previous app version, and the rollback',
    ],
    answer: 3,
    explanation:
      'Migrations fail in ways unit tests do not see: minutes-long table locks on real volumes, old app servers still running during a rolling deploy, and data that cannot be migrated back. Test with realistic data and both app versions.',
  },
  {
    id: 'change-h1',
    categoryId: 'change',
    difficulty: 'hard',
    prompt:
      'A configuration value was changed directly in production — "it is not a code change, so it skipped the pipeline" — and caused a two-hour outage. What is the lesson?',
    choices: [
      'Configuration changes are changes: version them, review them and test them through the same pipeline as code',
      'Only senior engineers should change configuration',
      'Configuration should never be changed',
      'Add more monitoring and keep the process as it is',
    ],
    answer: 0,
    explanation:
      'Feature flags, environment variables and infrastructure settings change behaviour just as code does. Keeping them in version control with review and automated checks gives the same safety net — and an audit trail of who changed what.',
  },
  {
    id: 'change-h2',
    categoryId: 'change',
    difficulty: 'hard',
    prompt:
      'Approval meets weekly, so teams batch about 40 changes into each release. Releases are large and risky, and QA is overwhelmed each week. What best improves both speed and safety?',
    choices: [
      'Meet monthly so there are fewer meetings',
      'Require more sign-offs on each release',
      'Ship smaller changes more often, with peer review and automated quality gates in the pipeline providing the approval evidence',
      'Add a second weekly QA crunch day',
    ],
    answer: 2,
    explanation:
      'Large batches make every release riskier and harder to test or diagnose. Industry research (DORA) finds that small, frequent changes with automated checks give both higher speed and lower failure rates. Moving approval into the pipeline turns QA work into continuous flow instead of a weekly wall.',
  },
  {
    id: 'change-h3',
    categoryId: 'change',
    difficulty: 'hard',
    prompt: 'Which measures best show whether QA is a bottleneck in the flow of changes?',
    choices: [
      'Number of test cases written per tester',
      'How long changes wait in "ready for test," overall lead time for changes, and the change failure rate',
      'Number of bugs each tester logs',
      'Hours worked by the QA team',
    ],
    answer: 1,
    explanation:
      'Queue time shows where work waits; lead time shows the whole flow; change failure rate checks that going faster did not cost quality. Counting test cases or bugs per person measures activity, not flow, and rewards the wrong behaviour.',
  },
];
