#!/usr/bin/env node
// 出す前の関所の見張り（Claude Code の PreToolUse フック）。しゅんへの返事（post_message）に
// 「できた・直した・完了」などがあるのに、3時間以内に関所を通った届け票（seki_pass.json）が無ければ、送るのを止める。
// 直せていない物は「【まだ】」と頭に書けば送れる（できたと言わないため）。
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

export const DONE = /できた|できました|直した|直しました|直りました|完了|仕上げた|仕上がり|本番に出し|本番に入れ/;
export const NOT_YET = /^\s*(【まだ】|まだ[:：、。 ])|関所：まだ/;
export const ROOT = process.env.SEKI_ROOT || "/mnt/project-files/分身/関所";

// 新しい通過の記録（3時間以内）があるか。フォルダは ROOT の下の1段だけを見る（共有の場所を広く探さない）
export function recentPass(root = ROOT, now = Date.now(), hours = 3) {
  if (!existsSync(root)) return null;
  for (const d of readdirSync(root)) {
    const p = join(root, d, "seki_pass.json");
    try {
      if (now - statSync(p).mtimeMs > hours * 3600e3) continue;
      const j = JSON.parse(readFileSync(p, "utf8"));
      if (j.at && now - Date.parse(j.at) <= hours * 3600e3) return { dir: d, ...j };
    } catch {}
  }
  return null;
}

export function decide(text, pass) {
  if (!DONE.test(text || "")) return { allow: true };
  if (NOT_YET.test(text)) return { allow: true };
  if (pass) return { allow: true, pass };
  return { allow: false, why: "出す前の関所：「できた・直した」と書く前に、届け票を作って node seki/seki.mjs <フォルダ> を通すこと（置き場 /mnt/project-files/分身/関所/<日付_名前>/）。直せていない所があるなら頭に【まだ】と書いて、残りを先に書く。" };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  let input = "";
  for await (const c of process.stdin) input += c;
  let text = "";
  try { const j = JSON.parse(input); text = j.tool_input?.text || ""; } catch {}
  const r = decide(text, DONE.test(text) ? recentPass() : null);
  if (!r.allow) { process.stderr.write(r.why + "\n"); process.exit(2); }
  process.exit(0);
}
