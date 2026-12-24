---
title: Ethereum Name Service（ENS）
aliases: イーサリアム・ネーム・サービス、ENS、.eth、ENSドメイン
checked: 2026-12-24
sources:
  - https://blockworks.com/news/ethereum-name-service-is-going-dao-coinbase-wants-to-help-govern
  - https://docs.ens.domains/dao/token
  - https://ens.domains/blog/post/ens-staying-on-ethereum
  - https://www.theblock.co/news/ecosystems/2026-02-06-ens-labs-scraps-namechain-l2-shifts-ensv2-fully-ethereum-mainnet-388932
  - https://coinranking.com/news/ensv2-goes-live-ethereum-mainnet-rebuilt-naming-protocol
---
== ひとことで ==
Ethereum Name Service（ENS、イーサリアム・ネーム・サービス）は、長くて読みにくいウォレットのアドレスを「〇〇.eth」のような覚えやすい名前に置き換える仕組みだ。インターネットのドメイン名の仕組み（DNS）に近い役割を、Ethereum の上で行う。ENS トークンは、この仕組みの運営を話し合って決める「DAO」で投票に使う。

== 仕組み ==
利用者は .eth の名前を登録し、その名前に自分のアドレスやサイトの情報などを結びつける。送金する側は、アドレスの代わりに名前を入れて送れる。名前の登録や更新には手数料がかかり、その収入は DAO の資金になる。名前の持ち主や設定は Ethereum のスマートコントラクトに記録され、誰でも確かめられる。多くのウォレットやアプリが ENS の名前の表示や入力に対応している。

== トークン（ENS）の設計 ==
ENS トークンは、主に DAO の投票に使う「ガバナンストークン」である。手数料の支払いに使う物ではない。2021年11月に配られ始め、全体の約25%は、名前の利用者への配布（エアドロップ）にあてられた。報道によると、約13万7,000のウォレットが受け取りの対象で、受け取り量の中央値は180枚ほどだった。公式ドキュメントによると、エアドロップは2021年10月31日時点で ENS の名前を持っていた利用者に配られた。追加のエアドロップの予定は無く、エアドロップをうたう通知は詐欺の可能性があると注意している。トークンは Ethereum 上の token.ensdao.eth にあり、ENS DAO 唯一の公式ガバナンストークンである。

== 歩み ==
創業者で主任開発者は Nick Johnson（ニック・ジョンソン）氏である。2021年11月、運営を DAO に移す方針と ENS トークンの配布が発表され、受け取りは2022年5月までとされた。その後、新しい版の「ENSv2」と、ENS 専用のレイヤー2「Namechain」を作る計画が進んだ。2026年2月6日、ENS Labs は Namechain の開発をやめ、ENSv2 を Ethereum 本体（L1）だけに置くと発表した。理由として、Ethereum 本体の手数料が大きく下がった事や、レイヤー2が持ち込む信頼の前提を避けたい事を挙げた。2026年10月27日、ENSv2 は Ethereum のメインネットで始まった。名前ごとに登録簿を持つ作りで、新しい ENS アプリとエクスプローラーも出た。

== リスク・注意点 ==
たとえるなら、ネット上の住所に付ける「表札」の更新を忘れると失効する仕組みだ。名前は期限つきで、更新を忘れると他人に取られる事がある。似た名前や紛らわしい文字を使った詐欺にも注意がいる。ENS の名前は商標や法律上の権利とは別の物で、争いになった時の扱いははっきりしない。DAO の投票は大口の保有者や委任を受けた人に偏りがちだ。ENSv2 は2026年10月に始まったばかりで、旧版の名前の扱いなど移行の細部は公式の案内で確かめる必要がある（2026年12月時点）。
