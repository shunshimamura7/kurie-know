---
title: Arbitrum（ARB）
aliases: アービトラム、ARB、Arbitrum One、アービトラム・ワン
checked: 2026-12-24
sources:
  - https://docs.arbitrum.foundation/airdrop-eligibility-distribution
  - https://docs.arbitrum.foundation/concepts/security-council
  - https://blog.arbitrum.foundation/three-years-of-arbitrumdao-the-path-to-arbitrum-everywhere.md
  - https://blog.arbitrum.io/arbitrum-stylus-mainnet/
  - https://www.theblock.co/post/340278/offchain-labs-releases-arbitrum-bold-on-mainnet-for-permissionless-validation
  - https://www.theblock.co/post/116148/ethereum-scaling-solution-arbitrum-launches-mainnet-raises-120-million-funding
  - https://crypto.news/arbitrum-moved-stolen-binance-funds-returning-them-takes-a-vote/
---
== ひとことで ==
Arbitrum（アービトラム）は、イーサリアムの処理を外で肩代わりして手数料を下げる「レイヤー2」の代表格である。中心のチェーンは Arbitrum One。開発は米国の Offchain Labs で、ARB はその運営を決める DAO の投票用トークンだ。姉妹チェーンの Arbitrum Nova も動いており、DAO はその両方の運営に関わる。

== 仕組み ==
方式は「オプティミスティック・ロールアップ」である。たとえば、多くの取引を1つの束にして、イーサリアムへ1回で提出するような仕組みだ。取引はまず正しいと見なして L2 でまとめて処理し、結果をイーサリアムに書き込む。誤りがあれば、決められた期間内に誰かが異議を出し、不正証明で正す。2025年2月には BoLD という仕組みが Arbitrum One と Nova で有効になり、許可された検証者だけでなく誰でも主張と異議申し立てができる形になった。2024年9月には Stylus が本番に入り、Solidity に加えて Rust など WebAssembly にコンパイルできる言語で契約を書けるようになった。自前のチェーンを立てる仕組み（Orbit）もある。

== トークン（ARB）の設計 ==
初期の総量は100億 ARB で、年2%を上限に追加発行できる決まりがある（開始時期などの条件は確かめていない）。初期配分は DAO の財源 35.28%、チームと貢献者・顧問 26.94%、投資家 17.53%、利用者へのエアドロップ 11.62%、Arbitrum 財団 7.5%、Arbitrum 上の DAO へのエアドロップ 1.13%。チームと投資家の分は4年のロックで、トークン生成（2023年3月16日）の1年後から3年間、毎月解除される。財団の分は2023年4月17日から4年かけて直線的に解除される。主な使い道は DAO の議決である。手数料の支払いは ETH で行う。

== 歩み ==
2021年8月、Arbitrum One が本番を始め、Offchain Labs は1.2億ドルの資金を集めた。2022年8月、大型アップグレード Nitro に移った。2023年3月16日に ARB が生まれ、3月23日にエアドロップの請求が始まった（スナップショットは2月6日、請求は9月24日に終了）。2024年9月に Stylus、2025年2月に BoLD が本番入り。2025年には取引の並び順を競りで売る Timeboost を DAO が承認し、財団の報告では同年の Timeboost 収入は約700万ドルだった。DAO は 2026年3月に3周年を迎えた。

== リスク・注意点 ==
DAO とは別に12人のセキュリティ評議会があり、緊急時は12人中9人の賛成でチェーンの契約を変えられる。2026年4月には KelpDAO の攻撃に絡む約3万 ETH を、同年10月にはバイナンスに関わる流出に絡む 8,425 ETH と約7,456万 ARB を、この権限で動かして止めた。被害を抑えた一方で、少人数が資産を動かせる事も示した。チーム・投資家分のロック解除による供給増や、他の L2 との競争もある。
