import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    ReferenceLine,
    ResponsiveContainer,
} from 'recharts'
import { Project } from 'evmtools-node/domain'

/**
 * EvmChartコンポーネントのProps
 * @see docs/specs/domain/master/EvmChart.spec.md
 */
interface EvmChartProps {
    /** 表示するプロジェクト */
    project: Project
}

/**
 * グラフ用データ型
 */
interface ChartData {
    date: string
    fullDate: string
    pv: number
}

/**
 * 日付をMM/DD形式にフォーマット
 */
function formatDateShort(dateStr: string): string {
    const date = new Date(dateStr)
    const m = String(date.getMonth() + 1).padStart(2, '0')
    const d = String(date.getDate()).padStart(2, '0')
    return `${m}/${d}`
}

/**
 * 日付をYYYY/MM/DD形式にフォーマット
 */
function formatDateFull(dateStr: string): string {
    const date = new Date(dateStr)
    const y = date.getFullYear()
    const m = String(date.getMonth() + 1).padStart(2, '0')
    const d = String(date.getDate()).padStart(2, '0')
    return `${y}/${m}/${d}`
}

/**
 * カスタムツールチップ
 */
function CustomTooltip({
    active,
    payload,
}: {
    active?: boolean
    payload?: Array<{ payload: ChartData; value: number; name: string }>
}) {
    if (!active || !payload || payload.length === 0) return null

    const data = payload[0].payload

    return (
        <div className="bg-white border border-gray-200 rounded shadow p-2 text-sm">
            <p className="font-medium">{formatDateFull(data.fullDate)}</p>
            {payload.map((entry, index) => (
                <p key={index} style={{ color: '#3b82f6' }}>
                    {entry.name}: {entry.value.toFixed(2)}
                </p>
            ))}
        </div>
    )
}

/**
 * PV累積グラフを表示するコンポーネント
 *
 * @see docs/specs/domain/master/EvmChart.spec.md
 */
export function EvmChart({ project }: EvmChartProps) {
    const pvData = project.pvsByProjectLong

    if (!pvData || pvData.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow p-4">
                <h2 className="text-lg font-semibold mb-4">PV累積グラフ</h2>
                <p className="text-sm text-gray-500">データがありません</p>
            </div>
        )
    }

    // グラフ用データに変換
    const chartData: ChartData[] = pvData.map((d) => ({
        date: formatDateShort(d.baseDate),
        fullDate: d.baseDate,
        pv: d.value ?? 0,
    }))

    // 基準日のMM/DD形式
    const baseDateStr = project.baseDate
        ? formatDateShort(project.baseDate.toISOString().split('T')[0])
        : null

    return (
        <div className="bg-white rounded-lg shadow p-4">
            <h2 className="text-lg font-semibold mb-4">PV累積グラフ</h2>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart
                    data={chartData}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                    <XAxis
                        dataKey="date"
                        tick={{ fontSize: 12 }}
                        interval="preserveStartEnd"
                    />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    {baseDateStr && (
                        <ReferenceLine
                            x={baseDateStr}
                            stroke="#ef4444"
                            strokeDasharray="3 3"
                            label={{
                                value: '基準日',
                                position: 'top',
                                fill: '#ef4444',
                                fontSize: 12,
                            }}
                        />
                    )}
                    <Line
                        type="monotone"
                        dataKey="pv"
                        name="PV"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        dot={false}
                        activeDot={{ r: 4 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}
