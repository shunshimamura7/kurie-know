---
title: Ethereum Name Service（ENS）
aliases: イーサリアム・ネーム・サービス、ENS、.eth、ENSドメイン
checked: 2027-01-03
sources:
  - https://docs.ens.domains/ensv2/migration
  - https://blockworks.com/news/ethereum-name-service-is-going-dao-coinbase-wants-to-help-govern
  - https://docs.ens.domains/dao/token
  - https://ens.domains/blog/post/ens-staying-on-ethereum
  - https://www.theblock.co/news/ecosystems/2026-02-06-ens-labs-scraps-namechain-l2-shifts-ensv2-fully-ethereum-mainnet-388932
  - https://coinranking.com/news/ensv2-goes-live-ethereum-mainnet-rebuilt-naming-protocol
  - https://docs.ens.domains/dao/proposals/6.43/
  - https://crypto.news/ensv2-ethereum-mainnet-nft-name-upgrades/
  - https://theblock.co/news/ecosystems/2026-08-11-ens-foundation-administrative-control-65-million-endowment-tokenholder-vote-411464
---
== ひとことで ==
Ethereum Name Service（ENS、イーサリアム・ネーム・サービス）は、長くて読みにくいウォレットのアドレスを「〇〇.eth」のような覚えやすい名前に置き換える仕組みだ。インターネットのドメイン名の仕組み（DNS）に近い役割を、Ethereum の上で行う。ENS トークンは、この仕組みの運営を決める「DAO」（トークンを持つ人の投票で運営する組織）で投票に使う。

== 仕組み ==
利用者は .eth の名前を登録し、その名前に自分のアドレスやサイトの情報などを結びつける。送金する側は、アドレスの代わりに名前を入れて送れる。名前の登録や更新には手数料がかかり、その収入は運営の資金になる。名前の持ち主や設定は Ethereum のスマートコントラクト（自動で動くプログラム）に記録され、誰でも確かめられる。多くのウォレットやアプリが ENS の名前の表示や入力に対応している。

== トークン（ENS）の設計 ==
ENS トークンは、主に DAO の投票に使う「ガバナンストークン」で、名前の手数料の支払いには使わない。2021年11月、新しいトークンの25%が、同年10月31日時点で .eth の名前を持っていた人へのエアドロップ（無料の配布）に充てられた。Blockworks は、約13万7,000のウォレットが対象で、受け取り量の中央値（真ん中の値）は180枚ほどと伝えた。請求の期限は2022年5月に過ぎている。追加の配布の予定は無く、エアドロップをうたう通知は詐欺の可能性がある。公式のトークンのアドレスは、token.ensdao.eth という名前で確かめられる。

== 歩み ==
創業者は Nick Johnson 氏である。2021年11月、運営を DAO に移す方針が発表された。その後、新しい版の「ENSv2」と、専用のレイヤー2（本体の外で取引をまとめて処理する仕組み）「Namechain」を作る計画が進んだ。2026年2月、開発会社の ENS Labs は Namechain の開発をやめ、ENSv2 をレイヤー2を使わず Ethereum 本体だけに置くと発表した。本体の手数料が下がった事などが理由とされた。同年8月には投票の約7割の賛成で、約6,500万ドルの基金の管理と収入の扱いが、DAO から ENS 財団（運営を支える法人）に移った。基金の取引には9日の待ち時間があり、財団の理事はトークンを持つ人が選任・解任できる（The Block、2026年8月）。

== ENSv2 の開始 ==
2026年10月27日に ENSv2 が始まったと coinranking が報じた。開始にあわせて、DAO の投票で決まっていた料金の変更も適用され、5文字以上の名前は年5ドルから8ドルになった（複数年は割引）。期限切れ後に元の持ち主だけが更新できる猶予は、90日から28日に短くなった。旧版の名前を ENSv2 に移すと、期限が62日分、無料で延びる。移行に期限は無いと Johnson 氏は述べた（crypto.news、2026年10月）。ただし公式の文書によると、旧版の期限が切れた後は、先に更新しないと移せない。移した旧版のトークンは取り出せない所へ送られるので、元には戻せない。

== リスク・注意点 ==
名前は期限つきで、更新を忘れると他人に取られる事がある。似た名前や紛らわしい文字を使った詐欺にも注意がいる。DAO の投票は、大口の保有者や投票を任された人に偏りがちだ。旧版の名前を ENSv2 へ移す手順は公式の案内で確かめて進め、偽の案内に気をつける。復元の言葉（ウォレットを元に戻すための合言葉）を聞かれたら詐欺と考える。送金の前には、名前が指すアドレスを確かめる。

== 日本での扱い ==
{{国内:ENS}}
