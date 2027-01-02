---
title: ウォレットの安全（シードフレーズ・承認詐欺・アドレス汚染）
aliases: ウォレットの安全、ウォレットセキュリティ、シードフレーズ、リカバリーフレーズ、秘密鍵、承認詐欺、approve詐欺、Permit、ドレイナー、wallet drainer、アドレス汚染、address poisoning、フィッシング、リボーク、revoke、ハードウェアウォレット、マルチシグ
checked: 2027-01-03
sources:
  - https://www.ethereum.org/security
  - https://drops.scamsniffer.io/scam-sniffer-2025-crypto-phishing-losses-fall-83-to-84-million/
  - https://cointelegraph.com/news/crypto-phishing-losses-fall-83-percent-2025-wallet-drainers
  - https://www.coindesk.com/business/2024/05/03/exploiter-steals-68m-worth-of-crypto-through-address-poisoning
  - https://slowmist.medium.com/bybits-1-5-billion-theft-unveiled-safe-wallet-front-end-code-tampered-84b78f0fa9c2
  - https://www.ic3.gov/PSA/2025/psa250226
  - https://www.fbi.gov/contact-us/field-offices/elpaso/news/fbi-tech-tuesday-building-a-defense-against-cryptocurrency-recovery-scams
  - https://www.theblock.co/news/ecosystems/2024-05-11-victim-of-71-million-address-poisoning-attack-recovers-funds-following-negotiations-293908
  - https://www.kucoin.com/blog/ledger-cryptobilis-hardware-wallet-hack-explained
  - https://cryptobriefing.com/ledger-private-key-flaw-taproot-accounts
---
== ひとことで ==
ウォレットは、暗号資産を動かす鍵を管理するアプリや機器である。自分で管理する型では、資産を守る責任は持ち主にある。鍵を無くした時に助けてくれる窓口は無い。盗まれたり誤って送ったりした送金は、取引所から外へ送った場合も含めて、原則取り消せない。被害は、プログラムの欠陥だけでなく、人をだまして危ない署名をさせたり、鍵を渡させたりする手口でも起きる。主な注意点は、シードフレーズの管理、承認（署名）詐欺、アドレス汚染の3つだ。

== シードフレーズ ==
シードフレーズ（リカバリーフレーズ）は、ウォレットを元に戻すための単語の並びで、これを知る人はそのウォレットの資産をすべて動かせる。正しく使っている限り、誰かに教える必要がある場面は無い。「サポート担当」や「移行サービス」を名乗ってフレーズを聞いてくる相手は詐欺と考えてよい。画面の写真やクラウドのメモには残さず、紙や、火や水に強い金属の板に書いて、人目につかない複数の場所に置く方法がよく使われる。

== 承認詐欺（ドレイナー） ==
トークンを使うサービスでは、「このアドレスに自分のトークンを動かす許可を与える」という承認や署名を求められる事がある。ドレイナーと呼ばれる詐欺の道具は、偽のサイトや偽のエアドロップ（無料配布）でこの署名をさせ、資産を抜き取る。調査会社 Scam Sniffer によると、2024年にこの手口で約4億9,400万ドルが盗まれた。同社の2025年の年次報告では、この種のフィッシングの被害額は約8,385万ドルで、前年から約83%減った。

== アドレス汚染 ==
アドレス汚染は、本物の送り先とよく似たアドレスを作り、少額の送金で履歴に紛れ込ませる手口である。送り先のアドレスは長く、利用者は最初と最後の数文字しか見ない事が多い。2024年5月3日には、この手口で約6,800万ドル分の WBTC（ビットコインに連動するトークン）が誤って送られた事件が報じられた（CoinDesk、2024年5月）。持ち主はその後、相手との交渉の末に資金を取り戻したと報じられた（The Block、2024年5月）。

== 大きな事件（Bybit） ==
2025年2月には、大手取引所 Bybit から約15億ドル分の暗号資産が抜かれた。Bybit はマルチシグ（複数人の署名が要るウォレット）を使っていたが、その操作画面を提供する Safe{Wallet}（セーフ・ウォレット）側のコードが書き換えられ、署名する人には正常な取引に見えたと分析されている。米国の連邦捜査局（FBI）は北朝鮮の関与を発表した。

== ハードウェアウォレットの事件（2026年） ==
2026年10月、Ledger（鍵を守る専用機器の大手）は、東南アジアの正規販売店 CryptoBilis が売った機器に、隠し部品が仕込まれていたと認めた。分析会社 Bitquery は被害を約1億200万ドルと推計した（KuCoin、2026年10月）。同年12月には、Bitcoin や Kaspa など8つの Ledger 用アプリで、署名から秘密鍵を割り出される欠陥が公表された。Bitcoin で対象になるのは、古い版で送金した bc1p で始まるアドレスで、実際に資金が抜かれた例も報じられた。更新だけでは足りず、Ledger は対象者に資産を新しい安全なアドレスへ移すよう求めた（Crypto Briefing、2026年12月）。

== 身を守る基本 ==
公式のサイトかどうか、URL を確かめてから接続する。署名や承認の画面は、何を許すのかを読んでから押す。大きな金額は、ハードウェアウォレット（鍵を専用の機器に閉じ込める道具）に置き、日常で使う分は別のウォレットに分ける。過去に与えた不要な許可は、Revoke.cash や Etherscan の Token Approval Checker などの道具で取り消す（リボーク）。送金の時は、履歴からコピーせず、アドレス全体を確かめ、最初は少額を送って試す。

== 被害にあったら ==
シードフレーズや秘密鍵（資産を動かすための秘密の文字列）を知られた疑いがある時は、許可の取り消しでは守れない。安全な端末で新しいウォレットを作り、残っている資産をすぐに移す。日本では、最寄りの警察のサイバー犯罪の相談窓口や、消費者ホットライン（188）に相談できる。盗まれた後は、「資産を取り戻せる」と近づいて手数料やシードフレーズを求める詐欺にも注意する。米国の FBI も、この「取り戻し詐欺」への注意を呼びかけている。
