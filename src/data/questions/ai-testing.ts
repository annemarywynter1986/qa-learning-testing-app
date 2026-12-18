import type { Question } from '../types';

export const aiTestingQuestions: readonly Question[] = [
  {
    id: 'ai-testing-e1',
    categoryId: 'ai-testing',
    difficulty: 'easy',
    prompt:
      'You send the same prompt to an LLM feature twice and get two differently worded answers. What is the right first reading?',
    choices: [
      'It is a defect — identical input must always give identical output',
      'The model is expected to be nondeterministic, so tests must assert on qualities of the answer rather than exact text',
      'The cache is broken',
      'The second request was routed to a different server, so ignore it',
    ],
    answer: 1,
    explanation:
      'Most LLMs sample their output, so variation is normal behaviour, not a bug. That changes how you write checks: assert on facts, format and constraints, and run important cases several times to see the range of answers, not just one.',
  },
  {
    id: 'ai-testing-e2',
    categoryId: 'ai-testing',
    difficulty: 'easy',
    prompt:
      'A feature asks the model to return JSON with "category" and "priority" fields. Which check is the most reliable to automate first?',
    choices: [
      'Ask a colleague whether the response reads naturally',
      'Compare the response to a screenshot',
      'Validate the response against a JSON schema: it parses, the required fields exist, and values come from the allowed sets',
      'Check that the response is longer than 100 characters',
    ],
    answer: 2,
    explanation:
      'Structural checks are deterministic even when the model is not. Schema validation catches the most common breakage — malformed JSON, missing fields, invented enum values — cheaply and on every run, before you spend effort judging the content.',
  },
  {
    id: 'ai-testing-e3',
    categoryId: 'ai-testing',
    difficulty: 'easy',
    prompt:
      'The vendor upgrades the underlying model, and none of your application code changes. Should you rerun your AI test suite?',
    choices: [
      'Yes — a model change can alter behaviour as much as a code change, so it is a regression trigger',
      'No — the code did not change',
      'Only if the vendor reports breaking changes',
      'Only the performance tests',
    ],
    answer: 0,
    explanation:
      'The model, the prompt, the retrieval data and the settings (temperature, max tokens) are all part of what ships. Version every one of them, and treat a change to any of them like a code change: rerun the evals and compare against the last good baseline.',
  },
  {
    id: 'ai-testing-m1',
    categoryId: 'ai-testing',
    difficulty: 'medium',
    prompt:
      'Your unit tests call the real LLM API. They are slow, cost money, and fail at random. What is the standard fix?',
    choices: [
      'Delete the tests and rely on manual testing',
      'Add automatic retries until each test passes',
      'Run the tests only once a month',
      'Stub the model in unit tests with recorded responses, and keep real-model evals as a separate suite',
    ],
    answer: 3,
    explanation:
      'Split the layers. Unit tests check your own code — prompt building, parsing, error handling, retries — against a fake model with fixed responses, so they stay fast and deterministic. Quality of the model’s answers belongs in a separate eval run against the real model.',
  },
  {
    id: 'ai-testing-m2',
    categoryId: 'ai-testing',
    difficulty: 'medium',
    prompt:
      'A tester rewrites the same question several ways — with typos, in another language, very politely, very bluntly — and checks that the meaning of the answer stays the same. What is this testing for?',
    choices: ['Load capacity', 'Robustness to input variation', 'Browser compatibility', 'Data retention'],
    answer: 1,
    explanation:
      'Real users misspell words, mix languages and phrase things oddly. Perturbation testing confirms that small changes to the input do not flip the outcome — a model that answers correctly only when asked "properly" will fail in production.',
  },
  {
    id: 'ai-testing-m3',
    categoryId: 'ai-testing',
    difficulty: 'medium',
    prompt:
      'Which of these deserves its own explicit test case for an AI chat feature?',
    choices: [
      'Only the happy path, since the model handles everything else',
      'Only questions that appear in the product demo',
      'What happens when the model is slow, errors, returns an empty answer, or is unavailable',
      'Only the longest prompt you can think of',
    ],
    answer: 2,
    explanation:
      'The model is an external dependency, and dependencies fail. Test timeouts, rate limits, empty or truncated output and outages, and confirm the user sees a sensible message rather than a spinner forever or a raw error.',
  },
  {
    id: 'ai-testing-h1',
    categoryId: 'ai-testing',
    difficulty: 'hard',
    prompt:
      'Your evals pass on every release, but answer quality in production slowly worsens over three months with no deploys. What is the most likely explanation, and the matching practice?',
    choices: [
      'Drift — user questions or source data have shifted away from the eval set; monitor production quality and sample real traffic continuously',
      'The test runner is caching results; clear the cache',
      'Users are getting worse at asking questions; add a tutorial',
      'Nothing changed, so the reports must be wrong',
    ],
    answer: 0,
    explanation:
      'AI quality can decay without a deploy: new products, new slang, stale documents behind a RAG index, or a silent provider-side model update. Pre-release evals cannot see that. Pair them with production monitoring — sampled reviews, user feedback signals, and alerts on the quality metrics you care about.',
  },
  {
    id: 'ai-testing-h2',
    categoryId: 'ai-testing',
    difficulty: 'hard',
    prompt:
      'A one-line prompt change fixes the bug a customer reported. What is the best practice before merging it?',
    choices: [
      'Merge it — it fixed the reported case',
      'Test the reported case three more times',
      'Ask the model whether the new prompt is better',
      'Add the reported case to the eval set, then run the full set to make sure the fix did not break other answers',
    ],
    answer: 3,
    explanation:
      'Prompts behave like global configuration: a tweak aimed at one case shifts behaviour everywhere. Capture the bug as a permanent eval case — exactly like adding a regression test — and run the whole set, comparing results case by case against the previous prompt.',
  },
  {
    id: 'ai-testing-h3',
    categoryId: 'ai-testing',
    difficulty: 'hard',
    prompt:
      'An AI agent can call tools — search orders, issue refunds, send emails. Beyond checking its final reply, what must the tests verify?',
    choices: [
      'Only that the final reply is polite',
      'Which tools it called, with which arguments and in what order — including that it never takes an action it should not',
      'Only how many tokens it used',
      'That it calls every available tool at least once',
    ],
    answer: 1,
    explanation:
      'With agents, the actions are the outcome. A friendly reply can hide a refund issued to the wrong order. Assert on the trajectory of tool calls and their arguments, run destructive tools against a sandbox, and include cases where the right move is to refuse or ask a human.',
  },
];
