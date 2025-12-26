# コンポーネント仕様書

**バージョン**: 1.0.0
**作成日**: 2025-12-26
**ソースディレクトリ**: `src/components/`

---

## 1. 概要

このドキュメントは、evmtools-webuiのUIコンポーネントの仕様をまとめたものである。

---

## 2. コンポーネント一覧

| コンポーネント | ファイル | 責務 | Phase |
|---------------|---------|------|-------|
| FileUploader | `FileUploader.tsx` | Excelファイルの選択・クリアUI | Phase 1 |
| ProjectStats | `ProjectStats.tsx` | プロジェクト統計情報の表示 | Phase 1 |
| AssigneeStats | `AssigneeStats.tsx` | 担当者別統計情報の表示 | Phase 1 |
| EvmChart | `EvmChart.tsx` | PV累積グラフの描画 | Phase 2 |
| DiffView | `DiffView.tsx` | now/prev差分の表示 | Phase 3 |
| TaskTable | `TaskTable.tsx` | タスク一覧の表示 | Phase 4 |
| ExcludedTasks | `ExcludedTasks.tsx` | 除外タスクの表示 | Phase 4 |

---

## 3. FileUploader

**ソースファイル**: `src/components/FileUploader.tsx`

### 3.1 基本情報

| 項目 | 内容 |
|------|------|
| **責務** | Excelファイルの選択UI、クリア機能の提供 |
| **分類** | プレゼンテーションコンポーネント |

### 3.2 Props定義

```typescript
interface FileUploaderProps {
    /** ラベル表示テキスト（例: "現在", "前回"） */
    label: string
    /** ファイル選択時のコールバック */
    onFileSelect: (file: File) => void
    /** クリアボタン押下時のコールバック */
    onClear: () => void
    /** ファイルが読み込み済みかどうか */
    hasFile: boolean
    /** 読み込み中フラグ */
    loading?: boolean
    /** エラーメッセージ */
    error?: string | null
}
```

### 3.3 UI仕様

#### 3.3.1 レイアウト

```
┌─────────────────────────────────────────┐
│ [label]                                 │
│ ┌─────────────────────┐  ┌───────────┐ │
│ │ ファイルを選択...   │  │  クリア   │ │
│ └─────────────────────┘  └───────────┘ │
│ [エラーメッセージ（あれば）]            │
└─────────────────────────────────────────┘
```

#### 3.3.2 状態別表示

| 状態 | ファイル入力 | クリアボタン | 追加表示 |
|------|-------------|-------------|---------|
| 初期状態 | 有効 | 非表示 | なし |
| 読み込み中 | 無効 | 非表示 | ローディングインジケータ |
| 読み込み済み | 有効 | 表示（有効） | なし |
| エラー | 有効 | 非表示 | エラーメッセージ（赤） |

### 3.4 イベント仕様

| イベント | トリガー | 処理 |
|---------|---------|------|
| ファイル選択 | `<input type="file">` の change | `onFileSelect(file)` を呼び出す |
| クリア | クリアボタン押下 | `onClear()` を呼び出す |

### 3.5 バリデーション

| ID | 検証内容 | 動作 |
|----|---------|------|
| VAL-FU-01 | 受け入れるファイル形式 | `.xlsx, .xlsm, .xls` のみ（accept属性） |

### 3.6 テストケース

| TC-ID | テスト内容 | 期待結果 |
|-------|-----------|---------|
| TC-FU-01 | ファイル選択でonFileSelectが呼ばれる | コールバックが正しいFileで呼ばれる |
| TC-FU-02 | クリアボタン押下でonClearが呼ばれる | コールバックが呼ばれる |
| TC-FU-03 | hasFile=falseでクリアボタン非表示 | ボタンが表示されない |
| TC-FU-04 | hasFile=trueでクリアボタン表示 | ボタンが表示される |
| TC-FU-05 | loading=trueでファイル入力が無効 | input要素がdisabled |
| TC-FU-06 | errorが設定されている場合 | エラーメッセージが表示される |

---

## 4. ProjectStats

**ソースファイル**: `src/components/ProjectStats.tsx`

### 4.1 基本情報

| 項目 | 内容 |
|------|------|
| **責務** | プロジェクト全体の統計情報を表示 |
| **分類** | プレゼンテーションコンポーネント |

### 4.2 Props定義

```typescript
interface ProjectStatsProps {
    /** 表示するプロジェクト */
    project: Project
}
```

### 4.3 表示項目

| 項目 | データソース | 表示形式 |
|------|-------------|---------|
| プロジェクト名 | `project.name` | テキスト |
| 基準日 | `project.baseDate` | YYYY/MM/DD |
| 開始日 | `project.startDate` | YYYY/MM/DD |
| 終了日 | `project.endDate` | YYYY/MM/DD |
| タスク数 | `stats.totalTasksCount` | 数値 |
| 総工数 | `stats.totalWorkloadExcel` | 数値（人日） |
| PV | `stats.totalPvCalculated` | 数値（小数2桁） |
| EV | `stats.totalEv` | 数値（小数2桁） |
| SPI | `stats.spi` | 数値（小数2桁） + 色分け |

※ `stats = project.statisticsByProject[0]`
※ evmtools-node の `Statistics` 型に基づく実際のプロパティ名を使用

### 4.4 UI仕様

#### 4.4.1 レイアウト

```
┌─────────────────────────────────────────┐
│ プロジェクト統計                         │
├─────────────────────────────────────────┤
│ プロジェクト名: XXXXXX                   │
│ 基準日: 2025/01/15                       │
│ 期間: 2025/01/01 〜 2025/03/31           │
├─────────────────────────────────────────┤
│ タスク数    工数      PV      EV    SPI  │
│   25       100.0    45.5    42.0   0.92 │
└─────────────────────────────────────────┘
```

#### 4.4.2 SPI色分け

| 条件 | 色 | 意味 |
|------|----|----|
| SPI >= 1.0 | 緑（green） | 順調 |
| SPI >= 0.9 | 黄（yellow/amber） | 注意 |
| SPI < 0.9 | 赤（red） | 遅延 |

### 4.5 テストケース

| TC-ID | テスト内容 | 期待結果 |
|-------|-----------|---------|
| TC-PS-01 | プロジェクト名が表示される | project.nameが表示される |
| TC-PS-02 | 日付が正しいフォーマットで表示 | YYYY/MM/DD形式 |
| TC-PS-03 | 統計値が正しく表示される | statisticsByProject[0]の値 |
| TC-PS-04 | SPI >= 1.0 で緑色表示 | 緑色のスタイルが適用 |
| TC-PS-05 | 0.9 <= SPI < 1.0 で黄色表示 | 黄色のスタイルが適用 |
| TC-PS-06 | SPI < 0.9 で赤色表示 | 赤色のスタイルが適用 |

---

## 5. AssigneeStats

**ソースファイル**: `src/components/AssigneeStats.tsx`

### 5.1 基本情報

| 項目 | 内容 |
|------|------|
| **責務** | 担当者別の統計情報を一覧表示 |
| **分類** | プレゼンテーションコンポーネント |

### 5.2 Props定義

```typescript
interface AssigneeStatsProps {
    /** 表示するプロジェクト */
    project: Project
}
```

### 5.3 表示項目（テーブル列）

| 列名 | データソース | 表示形式 |
|------|-------------|---------|
| 担当者名 | `stat.assignee` | テキスト |
| タスク数 | `stat.totalTasksCount` | 数値 |
| 工数 | `stat.totalWorkloadExcel` | 数値（人日） |
| PV | `stat.totalPvCalculated` | 数値（小数2桁） |
| EV | `stat.totalEv` | 数値（小数2桁） |
| SPI | `stat.spi` | 数値（小数2桁） + 色分け |

※ `project.statisticsByName` の配列を表示
※ evmtools-node の `AssigneeStatistics` 型に基づく実際のプロパティ名を使用

### 5.4 UI仕様

#### 5.4.1 レイアウト

```
┌─────────────────────────────────────────────────────┐
│ 担当者別統計                                         │
├─────────────────────────────────────────────────────┤
│ 担当者名    タスク数    工数     PV      EV    SPI   │
├─────────────────────────────────────────────────────┤
│ 山田太郎      10       50.0    25.0    24.0   0.96  │
│ 鈴木花子       8       30.0    15.0    16.0   1.07  │
│ 田中次郎       7       20.0     5.5     2.0   0.36  │
└─────────────────────────────────────────────────────┘
```

#### 5.4.2 SPI色分け

ProjectStatsと同様のルールを適用。

### 5.5 テストケース

| TC-ID | テスト内容 | 期待結果 |
|-------|-----------|---------|
| TC-AS-01 | 担当者一覧が表示される | statisticsByNameの全担当者 |
| TC-AS-02 | 各担当者の統計値が正しい | 対応する値が表示される |
| TC-AS-03 | SPIの色分けが正しい | ルールに従った色 |
| TC-AS-04 | 担当者が0人の場合 | 空のテーブルまたはメッセージ |

---

## 6. 共通スタイル

### 6.1 レスポンシブ対応

| ブレークポイント | 動作 |
|----------------|------|
| < 640px (sm) | カード縦積み、テーブル横スクロール |
| >= 640px | 通常レイアウト |

### 6.2 Tailwind CSS クラス指針

| 要素 | クラス例 |
|------|---------|
| カードコンテナ | `bg-white rounded-lg shadow p-4` |
| セクションタイトル | `text-lg font-semibold mb-4` |
| テーブル | `w-full text-sm` |
| 数値セル | `text-right font-mono` |
| SPI緑 | `text-green-600` |
| SPI黄 | `text-yellow-600` |
| SPI赤 | `text-red-600` |
| エラーテキスト | `text-red-500 text-sm` |

---

## 7. コンポーネント関係図

```
App.tsx
├── FileUploader (label="現在")
│   └── onFileSelect → useProject.loadNow()
│   └── onClear → useProject.clearNow()
│
├── FileUploader (label="前回")
│   └── onFileSelect → useProject.loadPrev()
│   └── onClear → useProject.clearPrev()
│
├── ProjectStats (project={now})
│   └── project.statisticsByProject[0]
│
├── AssigneeStats (project={now})
│   └── project.statisticsByName
│
├── EvmChart (project={now})
│   └── project.pvsByProjectLong
│   └── project.baseDate
│
├── DiffView (now={now}, prev={prev})
│   └── ProjectService.calculateTaskDiffs()
│   └── ProjectService.calculateProjectDiffs()
│
├── TaskTable (project={now})
│   └── project.toTaskRows()
│
└── ExcludedTasks (project={now})
    └── project.excludedTasks
```

---

## 7.1 画面要素 - evmtools-node 関数マッピング

### 全体マッピング図

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ App.tsx                                                                     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────────────────┐   ┌─────────────────────────────┐         │
│  │ FileUploader (現在)         │   │ FileUploader (前回)         │         │
│  │ ─────────────────────────── │   │ ─────────────────────────── │         │
│  │ File選択                    │   │ File選択                    │         │
│  │  → ExcelBufferProjectCreator│   │  → ExcelBufferProjectCreator│         │
│  │  → creator.createProject()  │   │  → creator.createProject()  │         │
│  └─────────────────────────────┘   └─────────────────────────────┘         │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ ProjectStats                                                         │   │
│  │ ─────────────────────────────────────────────────────────────────── │   │
│  │ プロジェクト名    → project.name                                     │   │
│  │ 基準日           → project.baseDate                                  │   │
│  │ 開始日/終了日    → project.startDate / project.endDate               │   │
│  │ タスク数         → project.statisticsByProject[0].totalTasksCount    │   │
│  │ 総工数           → project.statisticsByProject[0].totalWorkloadExcel │   │
│  │ PV               → project.statisticsByProject[0].totalPvCalculated  │   │
│  │ EV               → project.statisticsByProject[0].totalEv            │   │
│  │ SPI              → project.statisticsByProject[0].spi                │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ EvmChart                                                             │   │
│  │ ─────────────────────────────────────────────────────────────────── │   │
│  │ PV累積グラフデータ → project.pvsByProjectLong                        │   │
│  │   - baseDate      → 各データ点の日付                                 │   │
│  │   - value         → 累積PV値                                         │   │
│  │ 基準日マーカー     → project.baseDate                                │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ DiffView (now, prev が両方ある場合のみ表示)                          │   │
│  │ ─────────────────────────────────────────────────────────────────── │   │
│  │ 差分計算:                                                            │   │
│  │   service = new ProjectService()                                     │   │
│  │   taskDiffs = service.calculateTaskDiffs(now, prev)                  │   │
│  │   projectDiffs = service.calculateProjectDiffs(taskDiffs)            │   │
│  │                                                                       │   │
│  │ サマリ表示:                                                          │   │
│  │   追加件数        → projectDiff.addedCount                           │   │
│  │   変更件数        → projectDiff.modifiedCount                        │   │
│  │   削除件数        → projectDiff.removedCount                         │   │
│  │   ΔPV            → projectDiff.deltaPV                               │   │
│  │   ΔEV            → projectDiff.deltaEV                               │   │
│  │                                                                       │   │
│  │ タスク一覧:                                                          │   │
│  │   差分タイプ      → diff.diffType (added/modified/removed)           │   │
│  │   タスク名        → diff.name                                        │   │
│  │   担当者          → diff.assignee                                    │   │
│  │   進捗変化        → diff.prevProgressRate → diff.currentProgressRate │   │
│  │   ΔEV            → diff.deltaEV                                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ AssigneeStats                                                        │   │
│  │ ─────────────────────────────────────────────────────────────────── │   │
│  │ 担当者別一覧     → project.statisticsByName (配列)                   │   │
│  │   担当者名       → stat.assignee                                     │   │
│  │   タスク数       → stat.totalTasksCount                              │   │
│  │   工数           → stat.totalWorkloadExcel                           │   │
│  │   PV             → stat.totalPvCalculated                            │   │
│  │   EV             → stat.totalEv                                      │   │
│  │   SPI            → stat.spi                                          │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ TaskTable                                                            │   │
│  │ ─────────────────────────────────────────────────────────────────── │   │
│  │ タスク取得       → project.toTaskRows().filter(t => t.isLeaf)        │   │
│  │   #              → task.sharp                                        │   │
│  │   タスク名       → task.name                                         │   │
│  │   担当者         → task.assignee                                     │   │
│  │   工数           → task.workload                                     │   │
│  │   進捗率         → task.progressRate                                 │   │
│  │   PV             → task.pv                                           │   │
│  │   EV             → task.ev                                           │   │
│  │   SPI            → task.spi                                          │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ ExcludedTasks                                                        │   │
│  │ ─────────────────────────────────────────────────────────────────── │   │
│  │ 除外タスク一覧   → project.excludedTasks (配列)                      │   │
│  │   #              → task.sharp                                        │   │
│  │   タスク名       → task.name                                         │   │
│  │   担当者         → task.assignee                                     │   │
│  │   除外理由       → reason                                            │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 関数マッピング一覧表

| コンポーネント | 画面要素 | evmtools-node メソッド/プロパティ | 戻り値の型 |
|---------------|---------|----------------------------------|-----------|
| FileUploader | ファイル読込 | `ExcelBufferProjectCreator.createProject()` | `Promise<Project>` |
| ProjectStats | プロジェクト名 | `project.name` | `string` |
| ProjectStats | 基準日 | `project.baseDate` | `Date` |
| ProjectStats | 開始日 | `project.startDate` | `Date` |
| ProjectStats | 終了日 | `project.endDate` | `Date` |
| ProjectStats | 統計情報 | `project.statisticsByProject[0]` | `Statistics` |
| AssigneeStats | 担当者別統計 | `project.statisticsByName` | `AssigneeStatistics[]` |
| EvmChart | PV累積データ | `project.pvsByProjectLong` | `PVData[]` |
| EvmChart | 基準日 | `project.baseDate` | `Date` |
| DiffView | タスク差分 | `ProjectService.calculateTaskDiffs(now, prev)` | `TaskDiff[]` |
| DiffView | プロジェクト差分 | `ProjectService.calculateProjectDiffs(taskDiffs)` | `ProjectDiff[]` |
| TaskTable | タスク行 | `project.toTaskRows()` | `TaskRow[]` |
| TaskTable | 葉タスクフィルタ | `.filter(t => t.isLeaf)` | `TaskRow[]` |
| ExcludedTasks | 除外タスク | `project.excludedTasks` | `ExcludedTask[]` |

### evmtools-node 主要型リファレンス

| 型名 | 主要プロパティ | 使用箇所 |
|-----|---------------|---------|
| `Project` | `name`, `baseDate`, `startDate`, `endDate`, `statisticsByProject`, `statisticsByName`, `pvsByProjectLong`, `excludedTasks`, `toTaskRows()` | 全コンポーネント |
| `Statistics` | `totalTasksCount`, `totalWorkloadExcel`, `totalPvCalculated`, `totalEv`, `spi` | ProjectStats |
| `AssigneeStatistics` | `assignee`, `totalTasksCount`, `totalWorkloadExcel`, `totalPvCalculated`, `totalEv`, `spi` | AssigneeStats |
| `TaskRow` | `id`, `sharp`, `name`, `assignee`, `workload`, `progressRate`, `pv`, `ev`, `spi`, `isLeaf` | TaskTable |
| `TaskDiff` | `id`, `name`, `fullName`, `assignee`, `diffType`, `hasDiff`, `prevProgressRate`, `currentProgressRate`, `deltaEV` | DiffView |
| `ProjectDiff` | `addedCount`, `modifiedCount`, `removedCount`, `deltaPV`, `deltaEV` | DiffView |
| `ExcludedTask` | `task: TaskRow`, `reason: string` | ExcludedTasks |
| `PVData` | `baseDate`, `value` | EvmChart |

---

## 8. 要件トレーサビリティ

| 要件ID | 機能要件 | 対応コンポーネント | 対応テストケース |
|--------|---------|------------------|-----------------|
| FR-01 | Excelファイル選択 | FileUploader | TC-FU-01 |
| FR-02 | 2つのファイル別々アップロード | FileUploader x 2 | - |
| FR-03 | ファイルクリア | FileUploader | TC-FU-02, TC-FU-03, TC-FU-04 |
| FR-04 | ローディング状態表示 | FileUploader | TC-FU-05 |
| FR-05 | エラーメッセージ表示 | FileUploader | TC-FU-06 |
| FR-06 | プロジェクト名表示 | ProjectStats | TC-PS-01 |
| FR-07 | 日付表示 | ProjectStats | TC-PS-02 |
| FR-08 | タスク数表示 | ProjectStats | TC-PS-03 |
| FR-09 | 総工数表示 | ProjectStats | TC-PS-03 |
| FR-10 | PV表示 | ProjectStats | TC-PS-03 |
| FR-11 | EV表示 | ProjectStats | TC-PS-03 |
| FR-12 | SPI表示 | ProjectStats | TC-PS-03 |
| FR-13 | SPI色分け | ProjectStats | TC-PS-04, TC-PS-05, TC-PS-06 |
| FR-14 | 担当者別統計一覧 | AssigneeStats | TC-AS-01 |
| FR-15 | 担当者別詳細表示 | AssigneeStats | TC-AS-02, TC-AS-03 |

---

## 9. 実装状況

| コンポーネント | 状態 | ソースファイル | 仕様書 |
|---------------|------|---------------|--------|
| FileUploader | 完了 | `src/components/FileUploader.tsx` | このドキュメント |
| ProjectStats | 完了 | `src/components/ProjectStats.tsx` | このドキュメント |
| AssigneeStats | 完了 | `src/components/AssigneeStats.tsx` | このドキュメント |
| EvmChart | 完了 | `src/components/EvmChart.tsx` | `EvmChart.spec.md` |
| DiffView | 完了 | `src/components/DiffView.tsx` | `DiffView.spec.md` |
| TaskTable | 完了 | `src/components/TaskTable.tsx` | `TaskTable.spec.md` |
| ExcludedTasks | 完了 | `src/components/ExcludedTasks.tsx` | `ExcludedTasks.spec.md` |
| App | 完了 | `src/App.tsx` | - |

| 検証項目 | 状態 | 備考 |
|---------|------|------|
| ビルド確認 | 完了 | `pnpm build` 成功 |
| Lint確認 | 完了 | `pnpm lint` 成功 |

---

## 10. 変更履歴

| バージョン | 日付 | 変更内容 |
|-----------|------|---------|
| 1.0.0 | 2025-12-26 | 初版作成 |
| 1.0.1 | 2025-12-26 | 実装完了、evmtools-node型に合わせてプロパティ名修正 |
| 1.1.0 | 2025-12-26 | Phase 2-4コンポーネント追加、画面-関数マッピング図追加 |
