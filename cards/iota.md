---
title: IOTA（IOTA）
aliases: アイオータ、IOTA、MIOTA、IOTA Rebased、Tangle、タングル、IOTA財団、ADAPT
checked: 2027-01-03
sources:
  - https://blog.iota.org/starfish-mainnet-release/
  - https://blog.iota.org/rebased-mainnet-upgrade/
  - https://docs.iota.org/about-iota/FAQ
  - https://crypto.news/what-to-know-about-iotas-rebased-upgrade/
  - https://blog.iota.org/update-q2-2026/
  - https://www.media.mit.edu/publications/cryptanalysis-of-curl-p-and-other-attacks-on-the-iota-cryptocurrency/
  - https://blog.iota.org/curl-disclosure-beyond-the-headline-1814048d08ef
  - https://blog.iota.org/trinity-attack-incident-part-1-summary-and-next-steps-8c7ccc4d81e8/
  - https://raw.githubusercontent.com/iotaledger/iota/develop/docs/content/operator/validator-node/overview.mdx
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
  - https://cryptobriefing.com/iota-shut-down-evm-network-january-2027/
  - https://www.binance.com/en/square/post/400560492232230
  - https://raw.githubusercontent.com/iotaledger/iota/develop/docs/content/about-iota/iota-architecture/epochs.mdx
  - https://www.fxstreet.com/cryptocurrencies/news/iota-network-is-back-online-after-recovering-from-the-trinity-wallet-hack-202003112320
---
== ひとことで ==
IOTA（アイオータ）は、2015年に始まった暗号資産のプロジェクトで、モノのインターネット（機器をネットにつなぐ仕組み）や貿易の書類のやり取りなど、実社会での利用を目指してきた。もとは「Tangle（タングル）」という網の目の形の台帳を使っていたが、2025年5月の「Rebased（リベースド）」という大きな更新で、検証者（記録が正しいか確かめる役）が合意して記録を作る普通のブロックチェーンに近い形へ作り変えた。開発の中心は非営利の IOTA 財団である。

== 仕組み ==
昔の IOTA は、取引を並べて同時に処理する Tangle を使い、取引の確定は財団が動かす「コーディネーター」という中央のコンピューター（ノード）に頼っていた。Rebased でこれを無くし、持ち主が検証者に IOTA を預けて選ぶ方式（委任型のプルーフ・オブ・ステーク）に移った。台帳は「物（オブジェクト）」を単位に記録する形になった。スマートコントラクト（自動で動くプログラム）も土台のチェーンで直接動くようになり、Move という言語で書く。今の合意の方式 Starfish は、通常時で1秒未満の確定を目指す。

== トークン（IOTA）の設計 ==
もとの IOTA は手数料が無いのが特徴だった。Rebased 後は、ごく小さな手数料がかかり、その手数料は焼却される（使えなくして消される）。公式の FAQ によると、ステーキング（預けて運営を支える事）の報酬として、約24時間ごとの区切り（エポック）に約76万7,000 IOTA が新しく作られ、始めの年あたりの増え方は約6%になる。検証者になるには、自分か他人から委任された600万 IOTA 以上の預け入れが要る。報酬は、預けた量と検証者の手数料率に応じて、検証者と預けた人に配られる。更新のときに、トークンの残高は1対1で新しいネットワークへ引き継がれると公式 FAQ は説明している（NFT（持ち主を記録できる一点物のトークン）などは移行の操作が要るとも書かれている）。

== 歩み ==
2017年9月、ボストン大学と MIT の研究者が、IOTA 独自のハッシュ関数（データから短い指紋のような値を作る計算）に弱点があるとする論文を公表した。IOTA 側はその前の8月に、この計算を別の方式に置き換えていた。2020年2月12日には公式ウォレット Trinity が外から取り込んだ部品を通じて攻撃され、約50の鍵から資金が盗まれたため、財団がコーディネーターをいったん止めた。ネットワークは2020年3月に再開した（FXStreet、2020年3月）。

== 歩み（Rebased 以後） ==
2025年5月5日、それまでのネットワークから新しいネットワークへ移る Rebased の更新が始まった。古いウォレット Firefly は使えなくなった。2026年4月23日、Starfish が本番で動き出した。同年5月、IOTA 財団が関わるアフリカの貿易のデジタル化計画「ADAPT」で、最初の国としてケニア・ナイジェリア・モロッコが選ばれた。2026年12月には、IOTA EVM（Ethereum 向けのアプリが動く、本体とは別のチェーン）が2回、不正に突かれる被害を受けた。{{日:2027-01-31|2027年1月31日でブロックを作るのを止める予定で、損失は財団が全額補うと報じられた（Crypto Briefing など、2026年12月）。|このチェーンは2027年1月31日でブロックを作るのを止めるとされ、損失は財団が全額補うと報じられた（Crypto Briefing など、2026年12月）。}}

== リスク・注意点 ==
Rebased は作りを大きく変えた更新で、昔の解説や古いウォレットの情報は今は当てはまらない事が多い。報酬のための新しい発行があるため、ステーキングしない人の持ち分の割合は薄まる。{{日:2027-01-31|IOTA EVM に資産がある人は、2027年1月31日より前に、このチェーンの外へ引き出し終える必要がある。引き出しは最大4営業日かかるので、期限の直前を避けて早めに手続きしたい。10 IOTA 未満の引き出しは失敗するとされる。引き出し先と手順は、偽の案内に注意して IOTA 財団の公式の案内で確かめたい。|IOTA EVM の資産を引き出す期限は、2027年1月31日とされていた。}}復元の言葉（ウォレットを取り戻すための単語の並び）は誰にも教えない。検証者の条件や報酬の率は変わりうる。貿易などの実社会での利用は、相手国の政府や機関の動きに左右される。

== 日本での扱い ==
{{国内:IOTA}}海外の取引所を使う場合は、日本の登録業者ではないため、利用者を守る仕組みが違う点に注意が要る。
