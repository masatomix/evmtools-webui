# evmtools-webui 実装計画

## 概要

evmtools-node を使った EVM可視化 Web アプリを新規作成する。

- **技術スタック**: React + TypeScript + Vite + pnpm + Tailwind CSS + Recharts
- **方式**: ブラウザ完結（バックエンドなし、ファイルはローカル処理）
- **方針**: シンプル構成（Claude Code向け最適化）

---

## ディレクトリ構成

```
evmtools-webui/
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── App.css
│   ├── components/
│   │   ├── FileUploader.tsx      # ファイル選択UI
│   │   ├── ProjectStats.tsx      # プロジェクト統計表示
│   │   ├── AssigneeStats.tsx     # 担当者別統計表示
│   │   ├── TaskTable.tsx         # タスク一覧
│   │   ├── ExcludedTasks.tsx     # 除外タスク表示
│   │   ├── EvmChart.tsx          # PV/EVグラフ
│   │   └── DiffView.tsx          # 差分表示
│   ├── hooks/
│   │   └── useProject.ts         # Excel読み込み・統計・差分を1つに
│   └── types/
│       └── index.ts
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── tsconfig.json
```

---

## Phase 1: MVP（Excelアップロード → 基本表示）

- [x] T1-1: Vite + React + TypeScript プロジェクト作成
- [x] T1-2: Tailwind CSS セットアップ
- [x] T1-3: vite-plugin-node-polyfills 設定
- [x] T1-4: evmtools-node インストール
- [x] T1-5: useProject フック（Excel → Project）
- [x] T1-6: FileUploader コンポーネント
- [x] T1-7: ProjectStats コンポーネント
- [x] T1-8: AssigneeStats コンポーネント

---

## Phase 2: グラフ表示

- [x] T2-1: Recharts インストール
- [x] T2-2: EvmChart コンポーネント（PV/EV累積グラフ）

---

## Phase 3: 差分表示（now vs prev）

- [x] T3-1: useProject に差分機能追加
- [x] T3-2: DiffView コンポーネント

---

## Phase 4: タスク一覧 + 除外タスク

- [x] T4-1: TaskTable コンポーネント
- [x] T4-2: ExcludedTasks コンポーネント

---

## Phase 5: 仕上げ

- [x] T5-1: UI調整
- [x] T5-2: README作成
- [ ] T5-3: GitHub Pages デプロイ設定（未実施 - ユーザー指示により保留）

---

## 技術詳細

### vite.config.ts（シンプル版）

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { nodePolyfills } from 'vite-plugin-node-polyfills'

export default defineConfig({
  base: '/evmtools-webui/',
  plugins: [
    react(),
    nodePolyfills({
      include: ['buffer', 'stream', 'process'],
    }),
  ],
})
```

### useProject フック

```typescript
import { useState, useCallback } from 'react'
import { Project, ProjectService } from 'evmtools-node/domain'
import { ExcelBufferProjectCreator } from 'evmtools-node/infrastructure'

export const useProject = () => {
  const [now, setNow] = useState<Project | null>(null)
  const [prev, setPrev] = useState<Project | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadNow = useCallback(async (file: File) => {
    setLoading(true)
    setError(null)
    try {
      const buffer = await file.arrayBuffer()
      const name = file.name.replace(/\.[^/.]+$/, '')
      const creator = new ExcelBufferProjectCreator(buffer, name)
      setNow(await creator.createProject())
    } catch (err) {
      setError(err instanceof Error ? err.message : '読み込み失敗')
    } finally {
      setLoading(false)
    }
  }, [])

  const loadPrev = useCallback(async (file: File) => {
    // 同様の処理...
  }, [])

  const diff = now && prev
    ? new ProjectService().calculateTaskDiffs(now, prev)
    : null

  return { now, prev, diff, loading, error, loadNow, loadPrev }
}
```

---

## 作成コマンド

```bash
cd ~/git
pnpm create vite evmtools-webui --template react-ts
cd evmtools-webui
pnpm add evmtools-node recharts
pnpm add -D tailwindcss postcss autoprefixer vite-plugin-node-polyfills
npx tailwindcss init -p
```

---

## 参照すべきファイル（evmtools-node）

| ファイル | 用途 |
|---------|------|
| `src/infrastructure/ExcelBufferProjectCreator.ts` | ArrayBuffer → Project |
| `src/domain/Project.ts` | statisticsByProject, excludedTasks, pvsByName |
| `src/domain/ProjectService.ts` | calculateTaskDiffs |
