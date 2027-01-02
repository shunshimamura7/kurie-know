---
title: Cosmos Hub / IBC（ATOM）
aliases: コスモス、Cosmos、ATOM、アトム、コスモスハブ、IBC
checked: 2027-01-03
sources:
  - https://theblock.co/news/defi/2026-08-29-cosmos-labs-says-it-wrongly-cleared-the-bug-behind-a-5-7-million-six-chain-hack-413061
  - https://cointelegraph.com/news/cosmos-hub-validators-halt-blockchain-to-patch-security-flaw
  - https://cryptobriefing.com/cosmos-hub-restarts-25-hour-halt-stolen-tokens/
  - https://cosmos.valopers.com/proposals/848
  - https://cosmos.valopers.com/proposals/82
  - https://cosmos.network/blog/the-cosmos-stack-roadmap-2026
  - https://cosmos.network/blog/cosmoverse-2025-the-future-of-cosmos-the-cosmos-stack-hub-and-atom
  - https://www.theblock.co/post/264683/cosmos-community-approves-capping-atom-inflation-rate-at-10
  - https://theblock.co/news/ecosystems/2023-03-15-cosmos-hub-releases-replicated-security-219219
  - https://cointelegraph.com/news/cross-platform-blockchain-project-cosmos-launches-first-hub-after-17-million-ico
  - https://crypto.news/cosmos-hub-atom-block-reward-issuance-cut/
  - https://www.theblock.co/news/business/2025-04-10-interchain-labs-launches-ibc-eureka-to-connect-ethereum-to-the-cosmos-ecosystem-350316
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
  - https://raw.githubusercontent.com/cosmos/gaia/release/v29.x/CHANGELOG.md
  - https://thecryptobasic.com/2026/12/01/cosmos-hub-halts-blockchain-over-security-vulnerability-schedules-december-1-restart-as-gemini-suspends-atom-transfers/
---
== ひとことで ==
Cosmos（コスモス）は、用途ごとに独立したブロックチェーンを作り、それらを互いにつなぐための技術の集まりだ。インターネットが多くのネットワークの束であるように、チェーンどうしを束ねる発想である。チェーンを作る部品は「Cosmos Stack」、つなぐ決まりは「IBC」と呼ばれる。中心に置かれたチェーンが Cosmos Hub で、ATOM はそのトークンである。

== 仕組み ==
Cosmos Stack を使うと、自分専用のチェーン（アプリチェーン）を作れる。合意（記録を確定させるやり方）には CometBFT という方式を使い、トークンを預けた検証者（取引を確かめる役）が、預けた量をもとに取引を確定させる（PoS）。IBC は、別々のチェーンが互いの状態を確かめながら資産やメッセージを送る仕組みだ。Cosmos Hub は2023年3月、ほかのチェーンが Hub の検証者と預けられた ATOM を借りて安全を確保する仕組みを始めた。この機能は2026年8月の公式ソフトの更新で取り除かれた。

== トークン（ATOM）の設計 ==
ATOM には発行の上限がなく、ステーキング（預ける事）の報酬として新しく作られる。インフレ率（1年に増える割合）には上限があり、2023年11月の提案848で20%から10%へ下げられた。発行量はブロック数で決まるため、ブロックが速くなると増える。2026年11月29日までの10万ブロックの平均は5.63秒で、年の発行が12.8%に達し、上限を超えていた。提案1063はこれを直すもので、年の発行が約1,550万枚（約22%）減り、報酬は年20.2%から15.7%（検証者の手数料を引く前）になる見込みと報じられた（crypto.news、2026年12月）。この提案は2026年12月10日に可決された（賛成67.73%、棄権32.16%、反対0.09%と報じられた）。ATOM は投票や手数料にも使う。

== 歩み ==
2017年4月、トークン販売で1,700万ドル強を集めたと報じられた。2019年3月13日に Cosmos Hub が動き始めた。2022年の提案82「ATOM 2.0」は、Hub に収益の仕組みと新しい統治体制を加える案だったが、賛成47.51%でも拒否権（強い反対の票）37.39%が3分の1を超え、否決された。2025年4月10日には IBC を Ethereum へ広げる「IBC Eureka」が始まり、同年、開発の中心が Cosmos Labs に移った。

== リスク・注意点 ==
2026年8月20〜25日、イーサリアム式のアプリを動かす共通部品「Cosmos EVM」の欠陥が突かれ、MANTRA など6つのチェーンで計約570万ドルの被害が出た。Cosmos Labs は4月に報告を受けながら、危険を低く見誤ったと認めた（The Block、2026年8月）。9月22日には、つながる先のチェーン Neutron が攻撃され、盗まれた約120万 ATOM の移動を防ぐため、検証者が Cosmos Hub を約25時間止めた。その ATOM は、再開の時に攻撃者の財布から移された（Crypto Briefing、2026年9月）。検証者の合意で、特定の財布の残高が動かされる事もあるという例である。11月30日にも、安全の弱点を直すために一時止まり、その後に再開した。ATOM は発行で量が増え続けるため、預けない人の持ち分は薄まる。crypto.news は2026年12月、ステーキングの奨励策や、収益と連動する発行の調整などの投票が2027年初めに予定されていると報じた。2027年1月の時点で、結果は確かめられていない。また、Cosmos Stack を使うチェーンが増えても、ATOM の利用に結びつくとは限らない。

== 日本での扱い ==
{{国内:ATOM}}Cosmos 上の他のチェーンのトークンは、ATOM とは別物である。
