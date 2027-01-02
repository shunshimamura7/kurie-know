# 知識の帳を作る（Kurie Nova・2026-12-16）
# Wikipedia（日本語版・英語版）と ethereum.org 日本語版の記事を読み、段落に分け、BAAI/bge-m3 で向きにして out/ に書く。
# サイト（Cloudflare Workers の kurie-nova）は out/ を data ブランチの raw から読む。サイトの AI 枠は使わない。
# 形：out/idx.json（記事の一覧）・out/cen.bin（記事ごとの平均の向き int8・一覧と同じ順）・out/a/<key>.json（段落と向き int8 を base64）
import base64, hashlib, json, os, re, sys, time, urllib.parse, urllib.request
import numpy as np

UA = "KurieNovaBot/1.0 (https://kurie-nova.kurie88nova-bitcoin.workers.dev/; knowledge cache for an AI helper)"
ETH_RAW = "https://raw.githubusercontent.com/ethereum/ethereum-org-website/dev/public/content/translations/ja/"
MAX_P = int(os.environ.get("MAX_P", "16"))
DIM = 1024
STOP = re.compile(r"^(脚注|注釈|出典|参考文献|参考資料|関連項目|外部リンク|関連文献|参照|注|外部サイト|See also|References|Notes|External links|Further reading|Sources|Bibliography|Citations|参考資料・リンク|もっと知る|参考文献とリンク|さらに学ぶ|関連トピック|参考情報|サイトマップ|このページの先頭へ|関連リンク)$", re.I)

def get(url, tries=4):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Api-User-Agent": UA})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.status, r.read().decode("utf-8")
        except urllib.error.HTTPError as e:
            if e.code == 404: return 404, ""
            if i == tries - 1: raise
        except Exception:
            if i == tries - 1: raise
        time.sleep(2 * (i + 1))

def src_of(e): return "en" if e.startswith("en:") else "eth" if e.startswith("eth:") else "go" if e.startswith("go:") else "kn" if e.startswith("kn:") else "ja"
def name_of(e): return re.sub(r"^(en|eth|go|kn):", "", e)

def get_bytes(url, tries=4):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=120) as r: return r.read()
        except Exception:
            if i == tries - 1: raise
        time.sleep(2 * (i + 1))

Q_HEAD = re.compile(r"^(問\s*[0-9０-９]+[^\n]{0,80}|[0-9０-９]{1,2}[\.．　 ][^\n]{2,40}|[（(][0-9０-９]{1,2}[）)][^\n]{2,40}|第[0-9０-９一二三四五六七八九十]+[章節][^\n]{0,40})$")
def lines_to_text(lines):
    """PDF の行を段落と節（== 見出し ==）に。文の途中の改行はつなぐ"""
    out, buf = [], ""
    for ln in lines:
        t = re.sub(r"\s+", " ", ln).strip()
        if not t or re.fullmatch(r"[-－‐ー]?\s*[0-9０-９]+\s*[-－‐ー]?", t): continue  # ページ番号
        if re.search(r"(\.\s?){6,}|…{3,}|・{6,}", t): continue  # 目次の点線
        if Q_HEAD.match(t) and len(t) <= 90:
            if buf: out.append(buf); buf = ""
            out.append("\n== " + t[:60] + " ==")
            continue
        if re.match(r"^[・①-⑳（(]|^[イロハニホヘト][\s　]", t) and buf: out.append(buf); buf = ""
        buf += t
        if t.endswith(("。", "：", ":")): out.append(buf); buf = ""
    if buf: out.append(buf)
    return "\n".join(out) + "\n"

def gov(spec):
    """go:<鍵>|<URL>|<名前>（国税庁・金融庁など。政府標準利用規約 2.0＝出典を書けば加工して使える）"""
    key, url, title, *kw = spec.split("|")
    raw = get_bytes(url)
    if url.lower().endswith(".pdf"):
        from pypdf import PdfReader
        import io
        lines = []
        for pg in PdfReader(io.BytesIO(raw)).pages: lines += (pg.extract_text() or "").split("\n")
        text = lines_to_text(lines)
    else:
        h = raw.decode("utf-8", "replace")
        m = re.search(r'<(main|div|article)[^>]*id="(main|contents|content|main-contents)"[\s\S]*', h)
        h = m.group(0) if m else h
        h = re.split(r'<footer|id="footer"', h)[0]
        h = re.sub(r"<(script|style|nav)[\s\S]*?</\1>", "", h, flags=re.I)
        h = re.sub(r"<h[1-4][^>]*>([\s\S]*?)</h[1-4]>", lambda m: "\n== " + re.sub(r"<[^>]+>|\s+", " ", m.group(1)).strip() + " ==\n", h, flags=re.I)
        h = re.sub(r"<(br|/p|/li|/div|/tr)[^>]*>", "\n", h, flags=re.I)
        import html as H
        text = H.unescape(re.sub(r"<[^>]+>", "", h))
        text = re.sub(r"Note: This page is machine translated[^\n]*", "", text)
    if kw and kw[0]:  # 長い資料は、その言葉のある段落とすぐ後の2段落だけ（例：税制改正の大綱の暗号資産の所）
        ps, keep = text.split("\n"), 0
        out = []
        for ln in ps:
            if kw[0] in ln: keep = 3
            if keep > 0: out.append(ln); keep -= 1
        text = "\n".join(out)
    return {"ct": title, "key": "go~" + key, "rev": int(hashlib.md5(text.encode()).hexdigest()[:8], 16), "text": text, "path": url}

def wiki(title, lang):
    q = urllib.parse.urlencode({"action": "query", "prop": "extracts|info", "explaintext": 1, "exsectionformat": "wiki", "redirects": 1, "format": "json", "formatversion": 2, "titles": title})
    time.sleep(0.5)  # Wikipedia に優しく（12/16 に 429 が1回出た）
    _, t = get(f"https://{lang}.wikipedia.org/w/api.php?{q}")
    p = (json.loads(t).get("query", {}).get("pages") or [{}])[0]
    if p.get("missing") or not p.get("pageid") or not p.get("extract"): return None
    return {"ct": p["title"], "key": (str(p["pageid"]) if lang == "ja" else "en" + str(p["pageid"])), "rev": p.get("lastrevid", 0), "text": p["extract"]}

def md_to_text(md):
    fm = re.match(r"^---\n([\s\S]*?)\n---\n?", md)
    title = ""
    if fm:
        m = re.search(r'^title:\s*"?(.+?)"?\s*$', fm.group(1), re.M)
        title = m.group(1).strip() if m else ""
        md = md[fm.end():]
    md = re.sub(r"```[\s\S]*?```", "", md)
    md = re.sub(r"<[^>\n]*/>", "", md); md = re.sub(r"</?[A-Za-z][^>\n]*>", "", md)
    md = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", md); md = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", md)
    md = re.sub(r"\s*\{#[^}]+\}", "", md); md = re.sub(r"\*\*|__|`", "", md)
    md = re.sub(r"^#{1,6} +(.+)$", lambda m: "\n== " + m.group(1).strip() + " ==", md, flags=re.M)
    md = re.sub(r"^\s*[-*] +", "・", md, flags=re.M)
    return title, md

def eth(path):
    st, md = get(ETH_RAW + path + "/index.md")
    if st == 404 or not md: return None
    title, text = md_to_text(md)
    return {"ct": title or path, "key": "eth~" + path.replace("/", "~"), "rev": int(hashlib.md5(md.encode()).hexdigest()[:8], 16), "text": text, "path": path}

FSA_URL = "https://kurie-nova.kurie88nova-bitcoin.workers.dev/facts/fsa.json"
_fsa = {}
def fsa():
    """金融庁の「暗号資産交換業者登録一覧」を読んだ表（サイトが毎晩新しくする）。取れない・形が違う時は止める（前の帳が残る）"""
    if not _fsa:
        d = json.loads(get(FSA_URL)[1])
        if len(d.get("list", {})) < 15 or not d.get("asOf"): raise RuntimeError("金融庁の一覧の形が違う")
        _fsa.update(d)
    return _fsa

def jp_line(syms, d):
    """{{国内:記号,別の記号}} を、金融庁の一覧から作った文に"""
    ss = [x.strip() for x in syms.split(",") if x.strip()]
    who = [n for n, c in d["list"].items() if any(x[0] in ss for x in c["coins"])]
    y, m, dd = (int(x) for x in d["asOf"].split("-"))
    at = f"金融庁の登録業者の一覧（{y}年{m}月{dd}日時点）"
    if not who: return f"{at}には、{ss[0]} を取り扱う会社は無い。"
    return f"{at}で、{ss[0]} を取り扱うのは{len(who)}社（{'・'.join(who)}）である。法人だけを相手にする会社が入っている事もあり、画面で買えるかは会社ごとに違うので、各社の公式の一覧で確かめる必要がある。"

def fill(md, today, d=None):
    """カードの中の {{国内:…}} と {{日:YYYY-MM-DD|その日より前の文|その日からの文}} を、今日の文に直す"""
    md = re.sub(r"\{\{日:(\d{4}-\d\d-\d\d)\|([^|{}]*)\|([^|{}]*)\}\}", lambda m: m.group(2) if today < m.group(1) else m.group(3), md)
    md = re.sub(r"\{\{国内:([A-Z0-9,]+)\}\}", lambda m: jp_line(m.group(1), d or fsa()), md)
    if "{{" in md: raise RuntimeError("直せない {{ }} が残っている：" + md[md.index("{{"):][:40])
    return md

def card(slug):
    """kn:<slug>＝このリポジトリの cards/<slug>.md（Kurie Nova が公式資料などを読んで自分の言葉で書いた知識カード・CC BY 4.0）
    頭の --- の間：title（名前）・aliases（呼び名）・checked（調べた日）・sources（読んだ資料の URL、1行1つ「- 」）"""
    path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "cards", slug + ".md")
    if not os.path.exists(path): return None
    md = fill(open(path, encoding="utf-8").read(), time.strftime("%Y-%m-%d", time.gmtime(time.time() + 9 * 3600)))
    fm = re.match(r"^---\n([\s\S]*?)\n---\n?", md)
    if not fm: return None
    head, body = fm.group(1), md[fm.end():]
    title = (re.search(r"^title:\s*(.+)$", head, re.M) or [None, slug])[1].strip()
    al = (re.search(r"^aliases:\s*(.+)$", head, re.M) or [None, ""])[1].strip()
    srcs = re.findall(r"^\s*-\s*(https?://\S+)", head, re.M)
    text = body if not al else re.sub(r"^(== [^\n]+ ==\n)", lambda m: m.group(1) + f"（このカードの呼び名と関連する言葉：{al}）", body.lstrip(), count=1)  # 探す時に当たるよう最初の節の頭に。会社名や仕組みの名前も入るので「とも呼ばれる」とは書かない
    return {"ct": title, "key": "kn~" + slug, "rev": int(hashlib.md5(md.encode()).hexdigest()[:8], 16), "text": text, "path": srcs[0] if srcs else "", "srcs": srcs}

def passages(title, text, max_p=MAX_P, ln=420):
    out = []
    secs = re.split(r"\n(?==+ [^\n]+ =+\s*\n)", text.replace("\r", ""))
    for sec in secs:
        m = re.match(r"^(=+) ([^\n]+?) =+\s*\n", sec)
        head = m.group(2).strip() if m else ""
        if STOP.match(head): break
        body = sec[m.end():] if m else sec
        paras = []
        for p0 in re.split(r"\n+", body):
            p = re.sub(r"\s+", " ", p0).strip()
            if len(p) < 12 or re.match(r"^[{|\[]", p): continue
            if len(p) <= ln * 1.6: paras.append(p); continue
            buf = ""
            for s in re.split(r"(?<=[。.!?])\s*", p):
                if buf and len(buf) + len(s) > ln: paras.append(buf); buf = ""
                buf += s if not buf or buf.endswith(("。",)) else " " + s
            if buf: paras.append(buf)
        tag = f"【{title}{'｜' + head if head else ''}】"
        buf = ""
        for p in paras:
            if buf and len(buf) + len(p) > ln:
                out.append(tag + buf); buf = ""
                if len(out) >= max_p: return out
            buf += (" " if buf else "") + p
        if buf:
            out.append(tag + buf)
            if len(out) >= max_p: return out
    return out

def q8(v):
    m = np.abs(v).max(axis=1, keepdims=True); m[m == 0] = 1
    return np.round(v / m * 127).astype(np.int8)

def b64(a): return base64.b64encode(a.tobytes()).decode()

def load_model():
    from sentence_transformers import SentenceTransformer
    m = SentenceTransformer("BAAI/bge-m3", device="cpu")
    m.max_seq_length = 512
    return m

def embed(model, texts):
    return model.encode(texts, batch_size=16, normalize_embeddings=True, show_progress_bar=False, convert_to_numpy=True).astype(np.float32)

def build(list_path="list.txt", out="out", prev="prev"):
    entries = [l.strip() for l in open(list_path, encoding="utf-8") if l.strip() and not l.startswith("#")]
    old = {}
    if os.path.exists(f"{prev}/idx.json"):
        for a in json.load(open(f"{prev}/idx.json", encoding="utf-8"))["arts"]: old[a["t"]] = a
    os.makedirs(f"{out}/a", exist_ok=True)
    model = None
    arts, cens, skip = [], [], []
    t0 = time.time()
    for i, e in enumerate(entries):
        src, name = src_of(e), name_of(e)
        try:
            pg = eth(name) if src == "eth" else gov(name) if src == "go" else card(name) if src == "kn" else wiki(name, src)
        except Exception as ex:
            print("fetch fail", e, ex, file=sys.stderr)
            if e in old and os.path.exists(f"{prev}/a/{old[e]['key']}.json"):  # 取れなければ前の版を使う
                pg = {"reuse": True}
            else:
                continue
        if pg is None: skip.append(e); continue
        if pg.get("reuse") or (e in old and old[e]["rev"] == pg["rev"] and os.path.exists(f"{prev}/a/{old[e]['key']}.json")):
            a = old[e]; d = json.load(open(f"{prev}/a/{a['key']}.json", encoding="utf-8"))
            json.dump(d, open(f"{out}/a/{a['key']}.json", "w", encoding="utf-8"), ensure_ascii=False)
            v = np.frombuffer(base64.b64decode(d["v"]), dtype=np.int8).reshape(-1, DIM).astype(np.float32)
            arts.append(a)
        else:
            ps = passages(pg["ct"], pg["text"], 250 if src == "go" else MAX_P, 700 if src == "en" else 420)
            if not ps: skip.append(e); continue
            if model is None: model = load_model()
            v = embed(model, ps)
            d = {"ct": pg["ct"], "src": src, "rev": pg["rev"], "p": ps, "v": b64(q8(v))}
            if pg.get("path"): d["path"] = pg["path"]
            if pg.get("srcs"): d["srcs"] = pg["srcs"]
            json.dump(d, open(f"{out}/a/{pg['key']}.json", "w", encoding="utf-8"), ensure_ascii=False)
            a = {"t": e, "ct": pg["ct"], "src": src, "key": pg["key"], "rev": pg["rev"], "n": len(ps)}
            if pg.get("path"): a["path"] = pg["path"]
            arts.append(a)
        c = v / np.maximum(np.linalg.norm(v, axis=1, keepdims=True), 1e-9)
        c = c.mean(axis=0); c = c / max(np.linalg.norm(c), 1e-9)
        cens.append(q8(c[None, :])[0])
        if i % 20 == 0: print(f"{i+1}/{len(entries)} {e} {time.time()-t0:.0f}s", flush=True)
    np.stack(cens).astype(np.int8).tofile(f"{out}/cen.bin")
    json.dump({"v": 1, "at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "dim": DIM, "model": "BAAI/bge-m3", "arts": arts, "skip": skip}, open(f"{out}/idx.json", "w", encoding="utf-8"), ensure_ascii=False)
    print("arts", len(arts), "passages", sum(a["n"] for a in arts), "skip", len(skip), f"{time.time()-t0:.0f}s")

def compat(base, n=6):
    """サイトの AI（Workers AI の bge-m3）で作った向き（KV）と、ここで作った向きがそろうか"""
    _, t = get(base + "/api/know?list=1")
    lst = json.loads(t)[:n]
    model = load_model()
    sims = []
    for title, aid in lst:
        _, d = get(base + "/api/know?doc=" + str(aid))
        d = json.loads(d)
        cf = np.frombuffer(base64.b64decode(d["v"]), dtype=np.int8).reshape(-1, DIM).astype(np.float32)
        cf /= np.linalg.norm(cf, axis=1, keepdims=True)
        mine = embed(model, d["p"])
        s = (cf * mine).sum(axis=1)
        sims += s.tolist()
        # 取り違えでないか：同じ記事のほかの段落との近さ
        cross = (cf @ mine.T); np.fill_diagonal(cross, np.nan)
        print(f"{title}: same {s.mean():.4f} (min {s.min():.4f}) / other passages {np.nanmean(cross):.4f}")
    print(f"ALL: mean {np.mean(sims):.4f} min {np.min(sims):.4f} n={len(sims)}")

def tune(data="data", qfile="tune-q.txt", k_art=0.42):
    """近さの線を決める：質問ごとに、サイトと同じ選び方（記事の平均→段落）で上位を出す（サイトの AI 枠を使わない）"""
    idx = json.load(open(f"{data}/idx.json", encoding="utf-8"))
    cen = np.frombuffer(open(f"{data}/cen.bin", "rb").read(), dtype=np.int8).reshape(-1, 1024).astype(np.float32)
    cen /= np.linalg.norm(cen, axis=1, keepdims=True) + 1e-9
    qs = [l.strip() for l in open(qfile, encoding="utf-8") if l.strip() and not l.startswith("#")]
    model = load_model()
    qv = embed(model, qs)
    for q, v in zip(qs, qv):
        sa = cen @ v
        top = [i for i in np.argsort(-sa)[:6] if sa[i] >= k_art]
        hits = []
        for i in top:
            a = idx["arts"][i]
            d = json.load(open(f"{data}/a/{a['key']}.json", encoding="utf-8"))
            pv = np.frombuffer(base64.b64decode(d["v"]), dtype=np.int8).reshape(-1, 1024).astype(np.float32)
            pv /= np.linalg.norm(pv, axis=1, keepdims=True) + 1e-9
            for j, s in enumerate(pv @ v): hits.append((float(s), a["ct"], d["p"][j][:60].replace("\n", " ")))
        hits.sort(reverse=True)
        print(f"\n## {q}\n  記事: " + " / ".join(f"{idx['arts'][i]['ct']} {sa[i]:.2f}" for i in top))
        for s, t, p in hits[:4]: print(f"  {s:.3f} {t}｜{p}")

if __name__ == "__main__":
    if sys.argv[1:2] == ["compat"]: compat(sys.argv[2])
    elif sys.argv[1:2] == ["tune"]: tune()
    else: build()
