import type { Question } from '../types';

export const evalHarnessQuestions: readonly Question[] = [
  {
    id: 'eval-harness-e1',
    categoryId: 'eval-harness',
    difficulty: 'easy',
    prompt: 'What is an eval harness for an AI feature?',
    choices: [
      'A dashboard showing how many users the feature has',
      'The model provider’s pricing page',
      'Code that runs a fixed set of inputs through the feature, scores the outputs and reports the results the same way every time',
      'A manual checklist a tester fills in once per release',
    ],
    answer: 2,
    explanation:
      'The harness is the test runner for AI quality. Same cases, same scoring, same report, so two runs can be compared fairly. Without one, “the new version seems better” is an opinion, not a result.',
  },
  {
    id: 'eval-harness-e2',
    categoryId: 'eval-harness',
    difficulty: 'easy',
    prompt: 'Why do unit tests for an AI feature often replay recorded model responses instead of calling the live model?',
    choices: [
      'Recorded responses are always more accurate',
      'They keep the tests fast, free and repeatable, so they check your code — parsing, error handling, retries — not the model’s mood',
      'Live models cannot be called from tests',
      'It hides bugs from the developers',
    ],
    answer: 1,
    explanation:
      'A live call is slow, costs money and answers differently each time, which makes unit tests flaky. Recording real responses (including bad ones) and replaying them tests your own logic deterministically. Model quality is measured separately, by the eval suite.',
  },
  {
    id: 'eval-harness-e3',
    categoryId: 'eval-harness',
    difficulty: 'easy',
    prompt: 'What should each case in an eval set contain?',
    choices: [
      'The input, what a good answer must contain or the criteria to grade it, and a tag for the area it covers',
      'Just the input — the model decides what is correct',
      'Only the cases the model already gets right',
      'A screenshot of the UI',
    ],
    answer: 0,
    explanation:
      'An eval case without a reference or grading criteria cannot be scored. Tags (refunds, billing, edge cases…) let the report show where quality moved, not just a single average. Include known failures on purpose — they are the most useful cases.',
  },
  {
    id: 'eval-harness-m1',
    categoryId: 'eval-harness',
    difficulty: 'medium',
    prompt:
      'With no code or prompt changes, the eval score moves between 78% and 83% from one run to the next. What should the harness do about it?',
    choices: [
      'Report only the best run',
      'Ignore it — 5 points is small',
      'Stop running evals, since they are unreliable',
      'Run each case several times, report the average and the spread, and treat differences inside that noise as “no change”',
    ],
    answer: 3,
    explanation:
      'AI outputs vary, so a single run is one sample. Measuring the normal spread tells you how big a change has to be before it means anything. Pin settings such as temperature where you can, and use enough cases that one lucky answer cannot swing the score.',
  },
  {
    id: 'eval-harness-m2',
    categoryId: 'eval-harness',
    difficulty: 'medium',
    prompt:
      'The harness marks an answer as failed unless it matches the expected text exactly. Correct but reworded answers keep failing. What is a better grader?',
    choices: [
      'Lower the pass mark to 10%',
      'Grade by criteria — schema checks, required facts present, forbidden content absent, a calibrated rubric judge — plus a human-reviewed sample',
      'Remove every case that fails',
      'Make the model copy the expected text exactly',
    ],
    answer: 1,
    explanation:
      'Exact match punishes good answers and can pass bad ones that happen to match. Check what matters: structure in code, key facts, things that must never appear, and a judge for tone and helpfulness — spot-checked against human labels so the judge itself stays honest.',
  },
  {
    id: 'eval-harness-m3',
    categoryId: 'eval-harness',
    difficulty: 'medium',
    prompt: 'Where should the eval harness run in the delivery pipeline?',
    choices: [
      'Only when a customer complains',
      'Once, when the feature first launches',
      'On every change to the prompt, model, retrieval data or settings, with a score threshold that blocks the merge — and a larger set nightly and before model upgrades',
      'Only on the developer’s laptop',
    ],
    answer: 2,
    explanation:
      'Evals are the regression suite for AI behaviour, so they run where regression tests run. A fast core set gates each change; the full set runs on a schedule and before risky moves like switching model versions.',
  },
  {
    id: 'eval-harness-h1',
    categoryId: 'eval-harness',
    difficulty: 'hard',
    prompt:
      'After someone edits the grader’s own prompt, the eval score jumps from 70% to 95%. Nothing in the product changed. What is the correct reading?',
    choices: [
      'The measuring tool changed, not the product — version the grader, re-check it against human labels, and never compare scores across grader versions',
      'The product improved by 25 points',
      'The model provider released an update',
      'The eval set is now too easy, so delete it',
    ],
    answer: 0,
    explanation:
      'A grader is an instrument. Change it and every score shifts, which can look exactly like progress. Keep the grader under version control, re-measure its agreement with human judgement, and re-score the old baseline with the new grader before claiming any gain.',
  },
  {
    id: 'eval-harness-h2',
    categoryId: 'eval-harness',
    difficulty: 'hard',
    prompt:
      'You need to test how an agent behaves when the payment API times out. How should the harness do it?',
    choices: [
      'Wait for the real payment API to have an outage',
      'Ask the model what it would do in a timeout',
      'Turn off the internet on the test machine',
      'Give the agent a fake payment tool that returns a scripted timeout, then assert it retries within its limit or reports the failure — and never claims the payment went through',
    ],
    answer: 3,
    explanation:
      'A good harness swaps real tools for fakes that record every call and return scripted results, including errors. That makes rare failures repeatable on demand. The key assertion is honesty: the agent must not tell the user something succeeded when it did not.',
  },
  {
    id: 'eval-harness-h3',
    categoryId: 'eval-harness',
    difficulty: 'hard',
    prompt:
      'To improve answers, a developer copies 30 eval cases, with their ideal answers, into the prompt as examples. The eval score rises sharply. What is wrong?',
    choices: [
      'Nothing — the score went up',
      'The eval set leaked into the prompt, so the model is being tested on questions it was shown the answers to — keep a held-out set that never appears in prompts',
      'Thirty examples is too few',
      'Examples should only be added on Fridays',
    ],
    answer: 1,
    explanation:
      'This is the AI version of testing on your training data. The score now measures memory of the examples, not quality on new questions. Keep eval cases separate from anything used to build the prompt, and refresh the held-out set with real user questions over time.',
  },
];
