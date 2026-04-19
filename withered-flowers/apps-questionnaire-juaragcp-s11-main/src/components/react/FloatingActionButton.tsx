import { type PropsWithChildren, useState } from "react";

const FloatingActionButton = ({ children }: PropsWithChildren) => {
	const [isTooltipVisible, setIsTooltipVisible] = useState(false);

	const toggleTooltip = () => {
		setIsTooltipVisible(!isTooltipVisible);
	};

	return (
		<footer className="fixed bottom-4 right-4">
			<button
				type="button"
				className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg hover:bg-blue-600 text-white transition-colors duration-300"
				onClick={toggleTooltip}
				aria-label="Show creator information"
			>
				{children}
			</button>
			<div
				className={`absolute bottom-full right-0 mb-2 w-50 p-2 bg-white rounded-lg shadow-lg transition-opacity duration-300 pointer-events-none border-2 border-blue-400 ${
					isTooltipVisible ? "opacity-100" : "opacity-0"
				}`}
			>
				<p className="text-sm text-gray-700 text-center">
					&copy;&nbsp;
					<span className="font-semibold">withered-flowers</span>
					&nbsp;-&nbsp;2025
				</p>
			</div>
		</footer>
	);
};

export default FloatingActionButton;
