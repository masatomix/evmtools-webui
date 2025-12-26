# 開発ワークフロー

**作成日**: 2025-12-26
**バージョン**: 1.0.0

---

## 1. 概要

本プロジェクトでは、**Git Flow** ブランチ戦略を採用しています。

---

## 2. ブランチ構成（Git Flow）

### 2.1 ブランチ図

```
                         ┌─────────────────────────────────────────┐
                         │              main                       │
                         │   (本番リリース用・タグ付け)             │
                         └──────────────┬────────────────────────┬─┘
                                        │                        │
         ┌──────────────────────────────┼────────────────────────┼──┐
         │                              ▼                        ▼  │
         │  ┌─────────────────────────────────────────────────────┐ │
         │  │                    develop                          │ │
         │  │              (開発統合ブランチ)                      │ │
         │  └───┬─────────────────┬─────────────────┬─────────────┘ │
         │      │                 │                 │               │
         │      ▼                 ▼                 ▼               │
         │  ┌────────┐       ┌────────┐       ┌────────┐           │
         │  │feature/│       │feature/│       │release/│           │
         │  │  xxx   │       │  yyy   │       │ 0.0.x  │           │
         │  └────────┘       └────────┘       └────────┘           │
         │                                                         │
         └─────────────────────────────────────────────────────────┘
```

### 2.2 ブランチの役割

| ブランチ | 命名規則 | 目的 | ライフサイクル |
|---------|---------|------|---------------|
| `main` | - | 本番リリース用。常に安定版 | 永続 |
| `develop` | - | 開発統合。次リリースの準備 | 永続 |
| `feature/*` | `feature/{機能名}` | 新機能開発 | 一時的（PR後削除） |
| `release/*` | `release/{バージョン}` | リリース準備 | 一時的（マージ後削除） |
| `hotfix/*` | `hotfix/{修正名}` | 緊急バグ修正 | 一時的（マージ後削除） |

---

## 3. Feature開発フロー

### 3.1 Git操作

```bash
# 1. developから feature ブランチを作成
git checkout develop
git pull origin develop
git checkout -b feature/機能名

# 2. 開発作業
#    - コンポーネント実装
#    - 動作確認

# 3. コミット
git add .
git commit -m "feat: 機能の説明"

# 4. リモートにプッシュ
git push -u origin feature/機能名

# 5. Pull Request作成（GitHub）
gh pr create --base develop --title "feat: 機能の説明"

# 6. レビュー・マージ後、ローカルブランチ削除
git checkout develop
git pull origin develop
git branch -d feature/機能名
```

### 3.2 禁止事項

- `main`ブランチへの直接コミット
- `main`ブランチからのfeatureブランチ作成
- developを経由しないマージ

---

## 4. コミットメッセージ規約

### 4.1 フォーマット

```
<type>: <subject>

[body]

[footer]
```

### 4.2 Type一覧

| Type | 説明 | 例 |
|------|------|-----|
| `feat` | 新機能 | `feat: ファイルアップロード機能を追加` |
| `fix` | バグ修正 | `fix: グラフ表示の不具合を修正` |
| `docs` | ドキュメント | `docs: README更新` |
| `refactor` | リファクタリング | `refactor: useProjectフックを整理` |
| `style` | スタイル変更 | `style: Tailwindクラスを整理` |
| `chore` | その他 | `chore: 依存関係更新` |

---

## 5. リリースフロー

```bash
# 1. developからreleaseブランチを作成
git checkout develop
git pull origin develop
git checkout -b release/1.0.0

# 2. バージョン更新
# package.json のversion を更新

# 3. コミット
git add .
git commit -m "1.0.0"

# 4. mainにマージ
git checkout main
git merge --no-ff release/1.0.0

# 5. タグ作成
git tag 1.0.0

# 6. developにもマージ
git checkout develop
git merge --no-ff 1.0.0 -m "Merge tag '1.0.0' into develop"

# 7. プッシュ
git push origin main develop --tags

# 8. releaseブランチ削除
git branch -d release/1.0.0
```

---

## 6. チェックリスト

### 6.1 Feature開発時

- [ ] `develop`から`feature/*`ブランチを作成
- [ ] 実装
- [ ] lint / build 確認
- [ ] PRを作成
- [ ] レビュー・マージ

### 6.2 リリース時

- [ ] `develop`から`release/*`ブランチを作成
- [ ] バージョン番号更新
- [ ] `main`にマージ
- [ ] タグ作成
- [ ] `develop`にタグをマージ
- [ ] GitHub Pagesデプロイ（必要に応じて）

---

## 変更履歴

| 日付 | 変更内容 |
|------|---------|
| 2025-12-26 | 初版作成（evmtools-node から派生） |
