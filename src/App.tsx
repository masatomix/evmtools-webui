import { useProject } from './hooks/useProject'
import { FileUploader } from './components/FileUploader'
import { ProjectStats } from './components/ProjectStats'
import { AssigneeStats } from './components/AssigneeStats'
import { EvmChart } from './components/EvmChart'
import { DiffView } from './components/DiffView'
import { TaskTable } from './components/TaskTable'
import { ExcludedTasks } from './components/ExcludedTasks'

/**
 * EVMツール WebUIアプリケーション
 *
 * @see docs/specs/requirements/REQ-MVP-001.md
 */
function App() {
    const {
        now,
        prev,
        loading,
        error,
        loadNow,
        loadPrev,
        clearNow,
        clearPrev,
    } = useProject()

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            <header className="bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg">
                <div className="max-w-7xl mx-auto py-4 px-4">
                    <h1 className="text-2xl font-bold text-white">
                        EVM統計ビューア
                    </h1>
                    <p className="text-blue-200 text-sm mt-1">
                        Earned Value Management 可視化ツール
                    </p>
                </div>
            </header>

            <main className="max-w-7xl mx-auto py-6 px-4 space-y-6 flex-1">
                {/* ファイルアップロードセクション */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FileUploader
                        label="現在のExcelファイル"
                        onFileSelect={loadNow}
                        onClear={clearNow}
                        hasFile={now !== null}
                        loading={loading}
                        error={error}
                    />
                    <FileUploader
                        label="前回のExcelファイル"
                        onFileSelect={loadPrev}
                        onClear={clearPrev}
                        hasFile={prev !== null}
                        loading={loading}
                    />
                </section>

                {/* 統計表示セクション */}
                {now && (
                    <section className="space-y-6">
                        <ProjectStats project={now} />
                        <EvmChart project={now} />
                        {prev && <DiffView now={now} prev={prev} />}
                        <AssigneeStats project={now} />
                        <TaskTable project={now} />
                        <ExcludedTasks project={now} />
                    </section>
                )}

                {/* 前回データがある場合の表示（将来の差分表示用） */}
                {prev && !now && (
                    <section className="space-y-6">
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <p className="text-sm text-yellow-700">
                                前回のファイルが読み込まれています。現在のファイルを選択すると差分を確認できます。
                            </p>
                        </div>
                        <ProjectStats project={prev} />
                        <EvmChart project={prev} />
                        <AssigneeStats project={prev} />
                    </section>
                )}

                {/* 初期状態のガイド */}
                {!now && !prev && !loading && (
                    <div className="bg-white rounded-lg shadow p-8 text-center">
                        <div className="text-6xl mb-4">📊</div>
                        <h2 className="text-xl font-semibold text-gray-700 mb-2">
                            EVMデータを可視化
                        </h2>
                        <p className="text-gray-500 mb-4">
                            Excelファイルを選択してください。
                            <br />
                            プロジェクトのPV/EV統計情報がグラフと表で表示されます。
                        </p>
                        <div className="text-sm text-gray-400">
                            対応形式: .xlsx, .xlsm, .xls
                        </div>
                    </div>
                )}

                {/* ローディング表示 */}
                {loading && (
                    <div className="bg-white rounded-lg shadow p-8 text-center">
                        <div className="animate-spin text-4xl mb-4">⏳</div>
                        <p className="text-gray-500">ファイルを読み込み中...</p>
                    </div>
                )}
            </main>

            <footer className="bg-gray-800 text-gray-400 py-4 mt-auto">
                <div className="max-w-7xl mx-auto px-4 text-center text-sm">
                    <p>EVM統計ビューア - Powered by evmtools-node</p>
                </div>
            </footer>
        </div>
    )
}

export default App
