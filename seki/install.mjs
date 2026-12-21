#!/usr/bin/env node
// 出す前の関所の見張りを、この機械の Claude Code（~/.claude/settings.json）に入れる。スレッドの始めに1回：
//   node /home/user/kurie-know/seki/install.mjs
// 入れた後は、しゅんへの返事に「できた・直した」とあり、3時間以内に関所の通過が無ければ送れない。
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";
const hook = join(dirname(fileURLToPath(import.meta.url)), "hook.mjs");
const f = join(homedir(), ".claude", "settings.json");
mkdirSync(dirname(f), { recursive: true });
const s = existsSync(f) ? JSON.parse(readFileSync(f, "utf8") || "{}") : {};
s.hooks ??= {}; s.hooks.PreToolUse ??= [];
const cmd = `node "${hook}"`;
s.hooks.PreToolUse = s.hooks.PreToolUse.filter((h) => !(h.hooks || []).some((x) => String(x.command).includes("seki/hook.mjs")));
s.hooks.PreToolUse.push({ matcher: process.env.SEKI_MATCHER || "mcp__hearthbot__post_message", hooks: [{ type: "command", command: cmd, timeout: 20 }] });
writeFileSync(f, JSON.stringify(s, null, 2));
console.log(`関所の見張りを入れた：${f}`);
