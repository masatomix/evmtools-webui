# 要件定義書: タスク一覧・除外タスク表示機能

**要件ID**: REQ-TASK-001
**作成日**: 2025-12-26
**ステータス**: Implemented
**優先度**: Medium

---

## 1. 概要

プロジェクトのタスク一覧と、PV/EV計算から除外されたタスクを表示する機能を実装する。

## 2. 背景・目的

- タスクの詳細情報を確認できるようにする
- 除外タスクの理由を把握し、データ品質の改善に役立てる

## 3. 機能要件

### 3.1 タスク一覧表示（TaskTable）

| ID | 要件 |
|----|------|
| FR-01 | タスク一覧をテーブル形式で表示する |
| FR-02 | タスク名、担当者、工数、進捗率、PV、EV、SPIを表示する |
| FR-03 | 葉タスク（isLeaf=true）のみ表示する |
| FR-04 | SPIに応じて色分け表示する |

### 3.2 除外タスク表示（ExcludedTasks）

| ID | 要件 |
|----|------|
| FR-05 | 計算から除外されたタスクを一覧表示する |
| FR-06 | 除外理由を表示する |
| FR-07 | 除外タスク数をサマリ表示する |

## 4. 非機能要件

| ID | 要件 |
|----|------|
| NFR-01 | 大量タスク（100件以上）でもスムーズに表示する |

## 5. 受け入れ基準

| AC-ID | 基準 |
|-------|------|
| AC-01 | タスク一覧が表示される |
| AC-02 | 除外タスクと理由が表示される |
| AC-03 | pnpm build が成功する |
| AC-04 | pnpm lint が成功する |

## 6. 技術仕様

### 6.1 タスク一覧データソース

```typescript
// 葉タスクのみ取得
const tasks = project.toTaskRows().filter(t => t.isLeaf)
```

### 6.2 除外タスクデータソース

```typescript
// project.excludedTasks を使用
type ExcludedTask = {
    task: TaskRow
    reason: string
}
const excluded = project.excludedTasks
```

## 7. 関連ドキュメント

| ドキュメント | パス |
|-------------|------|
| TaskTable仕様書 | [`TaskTable.spec.md`](../domain/master/TaskTable.spec.md) |
| ExcludedTasks仕様書 | [`ExcludedTasks.spec.md`](../domain/master/ExcludedTasks.spec.md) |

---

## 変更履歴

| 日付 | バージョン | 変更内容 |
|------|-----------|---------|
| 2025-12-26 | 1.0.0 | 初版作成 |
