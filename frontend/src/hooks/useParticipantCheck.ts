import { useEffect, useState } from "react";
import { getAssignment } from "../services/api";

export default function useParticipantCheck(participantId: string) {
	const [result, setResult] = useState<string | null>(null)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		const id = participantId.trim()
		if (!id) { return }

		const controller = new AbortController()

		async function check() {
			setResult(null)
			setLoading(true)
			setError(null)

			try {
				const assignment = await getAssignment(id, controller.signal)
				setResult(assignment)
			} catch(err: unknown) {
				if (controller.signal.aborted) { return }

				setError(err instanceof Error
					? err.message
					: "Unexpected error."
				)
			} finally {
				setLoading(false)
			} 
		}

		check()

		return () => controller.abort()
	}, [participantId])

	return { result, loading, error }
}