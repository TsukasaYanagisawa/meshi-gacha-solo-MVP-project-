<p align="center">
  <img
    src="https://typograssy.kawarimidoll.deno.net/api?text=TSUKASA%20YANAGISAWA%20&bg=071A14&frame=00C896&l0=0D3024&l1=00C896&l2=50E3B0&l3=16A878&l4=087F5B&speed=150"
    width="100%"
    alt="TSUKASA YANAGISAWA"
  />
</p>

# 概要

MESHI GACHAは、現在地周辺（未実装）や指定したエリアから飲食店を検索し、  
ガチャ形式で今日行くお店をランダムに決めるアプリです。

「今日何を食べよう？」「どのお店に行こう？」という悩nmみを楽しく解決すると共に  
新たな発見につながればと思い開発しました。

## 主な機能

**・カテゴリ・ジャンル選択**  
　・データベースからカテゴリとジャンルを取得  
　・カテゴリに応じてジャンルを絞り込み

**・エリア選択**  
　・イチバノサンカイ  
　・ミッドランドスクエア

**・飲食店検索**  
　・Hot Pepper Gourmet APIを利用  
　・選択したエリア・ジャンルをもとにお店を検索

**・ガチャ機能**  
　・検索結果からランダムに1店舗を選択  
　・もう一度ガチャを回して再抽選

**・結果表示**  
　・店舗名・住所・画像を表示

## セットアップ方法

### 1.リポジトリをクローン

```
git clone リポジトリのURL
cd MESHI-GACHA
```

### 2.バックエンドの準備

```
cd backend
npm install
```

.envファイルを作成し、以下を設定します。

```
HOTPEPPER_API_KEY=取得したAPIキー
```

データベース接続情報も環境に合わせて設定してください。

### 3.データベースの準備

PostgreSQLにデータベースを作成し、マイグレーションを実行します。

```
npx knex migrate:latest
```

### 4.バックエンドの起動

```
npm run dev
```

### 5.フロントエンドの準備

別のターミナルを開きます。

```
cd frontend
npm install
npm run dev
```

> ⚠️注意事項
> Hot Pepper Gourmet APIの利用規約に従って利用してください。

## アップデート予定

・位置情報を現在地もしくはテキスト入力で指定  
・結果画面のデザイン改善  
・検索条件の拡充

## 使用技術

### フロントエンド

React  
Vite  
JavaScript

### バックエンド

Node.js  
Express  
Knex.js

### データベース

PostgreSQL

### 外部API

Hot Pepper Gourmet API

## 💻 Most Used Languages

![Top Languages](https://github-readme-stats.vercel.app/api/top-langs/?username=TsukasaYanagisawa&layout=compact&theme=tokyonight)

## 📊 GitHub Stats

![GitHub Stats](https://github-readme-stats.vercel.app/api?username=TsukasaYanagisawa&show_icons=true&theme=tokyonight)

  <img src="https://skillicons.dev/icons?i=html,css,js,react,nodejs,express,postgres,git,github,vscode" />

<p align="center">
</p>

## 引用元

・[Typograssy](https://github.com/kawarimidoll/typograssy): GitHubのcommit数を表示するグラフ（通称芝）  
・[Most Used Languages](https://github.com/anuraghazra/github-readme-stats): 使ってる言語の割合を表示してくれるツール  
・[GitHub Readme Stats](https://github.com/anuraghazra/github-readme-stats): コミットやPR数、使っている言語などの割合を表示してくれるツール  
・[skill-icons](https://github.com/tandpfun/skill-icons): 自分の持っている技術スタックを表示
