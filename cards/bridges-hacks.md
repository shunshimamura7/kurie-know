---
title: ブリッジと主なハッキング（Ronin・Wormhole・Nomad・Multichain・Kelp ほか）
aliases: ブリッジ、クロスチェーンブリッジ、bridge、ブリッジハッキング、Ronin、ローニン、Wormhole、ワームホール、Nomad、ノマド、Multichain、マルチチェーン、ラップドトークン、wETH、Harmony、Poly Network、Orbit Chain、Kelp
checked: 2026-12-24
sources:
  - https://www.theblock.co/news/ecosystems/2022-12-29-the-biggest-crypto-hacks-of-2022-196941
  - https://www.theblock.co/news/ecosystems/2023-07-14-multichain-ceases-operations-as-ceos-sister-is-detained-in-china-while-holding-220-million-of-funds-239589
  - https://www.coindesk.com/business/2022/08/04/chainalysis-estimates-2b-stolen-from-cross-chain-bridge-hacks-this-year/
  - https://www.cnbc.com/2022/04/15/ronin-hack-north-korea-linked-to-615-million-crypto-heist-us-says.html
  - https://www.theblock.co/amp/post/204928/fbi-confirms-lazarus-group-and-apt38-were-responsible-for-100-million-bridge-hack
  - https://www.nbcnews.com/tech/crypto/crypto-exchange-binance-suffers-570-million-hack-rcna51266
  - https://www.coindesk.com/tech/2026/04/19/2026-s-biggest-crypto-exploit-kelp-dao-hit-for-usd292-million-with-wrapped-ether-stranded-across-20-chains
  - https://theblock.co/post/400629/layerzero-issues-public-apology-for-kelp-dao-exploit-response-admits-fault-in-single-verifier-setup
  - https://www.coindesk.com/business/2024/01/02/orbit-chain-loses-81m-in-cross-chain-bridge-exploit/
---
== ひとことで ==
ブリッジは、別々のブロックチェーンの間で資産を移すための仕組みである。多くのブリッジは、移す元のチェーンで資産を預かり、移す先のチェーンで同じ量の「包んだ（ラップド）トークン」を発行する。預かった資産が1か所に大量にたまるため、攻撃者に狙われやすい。Chainalysis は2022年8月の時点で、その年のブリッジの被害が約20億ドルに上ると見積もった。

== 仕組みと弱点 ==
ブリッジには主に3つの型がある。元のチェーンに預けてから先で発行する「ロック＆ミント」、両側に置いた資産の溜め池から出し入れする「流動性プール」、元のチェーンの状態を先のチェーンで直接確かめる「ライトクライアント」だ。多くは、預け入れの確認を少数の検証者の署名やプログラムの検査に任せる。検証者の秘密鍵が盗まれたり、検査に誤りがあったりすると、預け入れの無いトークンを作られたり、資産を引き出されたりする。ラップドトークンは、元の資産が抜かれると裏付けを失う。

== 主な事件（2021〜2022年） ==
Poly Network は2021年8月に約6億ドルが流出し、のち大半が返った。Ronin（ローニン）は、ゲーム Axie Infinity のチェーンで、2022年3月、運営会社の社員1人が侵入され（公式の事後報告。この社員は今は在籍しない）、検証者の秘密鍵を盗まれ、約6億2,500万ドルが流出した。The Block は匿名の関係者の話として、上級エンジニアが偽の求人でだまされたと伝えた。2022年4月に米当局は北朝鮮のラザルスの関与を発表した。Wormhole では2022年2月、署名を偽られて裏付けの無い12万 wETH が作られ、約3億2,500万ドル分が抜かれた。Jump Crypto が補った。Harmony の Horizon では2022年6月、管理者5人のうち2人の秘密鍵を破られて約1億ドルが抜かれ、FBI は2023年1月にラザルスの仕業と発表した。

== 主な事件（2022〜2026年） ==
Nomad では2022年8月、誤った更新で確認が働かなくなり、誰でも資金を引き出せる状態になって、約1億9,000万ドルが流出した。約2,200万ドルが善意のハッカーから返された。2022年10月には BNB Chain の Token Hub で偽の証明により約200万 BNB が不正に作られ、ネットワークが止まるまでに約1億2,000万ドル前後が持ち出された。Multichain は、CEO が中国の警察に拘束された後の2023年7月に資金が異常に動き、運営を止めた。2024年1月初めには Orbit Chain のブリッジが約8,100万ドルを抜かれた。2026年4月には、Kelp DAO の rsETH のブリッジが約2.92億ドルを抜かれ、LayerZero は検証者が1つだけの設定に問題があったと認めた。

== 教訓と注意点 ==
ブリッジの事件では、プログラムの欠陥だけでなく、少数の鍵を持つ人や会社への攻撃、検証者の数の少なさ、運営体制の偏りが原因になってきた。分散しているように見える仕組みでも、実際には1人や少数に権限が集まっている事がある。ラップドトークンを持つ人は、元の資産を預かるブリッジが無事である事に頼っている。使うブリッジの検証の方法、運営者、過去の監査や事件を確かめる事が大切である。
