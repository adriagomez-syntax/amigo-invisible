import { FaLeaf, FaSnowflake, FaStar } from "react-icons/fa";

function Sprig({ className = "" }: { className?: string }) {
	return (
		<div className={`flex items-center gap-1 ${className}`}>
			<FaLeaf className="text-accent-2 text-4xl -rotate-45" />
			<FaLeaf className="text-accent-2 text-3xl rotate-12" />
			<FaLeaf className="text-accent-2 text-4xl rotate-45" />
			<span className="absolute w-3 h-3 rounded-full bg-secondary" />
			<span className="absolute w-2 h-2 rounded-full bg-secondary translate-x-5 translate-y-4" />
		</div>
	)
}

export default function ChristmasDecor() {
	return (
		<div
			aria-hidden="true"
			className="absolute inset-0 pointer-events-none overflow-hidden"
		>
			<div className="christmas-decoration christmas-decoration-top-left">
				<Sprig />
			</div>
			<div className="christmas-decoration christmas-decoration-bottom-right">
				<Sprig />
			</div>
			<FaStar className="christmas-decoration top-[18%] right-[12%] text-accent-1 text-xl" />
			<FaSnowflake className="christmas-decoration top-[65%] left-[12%] text-accent-1 text-lg" />
			<FaStar className="christmas-decoration bottom-[15%] left-[25%] text-accent-1 text-xs" />
			<FaSnowflake className="christmas-decoration top-[12%] left-[35%] text-accent-2 text-xs" />
		</div>
	)
}