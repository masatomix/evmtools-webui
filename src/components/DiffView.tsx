import { useMemo } from 'react'
import { Project, ProjectService } from 'evmtools-node/domain'
import type { TaskDiff, DiffType } from 'evmtools-node/domain'

/**
 * DiffViewコンポーネントのProps
 * @see docs/specs/domain/master/DiffView.spec.md
 */
interface DiffViewProps {
    /** 現在のプロジェクト */
    now: Project
    /** 前回のプロジェクト */
    prev: Project
}

/**
 * 差分タイプに応じたスタイルを返す
 */
function getDiffTypeStyle(diffType: DiffType): {
    label: string
    bgColor: string
    textColor: string
} {
    switch (diffType) {
        case 'added':
            return {
                label: '+',
                bgColor: 'bg-green-100',
                textColor: 'text-green-600',
            }
        case 'modified':
            return {
                label: 'M',
                bgColor: 'bg-yellow-100',
                textColor: 'text-yellow-600',
            }
        case 'removed':
            return {
                label: '-',
                bgColor: 'bg-red-100',
                textColor: 'text-red-600',
            }
        default:
            return {
                label: '=',
                bgColor: 'bg-gray-100',
                textColor: 'text-gray-600',
            }
    }
}

/**
 * 数値を符号付きでフォーマット
 */
function formatDelta(value: number | undefined): string {
    if (value === undefined || value === null) return '-'
    const sign = value >= 0 ? '+' : ''
    return `${sign}${value.toFixed(2)}`
}

/**
 * 進捗率をフォーマット
 */
function formatProgress(value: number | undefined): string {
    if (value === undefined || value === null) return '-'
    return `${(value * 100).toFixed(0)}%`
}

/**
 * 差分情報を表示するコンポーネント
 *
 * @see docs/specs/domain/master/DiffView.spec.md
 */
export function DiffView({ now, prev }: DiffViewProps) {
    // 差分計算
    const { projectDiff, changedTasks } = useMemo(() => {
        const service = new ProjectService()
        const taskDiffs = service.calculateTaskDiffs(now, prev)
        const projectDiffs = service.calculateProjectDiffs(taskDiffs)
        const projectDiff = projectDiffs[0]
        const changedTasks = taskDiffs.filter((d) => d.hasDiff)

        return { projectDiff, changedTasks }
    }, [now, prev])

    // 差分がない場合
    if (!projectDiff || changedTasks.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow p-4">
                <h2 className="text-lg font-semibold mb-4">差分サマリ</h2>
                <p className="text-sm text-gray-500">差分はありません</p>
            </div>
        )
    }

    return (
        <div className="bg-white rounded-lg shadow p-4 space-y-4">
            {/* サマリセクション */}
            <div>
                <h2 className="text-lg font-semibold mb-3">差分サマリ</h2>
                <div className="flex flex-wrap gap-4 text-sm">
                    <span className="text-green-600 font-medium">
                        追加: {projectDiff.addedCount}件
                    </span>
                    <span className="text-yellow-600 font-medium">
                        変更: {projectDiff.modifiedCount}件
                    </span>
                    <span className="text-red-600 font-medium">
                        削除: {projectDiff.removedCount}件
                    </span>
                    <span className="text-gray-600">
                        ΔPV: {formatDelta(projectDiff.deltaPV)}
                    </span>
                    <span className="text-gray-600">
                        ΔEV: {formatDelta(projectDiff.deltaEV)}
                    </span>
                </div>
            </div>

            {/* タスク一覧セクション */}
            <div>
                <h3 className="text-md font-semibold mb-2">変更タスク一覧</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b">
                                <th className="py-2 px-2 text-left w-10">種別</th>
                                <th className="py-2 px-2 text-left">タスク名</th>
                                <th className="py-2 px-2 text-left">担当者</th>
                                <th className="py-2 px-2 text-right">進捗変化</th>
                                <th className="py-2 px-2 text-right">ΔEV</th>
                            </tr>
                        </thead>
                        <tbody>
                            {changedTasks.map((diff: TaskDiff) => {
                                const style = getDiffTypeStyle(diff.diffType)
                                return (
                                    <tr
                                        key={diff.id}
                                        className="border-b last:border-b-0"
                                    >
                                        <td className="py-2 px-2">
                                            <span
                                                className={`inline-flex items-center justify-center w-6 h-6 rounded text-xs font-bold ${style.bgColor} ${style.textColor}`}
                                            >
                                                {style.label}
                                            </span>
                                        </td>
                                        <td
                                            className="py-2 px-2 truncate max-w-xs"
                                            title={diff.fullName}
                                        >
                                            {diff.name}
                                        </td>
                                        <td className="py-2 px-2">
                                            {diff.assignee || '-'}
                                        </td>
                                        <td className="py-2 px-2 text-right font-mono">
                                            {formatProgress(diff.prevProgressRate)} →{' '}
                                            {formatProgress(diff.currentProgressRate)}
                                        </td>
                                        <td
                                            className={`py-2 px-2 text-right font-mono ${
                                                (diff.deltaEV ?? 0) > 0
                                                    ? 'text-green-600'
                                                    : (diff.deltaEV ?? 0) < 0
                                                      ? 'text-red-600'
                                                      : ''
                                            }`}
                                        >
                                            {formatDelta(diff.deltaEV)}
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
