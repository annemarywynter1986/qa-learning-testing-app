import type { Question } from '../types';

export const browserStateQuestions: readonly Question[] = [
  {
    id: 'browser-state-e1',
    categoryId: 'browser-state',
    difficulty: 'easy',
    prompt:
      'A button does nothing when clicked, and the Network tab shows no request. Which DevTools tab most likely shows why?',
    choices: [
      'The Console tab — look for a red JavaScript error thrown when you click',
      'The Memory tab',
      'The Application tab’s Manifest',
      'The Network tab’s Timing panel',
    ],
    answer: 0,
    explanation:
      'If no request is sent, the code probably failed before it got that far. A red error in the Console — with its message, file and line — is the single most useful thing to paste into a front-end bug report.',
  },
  {
    id: 'browser-state-e2',
    categoryId: 'browser-state',
    difficulty: 'easy',
    prompt: 'Where in Chrome DevTools can you view and edit the cookies and local storage a site has saved?',
    choices: ['The Elements tab', 'The Performance tab', 'The Application tab (Storage section)', 'The Sources tab'],
    answer: 2,
    explanation:
      'Application (called Storage in Firefox) lists cookies, local storage, session storage and IndexedDB per site. You can read, edit and delete entries there, which makes it the place to set up and reset test states without touching the backend.',
  },
  {
    id: 'browser-state-e3',
    categoryId: 'browser-state',
    difficulty: 'easy',
    prompt:
      'A bug happens only for you, not for colleagues using the same build. What is a quick first check in DevTools?',
    choices: [
      'Reinstall the browser',
      'Clear this site’s storage and cookies (Application → Clear site data) and try again',
      'Report it as a backend outage',
      'Switch to a different laptop',
    ],
    answer: 1,
    explanation:
      'Stale data saved by an older version — a cached setting, an old token, a leftover feature flag — is a common cause of "only on my machine." Clearing site data tests that theory in seconds. If it fixes the problem, that is a real bug too: the app should cope with old saved data.',
  },
  {
    id: 'browser-state-m1',
    categoryId: 'browser-state',
    difficulty: 'medium',
    prompt:
      'Inspecting cookies after login, you see the session cookie does not have the HttpOnly flag. Why does that matter?',
    choices: [
      'Without HttpOnly, JavaScript on the page can read the cookie, so a cross-site scripting bug could steal the session',
      'The cookie will expire sooner',
      'The cookie will not be sent over HTTPS',
      'The site will load more slowly',
    ],
    answer: 0,
    explanation:
      'HttpOnly hides a cookie from page scripts; Secure sends it only over HTTPS; SameSite limits cross-site sending. A session cookie should normally have all three. The Application tab shows these flags as columns, so checking them takes seconds.',
  },
  {
    id: 'browser-state-m2',
    categoryId: 'browser-state',
    difficulty: 'medium',
    prompt:
      'After logging out, you look in local storage and find the user’s access token still saved there. What should you test next?',
    choices: [
      'Nothing — the user is logged out',
      'Whether the page still loads',
      'Whether the token is formatted correctly',
      'Whether that token still works — for example by replaying an API request with it — since logout should invalidate it on the server, not just in the UI',
    ],
    answer: 3,
    explanation:
      'A logout that only hides the UI leaves a working credential on shared or stolen devices. Confirm the server rejects the old token after logout (expect a 401). A token left in storage is also worth reporting on its own.',
  },
  {
    id: 'browser-state-m3',
    categoryId: 'browser-state',
    difficulty: 'medium',
    prompt:
      'A customer reports a bug that only appears in Spanish. What is the fastest way to reproduce it with DevTools?',
    choices: [
      'Ask the customer for their laptop',
      'Find where the language preference is stored — a cookie, local storage entry or request header — change it, and reload',
      'Wait for the translation team',
      'Reinstall the operating system in Spanish',
    ],
    answer: 1,
    explanation:
      'Many user states — language, region, feature flags, onboarding done — live in browser storage or are sent as headers. Editing them in DevTools reaches hard-to-reach states in seconds, without needing a special account or backend access.',
  },
  {
    id: 'browser-state-h1',
    categoryId: 'browser-state',
    difficulty: 'hard',
    prompt:
      'Local storage holds a value {"role": "member"}. You change it to "admin" and reload, and admin menus appear. What is the important follow-up?',
    choices: [
      'Report that the menus look wrong',
      'Change it back and move on, since real users would not do this',
      'Use the admin actions and check whether the server allows them — if the API accepts them, it is a critical authorization flaw',
      'Clear the cache',
    ],
    answer: 2,
    explanation:
      'Showing menus based on client-side data is weak but not yet a breach; the real question is whether the server checks the role itself. Try an admin action and watch the response: a 403 means the server is safe, a 200 means anyone can make themselves an admin.',
  },
  {
    id: 'browser-state-h2',
    categoryId: 'browser-state',
    difficulty: 'hard',
    prompt:
      'The Console shows "Access to fetch at api.example.com has been blocked by CORS policy," and the request shows as failed in the Network tab. Where is the fix usually needed?',
    choices: [
      'In the user’s browser settings',
      'On the API server: its responses must include the right Access-Control-Allow-Origin header for the site’s origin',
      'In the front-end code’s button styles',
      'Nowhere — CORS errors are harmless warnings',
    ],
    answer: 1,
    explanation:
      'CORS is enforced by the browser but configured on the server. A request that works in Postman but fails in the browser with a CORS error is a classic sign. Report it against the API configuration with the origin, the endpoint and the console message.',
  },
  {
    id: 'browser-state-h3',
    categoryId: 'browser-state',
    difficulty: 'hard',
    prompt:
      'Logged in as user A, you see /api/invoices/1043 in the Network tab. In a new tab you change the URL to /api/invoices/1044 and get another customer’s invoice. What is this?',
    choices: [
      'Expected behaviour, because invoice numbers are sequential',
      'A caching problem',
      'A UI bug in the invoice page',
      'An insecure direct object reference (IDOR): the server does not check that the record belongs to the requesting user — a critical security defect',
    ],
    answer: 3,
    explanation:
      'IDOR is one of the most common serious API flaws, and DevTools is enough to find it: take an ID from a request, change it, and see whether the server still answers. Report it privately and urgently, and do not browse other customers’ data beyond what proves the issue.',
  },
];
