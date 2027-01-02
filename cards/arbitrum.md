---
title: Arbitrum（ARB）
aliases: アービトラム、ARB、Arbitrum One、アービトラム・ワン
checked: 2027-01-03
sources:
  - https://docs.arbitrum.foundation/airdrop-eligibility-distribution
  - https://docs.arbitrum.foundation/concepts/security-council
  - https://blog.arbitrum.foundation/three-years-of-arbitrumdao-the-path-to-arbitrum-everywhere.md
  - https://blog.arbitrum.io/arbitrum-stylus-mainnet/
  - https://www.theblock.co/post/340278/offchain-labs-releases-arbitrum-bold-on-mainnet-for-permissionless-validation
  - https://www.theblock.co/post/116148/ethereum-scaling-solution-arbitrum-launches-mainnet-raises-120-million-funding
  - https://crypto.news/arbitrum-moved-stolen-binance-funds-returning-them-takes-a-vote/
  - https://raw.githubusercontent.com/ArbitrumFoundation/docs/main/docs/dao-constitution.md
  - https://www.theblock.co/news/ecosystems/2026-05-08-arbitrum-dao-approves-eth-release-400527
  - https://cryptobriefing.com/arbitrum-returns-frozen-eth-arb-binance/
  - https://www.theblock.co/news/ecosystems/2026-05-09-arbitrums-71-million-in-eth-cleared-for-aave-transfer-as-north-korea-terrorism-creditors-retain-legal-claim-400642
  - https://www.digitaltoday.co.kr/en/view/63034/arbitrum-dao-shifts-nova-to-maintenance-mode-urges-move-to-arbitrum-one-within-90-days
  - https://www.tradingview.com/news/cointelegraph:d10669e72094b:0-kelp-dao-says-rseth-restored-5-weeks-after-293m-protocol-hack/
  - https://pro.edgex.exchange/en-US/news/article/arbitrum-nova-minimization-sept-2
  - https://coinranking.com/news/arbitrum-governance-vote-100-million-arb-usdg-plan-ends
---
== ひとことで ==
Arbitrum（アービトラム）は、イーサリアムの処理を外で肩代わりして手数料を下げる「レイヤー2」の代表格である。中心のチェーンは Arbitrum One で、姉妹チェーンの Arbitrum Nova もある。開発は米国の Offchain Labs。ARB は、DAO（トークンを持つ人の投票で運営を決める集まり）の投票用トークンで、2つのチェーンの運営に使う。

== 仕組み ==
方式は「オプティミスティック・ロールアップ」である。多くの取引をいったん正しいと見なして L2（レイヤー2）でまとめて処理し、結果をイーサリアムに書き込む。誤りがあれば、決められた期間内に誰かが異議を出し、不正証明（誤りを示す手続き）で正す。今は、この異議申し立ては許可された人だけでなく誰でもできる。契約（チェーン上で自動で動くプログラム）は、イーサリアム向けの言語 Solidity のほか、Rust などの言語でも書ける。自前のチェーンを立てる仕組みもある。

== トークン（ARB）の設計 ==
最初の総量は100億 ARB である。追加発行は年1回までで、その時の総量の2%が上限だ。初期配分は DAO の財源35.28%、チームと貢献者・顧問26.94%、投資家17.53%、利用者へのエアドロップ（無料の配布）11.62%、Arbitrum 財団7.5%、Arbitrum 上の DAO へのエアドロップ1.13%。チームと投資家の分は、トークン生成（2023年3月16日）の1年後から3年間、毎月解除される（動かせるようになる）。財団の分は2023年4月17日から4年かけて解除される。主な使い道は DAO の議決で、手数料は ETH で払う。

== 歩み ==
2021年8月、Arbitrum One が本番を始め、Offchain Labs は1.2億ドルを集めた。2022年8月、大型の更新 Nitro に移った。2023年3月16日に ARB が生まれ、3月23日にエアドロップの請求が始まった。2024年9月に Rust などで契約を書ける機能が、2025年2月に誰でも異議を出せる仕組みが本番入りした。2025年には、取引を先に処理してもらえる権利を競りで売る仕組みが使えるようになった。2026年4月、KelpDAO という別のサービスへの攻撃に絡む約3万 ETH を、緊急時の権限を持つ少人数の「セキュリティ評議会」が凍結し、5月に DAO は被害の回復へ回す事を承認した（The Block）。この資金は米国の裁判所の命令で移動が制限されていたが、5月8日に連邦地裁が命令を直し、被害の回復を進める貸し借りのサービス Aave の管理先へ移す事を認めた。KelpDAO は攻撃の約5週間後に、被害を受けたトークンを元に戻したと発表した（Cointelegraph、2026年5月）。ただし、この攻撃には北朝鮮のハッカー集団の関与が疑われているため、北朝鮮のテロをめぐる別の裁判で賠償を認められた人たちは、この資金から支払いを受けたいという主張を取り下げていない（The Block、2026年5月）。6月には、DAO が Nova を最小限の保守だけにすると決め、9月2日を期限に Arbitrum One への移行を勧めた（Digital Today、2026年6月）。期限の後、Nova は保守だけの段階に入ったと報じられた（EdgeX、2026年9月）。2026年10月には、取引所バイナンスがハッキングされて流出した資金のうち、8,425 ETH と約7,456万 ARB を評議会が凍結した。この分は DAO の投票を経て、12月にバイナンスへ返された（Crypto Briefing）。11月12日には、ドルに連動するトークン USDG の利用を Arbitrum 上で広げる報酬の枠に、DAO の財源から1億 ARB を足す案が可決された（Coinranking、2026年11月）。

== リスク・注意点 ==
セキュリティ評議会は、DAO の投票で選ばれる12人の集まりで、緊急時は9人の賛成で、DAO の投票を待たずにチェーンの契約を変えられる。2026年の2度の凍結はこの権限で行われた。被害を抑えた一方で、少人数が資産を動かせる事も示した。チーム・投資家分のロック解除は2027年3月まで続く日程で、その間は出回る量が増える。Nova に資産を残している人は、公式の案内で移し方を確かめたい。ほかの L2 との競争もある。

== 日本での扱い ==
{{国内:ARB}}
