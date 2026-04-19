import {
	persistAnswers,
	persistScore,
	persistTimer,
	persistUserId,
} from "@/stores";
import { useStore } from "@nanostores/react";
import { useEffect, useState } from "react";

const QuizSubmit = () => {
	const $score = useStore(persistScore);
	const $userId = useStore(persistUserId);
	const [scoreState, setScoreState] = useState("");
	const [userIdState, setUserIdState] = useState("");
	const [isLoading, setIsLoading] = useState(true);

	// biome-ignore lint/correctness/useExhaustiveDependencies: Only want to set logic on mount
	useEffect(() => {
		const timer = setTimeout(() => {
			setScoreState($score);
			setUserIdState($userId);

			setIsLoading(false);

			persistScore.set("");
			persistTimer.set("");
			persistUserId.set("");
			persistAnswers.set([]);
		}, 1000);

		return () => clearTimeout(timer);
	}, []);

	if (isLoading) {
		return <div>Loading...</div>;
	}

	return (
		<>
			<div className="text-center space-y-4">
				<h1 className="text-3xl font-bold">
					<b className="text-lg">Teaser</b> Quiz Completed!
				</h1>
				<p className="text-xl">
					Thank you for participating in the JuaraGCP S11{" "}
					<b className="text-sm">Teaser</b> Quiz
				</p>
			</div>

			<div className="flex flex-col items-center justify-center gap-2">
				<p className="text-lg">Your score:</p>
				<div className="text-6xl font-bold">
					<span className="the-score">{scoreState}</span> / 100
				</div>
			</div>

			<div className="text-center space-y-4 max-w-md">
				<p className="text-lg">
					We'll review your submission and contact you via email regarding your
					eligibility for swag (if any).
				</p>
				<p className="text-lg">
					If someday you have complaints, please refer to this complaint ID:{" "}
					<span className="font-semibold text-lg">{userIdState}</span>
				</p>
				<p>You may now close this window.</p>
			</div>

			<a
				href="/"
				className="mt-4 px-6 py-2 bg-[#34A853] hover:bg-[#2E994A] text-white rounded-lg transition-colors duration-300"
			>
				Back to Home
			</a>
		</>
	);
};

export default QuizSubmit;
