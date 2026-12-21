#!/usr/bin/env node
// 出す前の関所（2026-12-21 しゅん「チェックの仕組みとか全部仕組みにしろ。ルール化しろ」）
// 分身・作業係が「できた・直した」と言う前に、届け票（todoke.json）をこの関所に通す。
// 人の注意に頼らず、機械が「跡があるか・数が合うか・残りを書いたか」を見て 通過 / まだ を出す。
// 使い方：node seki/seki.mjs <届け票のあるフォルダ>   → 通過なら同じフォルダに seki_pass.json を書く
import { readFileSync, existsSync, statSync, writeFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { execSync } from "node:child_process";
import { createHash } from "node:crypto";

// 画像の横の画素数（PNG・JPEG。開けなければ 0）
export function imgWidth(buf) {
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) return buf.readUInt32BE(16);
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const m = buf[i + 1], len = buf.readUInt16BE(i + 2);
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return buf.readUInt16BE(i + 7);
      i += 2 + len;
    }
  }
  return 0;
}

// 出す物に入ってはいけない言葉（作りかけ・中の記号・言い切りの売買のすすめ）
export const UNFINISHED = /undefined|NaN|\[object Object\]|記録を貯め始めたら|TODO|作りかけ|{{|}}/;
export const ADVICE = /今が?(買い|売り)時(です|だ)|買え[!！。]|売れ[!！。]|今すぐ(買|売)|今入れ/;
export const lastNum = (s) => { const m = String(s).replace(/,/g, "").match(/-?\d+(\.\d+)?/g); return m ? Number(m[m.length - 1]) : NaN; };

// 届け票を見る。dir は届け票のフォルダ（画像の場所の起点）。run は数字の計算し直しを動かす関数（テストで差し替え）
export function check(t, dir, run = (cmd) => execSync(cmd, { cwd: dir, timeout: 120000, encoding: "utf8" })) {
  const ng = [], ok = [];
  const need = (cond, okMsg, ngMsg) => (cond ? ok.push(okMsg) : ng.push(ngMsg));
  const kinds = new Set(t.kind || []);
  need(t.name, "名前あり", "名前（何を出すか）が無い");
  need(kinds.size > 0, "種類あり", "種類（見た目・数字・文言・投資・本番）が無い");
  const fixedAt = Date.parse(t.fixed_at || "");
  need(!Number.isNaN(fixedAt), "直した時刻あり", "fixed_at（直した時刻）が無い＝画像が直した後か分からない");

  // 4. 残りを書いた：残りの欄が無いのは×。残りがあれば「できた」とは言わない（まだ）
  need(Array.isArray(t.remaining), "残りの欄あり", "remaining（直せていない所・確かめていない所）の欄が無い。無ければ [] と書く");

  // 1・3. 見た目：本番と同じ画面の画像・幅 360 と 1280・直した後に撮った・切り方が本番と同じ
  const shots = new Map();
  for (const s of t.shots || []) {
    const p = resolve(dir, s.file || "");
    if (!s.file || !existsSync(p)) { ng.push(`画像が無い：${s.file}`); continue; }
    const w = imgWidth(readFileSync(p)), dpr = w / (s.width || 1);
    if (!s.width || !w || dpr < 1 || dpr > 3 || Math.abs(dpr - Math.round(dpr)) > 0.01) ng.push(`画像の幅が合わない：${s.file}（画素 ${w}・書いた幅 ${s.width}）`);
    if (!/^本番/.test(s.src || "")) ng.push(`本番の画面でない：${s.file}（src は「本番」か「本番と同じ」）`);
    if (!Number.isNaN(fixedAt) && statSync(p).mtimeMs < fixedAt - 60e3) ng.push(`直す前の画像：${s.file}`);
    if (t.shape && s.shape !== t.shape) ng.push(`切り方が本番と違う：${s.file}（本番は ${t.shape}、画像は ${s.shape || "書いていない"}）`);
    if (!s.seen_by_bunshin) ng.push(`分身が開いていない：${s.file}（開いて見たら seen_by_bunshin に見た事を書く）`);
    shots.set(s.file, s);
  }
  if (kinds.has("見た目")) {
    const ws = new Set([...shots.values()].map((s) => s.width));
    need(ws.has(360), "幅360あり", "幅 360（スマホ）の画像が無い");
    need(ws.has(1280) || t.pc_skip, "幅1280あり", "幅 1280（PC）の画像が無い（PC で出ない物なら pc_skip に訳）");
  }

  // 2. しゅんが指した所を1か所ずつ：asked の全部に spot（画像・見た事・ok）
  for (const a of t.asked || []) {
    const sp = (t.spots || []).find((x) => x.where === a);
    if (!sp) { ng.push(`しゅんが指した所を見ていない：${a}`); continue; }
    if (!sp.saw) ng.push(`${a}：見た事が書いていない`);
    if (sp.shot && !shots.has(sp.shot)) ng.push(`${a}：画像 ${sp.shot} が shots に無い`);
    if (sp.ok !== true) ng.push(`${a}：まだ直っていない（${sp.saw || ""}）`);
  }

  // 1. 数字：元の表から計算し直す命令を関所が自分で動かし、作業係の数と突き合わせる
  for (const n of t.numbers || []) {
    if (!n.source || !n.cmd) { ng.push(`数字「${n.what}」：元の表（source）か計算し直す命令（cmd）が無い`); continue; }
    let got;
    try { got = lastNum(run(n.cmd)); } catch (e) { ng.push(`数字「${n.what}」：計算し直しが動かない（${String(e.message).slice(0, 80)}）`); continue; }
    const want = lastNum(n.staff), tol = n.tol ?? 0;
    if (Number.isNaN(got) || Number.isNaN(want) || Math.abs(got - want) > tol) ng.push(`数字「${n.what}」が合わない：作業係 ${n.staff}・計算し直し ${got}`);
    else ok.push(`数字「${n.what}」一致 ${got}`);
  }
  if (kinds.has("数字")) need((t.numbers || []).length > 0, "数字の確かめあり", "種類が数字なのに numbers が無い");

  // 文言：出す文・画面の文に作りかけや売買の言い切りが無いか
  for (const f of t.text_files || []) {
    const p = resolve(dir, f);
    if (!existsSync(p)) { ng.push(`文のファイルが無い：${f}`); continue; }
    const s = readFileSync(p, "utf8");
    const u = s.match(UNFINISHED), a = s.match(ADVICE);
    if (u) ng.push(`${f}：作りかけ・中の記号「${u[0]}」`);
    if (a) ng.push(`${f}：売買の言い切り「${a[0]}」`);
  }
  if (kinds.has("文言")) need((t.text_files || []).length > 0, "文の確かめあり", "種類が文言なのに text_files が無い");

  // 投資：損の上限と、取引所の側の損切り。本物のお金はしゅんの OK
  if (kinds.has("投資")) {
    const v = t.invest || {};
    need(v.loss_cap, "損の上限あり", "損の上限（invest.loss_cap）が無い");
    need(v.stop_on_exchange === true || v.paper === true, "損切りあり", "取引所の側の損切り（invest.stop_on_exchange）が無い");
    if (v.real_money) need(v.shun_ok, "本物のお金はしゅんの OK あり", "本物のお金なのにしゅんの OK（invest.shun_ok にメッセージ）が無い");
  }

  // 本番：テストが緑・本番で動いた跡
  if (kinds.has("本番")) {
    need(t.deploy?.tests === "緑", "テスト緑", "テストが緑と書いていない（deploy.tests）");
    need(t.deploy?.live_proof, "本番の跡あり", "本番で動いた跡（deploy.live_proof：画像か本番の値）が無い");
  }

  const verdict = ng.length ? "通らない" : (t.remaining || []).length ? "まだ" : "通過";
  return { verdict, ng, ok, remaining: t.remaining || [] };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const dir = resolve(process.argv[2] || ".");
  const f = join(dir, "todoke.json");
  if (!existsSync(f)) { console.error(`届け票が無い：${f}`); process.exit(2); }
  const raw = readFileSync(f, "utf8"), t = JSON.parse(raw), r = check(t, dir);
  console.log(`関所：${r.verdict}　${t.name}`);
  for (const x of r.ng) console.log(`  × ${x}`);
  for (const x of r.remaining) console.log(`  残り：${x}`);
  for (const x of r.ok) console.log(`  ○ ${x}`);
  const passFile = join(dir, "seki_pass.json");
  if (r.verdict === "通過") {
    const files = (t.shots || []).map((s) => s.file).concat(t.text_files || []);
    const hash = createHash("sha256").update(raw); for (const x of files) hash.update(readFileSync(resolve(dir, x)));
    writeFileSync(passFile, JSON.stringify({ name: t.name, at: new Date().toISOString(), sha: hash.digest("hex").slice(0, 16) }, null, 1));
  } else if (existsSync(passFile)) writeFileSync(passFile, JSON.stringify({ name: t.name, at: null, revoked: new Date().toISOString() }));
  process.exit(r.verdict === "通過" ? 0 : 1);
}
