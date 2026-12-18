import type { Question } from '../types';

export const complianceQuestions: readonly Question[] = [
  {
    id: 'compliance-e1',
    categoryId: 'compliance',
    difficulty: 'easy',
    prompt:
      'An auditor asks the team to prove that release 4.2 was tested before it shipped. What do they actually need to see?',
    choices: [
      'A statement from the QA lead that testing was done',
      'Records showing which tests ran, against which build, with what result, when and by whom — linked to the requirements they cover',
      'The number of testers on the team',
      'A demo of the release working today',
    ],
    answer: 1,
    explanation:
      'Audits run on evidence, not assurances. Test results tied to a specific build, a date, a person or pipeline, and the requirement they cover form an audit trail. If it is not recorded, for audit purposes it did not happen.',
  },
  {
    id: 'compliance-e2',
    categoryId: 'compliance',
    difficulty: 'easy',
    prompt:
      'A developer offers to copy the production database into the test environment "so the data is realistic." It holds customer names, addresses and payment details. What is the main concern?',
    choices: [
      'The test environment will run slowly',
      'The copy will take too long',
      'Personal data would sit in a less-protected environment, likely breaching privacy rules such as GDPR — use masked or synthetic data instead',
      'Testers might change the data',
    ],
    answer: 2,
    explanation:
      'Privacy laws apply wherever the data lives, and test environments usually have weaker access controls, more people with access and more copies. Masked or synthetic data gives realistic shapes and volumes without exposing real people.',
  },
  {
    id: 'compliance-e3',
    categoryId: 'compliance',
    difficulty: 'easy',
    prompt: 'What is a requirements traceability matrix used for?',
    choices: [
      'Mapping each requirement to the tests that cover it and their results, so gaps and coverage are visible',
      'Tracking how long each tester spends on a task',
      'Listing the servers each test runs on',
      'Ranking bugs by severity',
    ],
    answer: 0,
    explanation:
      'Traceability answers two questions an auditor or release manager will ask: "Is every requirement tested?" and "If this test fails, which requirement is at risk?" In regulated work it is often a mandatory deliverable.',
  },
  {
    id: 'compliance-m1',
    categoryId: 'compliance',
    difficulty: 'medium',
    prompt:
      'Testing a healthcare app, a tester attaches a screenshot to a bug ticket. The screenshot shows a real patient’s name and diagnosis. What should happen?',
    choices: [
      'Nothing — the ticketing tool is internal',
      'Remove the attachment, report the exposure through the privacy process, and use redacted or synthetic patient data from now on',
      'Blur the name but keep the diagnosis visible',
      'Move the ticket to a private project and continue',
    ],
    answer: 1,
    explanation:
      'Protected health information in a tool not approved for it is a potential breach under rules like HIPAA, even when the tool is internal. Treat it as an incident: remove it, report it, and fix the root cause — the test data — so it cannot recur.',
  },
  {
    id: 'compliance-m2',
    categoryId: 'compliance',
    difficulty: 'medium',
    prompt:
      'On a financial system subject to SOX, a developer writes a change, approves their own pull request, and deploys it. The change works. Should QA raise it?',
    choices: [
      'No — the change works, so there is no problem',
      'No — only auditors check approvals',
      'Only if a bug is found later',
      'Yes — separation of duties requires someone other than the author to review and approve, and the missing approval is itself the finding',
    ],
    answer: 3,
    explanation:
      'Many controls are about the process, not the outcome. A working change that skipped independent review is still a control failure in a SOX audit. Raise it, and suggest the platform enforce the rule — for example, branch protection that blocks self-approval.',
  },
  {
    id: 'compliance-m3',
    categoryId: 'compliance',
    difficulty: 'medium',
    prompt:
      'A government contract requires WCAG 2.1 AA conformance. How should that shape the test plan?',
    choices: [
      'Test against the specific AA success criteria, using automated scans plus manual and assistive-technology checks, and record conformance evidence',
      'Run one automated accessibility scan and attach the score',
      'Ask a few colleagues whether the pages look clear',
      'Leave accessibility until after launch',
    ],
    answer: 0,
    explanation:
      'A contractual standard defines exactly what "done" means. Automated tools catch only part of WCAG, so keyboard, screen-reader and contrast checks are needed too. Documented results — often an accessibility conformance report — are what the customer will ask for.',
  },
  {
    id: 'compliance-h1',
    categoryId: 'compliance',
    difficulty: 'hard',
    prompt:
      'Every release, QA spends two days collecting screenshots and spreadsheets for the auditors, which delays shipping. What is the best long-term fix?',
    choices: [
      'Ask auditors to accept less evidence',
      'Hire a contractor to take the screenshots',
      'Capture evidence automatically in the pipeline — test reports, approvals, build IDs and timestamps — stored where it cannot be edited',
      'Collect evidence only for every other release',
    ],
    answer: 2,
    explanation:
      'Evidence produced as a by-product of the pipeline is more complete, more trustworthy and free at release time. This is compliance as code: the controls run on every change, and the audit trail builds itself instead of being reconstructed by hand.',
  },
  {
    id: 'compliance-h2',
    categoryId: 'compliance',
    difficulty: 'hard',
    prompt:
      'An audit trail shows that, the day before release, someone edited a failing test to skip its key assertion. The pipeline then went green. Which control was missing?',
    choices: [
      'A faster test runner',
      'Review and approval for changes to test code, the same as for product code',
      'More test cases',
      'A rule that tests must never fail',
    ],
    answer: 1,
    explanation:
      'Tests are evidence, so changing a test changes the evidence. Test code needs the same peer review, protected branches and history as product code. Otherwise a green pipeline proves only that someone made it green.',
  },
  {
    id: 'compliance-h3',
    categoryId: 'compliance',
    difficulty: 'hard',
    prompt:
      'Company policy says every change needs a full manual regression with signed test scripts. The change in front of you fixes a typo on a marketing page. What should QA propose?',
    choices: [
      'Run the full regression — policy is policy',
      'Skip testing this change without telling anyone',
      'Refuse to test until the policy is removed',
      'Work with compliance to define risk tiers in the policy, so low-risk changes follow a lighter, pre-approved test path that is still documented',
    ],
    answer: 3,
    explanation:
      'Good governance is proportional to risk. A one-size policy either slows trivial changes or gets quietly ignored, which is worse. Agreeing tiers with compliance keeps every change controlled and evidenced while sending effort where the risk is.',
  },
];
