import { SECRET_CODE } from "@/constants";
import { isReady, isSecretCodeEnteredAndRight } from "@/stores";
import { useStore } from "@nanostores/react";
import { useEffect, useState } from "react";

const ConsentForm = () => {
	const $isReady = useStore(isReady);
	const $isSecretCodeEnteredAndRight = useStore(isSecretCodeEnteredAndRight);

	const [domLoaded, setDomLoaded] = useState(false);

	const [value, setValue] = useState("");

	const handleChange = () => {
		isReady.set(!$isReady);
	};

	const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setValue(e.target.value);
	};

	useEffect(() => {
		setDomLoaded(true);

		isReady.set(false);
		isSecretCodeEnteredAndRight.set(false);
	}, []);

	useEffect(() => {
		if (value.toLowerCase() === SECRET_CODE.toLowerCase()) {
			isSecretCodeEnteredAndRight.set(true);
		}
	}, [value]);

	return (
		<>
			{domLoaded && (
				<div className="w-full flex flex-col items-center justify-center gap-3 mt-4">
					<div className="flex items-center group">
						<input
							type="checkbox"
							id="disclaimer"
							className="w-5 h-5 rounded border-2 transition-all duration-300 cursor-pointer   checked:scale-110 checked:rotate-3 hover:scale-105 active:scale-95"
							onChange={handleChange}
							checked={$isReady}
						/>
						<label
							htmlFor="disclaimer"
							className="pl-2 text-lg cursor-pointer select-none transition-colors duration-200"
						>
							I'm ready to start the quiz
						</label>
					</div>

					<div
						id="secret-code"
						className={`flex flex-col items-center gap-2 w-full max-w-md transition-all duration-500 ease-in-out ${
							$isReady
								? "opacity-100 translate-y-0"
								: "opacity-0 translate-y-4 pointer-events-none"
						}`}
					>
						<label
							htmlFor="secret-code-input"
							className="text-lg font-medium transition-colors duration-200 text-center"
						>
							I have{" "}
							<b className="font-semibold underline">
								read and understand discord pinned message
							</b>{" "}
							information about quiz by entering the secret code:
						</label>
						<input
							id="secret-code-input"
							type="text"
							onChange={handleTextChange}
							value={value}
							placeholder="Secret Code pl0x"
							className="w-full px-4 py-2 rounded-lg border-2  
								 focus:ring-2 transition-all duration-300 text-center"
						/>
					</div>

					<div>
						<a
							href="/before-you-start"
							className={`inline-block px-4 py-2 rounded-lg font-medium text-lg transition-all duration-300 ${
								$isSecretCodeEnteredAndRight
									? "bg-[#34A853] hover:bg-[#2E994A] text-white shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0 opacity-100 translate-y-0"
									: "bg-gray-300 cursor-not-allowed text-gray-500 opacity-0 translate-y-4 pointer-events-none"
							}`}
						>
							Start Quiz
						</a>
					</div>
				</div>
			)}
		</>
	);
};

export default ConsentForm;
