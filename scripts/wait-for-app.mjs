// Polls BASE_URL until the app answers, so tests never start against a booting server.
const url = process.env.BASE_URL ?? 'http://localhost:3000';
const timeoutMs = Number(process.env.WAIT_TIMEOUT_MS ?? 120_000);
const started = Date.now();

while (Date.now() - started < timeoutMs) {
  try {
    const res = await fetch(url);
    if (res.ok) {
      console.log(`App is up at ${url} after ${Math.round((Date.now() - started) / 1000)}s`);
      process.exit(0);
    }
  } catch {
    // not up yet
  }
  await new Promise((r) => setTimeout(r, 2000));
}
console.error(`App at ${url} did not respond within ${timeoutMs / 1000}s`);
process.exit(1);
