# 日本の高等教育機関向け・業務支援基盤の提案

**目標**は全学のメール・掲示板・委員会・申請・資料管理を置換することではなく、職員が管理する正規資料と通知を教員・職員の行動につなぎ、必要な仕事を見落とさず、根拠を探す手間を減らすこと。既存の便利な権限管理・機密管理・決裁・予約は維持する。

## 他国・企業への適用
大学の規程、兼務、委員会、施設予約の課題を最初の具体的な検証対象とする。将来は組織・国別の役割、文書分類、規程の施行日、承認経路、言語、保存期限を設定可能とする。企業の部門・プロジェクト、他国の大学・教育機関への応用可能性を検証する。各国法令への適合や現行の多言語利用は保証しない。

**English summary:** This concept explores an evidence-backed, access-aware work portal for education institutions and potentially companies. Configurable roles and document policies, action queues, room booking, approval flows and records would adapt to each institution and jurisdiction. All content is synthetic, and the prototype does not connect to a real AI or operational system. [Live demo (Japanese)](https://koach08.github.io/campus-workflow-prototype/) · [GitHub Sponsors](https://github.com/sponsors/koach08). Collaboration and licensing discussions are welcome; no commercial license or redistribution rights are granted.

## 既存製品と差別化（2026年12月31日公式資料照合）
- [Garoonの機能](https://garoon.cybozu.co.jp/function/)：予定・施設予約・ポータル・ファイル・掲示板・ワークフロー・メッセージ等。
- [Garoon AIラボ](https://garoon.cybozu.co.jp/function/garoon_ai_labo/)：文章作成補助、議論の要約・次の行動整理、予定要約、ヘルプ回答等。既にAI機能を提供している。
- [desknet's NEO V9.7](https://www.desknets.com/neo/releases/v97/)：neoAI Chatによる複数モデル、文書連携の質問回答、AppSuiteデータ分析、エージェントに対応。[設備予約](https://www.desknets.com/neo/features/applications/reservation/)・[議事録](https://desknets.com/neo/help/ja_JP/public/agenda/001.html)・[安否確認](https://www.desknets.com/neo/help/ja_JP/manage/safety/001.html) も提供。
- AI搭載それ自体は差別化にならない。この提案は大学の複数の委員会・兼務、全学規程の版管理、事務側の配布対象と要確認設定、教職員側の個別アクション抽出と理由・根拠、情報のみ/要対応/既読/完了を独立させるUXを既存基盤の上で検証する。競合に存在しないと断言せず、大学での実用性と追加効果を検証する。
- 最初の共同PoCは既存SSO・ポータルに一方向読み取り型の追加画面として接続。置換・既存DB直接更新をしない。公式に認められたAPI/契約範囲のみ。

## UI原則
[Linear](https://linear.app/now/how-we-redesigned-the-linear-ui) の情報構造、[Things](https://culturedcode.com/things/support/articles/4001304/) の今日と将来の整理、[Raycast](https://manual.raycast.com/quicklinks) の機能への直達、[Emil Kowalski](https://github.com/emilkowalski/skills) の操作感を設計上の参考とした。外部コードやロゴは複製しない。色だけに頼らない状態表示、明瞭な区切り線、フォーカス表示、控えめな遷移、reduced-motion、PCでは一覧と根拠を並べ、モバイルは一列。機能の削減を「楽」と混同しない。

## 実運用には別途必要な安全性
1. SSO (SAML/OIDC)、職務・委員会・組織・文書単位のRBAC/ABACをサーバー側で強制。閲覧、登録、通知、承認、機密閲覧、AI利用権限は別々に。管理者でも業務上必要ない資料にはアクセスできない設計。テナント隔離。
2. 人事・学生・個人情報、パスワード保護ZIP等は既存のアクセス制限を温存。初期PoCは機密を除外。タイトル・件数・ベクトル・ログ等からも漏らさない。検索の候補選定前にACL強制し、AI入力前に再確認。機密領域は原則AI除外。暗号化、保管期限、監査、権限解除・異動時の再索引を設計。
3. 文書の登録者・配布範囲・版・施行日・更新時刻・原本IDを保持。古い規程・競合する規程は自動確定せず、差分・所管部署確認。AIは出典を表示し、根拠なし・権限なし・資料間矛盾は保留する。命令を含む文書はデータとして扱い、文書由来のプロンプトインジェクション対策。
4. 個別の既読・回答・承認を分離。上書き防止、承認者の識別、取消履歴、障害復旧、正規システムとの照合。自動承認・メール送信・緊急通知を行わない。緊急時の本運用は既存の冗長な通知経路が主、AIに判断を任せない。
5. 原則オンプレミスまたは管理者承認済みのモデル/クラウド、データ送信境界・保存・学習利用を事前明示。生成AIの実接続は任意。監査・利用制限・コスト上限・障害時の非AIルートを持つ。
6. 実資料のアップロードに備え、マルウェア検査、ファイル型・サイズ検証、サンドボックス、暗号化、ZIP展開防御、アップロード前の機密区分確認。バックアップ、削除、復旧手順、アクセシビリティ試験を完了してから運用。

## 協力・採用の検証
- グループウェア企業/大学DX部門・事務職員・教員を想定。最初は固定の架空データだけで業務シナリオを5–10名に試してもらい、必要な通知発見時間、未対応見逃し、原本到達時間、配布側の設定時間、誤配布、使い勝手を計測。実績や効果数値は未取得。
- GitHubは操作デモと設計の説明を公開する候補。公開前に名称・著作権・独立制作・知財・兼業関連の確認。既存製品や所属機関との提携をうたわない。
- 支援募集、共同PoC、導入支援契約、将来のライセンス提供は候補段階。公開ソフトの権利留保と商用版の条件を分離し、選定前に大学規程・知財を確認。価格・スポンサー・事業売上は未検証。
