# evmtools-webui

EVM（Earned Value Management）可視化Webアプリケーション

## 概要

`evmtools-node` ライブラリを使用したEVM可視化ツールです。ブラウザ完結型で、バックエンドなしで動作します。ExcelファイルをアップロードするとクライアントサイドでEVM計算を行い、統計情報やグラフを表示します。

## 主な機能

### ファイル読み込み
- 現在と前回の2つのExcelファイルを読み込み可能
- 対応形式: `.xlsx`, `.xlsm`, `.xls`
- ドラッグ&ドロップまたはクリックで選択

### プロジェクト統計表示
- タスク総数、総工数
- PV（計画価値）/ EV（出来高）
- SPI（スケジュール効率指標）の視覚的表示

### 担当者別統計
- 担当者ごとのタスク数、工数、進捗率
- EV/SPI一覧表示

### EVMチャート
- PV累積グラフ（Recharts使用）
- 基準日マーカー表示
- 担当者別の線グラフ

### 差分比較
- 2つのファイル間のプロジェクト差分表示
- 工数・完了タスク数の変化量表示
- タスク単位の追加/変更/削除の一覧

### タスク一覧
- リーフタスクの詳細表示
- 担当者、工数、進捗率、PV/EV/SPI
- SPIに応じた色分け表示

### 除外タスク表示
- EVM計算から除外されたタスクの一覧
- 除外理由の表示

## EVM用語

| 用語 | 説明 |
|------|------|
| PV (Planned Value) | 計画価値。基準日までに完了予定だった作業量 |
| EV (Earned Value) | 出来高。実際に完了した作業の価値 |
| SPI (Schedule Performance Index) | スケジュール効率指標 (EV/PV)。1.0以上なら予定通り |
| SV (Schedule Variance) | スケジュール差異 (EV-PV) |

## 技術スタック

- **React 19** + TypeScript
- **Vite 7** - ビルドツール
- **Tailwind CSS 4** - スタイリング
- **Recharts** - グラフ描画
- **evmtools-node** - EVM計算ライブラリ

## 必要環境

- Node.js 20.19+ または 22.12+
- pnpm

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
| `pnpm build` | 本番用ビルド（TypeScriptチェック含む） |
| `pnpm preview` | ビルド結果のプレビュー |
| `pnpm lint` | ESLintによるコードチェック |

## プロジェクト構成

```
src/
├── components/
│   ├── FileUploader.tsx      # ファイル選択UI
│   ├── ProjectStats.tsx      # プロジェクト統計表示
│   ├── AssigneeStats.tsx     # 担当者別統計表示
│   ├── EvmChart.tsx          # PV累積グラフ
│   ├── DiffView.tsx          # now/prev差分表示
│   ├── TaskTable.tsx         # タスク一覧
│   └── ExcludedTasks.tsx     # 除外タスク表示
├── hooks/
│   └── useProject.ts         # Excel読み込み・状態管理
├── App.tsx
└── main.tsx
```

## ライセンス

MIT
