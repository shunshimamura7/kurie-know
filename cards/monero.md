---
title: Monero（XMR）
aliases: モネロ、XMR
checked: 2026-12-19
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
---
== ひとことで ==
Monero（モネロ）は、送った人・受け取った人・金額を外から見えにくくする事に力を入れた暗号資産だ。2014年4月に動き始めた。「プライバシーコイン」の代表とされ、送り手・受け手・金額をそれぞれ隠す仕組みを組み合わせて使っている。単位は XMR である。秘匿の強さの反面、規制の面で厳しい目を向けられてきた。

== 仕組み ==
マイニング（PoW）で取引を承認し、ブロックは約2分ごとに作られる。2019年11月からは、RandomX という計算の方式を使う。それ以前は CryptoNight 系の方式だった。送り手を隠すのには、本物の送金元に15個のおとりを混ぜて署名する「リング署名」を使う。受け手は、取引ごとに使い捨ての宛先を作る「ステルスアドレス」で隠す。金額は RingCT という技術で隠す。ブロックの大きさに固定の上限はなく、需要に合わせて伸び縮みするが、伸びる速さには制限がある。

== トークン（XMR）の設計 ==
新しい XMR はマイニングの報酬としてだけ出る。最初に多く出す期間が終わった後は「テールエミッション」として、1ブロック（約2分）ごとに0.6 XMR がずっと出続ける。公式によれば、始まった最初の年の増え方は約1%で、その後は年を追って0%に近づいていく。発行の上限はない。報酬をなくさない事で、採掘者が掘り続ける理由を保ち、安全を守る考え方である。総量の上限がない点で、Bitcoin とは考え方が違う。

== 歩み ==
2014年4月に始まった。2019年11月、マイニングの方式を RandomX へ切り替えた。2022年6月9日、テールエミッションに入った。2024年1月5日に OKX が、2024年2月20日に Binance が XMR の取引をやめた。両社とも、自社の審査の基準に合わないためと説明した。2025年8月、マイニングプールの Qubic が計算の力の過半数を握ったと主張し、6ブロックの組み替え（リオーグ）が起きた。2026年10月、送り手の隠し方を強める「FCMP++」の試験用ネットワークが動いた。本番での開始日は決まっていない。

== リスク・注意点 ==
取引を隠せる性質から、多くの国で規制当局が警戒しており、大手取引所での取扱をやめる動きが続いている。取扱がなくなると、売買や入出金の手段が限られる。PoW のため、一部が計算の力の過半数を握ると、取引の書き換えなどの攻撃を受けるおそれがある。2025年の Qubic の件では、これが現実の心配として議論になった。6ブロックの組み替えは本当の51%攻撃の成功とは言えないという意見もあり、評価は分かれた。
