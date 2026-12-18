import type { Question } from '../types';

export const promptContextQuestions: readonly Question[] = [
  {
    id: 'prompt-context-e1',
    categoryId: 'prompt-context',
    difficulty: 'easy',
    prompt: 'In an AI feature, what is the system prompt?',
    choices: [
      'The first message the user types',
      'Instructions the app sends with every request to set the model’s role, rules and output format',
      'The error message shown when the model fails',
      'A setting that makes the model run faster',
    ],
    answer: 1,
    explanation:
      'The system prompt is written by the team, not the user, and frames every conversation: who the assistant is, what it must and must not do, and how to format answers. It ships like code, so a change to it needs the same testing as a code change.',
  },
  {
    id: 'prompt-context-e2',
    categoryId: 'prompt-context',
    difficulty: 'easy',
    prompt: 'A prompt includes three worked examples of an input and the ideal answer before the real question. What is this technique called, and why use it?',
    choices: [
      'Fine-tuning — it permanently retrains the model',
      'Load testing — it checks the model can handle three requests',
      'Few-shot prompting — the examples show the model the expected format and style',
      'Caching — it stores the answers for later',
    ],
    answer: 2,
    explanation:
      'Few-shot examples teach by showing. They are one of the most reliable ways to get a consistent format or tone. The catch for testers: the model copies the examples closely, so a mistake or a narrow pattern in an example shows up in real answers too.',
  },
  {
    id: 'prompt-context-e3',
    categoryId: 'prompt-context',
    difficulty: 'easy',
    prompt: 'The UI parses the model’s reply as JSON. What is the most reliable way to keep that from breaking?',
    choices: [
      'Use the API’s structured output (JSON schema) mode, and validate every reply against the schema in code',
      'Write “RETURN JSON ONLY” in capital letters in the prompt',
      'Ask the model to double-check its own JSON',
      'Retry until the JSON parses, with no limit',
    ],
    answer: 0,
    explanation:
      'Instructions in the prompt make valid JSON likely, not certain. Structured output modes constrain the reply to a schema, and validating in code catches whatever still slips through. Then the app can retry once or fail gracefully instead of crashing.',
  },
  {
    id: 'prompt-context-m1',
    categoryId: 'prompt-context',
    difficulty: 'medium',
    prompt:
      'A support assistant follows the refund policy early in a chat, but after a long conversation it starts ignoring it. What is the most likely cause, and what should QA add?',
    choices: [
      'The model gets tired — restart the server every hour',
      'The user typed too fast',
      'The policy is wrong and should be rewritten',
      'The conversation outgrew the context window, so early content was trimmed or diluted — add long-conversation tests that check the rules still hold at the end',
    ],
    answer: 3,
    explanation:
      'A model only sees what fits in its context window. Apps trim or summarise old messages to make room, and important instructions can get lost or drowned out. Short test chats never hit this, so long conversations need their own test cases.',
  },
  {
    id: 'prompt-context-m2',
    categoryId: 'prompt-context',
    difficulty: 'medium',
    prompt:
      'A team raises the number of retrieved documents in each prompt from 5 to 20, expecting better answers. Eval scores go down. Why is this plausible?',
    choices: [
      'Twenty documents is over the legal limit',
      'Extra, less relevant passages distract the model and can bury the right one — more context is not automatically better',
      'The eval set must be broken',
      'Models cannot read more than five documents',
    ],
    answer: 1,
    explanation:
      'Context engineering is choosing what the model sees. Padding the prompt with weak matches adds noise, costs more and can push the useful passage into the middle where models attend to it less. Treat “how many documents” as a setting to test with evals, not a dial to max out.',
  },
  {
    id: 'prompt-context-m3',
    categoryId: 'prompt-context',
    difficulty: 'medium',
    prompt:
      'The app builds its prompt by inserting the customer’s name, order notes and address into a template. Which test is most valuable?',
    choices: [
      'Check that the template file exists',
      'Only test with the developer’s own account',
      'Feed in edge-case values — empty fields, very long notes, special characters, notes that read like instructions — and inspect the final assembled prompt',
      'Count the words in the template',
    ],
    answer: 2,
    explanation:
      'The model never sees the template, only the assembled result. Logging or snapshotting that final prompt shows missing fields, broken formatting and user text that could be read as an instruction. It is ordinary input testing, applied to the prompt.',
  },
  {
    id: 'prompt-context-h1',
    categoryId: 'prompt-context',
    difficulty: 'hard',
    prompt:
      'The team has rewritten the prompt five times, but the assistant still quotes last year’s return policy. What should QA look at next?',
    choices: [
      'The context the model is given — the retrieval index probably still holds the old policy document',
      'A sixth rewording of the prompt',
      'A larger model',
      'Lowering the temperature to zero',
    ],
    answer: 0,
    explanation:
      'A model answers from what it is shown. If the retrieved content is stale, no wording fixes it. Check what actually reached the model for that question, then fix the source and its refresh process, and add an eval case so the old policy can never come back unnoticed.',
  },
  {
    id: 'prompt-context-h2',
    categoryId: 'prompt-context',
    difficulty: 'hard',
    prompt:
      'An assistant now remembers facts about each user between sessions. Which set of tests matters most?',
    choices: [
      'Check the memory loads in under a second',
      'Check it remembers the user’s name',
      'Check the memory feature can be switched off by developers',
      'Check that a corrected fact replaces the old one, one user’s memories never reach another user, and users can see and delete what is stored',
    ],
    answer: 3,
    explanation:
      'Memory is context that outlives the conversation, so its failures last too. Stale facts keep coming back, a mix-up between accounts is a privacy incident, and users need to see and remove what is kept. Test updates, isolation and deletion, not just recall.',
  },
  {
    id: 'prompt-context-h3',
    categoryId: 'prompt-context',
    difficulty: 'hard',
    prompt:
      'A developer adds “Think step by step and explain your reasoning” to a prompt whose reply is parsed by code. The parser starts failing on some requests. What is the lesson?',
    choices: [
      'Step-by-step reasoning should never be used',
      'Any prompt change can change the output’s shape, so it must pass the parsing and schema tests plus the eval suite — and reasoning should be kept apart from the structured answer',
      'The parser should be deleted',
      'Only the model provider can fix this',
    ],
    answer: 1,
    explanation:
      'A wording tweak aimed at quality changed the format. Prompts act like global configuration: every change runs the same gates as code. A common fix is a separate field for reasoning, or structured output, so the part the code reads stays clean.',
  },
];
