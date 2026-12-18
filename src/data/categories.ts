import type { Category, CategoryId } from './types';

/**
 * Accents carry an explicit light/dark pair: the light value is dark enough to
 * read on white, the dark value bright enough to read on near-black.
 */
export const CATEGORIES: readonly Category[] = [
  {
    id: 'smoke',
    name: 'Smoke & Sanity',
    blurb: 'Is the build stable enough to test at all?',
    symbol: 'flame.fill',
    accent: { light: '#E04E14', dark: '#FF9066' },
  },
  {
    id: 'functional',
    name: 'Functional',
    blurb: 'Does each feature match its acceptance criteria?',
    symbol: 'checklist',
    accent: { light: '#1668C4', dark: '#6BB6F7' },
  },
  {
    id: 'regression',
    name: 'Regression',
    blurb: 'Did the change break anything that used to work?',
    symbol: 'arrow.triangle.2.circlepath',
    accent: { light: '#7B1FA2', dark: '#CB84D9' },
  },
  {
    id: 'integration',
    name: 'Integration',
    blurb: 'Do the pieces agree once they talk to each other?',
    symbol: 'puzzlepiece.extension.fill',
    accent: { light: '#00798C', dark: '#54D6E8' },
  },
  {
    id: 'e2e',
    name: 'End-to-End',
    blurb: 'Can a real user finish the whole journey?',
    symbol: 'point.topleft.down.curvedto.point.bottomright.up',
    accent: { light: '#C25E00', dark: '#FFB65C' },
  },
  {
    id: 'api',
    name: 'API',
    blurb: 'Testing the contract underneath the interface.',
    symbol: 'arrow.left.arrow.right',
    accent: { light: '#2E7D32', dark: '#8BD48F' },
  },
  {
    id: 'exploratory',
    name: 'Exploratory',
    blurb: 'Going off-script to find what the script missed.',
    symbol: 'binoculars.fill',
    accent: { light: '#C2185B', dark: '#F888AC' },
  },
  {
    id: 'uat',
    name: 'Acceptance & UAT',
    blurb: 'Does the business agree this is what they wanted?',
    symbol: 'checkmark.seal.fill',
    accent: { light: '#00695C', dark: '#5DC7B8' },
  },
  {
    id: 'performance',
    name: 'Performance',
    blurb: 'Fast enough, and still standing under load.',
    symbol: 'speedometer',
    accent: { light: '#C62828', dark: '#FB8C8C' },
  },
  {
    id: 'accessibility',
    name: 'Accessibility',
    blurb: 'Usable by everyone, not just a mouse and good eyes.',
    // `accessibility` needs SF Symbols 5 (iOS 17); `figure.wave` reads the same
    // and is available further back.
    symbol: 'figure.wave',
    accent: { light: '#303F9F', dark: '#8B96DB' },
  },
  {
    id: 'security',
    name: 'Security',
    blurb: 'Can someone do what they should not be able to do?',
    symbol: 'lock.shield.fill',
    accent: { light: '#512DA8', dark: '#A48FDC' },
  },
  {
    id: 'triage',
    name: 'Bugs & Triage',
    blurb: 'Writing it up, sizing it, and knowing what ships.',
    symbol: 'ladybug.fill',
    accent: { light: '#455A64', dark: '#9FB3BD' },
  },
  {
    id: 'ai-validation',
    name: 'AI Output Validation',
    blurb: 'Is the answer correct, grounded, and measured honestly?',
    symbol: 'text.magnifyingglass',
    accent: { light: '#795548', dark: '#C9A594' },
  },
  {
    id: 'ai-testing',
    name: 'Testing AI Features',
    blurb: 'Best practices for software that never answers the same way twice.',
    symbol: 'brain.head.profile',
    accent: { light: '#5F6B10', dark: '#C7D46A' },
  },
  {
    id: 'ai-safety',
    name: 'AI Safety & Risk',
    blurb: 'Injection, leaks, bias, and guardrails that hold.',
    symbol: 'exclamationmark.shield.fill',
    accent: { light: '#8D1F4C', dark: '#F08DB4' },
  },
  {
    id: 'compliance',
    name: 'Compliance & Governance',
    blurb: 'Evidence, controls and data rules an auditor will ask about.',
    symbol: 'building.columns.fill',
    accent: { light: '#0D5C7A', dark: '#6CC3E0' },
  },
  {
    id: 'release',
    name: 'Release Readiness',
    blurb: 'Is it ready to ship, and who decides?',
    symbol: 'flag.checkered',
    accent: { light: '#8A6100', dark: '#F2C14E' },
  },
  {
    id: 'change',
    name: 'Change Management',
    blurb: 'Making change safe without making it slow.',
    symbol: 'arrow.triangle.branch',
    accent: { light: '#2F6B4F', dark: '#7FD1AA' },
  },
  {
    id: 'network',
    name: 'The Network Tab',
    blurb: 'Reading the requests and responses behind every click.',
    symbol: 'network',
    accent: { light: '#1F5FA8', dark: '#8DB9F0' },
  },
  {
    id: 'browser-state',
    name: 'Console, Storage & Cookies',
    blurb: 'Errors, saved state and sessions the page keeps in the browser.',
    symbol: 'externaldrive.fill',
    accent: { light: '#6D4C9F', dark: '#C2A8EC' },
  },
  {
    id: 'devtools-tricks',
    name: 'Breaking It on Purpose',
    blurb: 'Throttling, blocking, overriding and replaying requests.',
    symbol: 'wrench.and.screwdriver.fill',
    accent: { light: '#B0431E', dark: '#F59B78' },
  },
  {
    id: 'prompt-context',
    name: 'Prompt & Context Engineering',
    blurb: 'What the model is told, what it is shown, and how to test both.',
    symbol: 'text.bubble.fill',
    accent: { light: '#B5376B', dark: '#F59BBE' },
  },
  {
    id: 'eval-harness',
    name: 'Test Harnesses for AI',
    blurb: 'Repeatable runs, fair scoring and fake tools for AI features.',
    symbol: 'testtube.2',
    accent: { light: '#3E7C17', dark: '#9AD872' },
  },
  {
    id: 'agent-loops',
    name: 'Agent Loops',
    blurb: 'Step limits, retries and stop conditions for agents that act.',
    symbol: 'repeat.circle.fill',
    accent: { light: '#5B4BC4', dark: '#ADA4F2' },
  },
];

export const CATEGORY_BY_ID: Record<CategoryId, Category> = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category])
) as Record<CategoryId, Category>;

export const getCategory = (id: CategoryId) => CATEGORY_BY_ID[id];
