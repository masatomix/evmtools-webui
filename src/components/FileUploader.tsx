import { useRef } from 'react'

/**
 * FileUploaderコンポーネントのProps
 * @see docs/specs/domain/master/Components.spec.md
 */
interface FileUploaderProps {
    /** ラベル表示テキスト（例: "現在", "前回"） */
    label: string
    /** ファイル選択時のコールバック */
    onFileSelect: (file: File) => void
    /** クリアボタン押下時のコールバック */
    onClear: () => void
    /** ファイルが読み込み済みかどうか */
    hasFile: boolean
    /** 読み込み中フラグ */
    loading?: boolean
    /** エラーメッセージ */
    error?: string | null
}

/**
 * Excelファイルの選択・クリアUIコンポーネント
 *
 * @see docs/specs/domain/master/Components.spec.md
 */
export function FileUploader({
    label,
    onFileSelect,
    onClear,
    hasFile,
    loading = false,
    error = null,
}: FileUploaderProps) {
    const inputRef = useRef<HTMLInputElement>(null)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            onFileSelect(file)
        }
    }

    const handleClear = () => {
        if (inputRef.current) {
            inputRef.current.value = ''
        }
        onClear()
    }

    return (
        <div className="bg-white rounded-lg shadow p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
                {label}
            </label>
            <div className="flex items-center gap-2">
                <input
                    ref={inputRef}
                    type="file"
                    accept=".xlsx,.xlsm,.xls"
                    onChange={handleChange}
                    disabled={loading}
                    className="block w-full text-sm text-gray-500
                        file:mr-4 file:py-2 file:px-4
                        file:rounded file:border-0
                        file:text-sm file:font-semibold
                        file:bg-blue-50 file:text-blue-700
                        hover:file:bg-blue-100
                        disabled:opacity-50 disabled:cursor-not-allowed"
                />
                {hasFile && !loading && (
                    <button
                        onClick={handleClear}
                        className="px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded hover:bg-gray-200"
                    >
                        クリア
                    </button>
                )}
                {loading && (
                    <div className="text-sm text-gray-500">読み込み中...</div>
                )}
            </div>
            {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
        </div>
    )
}
