// 下調べ：各出所が GitHub の機械から読めるか（2026-12-19 分身）
import fs from "node:fs";
const U = process.argv.slice(2).length ? process.argv.slice(2) : fs.readFileSync(new URL("./probe-urls.txt", import.meta.url), "utf8").split("\n").filter((x) => x && !x.startsWith("#"));
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
for (const u of U) {
  const t0 = Date.now();
  try {
    const r = await fetch(u, { headers: { "User-Agent": UA, "Accept-Language": "ja,en;q=0.8", Accept: "text/html,application/json,application/xml;q=0.9,*/*;q=0.8" }, signal: AbortSignal.timeout(25000), redirect: "follow" });
    const b = await r.text();
    const a = [...b.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]{0,400}?)<\/a>/gi)].map((m) => m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()).filter((x) => x.length >= 10 && x.length <= 160);
    const items = (b.match(/<item[ >]|<entry[ >]/g) || []).length;
    const jp = /停止|制限|終了|送付|送金|入出金|入出庫|kucoin|mexc|sanction|suspend|withdraw/i;
    console.log(`\n### ${r.status} ${u} → ${r.url === u ? "" : r.url} len=${b.length} a=${a.length} rss=${items} ${Date.now() - t0}ms ct=${r.headers.get("content-type")}`);
    console.log("  hit:", a.filter((x) => jp.test(x)).slice(0, 6).join(" | ").slice(0, 700));
    console.log("  a:", a.slice(0, 6).join(" | ").slice(0, 500));
    if (a.length < 3) console.log("  body:", b.replace(/\s+/g, " ").slice(0, 600));
  } catch (e) { console.log(`\n### ERR ${u} ${e.message} ${e.cause?.code || ""}`); }
}
