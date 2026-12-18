import type { Question } from '../types';

export const devtoolsTricksQuestions: readonly Question[] = [
  {
    id: 'devtools-tricks-e1',
    categoryId: 'devtools-tricks',
    difficulty: 'easy',
    prompt:
      'You want to see how the app behaves for a user on a slow mobile connection. What DevTools feature helps?',
    choices: [
      'Network throttling (for example "Slow 4G") in the Network tab',
      'Zooming the page to 50%',
      'Opening a second browser window',
      'Turning on dark mode',
    ],
    answer: 0,
    explanation:
      'Throttling slows every request to a realistic mobile speed. It exposes missing loading states, double-clicks on slow buttons, timeouts and race conditions that never show on office Wi-Fi.',
  },
  {
    id: 'devtools-tricks-e2',
    categoryId: 'devtools-tricks',
    difficulty: 'easy',
    prompt:
      'In the Network tab, the throttling menu has an "Offline" option. What is it most useful for testing?',
    choices: [
      'Page load speed',
      'Screen-reader support',
      'How the app reacts when the connection drops — error messages, retries and whether unsaved work is lost',
      'Image quality',
    ],
    answer: 2,
    explanation:
      'Real users lose connection in lifts, trains and basements. Going offline mid-task shows whether the app explains what happened, keeps the user’s input and recovers when the connection returns — or just spins forever.',
  },
  {
    id: 'devtools-tricks-e3',
    categoryId: 'devtools-tricks',
    difficulty: 'easy',
    prompt:
      'A developer asks you to "send the exact request that failed." What is the quickest way from the Network tab?',
    choices: [
      'Retype it by hand into an email',
      'Take a screenshot of the page',
      'Describe it in the bug title',
      'Right-click the request → Copy → Copy as cURL (or Copy as fetch), and paste it into the bug',
    ],
    answer: 3,
    explanation:
      'Copy as cURL captures the method, URL, headers and body exactly, so the developer can replay the request in a terminal or import it into Postman. Remove passwords and tokens before posting it anywhere shared.',
  },
  {
    id: 'devtools-tricks-m1',
    categoryId: 'devtools-tricks',
    difficulty: 'medium',
    prompt:
      'You want to see what the page does if the recommendations service fails, without breaking anything on the server. Which DevTools feature fits?',
    choices: [
      'Clearing the browser history',
      'Network request blocking: block that URL pattern and reload',
      'Disabling JavaScript entirely',
      'Turning off the computer’s Wi-Fi',
    ],
    answer: 1,
    explanation:
      'Request blocking fails one specific call while everything else works — exactly what happens when one microservice is down. A good page degrades gracefully: it hides or explains that section instead of breaking entirely.',
  },
  {
    id: 'devtools-tricks-m2',
    categoryId: 'devtools-tricks',
    difficulty: 'medium',
    prompt:
      'You need to see how the UI handles a 500 error, or a product with a 300-character name, but the test backend never returns those. What can DevTools do?',
    choices: [
      'Override the response locally (Chrome’s "Override content"/local overrides) to return the status or data you need',
      'Nothing — you have to wait for backend changes',
      'Edit the page’s HTML in the Elements tab',
      'Change the computer’s clock',
    ],
    answer: 0,
    explanation:
      'Local overrides let you replace a response with your own file, so you can test the front end against data the backend rarely produces: errors, empty lists, huge values, unexpected nulls. Remember the result reflects only the UI — the real backend still needs its own tests.',
  },
  {
    id: 'devtools-tricks-m3',
    categoryId: 'devtools-tricks',
    difficulty: 'medium',
    prompt:
      'A fix was deployed, but you still see the old behaviour. What should you rule out first in DevTools?',
    choices: [
      'That the fix was never written',
      'That the server is down',
      'A stale cached file: enable "Disable cache" in the Network tab (while DevTools is open) and hard-reload',
      'That the bug was fixed in another browser',
    ],
    answer: 2,
    explanation:
      'Browsers and CDNs cache scripts aggressively, so "the fix doesn’t work" is often "you are running yesterday’s code." Disable cache and hard-reload, then confirm in the Network tab that the new file was downloaded rather than served from cache.',
  },
  {
    id: 'devtools-tricks-h1',
    categoryId: 'devtools-tricks',
    difficulty: 'hard',
    prompt:
      'The quantity field won’t let you type more than 10. You copy the "add to cart" request as fetch, change quantity to 500 (and then to -3), and run it in the Console. Why is this a worthwhile test?',
    choices: [
      'It checks whether the server enforces the same rules as the UI — client-side limits are trivial to bypass',
      'It measures how fast the Console runs',
      'It is not worthwhile; users cannot do this',
      'It tests the field’s styling',
    ],
    answer: 0,
    explanation:
      'Any limit enforced only in the browser can be skipped by anyone with DevTools. Replaying a request with edited values tests the real rule on the server: negative quantities, prices, discounts and IDs are classic places where the backend trusts the UI and should not.',
  },
  {
    id: 'devtools-tricks-h2',
    categoryId: 'devtools-tricks',
    difficulty: 'hard',
    prompt:
      'A support engineer needs to see everything that happened in the browser when a bug occurred. What do you attach to the ticket from the Network tab, and what must you be careful about?',
    choices: [
      'A screenshot of the Network tab; nothing to be careful about',
      'A HAR file exported from the Network tab — but it contains cookies, tokens and form data, so sanitise it or share it only through a secure channel',
      'The browser’s history file',
      'A video of the screen with DevTools closed',
    ],
    answer: 1,
    explanation:
      'A HAR (HTTP Archive) records every request and response with timings, which makes problems reproducible. It also captures session cookies and anything typed into forms. Treat it like a password: export sanitised where the browser offers it, strip secrets, and share it securely.',
  },
  {
    id: 'devtools-tricks-h3',
    categoryId: 'devtools-tricks',
    difficulty: 'hard',
    prompt:
      'Using DevTools, you change the price in a checkout request from 49.99 to 0.01 and the order goes through at the lower price. How should you handle it?',
    choices: [
      'Keep the order — it was a test',
      'Mention it casually in the team chat',
      'Report it privately as a critical issue with the exact request and response, cancel the test order, and do not try it again against real payment flows',
      'Try it with larger amounts to measure the impact',
    ],
    answer: 2,
    explanation:
      'The server must calculate prices from its own data, never trust a price the browser sends. Tampering findings are critical and sensitive: report them through the security channel, include the evidence, clean up after yourself, and stay within your test authorisation.',
  },
];
