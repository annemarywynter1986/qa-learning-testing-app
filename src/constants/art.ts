/**
 * The app's illustrations: the bug mascot, the game icons, a badge per unit and a
 * banner per section.
 *
 * Masters live in `design/assets` (full size, as generated). These are the
 * shipped copies, resized to the largest size each is drawn at and stored as
 * WebP with transparency, so the whole set stays around 1.4 MB.
 */

import type { CategoryId } from '@/data';

export const Mascot = {
  sitting: require('../../assets/images/mascot/sitting.webp'),
  wave: require('../../assets/images/mascot/wave.webp'),
  celebrate: require('../../assets/images/mascot/celebrate.webp'),
  correct: require('../../assets/images/mascot/correct.webp'),
  oops: require('../../assets/images/mascot/oops.webp'),
  sleepy: require('../../assets/images/mascot/sleepy.webp'),
  magnifier: require('../../assets/images/mascot/magnifier.webp'),
  stopwatch: require('../../assets/images/mascot/stopwatch.webp'),
  star: require('../../assets/images/mascot/star.webp'),
  trophy: require('../../assets/images/mascot/trophy.webp'),
  scoreboard: require('../../assets/images/mascot/scoreboard.webp'),
  flame: require('../../assets/images/mascot/flame.webp'),
} as const;

export const GameIcon = {
  heart: require('../../assets/images/icons/heart.webp'),
  heartBroken: require('../../assets/images/icons/heart-broken.webp'),
  heartEmpty: require('../../assets/images/icons/heart-empty.webp'),
  flame: require('../../assets/images/icons/flame.webp'),
  xp: require('../../assets/images/icons/xp.webp'),
  crown: require('../../assets/images/icons/crown.webp'),
  target: require('../../assets/images/icons/target.webp'),
  stopwatch: require('../../assets/images/icons/stopwatch.webp'),
  trophy: require('../../assets/images/icons/trophy.webp'),
  lightbulb: require('../../assets/images/icons/lightbulb.webp'),
  medalGold: require('../../assets/images/icons/medal-gold.webp'),
  medalSilver: require('../../assets/images/icons/medal-silver.webp'),
  medalBronze: require('../../assets/images/icons/medal-bronze.webp'),
} as const;

export const UnitBadge: Record<CategoryId, number> = {
  smoke: require('../../assets/images/units/smoke.webp'),
  functional: require('../../assets/images/units/functional.webp'),
  regression: require('../../assets/images/units/regression.webp'),
  integration: require('../../assets/images/units/integration.webp'),
  e2e: require('../../assets/images/units/e2e.webp'),
  api: require('../../assets/images/units/api.webp'),
  exploratory: require('../../assets/images/units/exploratory.webp'),
  uat: require('../../assets/images/units/uat.webp'),
  performance: require('../../assets/images/units/performance.webp'),
  accessibility: require('../../assets/images/units/accessibility.webp'),
  security: require('../../assets/images/units/security.webp'),
  triage: require('../../assets/images/units/triage.webp'),
  'ai-validation': require('../../assets/images/units/ai-validation.webp'),
  'ai-testing': require('../../assets/images/units/ai-testing.webp'),
  'ai-safety': require('../../assets/images/units/ai-safety.webp'),
  compliance: require('../../assets/images/units/compliance.webp'),
  release: require('../../assets/images/units/release.webp'),
  change: require('../../assets/images/units/change.webp'),
  network: require('../../assets/images/units/network.webp'),
  'browser-state': require('../../assets/images/units/browser-state.webp'),
  'devtools-tricks': require('../../assets/images/units/devtools-tricks.webp'),
  // Placeholders until the Building with AI units get their own art.
  'prompt-context': require('../../assets/images/units/ai-validation.webp'),
  'eval-harness': require('../../assets/images/units/ai-testing.webp'),
  'agent-loops': require('../../assets/images/units/regression.webp'),
};

/** Keyed by section id (1-8). Each is a 3:1 scene with no text in it. */
export const SectionBanner: Record<number, number> = {
  1: require('../../assets/images/banners/1-core-checks.webp'),
  2: require('../../assets/images/banners/2-under-the-hood.webp'),
  3: require('../../assets/images/banners/3-real-users.webp'),
  4: require('../../assets/images/banners/4-hard-parts.webp'),
  5: require('../../assets/images/banners/5-ai-quality.webp'),
  6: require('../../assets/images/banners/6-shipping.webp'),
  7: require('../../assets/images/banners/7-backend-browser.webp'),
  // Placeholder until Section 8 gets its own scene.
  8: require('../../assets/images/banners/5-ai-quality.webp'),
};

/** Width / height of the section banners. */
export const BANNER_ASPECT = 3;
