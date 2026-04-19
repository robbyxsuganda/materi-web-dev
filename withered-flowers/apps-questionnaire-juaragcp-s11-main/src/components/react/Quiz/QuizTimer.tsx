import { persistTimer } from "@/stores";
import { useStore } from "@nanostores/react";

const QuizTimer = () => {
	const $persistTimer = useStore(persistTimer);

	return (
		<div
			className={`fixed top-0 left-0 right-0 py-2 bg-white shadow-md z-10 ${
				Number.parseInt($persistTimer) <= 60 ? "bg-red-50" : ""
			}`}
		>
			<div
				className={`text-xl font-semibold text-center ${
					Number.parseInt($persistTimer) <= 60
						? "text-red-500 animate-pulse"
						: ""
				}`}
			>
				Time remaining: {Math.floor(Number.parseInt($persistTimer) / 60)}:
				{(Number.parseInt($persistTimer) % 60).toString().padStart(2, "0")}
			</div>
		</div>
	);
};

export default QuizTimer;
