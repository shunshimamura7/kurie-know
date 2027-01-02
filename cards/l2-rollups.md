---
title: レイヤー2とロールアップ（楽観的ロールアップ・ZK ロールアップ・Blob）
aliases: レイヤー2、L2、Layer 2、ロールアップ、rollup、オプティミスティックロールアップ、楽観的ロールアップ、Optimistic Rollup、ZKロールアップ、ZK Rollup、ゼロ知識ロールアップ、Blob、ブロブ、EIP-4844、Dencun、デンクン、プロトダンクシャーディング、シーケンサー、Fusaka、PeerDAS
checked: 2027-01-03
sources:
  - https://cryptoslate.com/ethereums-layer-2-shakeout-deepens-as-eclipse-becomes-the-latest-blockchain-to-shut-down/
  - https://docs.base.org/upgrades/azul/proofs
  - https://ethereum.org/developers/docs/scaling/optimistic-rollups.md
  - https://ethereum.org/roadmap/dencun.md
  - https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement
  - https://ethereum.org/developers/docs/scaling/zk-rollups
  - https://ethereum.org/developers/docs/scaling/optimistic-rollups
  - https://ethbeat.org/layer2s/summary
  - https://www.theblock.co/post/390380/coinbase-incubated-base-network-to-ditch-optimism-for-unified-solution
  - https://financefeeds.com/base-executes-azul-mainnet-zk-tee-proofs-upgrade/
  - https://www.theblock.co/post/384709/ethereum-rolls-out-final-planned-blob-parameters-only-fork-as-final-step-in-fusaka-upgrade
  - https://www.theblock.co/post/403003/base-launches-azul-on-mainnet-pushing-coinbases-ethereum-l2-toward-full-decentralization
---
== ひとことで ==
レイヤー2（L2）は、イーサリアムのような元のチェーン（レイヤー1）の外で取引を処理し、結果を元のチェーンに書き戻す事で、速く安く使えるようにする仕組みである。代表がロールアップで、多くの取引をまとめて処理し、そのデータを元のチェーンに載せる。結果が正しいかを確かめる方法の違いで、楽観的ロールアップと ZK ロールアップに分かれる。

== 楽観的ロールアップ ==
楽観的（オプティミスティック）ロールアップは、まとめた取引の結果を「正しいはず」と見なしてイーサリアムに載せる。誤りがあると思う人は、決まった期間（チャレンジ期間）のうちに不正の証明を出して異議を唱えられる。異議が認められると取引をやり直し、運営側が積んだ担保が没収される。この期間は各ロールアップが決め、主要なものはおよそ7日間だ（イーサリアムの公式サイト ethereum.org）。イーサリアムへ資産を戻す時は、この期間を待つ。手数料を払い、立て替え役の業者から早く受け取る道もある。Arbitrum や Optimism（OP Mainnet）がこの方式の代表である。米国の取引所 Coinbase が始めた L2 の Base は、共通の開発キット OP Stack を使っていたが、2026年に自社の仕組みへ移った。今は2種類の証明を組み合わせる形で、引き出しまでの日数も違う（公式文書）。

== ZK ロールアップ ==
ZK（ゼロ知識）ロールアップは、まとめた取引の束ごとに、計算が正しく行われた事を示す暗号の証明（有効性の証明）を作り、イーサリアムに載せる。正しさを数学的な証明で示すため、楽観的ロールアップのように異議の期間を待つ仕組みに頼らない。ethereum.org によると、引き出しは証明が検証されれば実行され、待つのは証明を作って確かめる時間である。証明を作る計算は重く、費用が上がる事もある。zkSync や Starknet がこの方式である。

== 歩み・Blob と Dencun ==
2024年3月13日、イーサリアムは Dencun（デンクン）を実施した。この更新に入った改良（EIP-4844）で、ロールアップは「Blob（ブロブ）」という一時的なデータ領域を使えるようになった。Blob は約18日間保たれた後に消される。2025年12月3日の更新 Fusaka（フサカ）では PeerDAS という仕組みが入った。これは、ノード（ネットワークに参加するコンピューター）が Blob の全部を受け取らず、一部を抜き出して確かめる仕組みだ。2026年1月7日には、Fusaka で予定していた Blob の数の上限を引き上げる作業の最後の回も実施された（The Block、2026年1月）。

== 運営者にどれだけ頼るかの段階（Stage） ==
L2 を調べるサイト L2BEAT（現在の名前は ETHBEAT、ethbeat.org）の段階評価は、Stage 0 を「補助輪が全部ある」状態、Stage 1 を「補助輪が一部」、Stage 2 を「補助輪が無い」状態と呼ぶ。運営者が悪意を持っても、利用者が資産を引き出せるかが鍵になる。2026年12月時点では、Base・Arbitrum One・OP Mainnet・Starknet が Stage 1、Mantle と zkSync Era が Stage 0 とされていた。同サイトは Starknet について、Stage 1 でも、運営者が悪意を持ち監督役の委員会もいなくなると利用者が資産を引き出せないと注記している。段階は安全性そのものを示さない。

== リスク・注意点 ==
多くのロールアップでは、取引の順番を決める「シーケンサー」を1つの運営者が担っている。止まったり特定の取引を入れなかったりすると利用に影響が出るため、イーサリアムに直接取引を出して取り込ませる逃げ道が用意されている物が多いが、全部とは限らない。運営者が仕組みを後から変えられる余地が大きい L2 ほど、運営側への信頼が多く要る。L2 が終わる事もある。2026年は24を超える L2 が終了したか終了を発表したとされ、12月に終了を発表した Eclipse は、公式の ETH の引き出し開始を2027年2月15日まで、チェーンの停止を3月31日の予定とした。停止の後は引き出しを始められない（CryptoSlate、2026年12月）。資産を行き来させる時は、偽のサイトにつながないように、公式の案内から開く。
