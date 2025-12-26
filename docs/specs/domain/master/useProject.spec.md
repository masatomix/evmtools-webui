# useProject フック仕様書

**バージョン**: 1.0.0
**作成日**: 2025-12-26
**ソースファイル**: `src/hooks/useProject.ts`

---

## 1. 概要

`useProject` は、Excelファイルからプロジェクト情報を読み込み、EVM統計データを提供するReactカスタムフックである。

---

## 2. インターフェース仕様

### 2.1 戻り値の型定義

```typescript
interface UseProjectReturn {
    /** 現在のプロジェクト（読み込み後） */
    now: Project | null
    /** 前回のプロジェクト（読み込み後） */
    prev: Project | null
    /** ファイル読み込み中フラグ */
    loading: boolean
    /** エラーメッセージ */
    error: string | null
    /** 現在ファイルを読み込む */
    loadNow: (file: File) => Promise<void>
    /** 前回ファイルを読み込む */
    loadPrev: (file: File) => Promise<void>
    /** 現在ファイルをクリア */
    clearNow: () => void
    /** 前回ファイルをクリア */
    clearPrev: () => void
}
```

### 2.2 フック定義

```typescript
function useProject(): UseProjectReturn
```

---

## 3. 状態管理

### 3.1 内部状態

| 状態名 | 型 | 初期値 | 説明 |
|--------|----|----|------|
| `now` | `Project \| null` | `null` | 現在のプロジェクトオブジェクト |
| `prev` | `Project \| null` | `null` | 前回のプロジェクトオブジェクト |
| `loading` | `boolean` | `false` | ファイル読み込み中フラグ |
| `error` | `string \| null` | `null` | エラーメッセージ |

### 3.2 状態遷移

```
初期状態
  │
  ├─ loadNow() / loadPrev() 呼び出し
  │   │
  │   ├─ loading: true, error: null
  │   │
  │   ├─ 成功 → loading: false, now/prev: Project
  │   │
  │   └─ 失敗 → loading: false, error: "エラーメッセージ"
  │
  └─ clearNow() / clearPrev() 呼び出し
      │
      └─ now/prev: null, error: null
```

---

## 4. メソッド仕様

### 4.1 loadNow(file: File)

| 項目 | 内容 |
|------|------|
| **目的** | ユーザーが選択したExcelファイルを読み込み、現在のProjectを生成 |
| **引数** | `file: File` - ユーザーが選択したExcelファイル |
| **戻り値** | `Promise<void>` |

#### 事前条件

| ID | 条件 | 違反時の動作 |
|----|------|-------------|
| PRE-LN-01 | fileがExcel形式（.xlsx, .xlsm, .xls） | error状態に設定 |

#### 事後条件

| ID | 条件 |
|----|------|
| POST-LN-01 | 成功時: `now` に Projectオブジェクトが設定される |
| POST-LN-02 | 成功時: `loading` が false になる |
| POST-LN-03 | 失敗時: `error` にエラーメッセージが設定される |

#### 処理フロー

```
1. loading を true に設定
2. error を null にクリア
3. FileReader で ArrayBuffer として読み込む
4. ExcelBufferProjectCreator でProjectを生成
5. now にProjectを設定
6. loading を false に設定
7. エラー発生時は error を設定
```

### 4.2 loadPrev(file: File)

| 項目 | 内容 |
|------|------|
| **目的** | 前回のExcelファイルを読み込み、前回のProjectを生成 |
| **引数** | `file: File` - ユーザーが選択したExcelファイル |
| **戻り値** | `Promise<void>` |

`loadNow` と同様の処理で、`prev` に設定する。

### 4.3 clearNow()

| 項目 | 内容 |
|------|------|
| **目的** | 現在のプロジェクトをクリア |
| **引数** | なし |
| **戻り値** | `void` |

#### 事後条件

| ID | 条件 |
|----|------|
| POST-CN-01 | `now` が null になる |
| POST-CN-02 | `error` が null になる（now関連のエラーをクリア） |

### 4.4 clearPrev()

| 項目 | 内容 |
|------|------|
| **目的** | 前回のプロジェクトをクリア |
| **引数** | なし |
| **戻り値** | `void` |

`clearNow` と同様の処理で、`prev` をクリアする。

---

## 5. 依存ライブラリ

| ライブラリ | 使用クラス/関数 | 用途 |
|-----------|----------------|------|
| `evmtools-node/infrastructure` | `ExcelBufferProjectCreator` | Excel ArrayBuffer → Project変換 |
| `evmtools-node/domain` | `Project` | プロジェクトデータモデル |

※ `ExcelBufferProjectCreator` のコンストラクタは `(buffer: ArrayBuffer, projectName: string)` の2引数を取る

---

## 6. エラーハンドリング

### 6.1 エラー種別

| エラー種別 | 発生条件 | エラーメッセージ例 |
|-----------|---------|------------------|
| ファイル読み込みエラー | FileReaderでの読み込み失敗 | "ファイルの読み込みに失敗しました" |
| パースエラー | Excel解析失敗 | "Excelファイルの解析に失敗しました" |
| フォーマットエラー | 必須シート/列の欠落 | "必要なデータが見つかりません" |

### 6.2 エラー表示の責務

- フックは `error` 状態を提供するのみ
- UIへのエラー表示はコンポーネント側の責務

---

## 7. テストケース

### 7.1 正常系

| TC-ID | テスト内容 | 期待結果 |
|-------|-----------|---------|
| TC-01 | 有効なExcelファイルでloadNow呼び出し | nowにProjectが設定される |
| TC-02 | 有効なExcelファイルでloadPrev呼び出し | prevにProjectが設定される |
| TC-03 | loadNow後にclearNow呼び出し | nowがnullになる |
| TC-04 | loadPrev後にclearPrev呼び出し | prevがnullになる |
| TC-05 | 読み込み中はloadingがtrue | loadingフラグが正しく変化する |

### 7.2 異常系

| TC-ID | テスト内容 | 期待結果 |
|-------|-----------|---------|
| TC-06 | 無効なファイル形式を渡す | errorにメッセージが設定される |
| TC-07 | 破損したExcelファイル | errorにメッセージが設定される |
| TC-08 | 必須データが欠落したファイル | errorにメッセージが設定される |

### 7.3 状態遷移

| TC-ID | テスト内容 | 期待結果 |
|-------|-----------|---------|
| TC-09 | 連続してloadNowを呼び出す | 最後の読み込み結果が反映される |
| TC-10 | エラー後にclearNowを呼び出す | errorがnullになる |

---

## 8. 使用例

```typescript
import { useProject } from '@/hooks/useProject'

function App() {
    const {
        now,
        prev,
        loading,
        error,
        loadNow,
        loadPrev,
        clearNow,
        clearPrev
    } = useProject()

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            await loadNow(file)
        }
    }

    if (loading) return <div>読み込み中...</div>
    if (error) return <div>エラー: {error}</div>

    return (
        <div>
            <input type="file" onChange={handleFileChange} accept=".xlsx,.xlsm,.xls" />
            {now && <ProjectStats project={now} />}
        </div>
    )
}
```

---

## 9. 要件トレーサビリティ

| 要件ID | 機能要件 | 対応テストケース |
|--------|---------|-----------------|
| FR-01 | Excelファイル選択 | TC-01, TC-02 |
| FR-02 | 2つのファイルを別々にアップロード | TC-01, TC-02 |
| FR-03 | ファイルクリア | TC-03, TC-04 |
| FR-04 | ローディング状態表示 | TC-05 |
| FR-05 | エラーメッセージ表示 | TC-06, TC-07, TC-08 |

---

## 10. 実装状況

| 項目 | 状態 | 備考 |
|------|------|------|
| 実装 | 完了 | `src/hooks/useProject.ts` |
| ビルド確認 | 完了 | `pnpm build` 成功 |
| Lint確認 | 完了 | `pnpm lint` 成功 |

---

## 11. 変更履歴

| バージョン | 日付 | 変更内容 |
|-----------|------|---------|
| 1.0.0 | 2025-12-26 | 初版作成 |
| 1.0.1 | 2025-12-26 | 実装完了、インポートパス明記 |
