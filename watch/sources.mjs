// 取引所の注意報の出所（2026-12-19 分身）。どれも公式の「お知らせ」一覧・公式の API・国の発表・報道の RSS。
//  where: gh＝GitHub の機械（このリポジトリの Actions・公開なので無料）で読める／pc＝日本の外からは締め出される（本人の PC の実行機で読む）
//  type: html（一覧のページのリンク）・json（公式の API。見出し・リンク・日付を探す）・rss・page（ページに載っている取引所の名前の増減＝送付先の一覧など）
//  ex: その出所の取引所（Kurie Nova の名前）。kind: jp 国内の取引所 / os 海外の取引所 / gov 国・当局 / news 報道
export const SOURCES = [
  // ── 国内の取引所のお知らせ
  { id: "bitflyer", ex: "bitFlyer", kind: "jp", where: "pc", type: "html", url: "https://bitflyer.com/ja-jp/" },
  { id: "coincheck", ex: "Coincheck", kind: "jp", where: "pc", type: "render", url: "https://corporate.coincheck.com/news", pick: "/news/" },
  { id: "gmo", ex: "GMOコイン", kind: "jp", where: "gh", type: "json", url: "https://coin.z.com/jp/news/article-list.json", base: "https://coin.z.com" },
  { id: "bitbank", ex: "bitbank", kind: "jp", where: "pc", type: "html", url: "https://bitbank.cc/blog", pick: "/blog/articles/", card: true },
  { id: "bitbank-help", ex: "bitbank", kind: "jp", where: "gh", type: "json", url: "https://support.bitbank.cc/api/v2/help_center/ja/articles.json?sort_by=created_at&sort_order=desc&per_page=40" },
  { id: "sbivc", ex: "SBI VCトレード", kind: "jp", where: "pc", type: "html", url: "https://www.sbivc.co.jp/news", pick: "/newsview/" },
  { id: "rakuten", ex: "楽天ウォレット", kind: "jp", where: "pc", type: "html", url: "https://www.rakuten-wallet.co.jp/news/", pick: "/news/20" },
  { id: "bittrade", ex: "BitTrade", kind: "jp", where: "gh", type: "json", url: "https://support.bittrade.co.jp/api/v2/help_center/ja/articles.json?sort_by=created_at&sort_order=desc&per_page=40" },
  // OKJ のヘルプは support.okj.com へ移った（2026-12-29 確認）。前の support.okcoin.jp は残っているが更新が止まり、12/23 の「MEXC・KuCoin・Huobi との入出庫の制限」を見逃した
  { id: "okj", ex: "OKJ", kind: "jp", where: "gh", type: "json", url: "https://support.okj.com/api/v2/help_center/ja/articles.json?sort_by=created_at&sort_order=desc&per_page=40", detail: "https://support.okj.com/api/v2/help_center/ja/articles/" },
  { id: "zaif", ex: "Zaif", kind: "jp", where: "gh", type: "html", url: "https://zaif.jp/news" },
  // BITPOINT は 2026/12/23 にサービス終了（SBI VCトレードへ移管）。お知らせのページも 404 になったので外した（SBI VC の側で見る）
  // ── 国内の取引所の「送れる海外の取引所」の一覧（名前が消えた・増えたを見る）
  { id: "bitflyer-dest", ex: "bitFlyer", kind: "jp", where: "pc", type: "page", url: "https://bitflyer.com/ja-jp/faq/5-34", what: "送付先の一覧" },
  { id: "gmo-dest", ex: "GMOコイン", kind: "jp", where: "gh", type: "page", url: "https://support.coin.z.com/api/v2/help_center/ja/articles/18617534062617.json", what: "送付できない宛先" },
  { id: "bittrade-dest", ex: "BitTrade", kind: "jp", where: "gh", type: "page", url: "https://support.bittrade.co.jp/api/v2/help_center/ja/articles/35550428190873.json", what: "入出金できる取引所" },
  { id: "okj-dest", ex: "OKJ", kind: "jp", where: "gh", type: "page", url: "https://support.okj.com/api/v2/help_center/ja/articles/59000176926361.json", what: "入出庫できる取引所" },
  { id: "rakuten-dest", ex: "楽天ウォレット", kind: "jp", where: "pc", type: "page", url: "https://www.rakuten-wallet.co.jp/start/transfer.html", what: "送れる宛先" },
  // ── 海外の取引所（公式のお知らせの API）
  { id: "kucoin", ex: "KuCoin", kind: "os", where: "gh", type: "json", url: "https://www.kucoin.com/_api/cms/articles?page=1&pageSize=30&lang=en_US", base: "https://www.kucoin.com/announcement" },
  { id: "binance", ex: "Binance（グローバル）", kind: "os", where: "gh", type: "json", url: "https://www.binance.com/bapi/composite/v1/public/cms/article/list/query?type=1&pageNo=1&pageSize=20", base: "https://www.binance.com/en/support/announcement/detail/", detail: "https://www.binance.com/bapi/composite/v1/public/cms/article/detail/query?articleCode=" },
  { id: "okx", ex: "OKX", kind: "os", where: "gh", type: "json", url: "https://www.okx.com/api/v5/support/announcements" },
  { id: "bitget", ex: "Bitget", kind: "os", where: "gh", type: "json", url: "https://api.bitget.com/api/v2/public/annoucements?language=en_US" },
  { id: "bybit", ex: "Bybit", kind: "os", where: "pc", type: "json", url: "https://api.bybit.com/v5/announcements/index?locale=en-US&limit=30" },
  { id: "htx", ex: "HTX", kind: "os", where: "gh", type: "html", url: "https://www.htx.com/support/list/360000039942" },
  { id: "mexc", ex: "MEXC", kind: "os", where: "pc", type: "render", url: "https://www.mexc.com/support/sections/360000547811" },
  // ── 国・当局
  { id: "fsa", ex: "金融庁", kind: "gov", where: "gh", type: "rss", url: "https://www.fsa.go.jp/fsaNewsListAll_rss2.xml" },
  { id: "eu", ex: "EU 理事会", kind: "gov", where: "gh", type: "rss", url: "https://www.consilium.europa.eu/en/rss/pressreleases.ashx" },
  // 金融庁の「無登録で暗号資産交換業を行う者」（警告を受けた名前が増えたら出す）
  { id: "fsa-warn", ex: "金融庁", kind: "gov", where: "gh", type: "page", mode: "warn", url: "https://www.fsa.go.jp/ordinary/chuui/angoushisan_mutouroku.html", what: "無登録で暗号資産交換業を行う者（警告）の一覧" },
  // 米国の FinCEN（マネロンの懸念先の指定など。MEXC は 2026/11）：官報の API
  { id: "fincen", ex: "米財務省 FinCEN", kind: "gov", where: "gh", type: "json", url: "https://www.federalregister.gov/api/v1/documents.json?conditions%5Bagencies%5D%5B%5D=financial-crimes-enforcement-network&order=newest&per_page=20" },
  // ── 報道（取引所の名前と危ない言葉が両方ある見出しだけ）
  { id: "coinpost", ex: "CoinPost", kind: "news", where: "gh", type: "rss", url: "https://coinpost.jp/?feed=rss2" },
  { id: "jinacoin", ex: "JinaCoin", kind: "news", where: "gh", type: "rss", url: "https://jinacoin.ne.jp/feed/" },
  { id: "theblock", ex: "The Block", kind: "news", where: "gh", type: "rss", url: "https://www.theblock.co/rss.xml" },
  { id: "cryptotimes", ex: "CRYPTO TIMES", kind: "news", where: "gh", type: "rss", url: "https://crypto-times.jp/feed/" },
  { id: "cointelegraph", ex: "Cointelegraph", kind: "news", where: "gh", type: "rss", url: "https://cointelegraph.com/rss" },
];
