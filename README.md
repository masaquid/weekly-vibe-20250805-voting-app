# 📊 みんなで投票！

URLを共有して簡単に意見を集められる投票アプリです。

## 🚀 機能

- **簡単投票作成**: 質問と選択肢を入力するだけ
- **パスワード保護**: 投票へのアクセスを制限
- **1人1票制限**: ブラウザ指紋による重複投票防止
- **リアルタイム結果**: グラフ表示とSNS投稿用テキスト生成
- **自動削除**: 3日後にデータを自動削除
- **完全無料**: データベース不要で運用コスト0円

## 🛠️ 技術スタック

- **Framework**: Next.js 14 (App Router)
- **UI**: Tailwind CSS + shadcn/ui
- **Charts**: Chart.js + react-chartjs-2
- **Authentication**: JWT + bcrypt
- **Fingerprinting**: FingerprintJS
- **Deployment**: Vercel

## 📦 セットアップ

### 1. 依存関係のインストール
```bash
npm install
```

### 2. 環境変数の設定
`.env.local`ファイルを作成し、以下を設定:
```env
VOTE_SECRET_KEY=your-jwt-secret-key-for-vote-tokens
PASSWORD_SALT=your-password-salt-for-hashing
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 3. 開発サーバーの起動
```bash
npm run dev
```

http://localhost:3000 でアプリケーションにアクセスできます。

## 📝 使用方法

### 投票の作成
1. トップページの「新しい投票を作成」をクリック
2. 質問とパスワードを入力
3. 選択肢を追加（2〜10個）
4. 「投票を作成」をクリック
5. 生成されたURLを共有

### 投票への参加
1. 共有されたURLにアクセス
2. パスワードを入力
3. 選択肢を選んで投票
4. 結果をリアルタイムで確認

## 🏗️ プロジェクト構成

```
src/
├── app/
│   ├── api/votes/           # API endpoints
│   ├── create/              # 投票作成ページ
│   ├── vote/[id]/           # 投票ページ
│   └── page.tsx             # ホームページ
├── components/
│   ├── ui/                  # shadcn/ui components
│   └── vote/                # 投票関連コンポーネント
├── lib/
│   ├── fileStorage.ts       # ファイルシステム操作
│   ├── fingerprint.ts       # ブラウザ指紋生成
│   └── utils.ts             # ユーティリティ関数
└── types/
    └── vote.ts              # TypeScript型定義
```

## 🔒 セキュリティ

- **パスワード**: PBKDF2でハッシュ化
- **重複防止**: FingerprintJSによるブラウザ指紋
- **認証**: JWTトークン（24時間有効）
- **データ保護**: 3日後の自動削除

## 🚀 デプロイ

### Vercelへのデプロイ
1. Vercelアカウントでプロジェクトをインポート
2. 環境変数を設定:
   - `VOTE_SECRET_KEY`
   - `PASSWORD_SALT`
   - `NEXT_PUBLIC_BASE_URL`
3. デプロイ

## 📄 ライセンス

MIT License
