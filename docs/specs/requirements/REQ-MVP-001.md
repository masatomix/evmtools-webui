# 要件定義書: MVP機能（Excel読み込み・統計表示）

**要件ID**: REQ-MVP-001
**作成日**: 2025-12-26
**ステータス**: Implemented
**優先度**: High

---

## 1. 概要

ユーザーがExcelファイルをアップロードし、evmtools-nodeライブラリを使用してEVM統計情報を表示するMVP機能を実装する。

## 2. 背景・目的

- evmtools-nodeライブラリをブラウザで利用可能にする
- Excelファイルからプロジェクトのevm統計情報を可視化する
- バックエンドなしでクライアントサイド完結の処理を実現する

## 3. 機能要件

### 3.1 ファイルアップロード機能

| ID | 要件 |
|----|------|
| FR-01 | ユーザーはExcelファイル（.xlsx, .xlsm, .xls）を選択できる |
| FR-02 | 「現在」と「前回」の2つのファイルを別々にアップロードできる |
| FR-03 | アップロード済みファイルをクリア（削除）できる |
| FR-04 | ファイル読み込み中はローディング状態を表示する |
| FR-05 | 読み込みエラー時はエラーメッセージを表示する |

### 3.2 プロジェクト統計表示機能

| ID | 要件 |
|----|------|
| FR-06 | プロジェクト名を表示する |
| FR-07 | 基準日、開始日、終了日を表示する |
| FR-08 | タスク数を表示する |
| FR-09 | 総工数（人日）を表示する |
| FR-10 | PV（計画価値）を表示する |
| FR-11 | EV（出来高）を表示する |
| FR-12 | SPI（スケジュール効率指標）を表示する |
| FR-13 | SPIが1.0以上は緑、0.9以上は黄、それ未満は赤で表示する |

### 3.3 担当者別統計表示機能

| ID | 要件 |
|----|------|
| FR-14 | 担当者ごとの統計情報を一覧表示する |
| FR-15 | 各担当者のタスク数、工数、PV、EV、SPIを表示する |

## 4. 非機能要件

| ID | 要件 |
|----|------|
| NFR-01 | クライアントサイドのみで動作する（サーバー送信なし） |
| NFR-02 | モダンブラウザ（Chrome, Firefox, Edge, Safari）で動作する |
| NFR-03 | レスポンシブデザインで表示する |

## 5. 受け入れ基準

| AC-ID | 基準 |
|-------|------|
| AC-01 | Excelファイルを選択すると、プロジェクト統計が表示される |
| AC-02 | 担当者別の統計情報が一覧で表示される |
| AC-03 | ファイルのクリアボタンで読み込み状態がリセットされる |
| AC-04 | 不正なファイルを選択した場合、エラーメッセージが表示される |
| AC-05 | pnpm build が成功する |
| AC-06 | pnpm lint が成功する |

## 6. 関連ドキュメント

| ドキュメント | パス |
|-------------|------|
| 詳細仕様書（useProject） | [`useProject.spec.md`](../domain/master/useProject.spec.md) |
| 詳細仕様書（コンポーネント） | [`Components.spec.md`](../domain/master/Components.spec.md) |

## 7. インターフェース設計（案）

### 7.1 コンポーネント構成

```
App.tsx
├── FileUploader (now)
├── FileUploader (prev)
├── ProjectStats
└── AssigneeStats
```

### 7.2 useProject フック

```typescript
interface UseProjectReturn {
    now: Project | null
    prev: Project | null
    loading: boolean
    error: string | null
    loadNow: (file: File) => Promise<void>
    loadPrev: (file: File) => Promise<void>
    clearNow: () => void
    clearPrev: () => void
}
```

---

## 変更履歴

| 日付 | バージョン | 変更内容 |
|------|-----------|---------|
| 2025-12-26 | 1.0.0 | 初版作成 |
| 2025-12-26 | 1.1.0 | 実装完了、ステータスをImplementedに変更 |
