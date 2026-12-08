# ChatApp

自由にチャットルームを作成し、友達と交流できるオリジナルチャットアプリです。

## 主な技術

- HTML / CSS / JavaScript
- Node.js
- Express
- Socket.IO
- Supabase

## 動作環境

- Node.js
- npm

## 起動方法

### 1. リポジトリをダウンロード

GitHubからChatAppをダウンロードするか、以下のコマンドでクローンします。

```bash
git clone https://github.com/SCPVDT39/ChatApp.git
```

### 2. プロジェクトフォルダへ移動

```bash
cd ChatApp
```

### 3. 必要なパッケージをインストール

```bash
npm install
```

### 4. アプリを起動

```bash
npm run dev
```

### 5. ブラウザでアクセス

以下のアドレスを開きます。

http://localhost:3000

## Supabaseについて

Supabaseの接続情報がない場合は、ローカルモードで起動します。

Supabaseを利用する場合は、プロジェクト直下に `.env` ファイルを作成し、以下を設定してください。

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

`.env.example` は設定例です。

## 開発状況

現在開発中です。

一部の画面や機能は仮実装であり、ログイン・データ保存・リアルタイム通信などは今後実装予定です。