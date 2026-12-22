
import { useCallback, useEffect, useState } from "react"
import { createGroup } from "../services/api"

export function useCreateGroup(participants: string[]) {
	const [data, setData] = useState<CreateGroupResponse | null>(null)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)

	const resetData = useCallback(() => setData(null), [])

	useEffect(() => {
		if (participants.length < 2) { return }

		const controller = new AbortController();

		async function execute() {
			setLoading(true)
			setError(null)
			setData(null)

			try {
				const result = await createGroup(
					participants,
					controller.signal
				)

				if (!controller.signal.aborted) {
					setData(result)
				}
			} catch (error) {
				if (!controller.signal.aborted) {
					setError(
						error instanceof Error ? error.message : "Unknown error"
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
			controller.abort();
		}
	}, [participants])

	return {
		data,
		resetData,
		loading,
		error
	};
}
