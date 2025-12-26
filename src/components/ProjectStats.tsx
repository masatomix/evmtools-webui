import { Project } from 'evmtools-node/domain'

/**
 * ProjectStatsコンポーネントのProps
 * @see docs/specs/domain/master/Components.spec.md
 */
interface ProjectStatsProps {
    /** 表示するプロジェクト */
    project: Project
}

/**
 * 日付をYYYY/MM/DD形式にフォーマット
 */
function formatDate(date: Date | undefined): string {
    if (!date) return '-'
    const y = date.getFullYear()
    const m = String(date.getMonth() + 1).padStart(2, '0')
    const d = String(date.getDate()).padStart(2, '0')
    return `${y}/${m}/${d}`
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
 * プロジェクト全体の統計情報を表示するコンポーネント
 *
 * @see docs/specs/domain/master/Components.spec.md
 */
export function ProjectStats({ project }: ProjectStatsProps) {
    const stats = project.statisticsByProject[0]

    return (
        <div className="bg-white rounded-lg shadow p-4">
            <h2 className="text-lg font-semibold mb-4">プロジェクト統計</h2>

            <div className="mb-4 space-y-1 text-sm">
                <p>
                    <span className="text-gray-500">プロジェクト名:</span>{' '}
                    <span className="font-medium">{project.name}</span>
                </p>
                <p>
                    <span className="text-gray-500">基準日:</span>{' '}
                    <span className="font-medium">
                        {formatDate(project.baseDate)}
                    </span>
                </p>
                <p>
                    <span className="text-gray-500">期間:</span>{' '}
                    <span className="font-medium">
                        {formatDate(project.startDate)} 〜{' '}
                        {formatDate(project.endDate)}
                    </span>
                </p>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b">
                            <th className="py-2 px-2 text-left">タスク数</th>
                            <th className="py-2 px-2 text-right">工数(人日)</th>
                            <th className="py-2 px-2 text-right">PV</th>
                            <th className="py-2 px-2 text-right">EV</th>
                            <th className="py-2 px-2 text-right">SPI</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="py-2 px-2 font-mono">
                                {stats?.totalTasksCount ?? '-'}
                            </td>
                            <td className="py-2 px-2 text-right font-mono">
                                {formatNumber(stats?.totalWorkloadExcel)}
                            </td>
                            <td className="py-2 px-2 text-right font-mono">
                                {formatNumber(stats?.totalPvCalculated)}
                            </td>
                            <td className="py-2 px-2 text-right font-mono">
                                {formatNumber(stats?.totalEv)}
                            </td>
                            <td
                                className={`py-2 px-2 text-right font-mono font-semibold ${getSpiColorClass(stats?.spi)}`}
                            >
                                {formatNumber(stats?.spi)}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}
