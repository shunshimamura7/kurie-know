---
title: Lido（LDO・stETH）
aliases: リド、LDO、stETH、wstETH、Lido DAO、リキッドステーキング
checked: 2027-01-03
sources:
  - https://cryptoslate.com/ethereums-january-upgrade-could-leave-steth-balances-temporarily-out-of-sync-with-staking-rewards/
  - https://crypto.news/lido-dao-30m-budget-ldo-buyback-proposal/
  - https://forklog.com/en/lido-operator-shuts-down-1164-ethereum-validators-following-security-breach/
  - https://www.theblock.co/news/defi/2026-01-30-lido-stvaults-mainnet-387769
  - https://cryptobriefing.com/nest-ldo-buyback-mechanism-live/
  - https://blog.lido.fi/recap-lido-tokenholder-update-february-2026/
  - https://blockworks.com/token-transparency/filing/lido/93223e8f-3362-4de3-877d-b7bb0673d3fe
  - https://cointelegraph.com/news/vaneck-seeks-to-withdraw-application-for-lido-staked-ether-etf
  - https://www.theblock.co/post/375310/vaneck-files-first-lido-staked-ether-etf-amid-secs-shift-on-liquid-staking
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
  - https://theblock.co/news/defi/2022-06-10-lido-staked-ether-steth-discount-drops-to-5-for-second-time-in-one-month-151380
  - https://cryptobriefing.com/launchnodes-exits-ethereum-validators-lido/
  - https://cryptobriefing.com/lido-moves-400m-ether-contractor-breach/
  - https://www.fxstreet.com/cryptocurrencies/news/lido-initiates-259-596-eth-migration-after-validator-security-incident-202612280814
---
== ひとことで ==
Lido（リド）は、イーサリアム（ETH）のステーキング（預けて運営を支え、報酬を受け取る事）を手軽にする「リキッドステーキング」の仕組みである。ETH を預けると、その証として stETH を受け取れる。stETH は売買や貸し借りに使えるので、ステーキングしながら資金を動かせる。LDO は Lido の運営を投票で決めるトークンである。

== 仕組み ==
利用者が預けた ETH は、Lido が選んだノード運営者（コンピューターを動かす事業者など）がバリデーター（取引を確かめる役）として運用する。stETH の残高は、オラクル（外部の情報を届ける仕組み）の報告に合わせて増え、ステーキング報酬が反映される。残高は増えず、代わりに1枚あたりの値打ち（stETH に換えた時の枚数）が増える形で報酬が反映される wstETH もある。ステーキング報酬の10%が手数料で、ノード運営者と DAO（投票で運営する組織）の金庫に分けられる。

== トークン（LDO）の設計 ==
LDO は総量10億枚である。配分は DAO の金庫約35.9%、初期の出資者22.18%、初期の開発者20%、創業者と将来の貢献者15%、バリデーターと署名者6.5%、早期の利用者への無料配布（エアドロップ）0.4%である。LDO は投票の権利だけで、手数料の分け前は付かない。2026年8月14日には、Lido の DAO に入る年の収益が4,000万ドルを超えた分の半分で LDO を買う仕組み「NEST」が動き始めた（上限は年1,000万ドル。Crypto Briefing の報道）。2026年12月には、この4,000万ドルの線を2,920万ドルに下げる方針を含む、2027年の予算案（3,000万ドル）が投票にかけられた。可決されても、下げるには2027年1月以降に別の投票が要るとされる（crypto.news、2026年12月）。結果は確かめられていない。

== 歩み ==
2021年1月、LDO が発行された。2025年に、stETH の持ち主を守る仕組み「Dual Governance」が入った。LDO の投票の結果に反対する stETH の持ち主が、手続きを遅らせ、その間に資金を引き出せるようにする物である。2026年には、機関投資家などが条件を個別に決めて使える新しい仕組み stVaults（Lido V3）が段階的に公開された。米国では運用会社の VanEck が、Lido でステーキングした ETH を使った ETF（証券の口座で売り買いできる投資信託）を申請していたが、2026年10月に SEC（米証券取引委員会）へ取り下げを届け出たと Cointelegraph が報じた。2026年12月には、ノード運営者の1社 Launchnodes が設備への侵入を受け、予防として Lido の運営役から抜けると報じられた（Crypto Briefing、2026年12月）。この会社が受け持っていた1,164台（約18万5,300 ETH）が対象で、移し終えるまで約20日の見込みとされ、その間の報酬は減る（ForkLog、2026年12月）。Lido は、署名の鍵（取引の確認に使う秘密の鍵）が漏れた証拠は無いとしている（FXStreet、2026年12月）。移し終えたかは、2027年1月の時点で確かめられていない。

== リスク・注意点 ==
Lido の公式ブログ（2026年2月）によると、Lido は ETH ステーキング全体の約23%を占める。集中が進むと、イーサリアムが特定の所に頼りすぎるとの議論がある。ノード運営者の不正や事故で、預けた ETH が罰として削られる（スラッシング）危険がある。stETH は市場で ETH とずれた値段になることがある。2022年6月には、別の暗号資産 Terra の崩壊後の売りなどで、stETH が ETH の94%前後の値段まで下がった（The Block、2022年6月）。スマートコントラクト（自動で動くプログラム）やオラクルの不具合も危険の一つである。2027年1月26日に予定される Ethereum の更新「Glamsterdam」に Lido の対応が間に合わないと、stETH の残高や wstETH の換算の更新が一時遅れるおそれがあると報じられた（CryptoSlate）。ETH をステーキングに入れる時や出す時には待ち時間があり、混む時は数十日に及ぶことがある。Lido をかたる偽サイトもありうるので、公式のアドレスから使う。

== 日本での扱い ==
{{国内:LDO}}海外の取引所を使う場合は、日本の登録業者ではないため、利用者を守る仕組みが違う点に注意が要る。
