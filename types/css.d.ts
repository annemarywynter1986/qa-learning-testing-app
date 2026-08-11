/**
 * Declares CSS imports so `import '@/global.css'` typechecks.
 *
 * `src/constants/theme.ts` imports `global.css` for its side effects — it
 * defines the web font custom properties that `Fonts` reads on the web target.
 * TypeScript needs a declaration for that specifier, which normally arrives via
 * the generated `expo-env.d.ts`. That file is git-ignored (Expo regenerates it
 * on `expo start`), so without this a fresh clone fails `npm run typecheck`
 * until the app has been started once. Declaring it here belongs to us anyway:
 * the CSS import is our code's, not the generated environment's.
 */
declare module '*.css';
