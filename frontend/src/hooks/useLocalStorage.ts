import { useEffect, useState } from "react"

export default function useLocalStorage<T>(key:string, initialValue: T | (() => T)) {
	const [value, setValue] = useState<T>(() => {
		const saved = localStorage.getItem(key)
		if (saved !== null)
		{
			return 	JSON.parse(saved) as T
		} 

		return typeof initialValue === "function"
			? (initialValue as () => T)()
			: initialValue
	})

	useEffect(() => {
		localStorage.setItem(key, JSON.stringify(value))
	}, [key, value])

	return [ value, setValue ] as const
}