---
title: Monero（XMR）
aliases: モネロ、XMR
checked: 2027-01-03
sources:
  - https://cryptonews.com/news/kucoin-monero-delisting-nov-2026/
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
  - https://cryptodaily.co.uk/2026/12/xmr-developer-calls-march-2027-upgrade-optimistic-sees-may-1-as-more-realistic
  - https://coinstats.app/news/9b9855cbaea43f6e9f2a499366c792b3375dadad3e452e9a15a1b99edaa6fed1_Monero-Backed-a-384Bit-Rebuild-Its-Developers-Split-From-March-to-Q4-2027-on-When-It-Ships/
---
== ひとことで ==
Monero（モネロ）は、送った人・受け取った人・金額を外から見えにくくする事に力を入れた暗号資産だ。「プライバシーコイン」の代表とされる。単位は XMR である。秘匿の強さの反面、規制の面で厳しい目を向けられてきた。

== 仕組み ==
マイニング（PoW。計算の競争で取引を承認する方式）を使い、ブロックは約2分ごとに作られる。計算の方式は、ふつうのパソコンの頭脳（CPU）に向いた RandomX である。送り手を隠すには、本物の送金元に15個のおとりを混ぜて署名する「リング署名」を使う。受け手は、取引ごとに使い捨ての宛先を作る「ステルスアドレス」で隠す。同じ人宛てでも毎回違う私書箱番号を使うようなものだ。金額も別の暗号の技術で隠す。ブロックの大きさに固定の上限はなく、需要に合わせて伸び縮みするが、伸びる速さには制限がある。

== トークン（XMR）の設計 ==
新しい XMR はマイニングの報酬としてだけ出る。最初に多く出す期間が終わった後は「テールエミッション（終わりのない少量の発行）」として、1ブロックごとに0.6 XMR が出続ける。総量に上限はなく少しずつ増えるが、出回った量に対する増え方は年を追って小さくなる。報酬を無くさない事で、採掘者が掘り続ける理由を保ち、安全を守る考え方である。総量に上限のある Bitcoin とはここが違う。

== 歩み ==
2014年4月に始まった。2018年には、専用の採掘機（ASIC）が有利にならないよう決まりを変える更新（フォーク）を重ね、取引の証明を小さくする技術も入れた。2019年11月、採掘の方式を RandomX へ切り替え、2022年6月にテールエミッションに入った。2024年1月に OKX が、2月に Binance が XMR の取引をやめ、両社とも自社の審査の基準に合わないためと説明した。2026年11月には MEXC が現物の取引を止め、KuCoin も11月30日に取引を終えると報じられた。KuCoin からの引き出しの期限は12月31日とされた（Cryptonews、2026年11月）。2025年8月、マイニングプール（採掘者が力を合わせる集まり）の Qubic が計算の力の過半数を握ったと主張し、9月には18ブロックが組み替えられて118件の取引が一度無効になったと報じられた。2026年10月には、送り手の隠し方を強める「FCMP++」の試験用ネットワークが動いた。本番導入の目標とされる2027年3月について、開発者の1人が5月の方が現実的との見方を示したと報じられた（CryptoDaily、2026年12月）。同年12月の開発者らの意向投票（拘束力はない）では、載せる機能を絞り、暗号の計算の土台を先に作り直す案に多くが賛成し、本番の時期の見方は2027年3月から10〜12月まで分かれたと報じられた（CoinStats、2026年12月）。本番の日付は決まっていない。

== リスク・注意点 ==
取引を隠せる性質から、多くの国の規制当局が警戒している。取扱をやめる取引所が出ると、売買や入出金の手段が限られる。一部の者が計算の力の過半数を握ると、取引の書き換えなどの攻撃を受けるおそれがある。2025年の Qubic の件では、これが現実の心配として議論になった。実際には過半数を握れていなかったという意見もあり、評価は分かれた。追跡の面では、民間の解析会社が取引の追跡を試みてきたが、設計の変更で追いにくくする対策が重ねられてきた。

== 日本での扱い ==
{{国内:XMR}}匿名性の高い通貨は、マネーロンダリング（犯罪で得たお金の出どころを隠す事）対策の面から、国内では扱いにくいとされている。海外の取引所の中には、無登録で日本向けに営業しているとして金融庁が警告した所もある。使う前に登録の有無を確かめたい。
