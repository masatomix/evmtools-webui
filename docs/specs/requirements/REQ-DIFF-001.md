# 要件定義書: 差分表示機能（now vs prev）

**要件ID**: REQ-DIFF-001
**作成日**: 2025-12-26
**ステータス**: Implemented
**優先度**: Medium

---

## 1. 概要

現在（now）と前回（prev）の2つのExcelファイルを比較し、タスクの差分情報を表示する機能を実装する。

## 2. 背景・目的

- 前回からの変更点を可視化し、進捗管理を支援する
- 追加・変更・削除されたタスクを一目で把握できるようにする
- PV/EVの変化量を確認できるようにする

## 3. 機能要件

### 3.1 差分計算機能（useProject拡張）

| ID | 要件 |
|----|------|
| FR-01 | nowとprevの両方が読み込まれた時、自動的に差分を計算する |
| FR-02 | タスクレベルの差分（TaskDiff）を計算する |
| FR-03 | プロジェクトレベルの差分（ProjectDiff）を計算する |

### 3.2 差分サマリ表示

| ID | 要件 |
|----|------|
| FR-04 | 追加タスク数を表示する |
| FR-05 | 変更タスク数を表示する |
| FR-06 | 削除タスク数を表示する |
| FR-07 | PVの変化量（deltaPV）を表示する |
| FR-08 | EVの変化量（deltaEV）を表示する |

### 3.3 差分詳細表示

| ID | 要件 |
|----|------|
| FR-09 | 変更があったタスクを一覧表示する |
| FR-10 | 各タスクの差分タイプ（追加/変更/削除）を色分け表示する |
| FR-11 | 進捗率の変化を表示する |

## 4. 非機能要件

| ID | 要件 |
|----|------|
| NFR-01 | 差分計算は1秒以内に完了する |
| NFR-02 | ProjectServiceを使用して差分を計算する |

## 5. 受け入れ基準

| AC-ID | 基準 |
|-------|------|
| AC-01 | 2つのファイルを読み込むと差分サマリが表示される |
| AC-02 | 追加タスクは緑、変更は黄、削除は赤で表示される |
| AC-03 | pnpm build が成功する |
| AC-04 | pnpm lint が成功する |

## 6. 技術仕様

### 6.1 差分計算API

```typescript
import { ProjectService } from 'evmtools-node/domain'

const service = new ProjectService()
const taskDiffs = service.calculateTaskDiffs(now, prev)
const projectDiffs = service.calculateProjectDiffs(taskDiffs)
```

### 6.2 主要な型

```typescript
type DiffType = 'modified' | 'added' | 'removed' | 'none'

type TaskDiff = {
    id: number
    name: string
    fullName: string
    assignee?: string
    diffType: DiffType
    deltaPV?: number
    deltaEV?: number
    deltaProgressRate?: number
    hasDiff: boolean
    // ...
}

type ProjectDiff = {
    modifiedCount: number
    addedCount: number
    removedCount: number
    deltaPV?: number
    deltaEV?: number
}
```

## 7. 関連ドキュメント

| ドキュメント | パス |
|-------------|------|
| 詳細仕様書（DiffView） | [`DiffView.spec.md`](../domain/master/DiffView.spec.md) |
| useProject仕様書 | [`useProject.spec.md`](../domain/master/useProject.spec.md) |

---

## 変更履歴

| 日付 | バージョン | 変更内容 |
|------|-----------|---------|
| 2025-12-26 | 1.0.0 | 初版作成 |
