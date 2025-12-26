# EvmChart コンポーネント仕様書

**バージョン**: 1.0.0
**作成日**: 2025-12-26
**ソースファイル**: `src/components/EvmChart.tsx`

---

## 1. 概要

`EvmChart` は、プロジェクトのPV（計画価値）累積推移を折れ線グラフで表示するReactコンポーネントである。

---

## 2. インターフェース仕様

### 2.1 Props定義

```typescript
interface EvmChartProps {
    /** 表示するプロジェクト */
    project: Project
}
```

### 2.2 依存ライブラリ

| ライブラリ | コンポーネント | 用途 |
|-----------|---------------|------|
| `recharts` | `LineChart` | 折れ線グラフコンテナ |
| `recharts` | `Line` | 折れ線 |
| `recharts` | `XAxis` | X軸（日付） |
| `recharts` | `YAxis` | Y軸（値） |
| `recharts` | `Tooltip` | ホバー時ツールチップ |
| `recharts` | `Legend` | 凡例 |
| `recharts` | `ReferenceLine` | 基準日マーカー |
| `recharts` | `ResponsiveContainer` | レスポンシブ対応 |
| `evmtools-node/domain` | `Project` | プロジェクトデータ |

---

## 3. データ仕様

### 3.1 データソース

`project.pvsByProjectLong` を使用。

```typescript
type LongData = {
    assignee: string   // "project" 固定
    baseDate: string   // "2025-01-15" 形式
    value?: number     // PV累積値
}
```

### 3.2 グラフ用データ変換

```typescript
interface ChartData {
    date: string       // 表示用日付（MM/DD形式）
    fullDate: string   // 元の日付（YYYY-MM-DD）
    pv: number         // PV累積値
}
```

### 3.3 変換ロジック

```typescript
const chartData: ChartData[] = project.pvsByProjectLong.map(d => ({
    date: formatDate(d.baseDate),      // "01/15" 形式
    fullDate: d.baseDate,              // "2025-01-15"
    pv: d.value ?? 0
}))
```

---

## 4. UI仕様

### 4.1 レイアウト

```
┌─────────────────────────────────────────────────────┐
│ PV累積グラフ                                         │
├─────────────────────────────────────────────────────┤
│     ▲                                               │
│  値 │              ╱────────                        │
│     │         ╱───╱      基準日                     │
│     │    ╱───╱           │                          │
│     │───╱                ▼                          │
│     └────────────────────┼──────────────────► 日付  │
│                          │                          │
│     ● PV                                            │
└─────────────────────────────────────────────────────┘
```

### 4.2 スタイル仕様

| 要素 | 仕様 |
|------|------|
| グラフ高さ | 300px |
| PV線色 | `#3b82f6`（blue-500） |
| PV線幅 | 2px |
| 基準日マーカー | `#ef4444`（red-500）、破線 |
| 背景 | 白（カードコンテナ） |

### 4.3 ツールチップ

| 項目 | 表示内容 |
|------|---------|
| 日付 | YYYY/MM/DD形式 |
| PV | 小数2桁 |

---

## 5. 処理仕様

### 5.1 基準日マーカー

```typescript
// 基準日を "MM/DD" 形式に変換して ReferenceLine の x に設定
const baseDateStr = formatDate(project.baseDate)
```

### 5.2 データがない場合

- `pvsByProjectLong` が空の場合、「データがありません」メッセージを表示

---

## 6. テストケース

### 6.1 正常系

| TC-ID | テスト内容 | 期待結果 |
|-------|-----------|---------|
| TC-01 | 有効なプロジェクトを渡す | PV折れ線グラフが表示される |
| TC-02 | グラフにホバー | ツールチップが表示される |
| TC-03 | 基準日が期間内 | 基準日に縦線マーカーが表示される |

### 6.2 異常系

| TC-ID | テスト内容 | 期待結果 |
|-------|-----------|---------|
| TC-04 | pvsByProjectLongが空 | 「データがありません」表示 |

### 6.3 レスポンシブ

| TC-ID | テスト内容 | 期待結果 |
|-------|-----------|---------|
| TC-05 | ウィンドウリサイズ | グラフがコンテナ幅に追従 |

---

## 7. 使用例

```typescript
import { EvmChart } from '@/components/EvmChart'

function App() {
    const { now } = useProject()

    return (
        <div>
            {now && <EvmChart project={now} />}
        </div>
    )
}
```

---

## 8. 要件トレーサビリティ

| 要件ID | 機能要件 | 対応テストケース |
|--------|---------|-----------------|
| FR-01 | PV累積推移を折れ線グラフで表示 | TC-01 |
| FR-03 | X軸に日付、Y軸に値を表示 | TC-01 |
| FR-04 | 基準日に縦線マーカーを表示 | TC-03 |
| FR-05 | ホバーでツールチップ表示 | TC-02 |
| FR-06 | PVを青系で表示 | TC-01 |
| FR-07 | レスポンシブ対応 | TC-05 |

---

## 9. 変更履歴

| バージョン | 日付 | 変更内容 |
|-----------|------|---------|
| 1.0.0 | 2025-12-26 | 初版作成 |
