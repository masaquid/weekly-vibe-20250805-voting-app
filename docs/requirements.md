# みんなで投票！リアクション集計アプリ 技術仕様書

## プロジェクト情報
- **Repository名**: `weekly-vibe-20250805-voting-app`
- **作成日**: 2025-08-05
- **開発期間**: 火曜〜土曜（実質4日間）
- **運用コスト**: 完全無料

## 概要
- **課題解釈**: URLシェア型の簡易投票アプリ、パスワード保護付き
- **想定ユーザー**: Discord/SNSで意見収集したい一般ユーザー
- **主要価値提案**: データベース不要、3日自動削除、簡単URLシェア

## 機能要件
### 必須機能（P0）- 木曜プロトタイプ
- [ ] 投票作成（質問+選択肢+パスワード設定）
- [ ] 1人1票制限（ブラウザ指紋ベース）
- [ ] 投票実行と結果表示
- [ ] パスワード認証
- [ ] ログファイル出力（日付ベースファイル名）

### 推奨機能（P1）- 土曜β版
- [ ] 結果グラフ表示（Chart.js）
- [ ] SNS投稿用フォーマット出力
- [ ] Emoji選択肢対応
- [ ] 投票履歴一覧（作成者向け）

### 拡張機能（P2）- 時間があれば
- [ ] 定期実行による3日経過ファイル削除
- [ ] 投票終了日時設定
- [ ] 結果CSV出力

## 技術構成
### アーキテクチャ図
```
Browser → Vercel Edge Functions → File System (logs/)
         ↓
    ブラウザ指紋生成 → 重複投票防止
         ↓
    JSON形式ログ → 3日後削除対象
```

### 使用技術とライブラリ
- **フレームワーク**: Next.js 14 (App Router + Server Actions)
- **UI**: Tailwind CSS + shadcn/ui
- **データベース**: なし（ファイルシステム）
- **グラフ**: Chart.js
- **指紋認証**: FingerprintJS（無料版）
- **デプロイ**: Vercel (Hobby Plan)
- **その他**: crypto-js（パスワードハッシュ）

### デプロイ構成
- **本番URL**: https://weekly-vibe-20250805-voting-app.vercel.app
- **環境変数**: 
  - `VOTE_SECRET_KEY` (投票ID生成用)
  - `PASSWORD_SALT` (パスワードハッシュ用)
- **無料サービス利用状況**:
  - Vercel: Hobby Plan（関数実行時間10秒以内）
  - ファイルストレージ: Vercel Blob（無料枠）

## コスト分析
### 無料枠制限
| サービス | 無料枠内容 | 想定使用量 | 制限リスク |
|----------|------------|------------|------------|
| Vercel | 100GB/月 | <1GB | 低 |
| Vercel Blob | 1GB | <100MB | 低 |
| 関数実行時間 | 10秒/回 | <3秒 | 低 |

### 🚨 コスト確認事項
- [x] 全サービスが無料枠内で運用可能
- [x] データ量が制限内に収まる想定（3日削除）
- [x] トラフィック量が無料枠内
- [x] **コスト発生の可能性: なし**

## 開発計画
### 木曜プロトタイプ範囲
- 実装対象: P0機能のみ
- UI状態: 基本的なフォーム + 結果表示
- データ: JSONファイル保存

### 土曜β版追加実装
- 実装対象: グラフ表示 + SNS投稿フォーマット
- UI改善: Emoji対応 + レスポンシブ
- データ: ファイル管理最適化

## UI/UX要件
### 画面構成
1. **投票作成画面**: 質問入力、選択肢追加、パスワード設定
2. **投票認証画面**: パスワード入力
3. **投票実行画面**: 選択肢表示、投票ボタン
4. **結果表示画面**: グラフ + SNS投稿フォーマット

### 必要素材リスト
- [x] Emoji: react-emoji-picker（無料ライブラリ）
- [x] アイコン: Lucide React（無料）
- [x] グラフ: Chart.js（無料）

## API設計
### エンドポイント一覧
| Method | Path | 説明 | Request | Response |
|--------|------|------|---------|----------|
| POST | /api/votes/create | 投票作成 | VoteData | {voteId, url} |
| POST | /api/votes/[id]/auth | 認証 | {password} | {success, token} |
| GET | /api/votes/[id] | 投票取得 | - | VoteData |
| POST | /api/votes/[id]/submit | 投票実行 | {choice, fingerprint} | {success, results} |

### データ構造
```typescript
interface VoteData {
  id: string;
  question: string;
  choices: Choice[];
  passwordHash: string;
  createdAt: string;
  expiresAt: string; // 3日後
}

interface Choice {
  id: string;
  text: string;
  emoji?: string;
  votes: number;
}

interface VoteLog {
  voteId: string;
  choiceId: string;
  fingerprint: string;
  timestamp: string;
}
```

## 非機能要件
### パフォーマンス
- レスポンス時間: < 2秒
- 同時接続数: 50人程度（無料枠制限内）

### セキュリティ
- 認証: パスワードハッシュ（bcrypt）
- 重複防止: ブラウザ指紋 + タイムスタンプ
- データ保護: 3日自動削除

### 可用性
- アップタイム目標: 99%以上（Vercel範囲内）
- エラーハンドリング: 投票失敗時のリトライ機能

## 実装詳細（claude-code用）
### ディレクトリ構成
```
/
├── src/
│   ├── app/
│   │   ├── api/votes/
│   │   ├── vote/[id]/
│   │   └── create/
│   ├── components/
│   │   ├── VoteCreator.tsx
│   │   ├── VoteAuth.tsx
│   │   ├── VotingForm.tsx
│   │   └── ResultsChart.tsx
│   ├── lib/
│   │   ├── fileStorage.ts
│   │   ├── fingerprint.ts
│   │   └── utils.ts
│   └── types/
│       └── vote.ts
├── logs/ (Vercel Blob)
└── README.md
```

### 主要コンポーネント
1. **VoteCreator**: 投票作成フォーム、Emoji選択対応
2. **VoteAuth**: パスワード認証、セッション管理
3. **VotingForm**: 投票実行、重複チェック
4. **ResultsChart**: Chart.js統合、SNS投稿フォーマット

### 状態管理
- **方式**: useState + Server Actions
- **データフロー**: クライアント → Server Action → ファイル操作

## テスト方針
### 動作確認項目
- [ ] 投票作成から結果表示まで一連動作
- [ ] 重複投票防止機能
- [ ] パスワード認証
- [ ] ファイル保存・読み込み
- [ ] 3日経過データ識別

## デプロイ手順
1. Vercelプロジェクト作成
2. 環境変数設定（SECRET_KEY, PASSWORD_SALT）
3. Vercel Blob設定
4. Edge Functions有効化
