/** A failed chunk import leaves the page unhydrated. Retry, then reload once for
 * fresh chunk names, then stop and report: a second reload would loop. */

/** One reload per tab, and the flag is what makes it one rather than a loop. */
export const RELOAD_KEY = 'route-chunk-reload';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Retries `load` up to `attempts` times; the last rejection goes to the caller. */
export function retrying(load, { attempts = 3, delayMs = 300, wait = sleep } = {}) {
  const ask = (left) =>
    load().catch((error) => {
      if (left <= 1) throw error;
      return wait(delayMs).then(() => ask(left - 1));
    });
  return ask(attempts);
}

/** Decides what to try after the retries; returns what it did, so it can be checked without a browser. */
export function recoverFromChunkFailure(error, environment) {
  const { storage, reload, hidden = false, reporter } = environment;
  let reloaded = true;
  try {
    reloaded = storage.getItem(RELOAD_KEY) === '1';
    if (!reloaded) storage.setItem(RELOAD_KEY, '1');
  } catch {
    // No session storage means no way to know whether this is the second time,
    // and an unbounded reload is worse than no reload.
    reloaded = true;
  }
  // A hidden page (a crawler or a background tab) has no reader, so reloading
  // it buys nothing.
  if (!reloaded && !hidden) {
    reload();
    return 'reload';
  }
  // Sent through the reporter's asset path, so it is checked against a request
  // for the file and stays silent during a teardown.
  if (reporter && typeof reporter.asset === 'function') {
    reporter.asset('rejection', (error && error.message) || String(error));
  }
  return 'reported';
}
