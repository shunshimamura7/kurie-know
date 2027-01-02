---
title: ブリッジと主なハッキング（Ronin・Wormhole・Nomad・Multichain・Kelp・Liquid ほか）
aliases: ブリッジ、クロスチェーンブリッジ、bridge、ブリッジハッキング、Ronin、ローニン、Wormhole、ワームホール、Nomad、ノマド、Multichain、マルチチェーン、ラップドトークン、wETH、Harmony、Poly Network、Orbit Chain、Kelp、Liquid Network
checked: 2027-01-03
sources:
  - https://www.theblock.co/news/ecosystems/2026-11-03-liquid-network-restores-full-bitcoin-backing-following-exploit-432387
  - https://www.theblock.co/news/ecosystems/2022-12-29-the-biggest-crypto-hacks-of-2022-196941
  - https://www.theblock.co/news/ecosystems/2023-07-14-multichain-ceases-operations-as-ceos-sister-is-detained-in-china-while-holding-220-million-of-funds-239589
  - https://www.coindesk.com/business/2022/08/04/chainalysis-estimates-2b-stolen-from-cross-chain-bridge-hacks-this-year/
  - https://www.cnbc.com/2022/04/15/ronin-hack-north-korea-linked-to-615-million-crypto-heist-us-says.html
  - https://www.theblock.co/amp/post/204928/fbi-confirms-lazarus-group-and-apt38-were-responsible-for-100-million-bridge-hack
  - https://www.theblock.co/news/regulation/2022-10-07-biance-bnb-chain-is-back-up-after-bridge-exploit-175437
  - https://www.coindesk.com/tech/2026/04/19/2026-s-biggest-crypto-exploit-kelp-dao-hit-for-usd292-million-with-wrapped-ether-stranded-across-20-chains
  - https://theblock.co/post/400629/layerzero-issues-public-apology-for-kelp-dao-exploit-response-admits-fault-in-single-verifier-setup
  - https://www.coindesk.com/business/2024/01/02/orbit-chain-loses-81m-in-cross-chain-bridge-exploit/
  - https://www.cnbc.com/2021/08/23/poly-network-hacker-returns-remaining-cryptocurrency.html
  - https://www.engadget.com/poly-network-161726337.html
  - https://www.tradingview.com/news/cointelegraph:d10669e72094b:0-kelp-dao-says-rseth-restored-5-weeks-after-293m-protocol-hack/
  - https://www.nbcnews.com/tech/crypto/crypto-exchange-binance-suffers-570-million-hack-rcna51266
  - https://www.theblock.co/news/defi/2022-02-03-wormhole-replenishes-its-blockchain-bridge-after-325-million-exploit-132909
  - https://www.theblock.co/post/140800/sky-mavis-raises-150-million-from-binance-to-reimburse-ronin-hack-victims
  - https://www.theblock.co/post/154590/axie-infinitys-ronin-ethereum-bridge-officially-reopens-following-hack
  - https://www.ftc.gov/news-events/news/press-releases/2025/12/ftc-will-require-illusory-systems-return-money-stolen-hackers-implement-information-security-program
  - https://www.federalregister.gov/documents/2025/12/19/2025-23407/illusory-systems-inc-analysis-of-proposed-consent-order-to-aid-public-comment
  - https://trmlabs.com/resources/blog/2026s-biggest-hack-to-date-attackers-drained-usd-319-million-in-bitcoin-from-liquid-network-then-returned-85-of-funds
---
== ひとことで ==
ブリッジは、別々のブロックチェーンの間で資産を移すための仕組みである。多くは、移す元のチェーンで資産を預かり、移す先のチェーンで同じ量の「包んだ（ラップド）トークン」を発行する。預かった資産が1か所に大量にたまるため、攻撃者に狙われやすい。2022年の被害は8月の時点で約20億ドルとされた（分析会社 Chainalysis）。

== 仕組みと弱点 ==
ブリッジには主に3つの型がある。元のチェーンに預けてから先で発行する「ロック＆ミント」、両側に置いた資産の溜め池から出し入れする「流動性プール」、元のチェーンの状態を先のチェーンで直接確かめる「ライトクライアント」だ。多くは、預け入れの確認を、少数の検証者（預け入れを確かめる役）の署名やプログラムの検査に任せる。検証者の秘密鍵（署名に使う秘密の番号）が盗まれたり、検査に誤りがあったりすると、預け入れの無いトークンを作られたり、資産を引き出されたりする。

== 主な事件（2021年〜2022年3月） ==
2021年8月、チェーン間の送金を担う Poly Network から約6億1,000万ドルが抜かれた。その後、全額を取り戻したと運営は発表した（Engadget、2021年8月）。2022年2月には Wormhole で12万 wETH（ETH を包んだトークン）が裏付けなしに作られ、約3億2,500万ドルが流出した。支援元の投資会社 Jump Crypto が同じ量の ETH で穴埋めした（The Block、2022年2月）。2022年3月には、ゲーム Axie Infinity のチェーン Ronin（ローニン）から約6億2,500万ドル（ETH と USDC）が流出した。米当局は北朝鮮のハッカー集団ラザルスとの関わりを発表した（CNBC、2022年4月）。運営の Sky Mavis は6月に再開し、補てんを済ませたと述べた（The Block、2022年）。

== 主な事件（2022年6月以降） ==
Harmony のブリッジ Horizon では2022年6月に約1億ドルが流出し、FBI は2023年1月にラザルスの仕業と発表した。Nomad では2022年8月、誤った更新で誰でも資金を引き出せる状態になり、約1億9,000万ドルが流出した。米FTC（連邦取引委員会）は2025年12月、Nomad の運営会社に、取り戻したお金を利用者へ返すことなどを求める和解案を公表した（確定したかは未確認）。2022年10月には BNB Chain のブリッジ Token Hub が攻撃され、約200万 BNB（当時約5.7億ドルと報じられた）が不正に作られた。実際に他へ移されたのは1億〜1億3,000万ドルと The Block は見積もった。

== 主な事件（2023〜2026年） ==
Multichain は2023年7月に運営の停止を発表した。CEO（最高経営責任者）が中国の警察に拘束され、CEO の妹が約2億2,000万ドルを自分の財布に移したと説明した（The Block、2023年7月）。2024年1月初めには Orbit Chain のブリッジから約8,100万ドルが抜かれた。2026年4月18日には、Kelp DAO（投票で運営する団体）の rsETH（預けた ETH の代わりに受け取るトークン）のブリッジから約2.92億ドルが抜かれた。通信の仕組みを提供する LayerZero は、検証者を1つだけにする設定を許した事を謝罪した（The Block）。Kelp は、約5週間後に rsETH の裏付けを戻し終えたと発表した（Cointelegraph、2026年）。9月6日には、Bitcoin とつながる別のチェーン Liquid Network で、検査ソフトの欠陥から裏付けの無い L-BTC が作られ、約4,000 BTC（約3億1,900万ドル）が引き出された。翌日に約85%が返された（分析会社 TRM Labs、2026年9月）。ブロック作りは9月9日に再開し、11月3日には足りない分が補われ、L-BTC の裏付けが全額に戻ったと発表された（The Block、2026年11月）。

== 教訓と注意点 ==
ブリッジの事件では、プログラムの欠陥だけでなく、鍵を持つ少数の人や会社への攻撃、運営体制の偏りも原因になってきた。ラップドトークンを持つ人は、元の資産を預かるブリッジが無事である事に頼っている。使うブリッジの検証の方法、運営者、過去の監査（専門家の点検）や事件を確かめる事が大切である。偽サイトを避けて公式の案内から開き、復元の言葉（ウォレットを取り戻すための単語の並び）は入力しない。
