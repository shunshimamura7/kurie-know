---
title: Monero（XMR）
aliases: モネロ、XMR
checked: 2026-12-24
sources:
  - https://docs.getmonero.org/technical-specs/
  - https://web.getmonero.org/get-started/faq/
  - https://www.getmonero.org/resources/moneropedia/tail-emission.html
  - https://web.getmonero.org/zh-cn/resources/roadmap/
  - https://www.theblock.co/post/366535/monero-faces-chain-reorganization-fears-after-qubic-says-it-controls-51-of-hashrate
  - https://cointelegraph.com/news/monero-qubic-selfish-mining-51-percent-attack
  - https://www.theblock.co/news/business/2024-02-06-binance-delisting-monero-276176
  - https://www.binance.com/en/support/articles/f73b083ba6834771b07dbe5319917ae5
  - https://www.theblock.co/news/markets/2023-12-29-okx-privacy-coins-delisting-269613
  - https://blockworks.com/news/crypto-exchanges-delisting-privacy-coins
  - https://cryptoticker.io/en/monero-fcmp-stressnet-fork-october-2026/
  - https://www.theblock.co/news/ecosystems/2025-09-15-monero-shaken-by-block-reorg-reviving-tensions-with-qubic-370628
  - https://cointelegraph.com/news/monero-rallies-7-percent-hours-after-18-block-reorg
  - https://www.trmlabs.com/resources/blog/the-rise-of-monero-traceability-challenges-and-research-review
---
== ひとことで ==
Monero（モネロ）は、送った人・受け取った人・金額を外から見えにくくする事に力を入れた暗号資産だ。2014年4月に動き始めた。「プライバシーコイン」の代表とされ、送り手・受け手・金額をそれぞれ隠す仕組みを組み合わせて使っている。単位は XMR である。秘匿の強さの反面、規制の面で厳しい目を向けられてきた。

== 仕組み ==
マイニング（PoW）で取引を承認し、ブロックは約2分ごとに作られる。2019年11月からは、RandomX という計算の方式を使う。それ以前は CryptoNight 系の方式だった。送り手を隠すのには、本物の送金元に15個のおとりを混ぜて署名する「リング署名」を使う。受け手は、取引ごとに使い捨ての宛先を作る「ステルスアドレス」で隠す。身近な例えなら、同じ人宛てでも毎回違う私書箱番号を使うようなものである。金額は RingCT という技術で隠す。ブロックの大きさに固定の上限はなく、需要に合わせて伸び縮みするが、伸びる速さには制限がある。

== トークン（XMR）の設計 ==
新しい XMR はマイニングの報酬としてだけ出る。最初に多く出す期間が終わった後は「テールエミッション」として、1ブロック（約2分）ごとに0.6 XMR がずっと出続ける。総量は少しずつ増え続け、発行の上限はないが、既に出回った量に対する増え方は年を追って小さくなる。報酬をなくさない事で、採掘者が掘り続ける理由を保ち、安全を守る考え方である。総量の上限がない点で、Bitcoin とは考え方が違う。

== 歩み ==
2014年4月に始まった。2018年には専用機（ASIC）の優位を避けるためのフォークを重ねて行い、同年に取引の証明を小さくする Bulletproofs も入った。2019年11月、マイニングの方式を RandomX へ切り替えた。2022年6月9日、テールエミッションに入った。2024年1月5日に OKX が、2024年2月20日に Binance が XMR の取引をやめた。両社とも、自社の審査の基準に合わないためと説明した。2025年8月、マイニングプールの Qubic が計算の力の過半数を握ったと主張した。9月には18ブロックの組み替え（リオーグ）が起き、118件の取引が一度無効になったと報じられた。2026年10月、送り手の隠し方を強める「FCMP++」の試験用ネットワークが動いた。本番での開始日は決まっていない。

== リスク・注意点 ==
取引を隠せる性質から、多くの国で規制当局が警戒しており、大手取引所での取扱をやめる動きが続いている。取扱がなくなると、売買や入出金の手段が限られる。PoW のため、一部が計算の力の過半数を握ると、取引の書き換えなどの攻撃を受けるおそれがある。2025年の Qubic の件では、これが現実の心配として議論になった。本当の51%攻撃の成功とは言えないという意見もあり、評価は分かれた。追跡の面では、民間の解析会社が過去の取引の追跡を試みてきたが、設計の変更で追いにくくする対策が重ねられてきた。

== 日本での扱い ==
国内で暗号資産を扱えるのは金融庁に登録した暗号資産交換業者に限られる。匿名性の高い通貨は、マネーロンダリング対策の面から国内の登録業者での取扱は確認できていない（2026年12月時点）。取扱がある場合は各社の公式サイトで案内される。海外の取引所は、日本向けに無登録で営業していると金融庁が警告する場合があり、使う前に登録の有無を確かめたい。
