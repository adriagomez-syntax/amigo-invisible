import { useCallback, useEffect, useState } from "react";

import { deleteDraw as deleteDrawRequest } from "../services/api";

export function useDeleteGroup(groupId: string) {
	const [deleted, setDeleted] = useState(false)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)

	const resetDelete = useCallback(() => setDeleted(false), [])

	useEffect(() => {
		if (!groupId.trim()) { return }

		const controller = new AbortController()

		async function execute() {
			setLoading(true)
			setDeleted(false)
			setError(null)

			try {
				await deleteDrawRequest(groupId.trim(), controller.signal)

				if (!controller.signal.aborted) {
					setDeleted(true)
				}
			} catch (error) {
				if (!controller.signal.aborted) {
					setError(
						error instanceof Error ? error.message : "UNKNOWN_ERROR"
					)
				}
			} finally {
				if (!controller.signal.aborted) {
					setLoading(false)
				}
			}
		}

		execute()

		return () => {
			controller.abort()
		};
	}, [groupId])

	return {
		deleted,
		resetDelete,
		loading,
		error
	}
}