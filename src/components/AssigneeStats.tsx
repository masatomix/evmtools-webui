import { Project } from 'evmtools-node/domain'

/**
 * AssigneeStatsコンポーネントのProps
 * @see docs/specs/domain/master/Components.spec.md
 */
interface AssigneeStatsProps {
    /** 表示するプロジェクト */
    project: Project
}

/**
 * 数値を小数2桁でフォーマット
 */
function formatNumber(value: number | undefined): string {
    if (value === undefined || value === null) return '-'
    return value.toFixed(2)
}

/**
 * SPIに応じたCSSクラスを返す
 * - SPI >= 1.0: 緑（順調）
 * - SPI >= 0.9: 黄（注意）
 * - SPI < 0.9: 赤（遅延）
 */
function getSpiColorClass(spi: number | undefined): string {
    if (spi === undefined || spi === null) return 'text-gray-500'
    if (spi >= 1.0) return 'text-green-600'
    if (spi >= 0.9) return 'text-yellow-600'
    return 'text-red-600'
}

/**
 * 担当者別の統計情報を一覧表示するコンポーネント
 *
 * @see docs/specs/domain/master/Components.spec.md
 */
export function AssigneeStats({ project }: AssigneeStatsProps) {
    const assigneeStats = project.statisticsByName

    if (!assigneeStats || assigneeStats.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow p-4">
                <h2 className="text-lg font-semibold mb-4">担当者別統計</h2>
                <p className="text-sm text-gray-500">担当者データがありません</p>
            </div>
        )
    }

    return (
        <div className="bg-white rounded-lg shadow p-4">
            <h2 className="text-lg font-semibold mb-4">担当者別統計</h2>

            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b">
                            <th className="py-2 px-2 text-left">担当者名</th>
                            <th className="py-2 px-2 text-right">タスク数</th>
                            <th className="py-2 px-2 text-right">工数(人日)</th>
                            <th className="py-2 px-2 text-right">PV</th>
                            <th className="py-2 px-2 text-right">EV</th>
                            <th className="py-2 px-2 text-right">SPI</th>
                        </tr>
                    </thead>
                    <tbody>
                        {assigneeStats.map((stat, index) => (
                            <tr key={stat.assignee ?? index} className="border-b last:border-b-0">
                                <td className="py-2 px-2">
                                    {stat.assignee || '(未設定)'}
                                </td>
                                <td className="py-2 px-2 text-right font-mono">
                                    {stat.totalTasksCount ?? '-'}
                                </td>
                                <td className="py-2 px-2 text-right font-mono">
                                    {formatNumber(stat.totalWorkloadExcel)}
                                </td>
                                <td className="py-2 px-2 text-right font-mono">
                                    {formatNumber(stat.totalPvCalculated)}
                                </td>
                                <td className="py-2 px-2 text-right font-mono">
                                    {formatNumber(stat.totalEv)}
                                </td>
                                <td
                                    className={`py-2 px-2 text-right font-mono font-semibold ${getSpiColorClass(stat.spi)}`}
                                >
                                    {formatNumber(stat.spi)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
