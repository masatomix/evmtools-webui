# CLAUDE.md

このファイルは Claude Code (claude.ai/code) がこのリポジトリで作業する際のガイダンスを提供します。

## プロジェクト概要

evmtools-webuiは、EVM（Earned Value Management）可視化Webアプリケーションです。ブラウザ完結型（バックエンドなし）で、ユーザーがアップロードしたExcelファイルを `evmtools-node` ライブラリを使用してクライアントサイドで処理します。

## 開発コマンド

```bash
pnpm dev          # 開発サーバー起動（HMR有効）
pnpm build        # tscで型チェック後、Viteでビルド
pnpm lint         # ESLint実行
pnpm preview      # 本番ビルドをローカルでプレビュー
```

## 技術スタック

- **React 19** + TypeScript
- **Vite 7** ビルドツール
- **Tailwind CSS 4** スタイリング（@tailwindcss/vite プラグイン経由）
- **Recharts** グラフ描画
- **evmtools-node** EVM計算コアライブラリ
- **vite-plugin-node-polyfills** ブラウザ互換性のためのNode.jsポリフィル（buffer, stream, process）

## アーキテクチャ

### コンポーネント構成（予定）

```
src/
├── components/
│   ├── FileUploader.tsx      # ファイル選択UI
│   ├── ProjectStats.tsx      # プロジェクト統計表示
│   ├── AssigneeStats.tsx     # 担当者別統計表示
│   ├── TaskTable.tsx         # タスク一覧
│   ├── ExcludedTasks.tsx     # 除外タスク表示
│   ├── EvmChart.tsx          # PV/EV累積グラフ
│   └── DiffView.tsx          # now/prev差分表示
├── hooks/
│   └── useProject.ts         # Excel読み込み・統計・差分ロジック
└── types/
    └── index.ts
```

### evmtools-node との連携

`evmtools-node` を使用してExcel解析とEVM計算を行う：

- `ExcelBufferProjectCreator` - Excel ArrayBufferをProjectオブジェクトに変換
- `Project` - `statisticsByProject`, `excludedTasks`, `pvsByName` を提供
- `ProjectService.calculateTaskDiffs()` - 2つのProjectを比較して差分を計算

### EVM用語

- **PV (Planned Value)**: 計画価値。基準日までに完了予定だった作業量
- **EV (Earned Value)**: 出来高。実際に完了した作業の価値
- **SPI (Schedule Performance Index)**: スケジュール効率指標 (EV/PV)。1.0以上なら予定通り
- **SV (Schedule Variance)**: スケジュール差異 (EV-PV)

### evmtools-node の主要クラス

| クラス | 役割 |
|--------|------|
| `Project` | プロジェクトメタデータとタスクツリーを含む集約ルート |
| `TaskRow` | EVM計算（PV, EV, SPI, SV）を持つタスクエンティティ |
| `TaskNode` | TaskRowをラップした階層的なツリー構造 |
| `ProjectService` | プロジェクトスナップショット間の差分計算 |

### 主要な Project メソッド

- `statisticsByProject`: プロジェクト全体の統計（タスク数、工数合計、PV/EV/SPI）
- `statisticsByName`: 担当者別の統計
- `pvsByName`: 担当者別の累積PVデータ（Wide形式）
- `excludedTasks`: 除外されたタスク一覧

## 主要設定

- `base: '/evmtools-webui/'` - GitHub Pagesデプロイ用（vite.config.ts）
- Nodeポリフィル有効化: `buffer`, `stream`, `process`（evmtools-nodeのブラウザ動作に必要）

## Git Flow ブランチ戦略（重要）

本プロジェクトはGit Flowに準拠。**新機能開発時は必ず`develop`ブランチから分岐すること。**

### ブランチ構成

| ブランチ | 目的 | 分岐元 |
|---------|------|-------|
| `main` | 本番リリース用 | - |
| `develop` | 開発統合 | - |
| `feature/*` | 新機能開発 | **develop** |
| `release/*` | リリース準備 | develop |
| `hotfix/*` | 緊急修正 | main |

### 新機能開発の手順

```bash
# 1. developから feature ブランチを作成
git checkout develop
git pull origin develop
git checkout -b feature/機能名

# 2. 開発作業・コミット

# 3. プッシュ
git push -u origin feature/機能名

# 4. PRを作成（ベース: develop）
```

### 禁止事項

- `main`ブランチへの直接コミット
- `main`ブランチからのfeatureブランチ作成
- developを経由しないマージ

詳細は [`docs/workflow/DEVELOPMENT_WORKFLOW.md`](docs/workflow/DEVELOPMENT_WORKFLOW.md) を参照。

## コードスタイル

- Prettier設定: `.prettierrc` 参照
- ESLint設定: `eslint.config.js` 参照
- セミコロンなし、シングルクォート、タブ幅4

詳細は [`docs/standards/CODING_STANDARDS.md`](docs/standards/CODING_STANDARDS.md) を参照。

## 仕様駆動開発

新機能開発時は仕様駆動開発（Spec-Driven Development）を推奨。

### 参照すべきドキュメント

| ドキュメント | パス | 内容 |
|-------------|------|------|
| コーディング標準 | [`docs/standards/CODING_STANDARDS.md`](docs/standards/CODING_STANDARDS.md) | 命名規則、ベストプラクティス |
| レビューチェックリスト | [`docs/standards/REVIEW_CHECKLIST.md`](docs/standards/REVIEW_CHECKLIST.md) | PRレビュー時の確認項目 |
| 開発ワークフロー | [`docs/workflow/DEVELOPMENT_WORKFLOW.md`](docs/workflow/DEVELOPMENT_WORKFLOW.md) | Git Flow、コミット規約 |

### 仕様書を書く場合の配置

```
docs/
├── specs/
│   ├── requirements/     # 要件定義書（REQ-xxx.md）
│   └── domain/
│       ├── master/       # マスター設計書
│       └── features/     # 案件設計書
```

## 注意事項

- TypeScript strictモードが有効
- evmtools-nodeはブラウザで動作させるためNodeポリフィルが必要
- Excelファイルはクライアントサイドで処理（サーバーへの送信なし）
