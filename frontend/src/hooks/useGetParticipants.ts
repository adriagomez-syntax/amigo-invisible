import { useEffect, useState } from "react";
import { getParticipants } from "../services/api";

export function useGetParticipants(groupId: string) {
	const [data, setData] = useState<ParticipantChecked[] | null>(null)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		if (!groupId.trim()) { return }

		const controller = new AbortController()

		async function execute() {
			setLoading(true)
			setError(null)
			setData(null)

			try {
				const result = await getParticipants(
					groupId.trim(),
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
			controller.abort()
		}
	}, [groupId])

	return {
		data,
		loading,
		error,
	}
}