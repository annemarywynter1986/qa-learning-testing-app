import type { Question } from '../types';

export const networkQuestions: readonly Question[] = [
  {
    id: 'network-e1',
    categoryId: 'network',
    difficulty: 'easy',
    prompt:
      'You click "Save" on a profile form and nothing visible happens. Where in browser DevTools do you look first to see whether a request reached the server?',
    choices: ['The Elements tab', 'The Network tab', 'The Sources tab', 'The Lighthouse tab'],
    answer: 1,
    explanation:
      'Open DevTools (F12, or Cmd+Option+I on a Mac), go to Network, and click Save again. No new row means the front end never sent anything; a row tells you what was sent and how the server answered. Either way you now know which side to report against.',
  },
  {
    id: 'network-e2',
    categoryId: 'network',
    difficulty: 'easy',
    prompt:
      'The Network tab is flooded with images, fonts and scripts. How do you see only the calls to the backend API?',
    choices: [
      'Close and reopen DevTools',
      'Switch to the Console tab',
      'Use the Fetch/XHR filter, and type part of the endpoint (such as "/api/") into the filter box',
      'Reload the page several times',
    ],
    answer: 2,
    explanation:
      'Fetch/XHR shows only requests made by JavaScript, which is where API calls live. Typing in the filter box narrows further by URL. Together they turn hundreds of rows into the handful you care about.',
  },
  {
    id: 'network-e3',
    categoryId: 'network',
    difficulty: 'easy',
    prompt:
      'Clicking "Place order" navigates to a confirmation page, and the order request disappears from the Network tab before you can read it. What setting fixes this?',
    choices: [
      'Disable cache',
      'Preserve log',
      'Offline mode',
      'Group by frame',
    ],
    answer: 1,
    explanation:
      'By default the Network tab clears on every navigation. "Preserve log" keeps requests across page loads and redirects, which you need for any flow that moves between pages — login, checkout, form submits.',
  },
  {
    id: 'network-m1',
    categoryId: 'network',
    difficulty: 'medium',
    prompt:
      'You select a request in the Network tab. Which panel shows exactly what the browser sent in the request body — for example, the form fields of a POST?',
    choices: [
      'Payload',
      'Preview',
      'Timing',
      'Initiator',
    ],
    answer: 0,
    explanation:
      'Payload shows the request body and query parameters as sent. Preview and Response show what came back; Headers shows both sides’ headers. Comparing Payload with what you typed is how you catch a field the UI forgot to send or sent in the wrong format.',
  },
  {
    id: 'network-m2',
    categoryId: 'network',
    difficulty: 'medium',
    prompt:
      'The screen shows "Something went wrong." In the Network tab, the request returned 422 with the body {"error": "postcode is invalid"}. How should the bug be written up?',
    choices: [
      'As a backend crash, since an error came back',
      'As "the page shows an error" with a screenshot',
      'As a network outage',
      'The server validated the input correctly, but the UI showed a generic message instead of the specific error — include the request, the 422 response and the steps',
    ],
    answer: 3,
    explanation:
      'A 4xx with a clear message means the server did its job; the defect is that the UI threw the message away. Including the status code, response body and request turns a vague "something went wrong" into a bug the right developer can fix in minutes.',
  },
  {
    id: 'network-m3',
    categoryId: 'network',
    difficulty: 'medium',
    prompt:
      'A search results page feels slow. In the Network tab, one API request shows 4.8 seconds, most of it as "Waiting for server response." What does that suggest?',
    choices: [
      'The time is spent on the server producing the response, so the backend is the place to investigate',
      'The user’s internet connection is slow',
      'The images are too large',
      'The browser is rendering slowly',
    ],
    answer: 0,
    explanation:
      'The Timing breakdown separates the phases. Long "waiting for server response" (time to first byte) points at the server — a slow query, a missing index, a slow downstream call. Long content download would point at response size instead.',
  },
  {
    id: 'network-h1',
    categoryId: 'network',
    difficulty: 'hard',
    prompt:
      'Typing quickly in a search box, you notice in the Network tab that the results shown belong to an older search term. What is the likely defect, and what evidence proves it?',
    choices: [
      'The database is out of date; check the response dates',
      'A race condition: an earlier, slower request finishes after a later one and overwrites the results — the Network tab’s ordering and timings show the responses arriving out of order',
      'The cache is too large; clear it',
      'The font failed to load',
    ],
    answer: 1,
    explanation:
      'Every keystroke can fire a request, and responses do not have to arrive in order. If the UI shows whichever arrives last, a slow early query wins. The waterfall shows it clearly; the fix is to cancel or ignore stale requests. Throttling the network makes it easy to reproduce.',
  },
  {
    id: 'network-h2',
    categoryId: 'network',
    difficulty: 'hard',
    prompt:
      'Clicking "Pay" once shows two identical POST /orders requests in the Network tab, both returning 201 Created. Why does this matter, and what should be checked?',
    choices: [
      'It does not matter, because both requests succeeded',
      'It is just how browsers retry requests',
      'The customer may be charged twice; check for duplicate orders, and whether the button is disabled after the first click and the API rejects duplicates (for example with an idempotency key)',
      'It means the server is fast',
    ],
    answer: 2,
    explanation:
      'Two 201s mean two orders were created. The UI should prevent a double submit, and the API should be idempotent so a repeated request cannot create a second order or charge. Check both sides — a fix on only one leaves the hole open.',
  },
  {
    id: 'network-h3',
    categoryId: 'network',
    difficulty: 'hard',
    prompt:
      'Loading the "My orders" page, the response to GET /api/orders contains every user’s orders, and the UI quietly filters them down to yours. What kind of defect is this?',
    choices: [
      'A performance issue only — the payload is large',
      'A cosmetic issue, since users see only their own orders',
      'No defect, because the UI is correct',
      'A data exposure security defect: filtering must happen on the server, because anyone can read the full response in DevTools',
    ],
    answer: 3,
    explanation:
      'Anything the server sends to the browser is visible to the user, whatever the UI chooses to display. Checking responses for data the user should not have — other users’ records, internal fields, tokens — is one of the most valuable things a tester can do with the Network tab.',
  },
];
