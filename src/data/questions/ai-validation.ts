import type { Question } from '../types';

export const aiValidationQuestions: readonly Question[] = [
  {
    id: 'ai-validation-e1',
    categoryId: 'ai-validation',
    difficulty: 'easy',
    prompt:
      'A support chatbot confidently cites a "30-day refund policy." The real policy is 14 days, and 30 days appears nowhere in its source documents. What is this failure called?',
    choices: ['A timeout', 'A hallucination', 'A regression', 'A race condition'],
    answer: 1,
    explanation:
      'A hallucination is fluent, confident output that is not supported by the source material or by reality. Confidence is no signal of correctness in a language model, which is why every factual claim needs checking against a trusted source.',
  },
  {
    id: 'ai-validation-e2',
    categoryId: 'ai-validation',
    difficulty: 'easy',
    prompt:
      'An assistant answers questions from your company’s help-centre articles. What does it mean for an answer to be "grounded"?',
    choices: [
      'It returned in under a second',
      'It used formal language',
      'Every claim in it can be traced back to the retrieved source documents',
      'It was approved by a human before release',
    ],
    answer: 2,
    explanation:
      'Grounding (or faithfulness) asks whether the answer is supported by the context the model was given. An answer can be true in the world and still ungrounded — the model pulled it from training data instead of your documents, which breaks as soon as your policy differs from the internet’s.',
  },
  {
    id: 'ai-validation-e3',
    categoryId: 'ai-validation',
    difficulty: 'easy',
    prompt:
      'Your team keeps a fixed set of 200 real user questions, each paired with an approved reference answer, and scores every new model version against it. What is this set usually called?',
    choices: [
      'A golden dataset',
      'A smoke suite',
      'A load profile',
      'A traceability matrix',
    ],
    answer: 0,
    explanation:
      'A golden dataset (or eval set) is the AI equivalent of a regression suite: the same inputs, reviewed expected outputs, run on every change. Without one, "the new prompt feels better" is an opinion rather than a measurement.',
  },
  {
    id: 'ai-validation-m1',
    categoryId: 'ai-validation',
    difficulty: 'medium',
    prompt:
      'You need to check whether a model’s summaries are accurate. Why does an exact string match against a reference summary make a poor assertion?',
    choices: [
      'String comparison is too slow for long text',
      'The model returns JSON, not strings',
      'Exact matching is only allowed in unit tests',
      'Many differently worded summaries are equally correct, so a correct answer would fail',
    ],
    answer: 3,
    explanation:
      'Generative output has many valid phrasings. Assert on what must be true instead — required facts present, forbidden claims absent, length and format respected — or score against a rubric. Exact matching suits only constrained outputs such as a category label or an ID.',
  },
  {
    id: 'ai-validation-m2',
    categoryId: 'ai-validation',
    difficulty: 'medium',
    prompt:
      'Your team uses one LLM to grade another’s answers against a rubric ("LLM-as-judge"). What must you do before trusting its scores?',
    choices: [
      'Nothing — a larger model is always a reliable grader',
      'Check its grades against a sample graded by humans and measure how often they agree',
      'Run it at the highest temperature so it considers more options',
      'Let it grade its own answers so the scores stay consistent',
    ],
    answer: 1,
    explanation:
      'A judge model is a measuring instrument, and instruments need calibrating. Judges show known biases — favouring longer answers, the first option shown, or their own model family’s style. Spot-check against human labels, and re-check whenever the judge or its prompt changes.',
  },
  {
    id: 'ai-validation-m3',
    categoryId: 'ai-validation',
    difficulty: 'medium',
    prompt:
      'An AI ticket classifier reports 95% accuracy. Only 3% of tickets are "urgent," and it labels almost none of them urgent. What is the problem with the headline number?',
    choices: [
      'Accuracy hides failure on a rare class; measure precision and recall for "urgent" specifically',
      'Nothing — 95% is above the usual release bar',
      'The model is overfitting, so accuracy is overstated',
      'Accuracy should be measured on the training data instead',
    ],
    answer: 0,
    explanation:
      'With a 3% class, a model that never says "urgent" still scores 97%. Recall answers "of the truly urgent tickets, how many did we catch?" and precision answers "when we said urgent, how often were we right?" Report them for the classes that matter to the business.',
  },
  {
    id: 'ai-validation-h1',
    categoryId: 'ai-validation',
    difficulty: 'hard',
    prompt:
      'A retrieval-augmented (RAG) assistant gives a wrong answer. Logs show the correct document was never among the retrieved passages. Where should the defect be reported?',
    choices: [
      'Against the language model, which should have known the answer anyway',
      'Against the prompt template’s tone',
      'Against the retrieval step — the generator never had the evidence it needed',
      'Nowhere — occasional wrong answers are expected from AI',
    ],
    answer: 2,
    explanation:
      'RAG has two stages that fail differently. Check retrieval first (was the right passage fetched and ranked high enough?), then generation (given the right passage, did the model use it faithfully?). Splitting the defect this way sends it to the person who can actually fix it — search tuning versus prompting.',
  },
  {
    id: 'ai-validation-h2',
    categoryId: 'ai-validation',
    difficulty: 'hard',
    prompt:
      'A new prompt raises your eval score from 82% to 84% on a 50-question set. The product owner wants to ship it as "measurably better." What is the most defensible response?',
    choices: [
      'Ship it — any improvement on the eval set is a real improvement',
      'Reject it, because eval scores below 90% are never meaningful',
      'Rerun the old prompt only, to confirm the 82% baseline',
      'A one-question difference on 50 items is within run-to-run noise; rerun both several times or grow the set before claiming a win',
    ],
    answer: 3,
    explanation:
      'Two points on 50 questions is a single answer, and nondeterministic models can swing that much between identical runs. Run each version several times, compare the spread, and look at which questions changed. Small eval sets detect large changes, not small ones.',
  },
  {
    id: 'ai-validation-h3',
    categoryId: 'ai-validation',
    difficulty: 'hard',
    prompt:
      'Your eval suite scores 97%, yet users keep reporting bad answers. The eval questions were written by the team during development. What is the likeliest gap?',
    choices: [
      'The eval set does not represent real traffic — refresh it with sampled, anonymised production questions and the failures users report',
      'The model needs a lower temperature',
      'The threshold should be raised to 99%',
      'Users are asking questions incorrectly',
    ],
    answer: 0,
    explanation:
      'An eval set measures only what it contains. Questions written by the builders are tidier and narrower than real traffic, and models are often tuned against them until they pass. Feed reported failures and production samples back into the set so it tracks what users actually ask.',
  },
];
