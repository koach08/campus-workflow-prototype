# 高等教育機関向け業務ポータル（操作デモ）

**[ブラウザで操作デモを開く / Open the live demo](https://koach08.github.io/campus-workflow-prototype/)** · [開発支援 / GitHub Sponsors](https://github.com/sponsors/koach08) · [共同開発・利用許諾の提案](PROPOSAL.md)
大学・短大・高専等の教職員が同じ業務基盤を使いながら、役割ごとに必要な業務と根拠資料を見失わずに仕事を進めるための独立したコンセプトです。製品名は未定です。青空学院・日付・資料内容はすべて架空です。実在する大学・既存製品との関係や提携を示すものではありません。

![PCでの教員申請と根拠表示（架空データ）](desktop.png)

[職員の受付・承認画面](staff.png) | [スマートフォン画面](mobile.png)

## 試す
まず上のデモリンクを開くだけで試せます。オフラインでも以下の方法で動作します。
1. 一式を同じフォルダに置き、index.htmlをブラウザで開く（インストール・APIキー・通信不要）。
2. 要対応の資料を「既読にする」と、要対応件数が減らないことを確認。「対応済みにする」で完了。
3. 「委員会」「資料・規程」「予定・締切」に移動し、旅費申請を検索。または業務相談に「出張の旅費申請はいつ？」と入力する。資料の条文、版、更新日、保存場所が表示される。
4. 左下で「職員・配布担当」に切り替え、「職員：資料配布」で架空の教授会資料・全学規程・全学通知・人事ZIPダミーを登録。対象と通知種別を指定する。教務担当に切り替えると、対象資料だけ確認できる。人事ZIPは教職員の検索・AI模擬回答に出さない。
5. 設備予約で重複を試す。承認・議事録、内部連絡、緊急訓練通知も操作可能。
6. 設定でリセットできる。ページを再読み込みすると全状態が消える。

## 教員と職員の業務の流れ（追加）
左側の役割を教員／職員に切り替えると、今日の業務と申請の入口が役割別になります。教員は固定された架空手続き（出張・旅費、休講・補講、教室変更、研究費報告）を選択して提出します。職員は受付キューで関連資料を確認し、承認または差し戻し、教員は状態・履歴を確認して必要なら再提出します。教員が承認することはできず、教員の閲覧範囲は従来通り分離します。教員と職員の既読・完了状態も別です。実際の申請・決裁・送信は行いません。

## デザイン提案の理由
Garoon、desknet’s NEOなど既存の多機能な業務基盤には権限・配布・予約・決裁という重要な仕組みがあります。一方、機能が多いほど階層と検索、期限・更新の把握、役割別の作業の発見に負担が生じ得ます。本試作は特定の大学での実測や既存製品との提携を主張するものではなく、既存機能を減らさず、担当別の入口、受付履歴、根拠と操作の同時表示で負担を減らせるかを検証する提案です。

- [GOV.UK Design System: Task list](https://design-system.service.gov.uk/components/task-list/) と [Check answers](https://design-system.service.gov.uk/patterns/check-answers/) を参照し、業務の区分・状態の文字表示、役割と確認内容を見失わない構成にした（コード・ロゴは未使用）。
- [Fitts 1954](https://pubmed.ncbi.nlm.nih.gov/13174710/)、[WCAG 2.2 target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) に基づき、主操作を大きく、役割選択を上部に置き、文字と色で状態を区別する。大学の公文書・台帳を意識した墨色／生成り／深緑／真鍮の配色、罫線と見出しによる落ち着いた視覚階層。実際の効率・アクセシビリティ適合は現場評価が必要。
- 素材記録：全画面・CSS・文字見出しは独自作成、元からのシステム書体と標準ブラウザ部品のみ使用。外部画像、書体ファイル、アイコンパッケージ、第三者のコードは同梱していない。

## 現状
- ローカルのルールベース模擬応答であり生成AIではない。実際のAI/API/会計/大学システム/メール/通知配送に接続しない。
- 職員の登録は固定合成資料を使う操作デモ。実ファイルアップロード、認証、永続DB、実際のアクセス制御、実際の出張手続・承認・予約・議事録配布・災害通知は未実装。
- クライアント上に全合成データがあるため、DevTools等から閲覧できる。実機密データを入れないこと。役割切替とステータスは動作イメージであり個人別の法的・業務的な承認記録ではない。
- UIは各機能を削らず、日常の発見性と根拠の表示を重視。PC・スマホ対応。追加開発・販売・サービス保証は未決定。
- テスト：node test.cjs（35アサーション）、既存のPlaywrightで python3 qa.py（320/390/768/1440px、外部通信・JSエラー・横はみ出しなし）。依存パッケージや第三者コード・画像は同梱しない。

## English overview
An independent, interactive concept for higher-education workspaces, with potential adaptation to companies and education institutions in other countries. It demonstrates configurable role-based document distribution, evidence-backed and access-aware work queues, source/version-aware search, room booking, approvals, meeting records, internal messaging and emergency drill notices. The current Japanese UI and all data are entirely fictional; the prototype is a front-end simulation, without real authentication, access control, AI services or notifications. Future implementations would configure policies, roles, permissions and workflows per institution and jurisdiction; no universal regulatory compliance is claimed.

**Collaboration:** We welcome evaluation, joint development and licensing discussions through repository Issues (no personal/confidential data). [Sponsor development](https://github.com/sponsors/koach08). Sponsorship does not grant a commercial license, ownership or support contract. Commercial licensing and redistribution are not granted; no purchase transactions are offered.

## 企業向け提案
[共同開発・検証提案](PROPOSAL.md) を参照。公開後の協力募集、事業化、ライセンスは別途検討。公開する場合も本資料・試作の権利を留保し、無断の商用再配布を許諾するものではありません。

## 支援・共同開発のご相談
試作の評価や今後の共同開発、コード・アイデアの利用許諾や譲渡に関心がある場合は、公開リポジトリの Issues で個人情報を含まない形でご意見をお寄せください。 [GitHub Sponsors](https://github.com/sponsors/koach08) から開発支援をご検討いただけます。支援と商用利用許諾・保守契約は別です。商用利用・再配布のライセンスは未許諾、製品販売や購入契約の受付は開始していません。GitHub上での閲覧等は同社利用規約に従います。
