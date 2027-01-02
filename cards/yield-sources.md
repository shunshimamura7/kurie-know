---
title: 暗号資産の利回りの出どころとリスク（ステーキング・レンディング・流動性提供とインパーマネントロス）
aliases: 利回り、イールド、yield、APY、APR、ステーキング報酬、レンディング、貸暗号資産、暗号資産の貸し出し、流動性提供、LP、流動性プール、インパーマネントロス、変動損失、impermanent loss、高利回り、イールドファーミング、リキッドステーキング
checked: 2027-01-03
sources:
  - https://cryptobriefing.com/aave-dao-resolves-weth-deficit-rseth/
  - https://ethereum.org/staking/pools.md
  - https://developers.uniswap.org/docs/protocols/v2/concepts/understanding-returns
  - https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/investor-bulletin-crypto-asset-interest-bearing-accounts
  - https://www.bloomberg.com/news/articles/2022-03-23/terra-s-promise-of-20-defi-return-raises-sustainability-concern
  - https://www.bloomberg.com/news/articles/2022-06-14/defi-in-turmoil-as-eye-popping-yields-prove-too-good-to-be-true
  - https://www.theblock.co/post/146752/celsius-pulled-half-a-billion-dollars-out-of-anchor-protocol-amid-terra-chaos
  - https://lfb.mof.go.jp/kantou/kinyuu/pagekt_cnt_20230427001.html
  - https://fortune.com/2022/07/13/celsius-files-bankruptcy-chapter-11-withdrawals/
  - https://www.coindesk.com/markets/2022/05/09/investors-flee-terras-anchor-as-ust-stablecoin-repeatedly-loses-1-peg/
  - https://fortune.com/2022/05/13/terra-ust-stablecoin-crash-suspicious-potential-attack-george-soros
  - https://www.coindesk.com/tech/2026/04/19/aave-records-usd6-billion-tvl-drop-as-kelp-hack-exposes-structural-risk-at-defi-lender
---
== ひとことで ==
暗号資産で得られる利回り（預けた物が増える割合）には、出どころがある。主なものは、ブロックチェーンを支える仕事への報酬（ステーキング）、貸した相手が払う利息（レンディング）、交換の場にお金を置いて受け取る手数料（流動性の提供）である。銀行の預金は預金保険などの守りがあるが、暗号資産の利回りには基本的に無い。出どころが分からない利回りや、ほかより目立って高い利回りは、それだけ大きな危険を負っている事が多い。暗号資産を使う投資詐欺もあり、関東財務局などが注意を呼びかけている。高い利回りや元本の保証をうたう誘いは特に疑いたい。

== 仕組み・考え方 ==
イーサリアムのステーキングでは、取引を確かめる役（バリデーター）に、仕組みそのもの（プロトコル）が報酬を払う。1人で行うには32 ETH が要り、少ない量なら運営会社や、多くの人の分をまとめるプールに任せ、手数料を引いた報酬を受け取る。レンディングでは、預けた暗号資産を会社や仕組みが他人に貸し、その利息が預け手に回る。流動性の提供では、2種類のトークンを組で預け、交換した人が払う手数料の一部を受け取る。分散型の交換所 Uniswap の v2（版の一つ）では、交換の手数料が主に預け手に分けられる。APR は複利を考えない年率、APY は受け取りを再び預けて増やす前提の年率で、同じ運用でも APY のほうが大きい数字になりやすい。

== 暗号資産での注意 ==
流動性の提供には「インパーマネントロス（変動損失）」がある。預けた2つのトークンの値段の比が変わると、ただ持っていた時より価値が少なくなる現象で、上がっても下がっても起きる。Uniswap の解説によると、比が大きく動くほど差は広がる（手数料は含まない）。引き出す前に比が元に戻れば差は消えるため「一時的」と呼ばれる。プールやリキッドステーキング（預けた証明のトークンを受け取る方式）には、プログラムの不具合、受け取ったトークンが元の価値より安く取引される事、検証者の違反で預けた分が削られる罰（スラッシング）の分担、運営の変更などの危険がある。ステーキングは、やめてから引き出せるまで待つ日数がある事があり、その間に値下がりしても売れない。レンディングでは、借り手が返せない時や貸した会社が傾いた時に、預けた分が戻らない事がある。新しいトークンを配って利回りを高く見せる仕組みは、配る量が減ると利回りも下がる。

== 例・過去の事例 ==
実例の一つが Anchor である。Terra というブロックチェーンで、UST というステーブルコイン（ドルなどの値段に合わせたコイン）を預けると利回りが付いた。2022年に約20%の利回りをうたい、Bloomberg が持続性への疑いを伝えていた。同年5月、UST はドルとの結びつきを失って大きく値下がりし、Anchor から資金が逃げ出したと CoinDesk は伝えた。UST を持ったままの人は、値下がりの損を負った。暗号資産の貸付会社 Celsius も Anchor にお金を置いていて、混乱の中で約5億ドルを引き出したと The Block は伝えた。Celsius はその後、2022年7月に米国で破産を申請した。2026年4月18日には、Kelp という仕組みのブリッジ（チェーン間の橋渡し）から約2億9,200万ドル分のトークン rsETH が盗まれた。犯人はそれを担保に、大手の貸し借りの仕組み Aave から別の暗号資産を借り出した。Aave 自体は破られていないが、返されないおそれのある貸し出しが約1億9,600万ドル残ったとされ、約66億ドルが引き揚げられた（CoinDesk、2026年4月）。12月には、Ethereum の中心の市場の不足が埋められたと報じられた（Crypto Briefing、2026年12月）。近年は、先物（将来の売買を約束する取引）の買い手と売り手が定期的に払い合う料金（ファンディングレート）から利回りを出す仕組みや、米国債などの現実の資産を使う仕組みも登場したが、どれも相場の状況や貸し手の信用に左右される。

== 限界・日本での注意 ==
利回りの数字は約束ではなく、多くは変わる。表示が暗号資産建てなら、その値段が下がれば円で見た価値は減る。米 SEC（証券取引委員会）は投資家向けの注意書きで、利息の付く暗号資産の口座では、会社が破綻する事もあると注意を呼びかけた。日本では、暗号資産で受け取る報酬は、受け取った時の値段が収入になり、課税の対象になる。国内の業者で、ある銘柄を売り買いできる事と、その銘柄の貸し出しやステーキングのサービスがある事は別である。サービスの有無や条件は業者ごとに違うので、各社の公式の案内で確かめたい。
