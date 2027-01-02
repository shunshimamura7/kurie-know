---
title: Pendle（PENDLE）
aliases: ペンドル、PENDLE、sPENDLE、vePENDLE、Boros、PT、YT
checked: 2027-01-03
sources:
  - https://cryptobriefing.com/pendle-100m-staked-emissions-cut/
  - https://docs.pendle.finance/Introduction
  - https://docs.pendle.finance/ProtocolMechanics/Mechanisms/Tokenomics
  - https://www.theblock.co/news/ecosystems/2026-01-20-pendle-retires-vependle-multi-year-lockups-as-spendle-staking-goes-live-386255
  - https://www.blockworks.com/news/boros-pendle-tokenizes-funding-rates
  - https://www.redstone.finance/blog/pendle-the-golden-defi-protocol-of-2024-why-what-and-how-part-1
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
  - https://cryptobriefing.com/pendle-buybacks-near-5-million-4x-emissions/
  - https://www.kucoin.com/news/flash/pendle-launches-algorithmic-incentive-model-on-jan-29-aims-to-cut-emissions-by-30
  - https://thedefiant.io/news/defi/pendle-oracle-move-liquidates-usd36-million
---
== ひとことで ==
Pendle（ペンドル）は、利回りを生む暗号資産の「元本」と「利回り」を分けて売買できる DeFi（管理者を通さない金融の仕組み）である。満期に受け取る量を先に決めた形で持つ事や、利回りの上げ下げに賭ける事ができる。PENDLE はそのトークンだ。2020年に始まった。中心はイーサリアムだが、Arbitrum など複数のチェーンでも動く。

== 仕組み ==
利回りを生む資産（ステーキング、つまり預けて報酬を得ているトークンなど）を共通の形式（SY）に包み、元本にあたる PT と、利回りにあたる YT に分ける。PT は割引で買う債券に似ている。たとえば満期に100の価値になる PT を95で買って持ち続ければ、元の資産が無事なら差の5が利回りになる。ここでの95や100は元の資産で数えた量なので、元の資産そのものが値下がりすれば、円やドルでは損になる事がある。途中で売ると値段は動く。YT は満期までの利回りを受け取る権利である。PT と YT は Pendle 独自の AMM（自動で値段を決める取引の仕組み）で売買する。別に Boros という場もあり、資金調達率（無期限先物、つまり満期の無い先物で、買う側と売る側がやり取りする料金）を売買する。

== トークン（PENDLE）の設計 ==
公式文書によると、チームの持ち分は2023年4月までに解除される設計だった。報酬として出す量は、以前は毎週少しずつ減らす日程だった。2026年1月29日には、配る量を計算の決まりで決める仕組みに切り替え、出す量を約3割減らす事を目指すと報じられた（KuCoin ニュース、2026年1月）。7月には、目標を上回り71%減ったと報じられた（Crypto Briefing、2026年7月。何と比べた数字かは示されていない）。2023年4月以降に流通量が増えるのは、報酬とエコシステム（関連する取り組み）の育成の分だけとされる。こうした決まりは投票で変えられる。収入を使った PENDLE の買い戻し（市場から買う事）も行われている。2026年に入ってからの買い戻しは約500万ドルにのぼり、今の版（V2）で報酬として出した分の約4倍にあたると報じられた（Crypto Briefing、2026年11月）。

== 歩み ==
2021年に最初の版（V1）を出した。その後の V2 で仕組みが作り直され、2024年に利用が大きく広がった（データ会社 RedStone の解説）。2025年8月に Boros を公開した。2026年1月20日、PENDLE を預けて sPENDLE を受け取るステーキングが始まった。それまでは PENDLE を何年もロックする vePENDLE を使っていた。The Block によると、vePENDLE の新規ロックは1月29日で止まり、持っていた人は最大4倍の倍率つきで sPENDLE に替えられた。sPENDLE の引き出しの待ち時間は14日と報じられた。

== リスク・注意点 ==
PT や YT の値段は、元になる資産の利回りで変わる。YT は満期が近づくと価値が減り、利回りが下がると大きく損をする事がある。元の資産が壊れたり、ペッグ（値段を一定に保つ結びつき）が外れたりすると、PT や YT も影響を受ける。PT を担保にお金を借りる使い方では、強制決済（担保不足で自動で売られる事）の危険もある。2026年8月には、取引の薄い市場で PT が約2.8%下がり、貸し借りのサービス Morpho で約3,610万ドル分の借りが強制決済で返された。Pendle は、値段を伝える仕組みは設計どおりに動いたと説明した（The Defiant、2026年8月）。プログラムの不具合の危険もある。Boros はレバレッジ（元手より大きな額の取引）を使えるため、損失が膨らみやすい。仕組みが複雑で、初心者には分かりにくい。使う前に公式サイトの URL と、承認（トークンを動かす許可）の内容を確かめる。

== 日本での扱い ==
{{国内:PENDLE}}海外の取引所や DeFi で買う場合は、日本の登録業者ではないため、利用者を守る仕組みが違う点に注意が要る。
