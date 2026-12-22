import { FaSnowflake } from "react-icons/fa"

export default function Snowfall() {
	
	const snowflakes = [
		{ left: "5%", delay: "0s", duration: "14s", size: "10px" },
		{ left: "14%", delay: "3s", duration: "18s", size: "7px" },
		{ left: "25%", delay: "7s", duration: "16s", size: "12px" },
		{ left: "37%", delay: "1s", duration: "20s", size: "8px" },
		{ left: "49%", delay: "5s", duration: "15s", size: "9px" },
		{ left: "61%", delay: "9s", duration: "19s", size: "7px" },
		{ left: "73%", delay: "2s", duration: "17s", size: "11px" },
		{ left: "84%", delay: "6s", duration: "21s", size: "8px" },
		{ left: "94%", delay: "4s", duration: "16s", size: "10px" },
	]
	
	return (
		<div
			className="snowfall"
			aria-hidden="true"
		>
			{snowflakes.map((flake, index) => (
				<FaSnowflake
					key={ index }
					className="snowflake"
					style={{
						left: flake.left,
						animationDelay: flake.delay,
						animationDuration: flake.duration,
						fontSize: flake.size,
					}}
				/>
			))}
		</div>
	)
}