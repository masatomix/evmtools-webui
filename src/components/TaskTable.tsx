import { useMemo } from 'react'
import { Project } from 'evmtools-node/domain'

/**
 * TaskTableコンポーネントのProps
 * @see docs/specs/domain/master/TaskTable.spec.md
 */
interface TaskTableProps {
    /** 表示するプロジェクト */
    project: Project
}

/**
 * 数値を小数N桁でフォーマット
 */
function formatNumber(value: number | undefined, digits = 2): string {
    if (value === undefined || value === null) return '-'
    return value.toFixed(digits)
}

/**
 * 進捗率をパーセント表示
 */
function formatProgress(value: number | undefined): string {
    if (value === undefined || value === null) return '-'
    return `${(value * 100).toFixed(0)}%`
}

/**
 * SPIに応じたCSSクラスを返す
 */
function getSpiColorClass(spi: number | undefined): string {
    if (spi === undefined || spi === null) return 'text-gray-500'
    if (spi >= 1.0) return 'text-green-600'
    if (spi >= 0.9) return 'text-yellow-600'
    return 'text-red-600'
}

/**
 * タスク一覧を表示するコンポーネント
 *
 * @see docs/specs/domain/master/TaskTable.spec.md
 */
export function TaskTable({ project }: TaskTableProps) {
    // 葉タスクのみ取得
    const tasks = useMemo(() => {
        return project.toTaskRows().filter((t) => t.isLeaf)
    }, [project])

    if (tasks.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow p-4">
                <h2 className="text-lg font-semibold mb-4">タスク一覧</h2>
                <p className="text-sm text-gray-500">タスクがありません</p>
            </div>
        )
    }

    return (
        <div className="bg-white rounded-lg shadow p-4">
            <h2 className="text-lg font-semibold mb-4">
                タスク一覧（{tasks.length}件）
            </h2>
            <div className="overflow-x-auto max-h-96 overflow-y-auto">
                <table className="w-full text-sm">
                    <thead className="sticky top-0 bg-white">
                        <tr className="border-b">
                            <th className="py-2 px-2 text-left">#</th>
                            <th className="py-2 px-2 text-left">タスク名</th>
                            <th className="py-2 px-2 text-left">担当者</th>
                            <th className="py-2 px-2 text-right">工数</th>
                            <th className="py-2 px-2 text-right">進捗率</th>
                            <th className="py-2 px-2 text-right">PV</th>
                            <th className="py-2 px-2 text-right">EV</th>
                            <th className="py-2 px-2 text-right">SPI</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.map((task) => (
                            <tr
                                key={task.id}
                                className="border-b last:border-b-0 hover:bg-gray-50"
                            >
                                <td className="py-2 px-2 font-mono text-gray-500">
                                    {task.sharp}
                                </td>
                                <td
                                    className="py-2 px-2 truncate max-w-xs"
                                    title={task.name}
                                >
                                    {task.name}
                                </td>
                                <td className="py-2 px-2">
                                    {task.assignee || '-'}
                                </td>
                                <td className="py-2 px-2 text-right font-mono">
                                    {formatNumber(task.workload, 1)}
                                </td>
                                <td className="py-2 px-2 text-right font-mono">
                                    {formatProgress(task.progressRate)}
                                </td>
                                <td className="py-2 px-2 text-right font-mono">
                                    {formatNumber(task.pv)}
                                </td>
                                <td className="py-2 px-2 text-right font-mono">
                                    {formatNumber(task.ev)}
                                </td>
                                <td
                                    className={`py-2 px-2 text-right font-mono font-semibold ${getSpiColorClass(task.spi)}`}
                                >
                                    {formatNumber(task.spi)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
