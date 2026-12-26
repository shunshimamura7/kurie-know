#!/usr/bin/env python3
"""ビットコインの予測を前向きに試す記録（2026-12-26 しゅん「仮のお金で試す」）。

本物のお金・鍵・注文は無い。Binance の公開データだけを読み、毎日1行ずつ足す。書いた行は変えない。
1. 仮の口座「みんなが買いに偏ったら降りる」：
   先物のロング/ショートの人数比（朝9時＝0:00 UTC の前1時間の中央値）が、この1年の中で上位3割なら BTC を持たない。それ以外は持つ。
   データが出るのは翌日なので、決めた事は1日あとの値段で効かせる（先の値段は使わない）。費用は出入りごとに片道0.2%。
   比べる相手＝同じ日に同じ費用で買って持ちっぱなし。
2. 1週間後の値段の幅（2回に1回・5回に4回）を毎日書き、7日後に当たったかを書く。
決まりは RULE に固定。変える時は名前を変えて別の記録にする。
"""
import csv, datetime as dt, io, json, math, statistics as st, sys, urllib.error, urllib.request, zipfile
from concurrent.futures import ThreadPoolExecutor

S3 = "https://s3-ap-northeast-1.amazonaws.com/data.binance.vision/data/"
RULE = {"name": "katayori-1", "line": 0.7, "year": 365, "min": 200, "cost": 0.002, "delay_days": 1, "start": "2026-12-27", "yen": 1000000}
H = 7
DAY = dt.timedelta(days=1)


def rows(path):
    """zip の中の1つの csv。まだ無い日は None、読めない時は止める（黙って飛ばさない）"""
    err = None
    for _ in range(4):
        try:
            b = urllib.request.urlopen(S3 + path, timeout=60).read()
            z = zipfile.ZipFile(io.BytesIO(b))
            return list(csv.reader(io.TextIOWrapper(z.open(z.namelist()[0]))))
        except urllib.error.HTTPError as e:
            if e.code == 404:
                return None
            err = e
        except Exception as e:
            err = e
    raise RuntimeError(f"読めない {path}: {err}")


def ratio_from(rs, d):
    """d 日の終わり（翌 0:00 UTC）の前1時間の中央値"""
    n = str(d + DAY)
    v = [float(r[6]) for r in rs or [] if r[0][:2] == "20" and r[6] not in ("", "0", "0.0")
         and ((r[0][:13] == f"{d} 23" and r[0][14:16] != "00") or r[0].startswith(n + " 00:00"))]
    return st.median(v) if v else None


def close_from(rs):
    k = [r for r in rs or [] if r[0].isdigit()]
    return float(k[-1][4]) if k else None


def rank(vals):
    """最後の値が1年の中で何番目か（0〜1・同じ値は真ん中）。足りなければ None"""
    x = vals[-1]
    w = [v for v in vals[-RULE["year"]:] if v is not None]
    if x is None or len(w) < RULE["min"]:
        return None
    return (sum(v < x for v in w) + (sum(v == x for v in w) + 1) / 2) / len(w)


def quant(x, p):
    x = sorted(x); k = p * (len(x) - 1); f = int(k)
    return x[f] + (k - f) * (x[min(f + 1, len(x) - 1)] - x[f])


def band(closes):
    """今の荒さ × 過去2年の7日の動き方 → 7日後の幅 [5回に4回の下, 2回に1回の下, 上, 上]"""
    P = [math.log(c) for c in closes]
    L = [None] + [P[i] - P[i - 1] for i in range(1, len(P))]

    def vol(i):
        x = L[max(1, i - 200):i + 1]; a = 2 / 11
        w = [(1 - a) ** (len(x) - 1 - j) for j in range(len(x))]; W = sum(w)
        m = sum(p * q for p, q in zip(w, x)) / W
        v = sum(p * (q - m) ** 2 for p, q in zip(w, x)) / W
        return .5 * math.sqrt(v * W * W / (W * W - sum(p * p for p in w))) + .5 * st.stdev(L[i - 59:i + 1])
    last = len(P) - 1
    u = [(P[i + H] - P[i]) / vol(i) for i in range(max(60, last - H - 729), last - H + 1)]
    if len(u) < 365:
        return None
    v = vol(last)
    return [round(math.exp(P[-1] + quant(u, p) * v)) for p in (.1, .25, .75, .9)]


def step(state, day, price, rk, bd):
    """1日ぶんを足す。day＝0:00 UTC の日付。前の日に決めた持つ/持たないを、今日の値段で効かせる"""
    log = state["log"]
    prev = log[-1] if log else None
    c = RULE["cost"]
    if prev is None:
        # 初めの日：前の日の決めが無いので持たずに始める。持ちっぱなしは費用を払って買う
        acct, hold, pos, trades = 1.0, 1 - c, 0, 0
    else:
        g = price / prev["price"]
        acct = prev["acct"] * (g if prev["pos"] else 1)
        hold = prev["hold"] * g
        pos, trades = prev["want"], prev["trades"]
        if pos != prev["pos"]:
            acct *= 1 - c
            trades += 1
    want = pos if rk is None else int(rk < RULE["line"])  # 順位が出ない日は今のまま
    log.append({"d": day, "price": price, "rank": None if rk is None else round(rk, 4), "pos": pos, "want": want,
                "acct": round(acct, 6), "hold": round(hold, 6), "trades": trades, "band": bd})
    # 7日前の幅の答え合わせ（別の欄に足す。前の行は変えない）
    t = str(dt.date.fromisoformat(day) - H * DAY)
    old = next((r for r in log if r["d"] == t), None)
    if old and old["band"]:
        a, b, e, f = old["band"]
        state["hits"].append({"d": t, "in50": b <= price <= e, "in80": a <= price <= f})


def dd(xs):
    top, w = 0, 0
    for x in xs:
        top = max(top, x); w = min(w, x / top - 1)
    return w


def summary(s):
    if not s["log"]:
        return "まだ1日も無い"
    L, h = s["log"], s["hits"]; r = L[-1]; y = RULE["yen"]
    t = [f"{r['d']} BTC ${r['price']:,.0f}・{'持っている' if r['pos'] else '持っていない'}（次の日は{'持つ' if r['want'] else '持たない'}）・{len(L)}日目・出入り{r['trades']}回",
         f"仮の口座 {r['acct']*y:,.0f}円（へこみ {dd([x['acct'] for x in L]):.1%}） 持ちっぱなし {r['hold']*y:,.0f}円（へこみ {dd([x['hold'] for x in L]):.1%}）"]
    if r["band"]:
        t.append("7日後の幅 2回に1回 ${:,}〜{:,}・5回に4回 ${:,}〜{:,}".format(r["band"][1], r["band"][2], r["band"][0], r["band"][3]))
    if h:
        t.append(f"幅の答え合わせ {len(h)}回：2回に1回の幅 {sum(x['in50'] for x in h)}回・5回に4回の幅 {sum(x['in80'] for x in h)}回 入った")
    return "\n".join(t)


def main(path, today=None):
    try:
        s = json.load(open(path))
    except FileNotFoundError:
        s = {"rule": RULE, "log": [], "hits": []}
    if s["rule"] != RULE:
        raise SystemExit("決まりが記録と違う。変える時は名前を変えて別の記録にする")
    today = today or dt.datetime.now(dt.timezone.utc).date()
    nxt = dt.date.fromisoformat(s["log"][-1]["d"]) + DAY if s["log"] else dt.date.fromisoformat(RULE["start"])
    if nxt <= today:
        # 終わった日のファイル＝ nxt-1 日ぶんから。値段は約2年半・人数比は1年と少し
        first = nxt - 800 * DAY; days = [first + i * DAY for i in range((today - first).days)]
        ex = ThreadPoolExecutor(16)
        px = dict(zip(days, ex.map(lambda d: close_from(rows(f"spot/daily/klines/BTCUSDT/1d/BTCUSDT-1d-{d}.zip")), days)))
        rd = [d for d in days if d >= nxt - 380 * DAY]
        mt = dict(zip(rd, ex.map(lambda d: rows(f"futures/um/daily/metrics/BTCUSDT/BTCUSDT-metrics-{d}.zip"), rd)))
        while nxt <= today:
            d = nxt - DAY
            if px[d] is None or mt[d] is None:
                break  # まだ公開されていない。次の回で足す
            ps = [px[x] for x in days if x <= d]
            if None in ps:
                raise SystemExit("値段の抜けた日がある")
            step(s, str(nxt), px[d], rank([ratio_from(mt[x], x) for x in rd if x <= d]), band(ps))
            nxt += DAY
    s["at"] = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    json.dump(s, open(path, "w"), ensure_ascii=False, separators=(",", ":"))
    print(summary(s))
    if (today - nxt).days >= 4:
        raise SystemExit(f"{nxt} から先のデータが4日以上出ていない")


if __name__ == "__main__":
    main(sys.argv[1])
