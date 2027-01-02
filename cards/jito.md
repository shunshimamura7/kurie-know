---
title: Jito（JTO）
aliases: ジト、Jito、JTO、JitoSOL、ジトソル、Jito Labs、Jito Foundation、Jitoクライアント、ブロックエンジン、Block Engine
checked: 2027-01-03
sources:
  - https://www.kucoin.com/news/flash/jito-labs-client-covers-97-61-of-solana-validators
  - https://www.theblock.co/post/264820/solana-mev-developer-jito-launching-governance-token
  - https://www.theblock.co/news/ecosystems/2024-03-09-solana-client-jito-labs-axes-mempool-function-following-increase-in-mev-attacks-281504
  - https://www.theblock.co/news/web3/2022-08-11-jito-labs-raises-funding-solana-mev-infrastructure-163011
  - https://www.jito.network/docs/governance/the-jito-governance-token-jto/
  - https://blockworks.com/news/jito-bam-solana-mainnet
  - https://solanacompass.com/news/jito-q2-2026-protocol-revenue-falls-45-to-128m-as-bam-reaches-33-of-solana-stake
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
  - https://blockworks.com/token-transparency/filing/jito
  - https://www.cryptotimes.io/2026/07/14/jip-38-approved-jito-to-use-jtx-revenue-for-jto-buybacks/
  - https://theblock.co/news/defi/2026-07-21-jito-rolls-out-jtx-self-custodial-trading-platform-for-solana-tokens-and-rwas-409040
  - https://forum.jito.network/t/jip-38-confirm-jito-as-a-token-centric-network/973
  - https://coinranking.com/news/jito-proposal-sends-new-revenue-foundation-until-reaches-20
---
== ひとことで ==
Jito（ジト）は、ソラナ（Solana）で MEV（取引の並べ替えなどで生まれる利益）を扱う仕組みと、SOL を預けて代わりのトークン JitoSOL を受け取る「リキッドステーキング」を提供するプロジェクトである。開発会社の Jito Labs と、リキッドステーキングを支える Jito Foundation が関わる。JTO はそのガバナンス・トークン（運営の投票に使うトークン）である。

== 仕組み ==
MEV を例えると、混んだ窓口で順番を早める札を売買する市場のようなものだ。Jito Labs は、MEV の悪い影響を和らげるためのソラナの基盤を作っている。検証者（バリデーター。取引を確かめて記録する役）は Jito のクライアント（検証者が使うソフト）を使う事で、取引の順番に関わる追加の報酬を受け取れる。2023年11月の時点で、ソラナの預け入れ量（ステーク）の40%を超える検証者が Jito の MEV の仕組みを使っていた。その後は大半に広がり、2026年5月には、検証者の97.61%が Jito のソフトを使うと報じられた（KuCoin News、2026年5月）。利用者は SOL を預けて JitoSOL を受け取り、ステーキングの報酬を得ながら、JitoSOL をほかのサービスで使える。

== トークン（JTO）の設計 ==
JTO の総量は10億枚で、最初に出回ったのは約1億1,500万枚（総量の1割強）だった。公式ドキュメントの説明では、配分は、コミュニティの成長に34.3%、周りのサービスづくりに25%、中心となる貢献者に24.5%、投資家に16.2%とされた。過去の利用者へのエアドロップ（無料の配布。約10%）は、このうちコミュニティの成長の枠から出る形で、別に上乗せされる枠ではない。まだ動かせない分は、1年の据え置きの後に3年かけて少しずつ解除される日程とされた。すべて解除されたかは、2027年1月の時点で確かめられていない。JTO を持つ人は、JitoSOL の手数料の設定や DAO（保有者の投票で運営する組織）の資金の扱いなどを決める投票に加われる。

== 歩み ==
2022年8月、Jito Labs は1,000万ドルを調達した。2023年12月に JTO が配られて取引が始まった。ソラナには公開の待ち行列（メンプール。処理を待つ取引が並ぶ場所）が無いが、Jito のブロックエンジン（取引を受け付けて並べ、検証者へ渡す仕組み）はそれに近い機能を提供していた。2024年に入りサンドイッチ攻撃（他人の注文の前後に自分の注文を挟んで利益を抜く行為）が増えた事を受け、Jito Labs は同年3月に、この待ち行列に近い機能をやめた。

== 2025年からの動き ==
2025年9月には、ブロックの組み立てに多くの参加者が関われる新しい仕組み「BAM」が本番で始まったと報じられ、2026年4〜6月には、預け入れ量で数えて約33%の検証者が使っていた（Solana Compass）。2026年7月には、取引の場「JTX」の収益を JTO の買い戻しに使う提案が認められたと報じられた（Crypto Times）。DAO の取り分（JTX の手数料の80%）を全て JTO の買い戻しと焼却（使えなくする事）に充て、JTX の開始から少なくとも1年続ける内容である。JTX は同じ2026年7月に公開された（The Block、2026年7月）。同年11月には、BAM の手数料など新しい収入を、年2,000万ドルに届くまで Jito Foundation に回す案（JIP-40）が出された。今の買い戻しと焼却の財源は変えない内容だ（coinranking、2026年11月）。可決されたかは、2027年1月の時点で確かめられていない。

== リスク・注意点 ==
Jito の MEV の仕組みは多くの検証者に使われており、ソラナの取引の順番に与える影響が大きい。MEV には、サンドイッチ攻撃のように利用者に損をさせる形もある。JitoSOL は預けた SOL を表すトークンで、スマートコントラクト（自動で動くプログラム）の不具合や検証者の問題の影響を受けうる。

== 日本での扱い ==
{{国内:JTO}}海外の取引所を使う場合は、日本の登録業者ではないため、利用者を守る仕組みが違う点に注意が要る。
