# evmtools-webui

EVM（Earned Value Management）可視化Webアプリケーション

## 概要

`evmtools-node` ライブラリを使用したEVM可視化ツールです。ブラウザ完結型で、バックエンドなしで動作します。ExcelファイルをアップロードするとクライアントサイドでEVM計算を行い、統計情報やグラフを表示します。

## 主な機能

- Excelファイルからプロジェクトデータを読み込み
- プロジェクト統計の表示
- 担当者別統計の表示
- PV/EV累積グラフの描画
- 2つのファイル間の差分比較

## 技術スタック

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4
- Recharts（グラフ描画）
- evmtools-node（EVM計算ライブラリ）

## セットアップ

```bash
# 依存関係のインストール
pnpm install

# 開発サーバー起動
pnpm dev

# ビルド
pnpm build
```

## スクリプト

| コマンド | 説明 |
|---------|------|
| `pnpm dev` | 開発サーバー起動（HMR有効） |
| `pnpm build` | 本番用ビルド |
| `pnpm preview` | ビルド結果のプレビュー |
| `pnpm lint` | ESLintによるコードチェック |

## ライセンス

MIT
