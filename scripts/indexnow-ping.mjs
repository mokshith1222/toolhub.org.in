#!/usr/bin/env node
/**
 * Submit all canonical sitemap URLs on https://toolhub.org.in to IndexNow
 * (Bing, Yahoo, DuckDuckGo, Seznam, Naver, Yep).
 *
 * Run after deployment completes:
 *   npm run indexnow
 * Or preview without sending:
 *   node scripts/indexnow-ping.mjs --dry-run
 */

const HOST = "toolhub.org.in";
const INDEXNOW_KEY = "6d7122e03e335e3ab1565d5d5353bfec";
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

const isDryRun = process.argv.includes("--dry-run");

async function main() {
  const sitemapRes = await fetch(SITEMAP_URL);
  if (!sitemapRes.ok) {
    throw new Error(`Failed to fetch ${SITEMAP_URL}: HTTP ${sitemapRes.status}`);
  }
  const xml = await sitemapRes.text();
  const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1].trim());
  if (urls.length === 0) {
    throw new Error("No <loc> URLs found inside sitemap.xml");
  }

  console.log(`Found ${urls.length} URLs in ${SITEMAP_URL}`);

  if (isDryRun) {
    console.log("Dry-run mode enabled. Sample payload:", {
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlCount: urls.length,
    });
    return;
  }

  const keyRes = await fetch(KEY_LOCATION);
  const keyBody = (await keyRes.text()).trim();
  if (!keyRes.ok || keyBody !== INDEXNOW_KEY) {
    throw new Error(
      `IndexNow key verification file not live yet at ${KEY_LOCATION} (HTTP ${keyRes.status}). Wait for Vercel deploy before pinging.`
    );
  }

  const pingRes = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList: urls,
    }),
  });

  if (!pingRes.ok) {
    const errText = await pingRes.text();
    throw new Error(`IndexNow submission failed: HTTP ${pingRes.status} — ${errText}`);
  }

  console.log(`IndexNow accepted ${urls.length} URLs cleanly (HTTP ${pingRes.status}).`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
