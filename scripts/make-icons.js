/**
 * NOTE: superseded. The shipped icons now come from the illustrated mascot
 * (masters in design/assets, not in git). Running this script replaces them
 * with the original flat bug icon.
 *
 * Renders the app icon set from one SVG source.
 *
 * The mascot is a bug — the universal shorthand for testing, and a friendlier
 * subject than a checklist at 40px. It is drawn as a single white silhouette on
 * the brand teal so it survives being shrunk to a home-screen tile: one shape,
 * maximum contrast, no thin strokes, no text.
 *
 * Run with: node scripts/make-icons.js
 * Rendering goes through Playwright's bundled Chromium, already a dev
 * dependency for the web e2e suite, so this needs no extra tooling.
 */

const path = require('node:path');
const { chromium } = require('playwright');

const OUT = path.join(__dirname, '..', 'assets', 'images');

/** Brand teal, matching `brandBright` / `tint` in src/constants/theme.ts. */
const BRAND_LIGHT = '#16A9B5';
const BRAND_DARK = '#0E7C86';

/**
 * The mascot, centred in a 1024 box.
 *
 * `scale` shrinks it about the centre: iOS art fills most of the tile, while an
 * Android adaptive foreground has to stay inside the central 66% or the
 * launcher's mask crops it.
 *
 * `fill` paints the bug and `hole` paints the parts that read as cut-outs (eyes,
 * spots, wing seam). Setting `hole` to the background colour gives the layered
 * look; setting it equal to `fill` yields a flat silhouette for the Android
 * monochrome layer.
 */
const mascot = ({ scale = 1, fill = '#FFFFFF', hole = BRAND_DARK }) => `
  <g transform="translate(512 512) scale(${scale}) translate(-512 -512)">
    <!-- antennae: drawn before the head so the stalks tuck behind it -->
    <path d="M430 250 C 395 175, 360 150, 330 140" stroke="${fill}"
          stroke-width="26" stroke-linecap="round" fill="none"/>
    <path d="M594 250 C 629 175, 664 150, 694 140" stroke="${fill}"
          stroke-width="26" stroke-linecap="round" fill="none"/>
    <circle cx="318" cy="132" r="40" fill="${fill}"/>
    <circle cx="706" cy="132" r="40" fill="${fill}"/>

    <!-- body first, then head on top, so they merge into one silhouette -->
    <ellipse cx="512" cy="600" rx="266" ry="286" fill="${fill}"/>
    <ellipse cx="512" cy="330" rx="168" ry="140" fill="${fill}"/>

    <!-- wing seam: starts below the head, or it crosses the smile and reads as
         a moustache, and stops short of the body edge so it never looks cut -->
    <path d="M512 500 L512 852" stroke="${hole}" stroke-width="30"
          stroke-linecap="round"/>

    <!-- spots, mirrored either side of the seam -->
    <circle cx="392" cy="556" r="58" fill="${hole}"/>
    <circle cx="632" cy="556" r="58" fill="${hole}"/>
    <circle cx="418" cy="742" r="44" fill="${hole}"/>
    <circle cx="606" cy="742" r="44" fill="${hole}"/>

    <!-- face: the detail that turns a beetle into a mascot -->
    <circle cx="452" cy="322" r="30" fill="${hole}"/>
    <circle cx="572" cy="322" r="30" fill="${hole}"/>
    <path d="M462 396 Q 512 428, 562 396" stroke="${hole}" stroke-width="20"
          stroke-linecap="round" fill="none"/>
  </g>`;

/** Full-bleed square: no rounded corners and no transparency — iOS masks it. */
const iconSvg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${BRAND_LIGHT}"/>
        <stop offset="1" stop-color="${BRAND_DARK}"/>
      </linearGradient>
    </defs>
    <rect width="1024" height="1024" fill="url(#bg)"/>
    ${mascot({ scale: 0.82, hole: BRAND_DARK })}
  </svg>`;

const VARIANTS = [
  { file: 'icon.png', size: 1024, svg: iconSvg, transparent: false },
  {
    // Sits on the splash background, so it needs no plate of its own.
    file: 'splash-icon.png',
    size: 512,
    transparent: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
            ${mascot({ scale: 0.9, hole: BRAND_DARK })}
          </svg>`,
  },
  { file: 'favicon.png', size: 196, svg: iconSvg, transparent: false },
  {
    // Android composes foreground over background, and masks to the centre 66%.
    file: 'android-icon-foreground.png',
    size: 1024,
    transparent: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
            ${mascot({ scale: 0.58, hole: BRAND_DARK })}
          </svg>`,
  },
  {
    file: 'android-icon-background.png',
    size: 1024,
    transparent: false,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
            <defs>
              <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="${BRAND_LIGHT}"/>
                <stop offset="1" stop-color="${BRAND_DARK}"/>
              </linearGradient>
            </defs>
            <rect width="1024" height="1024" fill="url(#bg)"/>
          </svg>`,
  },
  {
    // Themed icons are tinted by the launcher, so this must be a flat
    // silhouette: `hole` matches `fill` and the cut-outs disappear.
    file: 'android-icon-monochrome.png',
    size: 1024,
    transparent: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
            ${mascot({ scale: 0.58, fill: '#FFFFFF', hole: '#FFFFFF' })}
          </svg>`,
  },
];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });

  for (const { file, size, svg, transparent } of VARIANTS) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(
      `<style>
         html,body{margin:0;padding:0;background:transparent}
         svg{display:block;width:${size}px;height:${size}px}
       </style>${svg}`
    );
    await page.screenshot({
      path: path.join(OUT, file),
      omitBackground: transparent,
    });
    console.log(`wrote ${file} (${size}×${size}${transparent ? ', transparent' : ''})`);
  }

  await browser.close();
})();
