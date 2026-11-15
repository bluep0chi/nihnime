import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { ADSENSE_CLIENT_ID, ADSENSE_SCRIPT_URL } from "../lib/adsense.mjs";

test("AdSense script and ads.txt use the same valid publisher ID", async () => {
  assert.match(ADSENSE_CLIENT_ID, /^ca-pub-\d{16}$/);
  assert.equal(
    ADSENSE_SCRIPT_URL,
    `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`,
  );

  const adsTxt = await readFile(new URL("../public/ads.txt", import.meta.url), "utf8");
  const expected = `google.com, ${ADSENSE_CLIENT_ID.slice(3)}, DIRECT, f08c47fec0942fa0`;
  assert.ok(adsTxt.split(/\r?\n/).includes(expected));
});
