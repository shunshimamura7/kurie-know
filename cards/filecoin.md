---
title: Filecoin（FIL）
aliases: ファイルコイン、FIL
checked: 2027-01-03
sources:
  - https://cointelegraph.com/news/shipyard-winds-down-ipfs-protocol-labs-funding
  - https://filecoin.io/blog/filecoin-circulating-supply
  - https://docs.filecoin.io/basics/what-is-filecoin/crypto-economics
  - https://www.filecoin.io/blog/filecoin-in-2025-year-in-review
  - https://filecoin.io/blog/filecoins-nv28-fire-horse-network-upgrade-is-here
  - https://spec.filecoin.io/systems/filecoin_token/token_allocation/
  - https://raw.githubusercontent.com/filecoin-project/FIPs/master/FIPS/fip-0118.md
  - https://raw.githubusercontent.com/filecoin-project/core-devs/master/Network%20Upgrades/v29.md
  - https://filecoin.io/blog/filecoin-onchain-cloud-is-live-on-mainnet
---
== ひとことで ==
Filecoin（ファイルコイン）は、ネット上の空きストレージを持つ人と、データを預けたい人をつなぐ分散型の保存ネットワークだ。保存を引き受ける「ストレージプロバイダー」は、データを本当に持ち続けている事を暗号の証明で示し、その見返りに FIL を受け取る。IPFS（ファイルを中身で指定して分け合う仕組み）を作った開発会社 Protocol Labs が始めた計画である。

== 仕組み ==
ストレージプロバイダーは、ディスクの容量を「セクター」という区切りに分け、保存に使うとネットワークに約束する。約束の期間は最短180日で、終わりの日は最長1,278日先まで決められる。保存を続けている事は定期的な証明で示す。証明を出せないとセクターは故障扱いになり、罰則を受ける。新しいブロックを作る権利も証明を使った抽選で決まり、選ばれたプロバイダーがブロック報酬と手数料を得る。

== トークン（FIL）の設計 ==
FIL はネットワーク手数料、保存の支払い、プロバイダーが預ける担保に使う。最大供給量は20億 FIL で、配分は採掘（保存の報酬）が70%、Protocol Labs が15%、資金調達が10%、Filecoin Foundation が5%である（公式の仕様書）。Protocol Labs と財団の分は、2020年10月15日から6年かけて解放する決まりで、その期間は2026年10月15日に満了した。2026年10月19日の更新「Solstice」で、審査を通った利用者のデータに報酬の重み（分け前を決める点数）を多く付ける制度（FIL+）が廃止された。新しいセクターは、中身に関係なく、以前の審査の無いデータの10倍の重みを持つ。

== ブロック報酬の分け方 ==
この「Solstice」の更新で、ブロック報酬は、プロバイダー向け、有料サービス向け、焼却（二度と使えなくする）の3つに分かれる。プロバイダー向けは95%から約9四半期かけて50%へ下がる。サービス向けは5%から始まり、有料の利用が目標に届くと増える。残りは焼却する。

== 歩み ==
2017年の ICO（トークンを売って資金を集める事）では、資金調達に充てる分（総量の10%）のうち、総量の7.5%にあたる量が売られた。2020年10月15日にメインネット（本番のネットワーク）が動き始めた。2023年3月にはスマートコントラクト（決めた通りに自動で動くプログラム）を動かす仕組みが入り、金融などのアプリを作れるようになった。2025年には、取引の確定を速める仕組みや、データを持っている事を手軽に示す証明が入り、保存と支払いをまとめて扱う「Filecoin Onchain Cloud」も発表された。このサービスは、その後本番で動き始めた。2026年5月の更新「Fire Horse」では、パスキー（指紋認証などで署名する方式）への対応や手数料の決め方の変更などが加わった。

== リスク・注意点 ==
仕組みが複雑で、担保や罰則のルールを理解しないままプロバイダーになると損をする事がある。保存の需要が報酬に見合うかどうかは、長く議論されてきた点だ。Protocol Labs と財団の分の解放が終わった後も、ブロック報酬による発行は続く。分散型ストレージには Arweave など別の保存ネットワークという競合があり、普通のクラウド保存とも比べられる。ネットワークの更新は頻繁で、仕様が変わる事もある。関係の深い IPFS では、主な保守役だった開発者集団 Shipyard が、Protocol Labs から資金の更新を断られ、2026年9月30日で活動を終えると発表した。その後の引き継ぎの状況は、2027年1月の時点で確かめられていない。IPFS 自体が止まるわけではなく、今後は個々の保守担当者への助成で支える方針とされる（Cointelegraph、2026年8月）。

== 日本での扱い ==
{{国内:FIL}}
