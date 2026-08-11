import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';

export const BUNDLE_ID = 'com.annemarywynter.qatestingquiz';
export const APP_NAME = 'QATestingQuiz';

/** Simulator to run against. Override with IOS_DEVICE / IOS_VERSION. */
export const DEVICE_NAME = process.env.IOS_DEVICE ?? 'iPhone 16 Pro';
export const PLATFORM_VERSION = process.env.IOS_VERSION;

export const APPIUM_PORT = Number(process.env.APPIUM_PORT ?? 4723);

const REPO_ROOT = path.resolve(__dirname, '..', '..');

/**
 * Locates the simulator build produced by `npm run ios:build:sim`.
 *
 * `APP_PATH` overrides the search, which is useful in CI where the artefact is
 * downloaded rather than built locally.
 */
export function resolveAppPath(): string {
  if (process.env.APP_PATH) {
    if (!existsSync(process.env.APP_PATH)) {
      throw new Error(`APP_PATH does not exist: ${process.env.APP_PATH}`);
    }
    return process.env.APP_PATH;
  }

  const buildDir = path.join(REPO_ROOT, 'ios', 'build', 'Build', 'Products');
  const candidate = path.join(buildDir, 'Debug-iphonesimulator', `${APP_NAME}.app`);
  if (existsSync(candidate)) return candidate;

  throw new Error(
    [
      `Could not find ${APP_NAME}.app for the simulator.`,
      '',
      'Build it first:',
      '  npm run ios:build:sim',
      '',
      `Looked in: ${candidate}`,
      'Or set APP_PATH to an existing .app bundle.',
    ].join('\n')
  );
}

/**
 * Boots the target simulator and waits for it to finish, unless it is already up.
 *
 * Appium will happily start a session against a device that is shutting down —
 * it logs "iOS Simulator ... is not running" and carries on, and every later
 * lookup then fails against a device that is not there. Booting explicitly, and
 * through Simulator.app so the boot actually completes, makes a run reproducible
 * instead of dependent on whatever state the machine was left in.
 */
export function ensureSimulatorBooted() {
  const udidOf = () => {
    const devices = execSync('xcrun simctl list devices available', { encoding: 'utf8' });
    // e.g. "    iPhone 16 Pro (UDID) (Booted)"
    const line = devices
      .split('\n')
      .find((row) => row.trim().startsWith(`${DEVICE_NAME} (`));
    if (!line) return null;
    const match = line.match(/\(([0-9A-F-]{36})\)/i);
    return match ? { udid: match[1], booted: line.includes('(Booted)') } : null;
  };

  const device = udidOf();
  if (!device) return;
  if (device.booted) return;

  // `open -a Simulator` first: booting headless leaves the boot monitor hanging,
  // which Appium then waits out in full before failing.
  try {
    execSync('open -a Simulator', { stdio: 'ignore' });
    execSync(`xcrun simctl bootstatus ${device.udid} -b`, { stdio: 'ignore', timeout: 240_000 });
  } catch {
    // bootstatus exits non-zero on an already-booted device and on some
    // transient monitor errors; the session attempt reports the real problem.
  }
}

/** Fails fast with an actionable message rather than a cryptic driver error. */
export function assertSimulatorAvailable() {
  const devices = execSync('xcrun simctl list devices available', { encoding: 'utf8' });
  if (!devices.includes(DEVICE_NAME)) {
    throw new Error(
      `Simulator "${DEVICE_NAME}" is not available. Set IOS_DEVICE to one of the installed simulators.`
    );
  }
}

export const capabilities = () => ({
  platformName: 'iOS',
  'appium:automationName': 'XCUITest',
  'appium:deviceName': DEVICE_NAME,
  ...(PLATFORM_VERSION ? { 'appium:platformVersion': PLATFORM_VERSION } : {}),
  'appium:app': resolveAppPath(),
  'appium:bundleId': BUNDLE_ID,
  // Each spec file starts from a clean install so persisted progress from a
  // previous file cannot leak into assertions.
  'appium:fullReset': true,
  'appium:noReset': false,
  'appium:newCommandTimeout': 180,
  'appium:wdaLaunchTimeout': 240_000,
  'appium:wdaConnectionTimeout': 240_000,
  'appium:simulatorStartupTimeout': 240_000,
  'appium:usePrebuiltWDA': false,
  'appium:showXcodeLog': false,
});
