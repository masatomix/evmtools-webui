import { Project } from 'evmtools-node/domain'

/**
 * ExcludedTasksコンポーネントのProps
 * @see docs/specs/domain/master/ExcludedTasks.spec.md
 */
interface ExcludedTasksProps {
    /** 表示するプロジェクト */
    project: Project
}

/**
 * 除外タスクを表示するコンポーネント
 *
 * @see docs/specs/domain/master/ExcludedTasks.spec.md
 */
export function ExcludedTasks({ project }: ExcludedTasksProps) {
    const excluded = project.excludedTasks

    if (!excluded || excluded.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow p-4">
                <h2 className="text-lg font-semibold mb-4">除外タスク</h2>
                <p className="text-sm text-gray-500">除外タスクはありません</p>
            </div>
        )
    }

    return (
        <div className="bg-white rounded-lg shadow p-4">
            <h2 className="text-lg font-semibold mb-4 text-yellow-700">
                除外タスク（{excluded.length}件）
            </h2>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b bg-yellow-50">
                            <th className="py-2 px-2 text-left">#</th>
                            <th className="py-2 px-2 text-left">タスク名</th>
                            <th className="py-2 px-2 text-left">担当者</th>
                            <th className="py-2 px-2 text-left">除外理由</th>
                        </tr>
                    </thead>
                    <tbody>
                        {excluded.map(({ task, reason }) => (
                            <tr
                                key={task.id}
                                className="border-b last:border-b-0"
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
                                <td className="py-2 px-2 text-gray-600 text-xs">
                                    {reason}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
