// Refreshes src/data/visitorCountries.json with visitor totals from Umami Cloud.
//
// Set one of these (repository secrets in GitHub Actions):
//   UMAMI_SHARE_URL    the site's Share URL, available on the free plan
//   UMAMI_API_KEY      an Umami Cloud API key
//
// Without either, the script leaves the data alone and succeeds. If one is set
// and the update still fails, it exits with an error so the workflow turns red.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const WEBSITE_ID = process.env.UMAMI_WEBSITE_ID || '672b9d84-7f2b-4d64-ba8f-3cc5d026f9dc';
const DATA_FILE = new URL('../src/data/visitorCountries.json', import.meta.url);
const REGIONS = ['us', 'eu'];
// Earlier than the first deployment, so totals cover the site's whole life.
const START = Date.UTC(2025, 0, 1);

async function getJson(url, headers = {}) {
  const response = await fetch(url, {
    headers: { Accept: 'application/json', 'User-Agent': 'portfolio-visitor-updater', ...headers },
    signal: AbortSignal.timeout(30_000)
  });
  const body = await response.text();
  if (!response.ok) throw new Error(`HTTP ${response.status}: ${body.slice(0, 200)}`);
  try {
    return JSON.parse(body);
  } catch {
    throw new Error('the response was not JSON');
  }
}

function metricsUrl(base) {
  const query = new URLSearchParams({ type: 'country', startAt: START, endAt: Date.now(), limit: 500 });
  return `${base}/websites/${WEBSITE_ID}/metrics?${query}`;
}

// Umami Cloud serves shared dashboards from a regional path, such as
// https://cloud.umami.is/analytics/us/share/<id>/<name>.
export function parseShareUrl(value) {
  const shareUrl = value.trim();
  const id = shareUrl.match(/share\/([\w-]+)/)?.[1] ?? shareUrl.match(/^[\w-]+$/)?.[0];
  if (!id) throw new Error('UMAMI_SHARE_URL is not a share link or share ID');
  const region = shareUrl.match(/\/analytics\/(\w+)\//)?.[1];
  return { id, regions: region ? [region] : REGIONS };
}

async function fetchFromShare(shareUrl) {
  const { id, regions } = parseShareUrl(shareUrl);
  const failures = [];
  let answered = false;
  for (const region of regions) {
    const base = `https://cloud.umami.is/analytics/${region}/api`;
    try {
      const { token } = await getJson(`${base}/share/${id}`);
      if (!token) throw new Error('the share link returned no token');
      const rows = await getJson(metricsUrl(base), {
        'x-umami-share-token': token,
        // Umami rejects share tokens sent without this header.
        'x-umami-share-context': '1'
      });
      answered = true;
      // A region that does not hold the site's data answers with an empty list.
      if (!Array.isArray(rows) || rows.length > 0) return rows;
    } catch (error) {
      failures.push(`${region}: ${error.message}`);
    }
  }
  if (answered) return [];
  throw new Error(`Could not read the Umami share link (${failures.join('; ')})`);
}

export function toCountries(rows) {
  if (!Array.isArray(rows)) throw new Error('Umami returned an unexpected response');
  const names = new Intl.DisplayNames(['en'], { type: 'region' });
  return rows
    .map(({ x, y }) => ({ code: String(x ?? '').trim().toUpperCase(), visitors: Number(y) }))
    // Skips visits whose country Umami could not determine.
    .filter(({ code, visitors }) => /^[A-Z]{2}$/.test(code) && visitors > 0)
    .map(({ code, visitors }) => ({ code, name: names.of(code), visitors }))
    .sort((a, b) => b.visitors - a.visitors || a.code.localeCompare(b.code));
}

async function run() {
  const { UMAMI_API_KEY, UMAMI_SHARE_URL } = process.env;
  if (!UMAMI_API_KEY && !UMAMI_SHARE_URL) {
    console.log('No Umami credentials are set, so the visitor data was left unchanged.');
    return;
  }

  const rows = UMAMI_API_KEY
    ? await getJson(metricsUrl('https://api.umami.is/v1'), { 'x-umami-api-key': UMAMI_API_KEY })
    : await fetchFromShare(UMAMI_SHARE_URL);
  const countries = toCountries(rows);

  const current = JSON.parse(await readFile(DATA_FILE, 'utf8'));
  if (countries.length === 0) {
    console.log('Umami has no visitors by country yet, so the data was left unchanged.');
    return;
  }
  if (JSON.stringify(current.countries) === JSON.stringify(countries)) {
    console.log('Visitor data is already current.');
    return;
  }

  const updated = new Date().toISOString().slice(0, 10);
  await writeFile(DATA_FILE, `${JSON.stringify({ updated, countries }, null, 2)}\n`);
  console.log(`Saved visitor totals for ${countries.length} countries.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  run().catch((error) => {
    console.error(`Visitor update failed: ${error.message}`);
    process.exitCode = 1;
  });
}
