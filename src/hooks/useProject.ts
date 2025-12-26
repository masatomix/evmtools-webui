import { useState, useCallback } from 'react'
import { ExcelBufferProjectCreator } from 'evmtools-node/infrastructure'
import { Project } from 'evmtools-node/domain'

/**
 * useProject フックの戻り値の型
 * @see docs/specs/domain/master/useProject.spec.md
 */
export interface UseProjectReturn {
    /** 現在のプロジェクト（読み込み後） */
    now: Project | null
    /** 前回のプロジェクト（読み込み後） */
    prev: Project | null
    /** ファイル読み込み中フラグ */
    loading: boolean
    /** エラーメッセージ */
    error: string | null
    /** 現在ファイルを読み込む */
    loadNow: (file: File) => Promise<void>
    /** 前回ファイルを読み込む */
    loadPrev: (file: File) => Promise<void>
    /** 現在ファイルをクリア */
    clearNow: () => void
    /** 前回ファイルをクリア */
    clearPrev: () => void
}

/**
 * Excelファイルからプロジェクト情報を読み込み、EVM統計データを提供するフック
 *
 * @returns UseProjectReturn
 * @see docs/specs/domain/master/useProject.spec.md
 */
export function useProject(): UseProjectReturn {
    const [now, setNow] = useState<Project | null>(null)
    const [prev, setPrev] = useState<Project | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    /**
     * Fileを読み込んでProjectを生成する共通処理
     */
    const loadFile = useCallback(
        async (
            file: File,
            setter: React.Dispatch<React.SetStateAction<Project | null>>
        ): Promise<void> => {
            setLoading(true)
            setError(null)

            try {
                // FileをArrayBufferとして読み込む
                const arrayBuffer = await file.arrayBuffer()

                // ExcelBufferProjectCreatorでProjectを生成
                // ファイル名からプロジェクト名を抽出（拡張子を除去）
                const projectName = file.name.replace(/\.(xlsx?|xlsm)$/i, '')
                const creator = new ExcelBufferProjectCreator(
                    arrayBuffer,
                    projectName
                )
                const project = await creator.createProject()

                setter(project)
            } catch (e) {
                const message =
                    e instanceof Error
                        ? e.message
                        : 'Excelファイルの解析に失敗しました'
                setError(message)
            } finally {
                setLoading(false)
            }
        },
        []
    )

    const loadNow = useCallback(
        async (file: File): Promise<void> => {
            await loadFile(file, setNow)
        },
        [loadFile]
    )

    const loadPrev = useCallback(
        async (file: File): Promise<void> => {
            await loadFile(file, setPrev)
        },
        [loadFile]
    )

    const clearNow = useCallback((): void => {
        setNow(null)
        setError(null)
    }, [])

    const clearPrev = useCallback((): void => {
        setPrev(null)
        setError(null)
    }, [])

    return {
        now,
        prev,
        loading,
        error,
        loadNow,
        loadPrev,
        clearNow,
        clearPrev,
    }
}
