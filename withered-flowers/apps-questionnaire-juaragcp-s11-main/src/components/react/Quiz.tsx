import { actions, isActionError } from "astro:actions";
import { navigate } from "astro:transitions/client";
import type { IQuestions } from "@/models";
import {
	persistAnswers,
	persistScore,
	persistTimer,
	persistUserId,
} from "@/stores";
import { useStore } from "@nanostores/react";
import { useEffect, useState } from "react";
import QuizProgress from "./Quiz/QuizProgress";
import QuizQuestions from "./Quiz/QuizQuestions";
import QuizTimer from "./Quiz/QuizTimer";
import { usePreventCopy } from "./hooks/use-prevent-copy";

type Props = {
	questions: IQuestions;
};

const Quiz = (props: Props) => {
	const $persistTimer = useStore(persistTimer);
	const $userId = useStore(persistUserId);
	const $answers = useStore(persistAnswers);

	const [questions, setQuestions] = useState<IQuestions>([]);
	const [showConfirmModal, setShowConfirmModal] = useState(false);
	const [modalFadeState, setModalFadeState] = useState<
		"fade-in" | "fade-out" | "hidden"
	>("hidden");

	const [isButtonDisabled, setIsButtonDisabled] = useState(false);

	// Event Copy Prevent
	usePreventCopy();

	// Load questions on mount
	useEffect(() => {
		setQuestions(props.questions);
	}, [props.questions]);

	// Timer countdown and auto-submit
	useEffect(() => {
		const interval = setInterval(() => {
			const currentTime = Number.parseInt($persistTimer);
			if (currentTime > 0) {
				persistTimer.set((currentTime - 1).toString());
			} else {
				// Auto submit when timer reaches 0
				handleAutoSubmit();
			}
		}, 1000);

		return () => clearInterval(interval);
	}, [$persistTimer]);

	// Add new function for auto-submit
	const handleAutoSubmit = async () => {
		const userId = $userId;

		const { data, error } = await actions.actionQuizSubmission({
			id: userId,
			answers: $answers,
		});

		if (isActionError(error)) {
			console.error(error);
			return;
		}

		if (!error && data.success) {
			persistScore.set(data.data?.score.toString() || "0");
			navigate("/quiz-submit");
		}
	};

	// Modify the modal handlers to include animations
	const handleFinishClick = () => {
		setShowConfirmModal(true);
		// Small delay to ensure the modal is rendered before starting the fade-in
		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				setModalFadeState("fade-in");
			});
		});
	};

	const handleConfirmSubmit = () => {
		setModalFadeState("fade-out");
		setTimeout(async () => {
			setShowConfirmModal(false);
			setModalFadeState("hidden");

			const userId = $userId;

			try {
				setIsButtonDisabled(true);

				const { data, error } = await actions.actionQuizSubmission({
					id: userId,
					answers: $answers,
				});

				if (isActionError(error)) {
					console.error(error);
					return;
				}

				if (!error && data.success) {
					persistScore.set(data.data?.score.toString() || "0");
					navigate("/quiz-submit");
				}
			} catch (err) {
				console.error(err);
			} finally {
				setIsButtonDisabled(false);
			}
		}, 300);
	};

	const handleCancelSubmit = () => {
		setModalFadeState("fade-out");
		setTimeout(() => {
			setShowConfirmModal(false);
			setModalFadeState("hidden");
		}, 300);
	};

	return (
		<>
			{/* Fixed Timer */}
			<QuizTimer />

			<div className="w-full space-y-6 no-copy pt-12">
				{/* Progress */}
				<QuizProgress questions={questions} />

				{/* Questions Component */}
				<QuizQuestions
					questions={questions}
					onFinishClick={handleFinishClick}
					isButtonDisabled={isButtonDisabled}
				/>
			</div>

			{/* Confirmation Modal */}
			{showConfirmModal && (
				<div
					className={`fixed inset-0 transition-all duration-300 opacity-0 ${
						modalFadeState === "fade-in"
							? "opacity-100"
							: modalFadeState === "fade-out"
								? "opacity-0"
								: ""
					}`}
				>
					<div
						className="fixed inset-0 bg-black/50 transition-opacity duration-300"
						aria-hidden="true"
					/>
					<div className="fixed inset-0 flex items-center justify-center z-50">
						<div
							className={`bg-white rounded-lg p-6 max-w-md w-full mx-4 transition-all duration-300 translate-y-4 ${
								modalFadeState === "fade-in"
									? "opacity-100 translate-y-0"
									: modalFadeState === "fade-out"
										? "opacity-0 translate-y-4"
										: ""
							}`}
						>
							<h2 className="text-xl font-bold mb-4">Confirm Submission</h2>
							<p className="mb-2">Are you sure you want to submit your quiz?</p>
							<p className="mb-2">
								Please check all your answers carefully before proceeding.
							</p>
							<p className="mb-2 text-red-500 font-semibold">
								You will not be able to change your answers after submitting.
							</p>
							<p className="mb-2 font-semibold">
								By submitting this Quiz, I certify that the work presented is my
								own and that I have not engaged in any form of dishonesty.
							</p>
							<p className="mb-2 font-semibold">
								I understand that any form of cheating, including but not
								limited to plagiarism, collusion, or unauthorized assistance,
								will result in immediate disqualification and potential further
								disciplinary action and/or permanent banning from future
								#JuaraGCP events
							</p>
							<div className="flex justify-end gap-4">
								<button
									type="button"
									onClick={handleCancelSubmit}
									className="px-4 py-2 rounded-lg font-medium bg-gray-300 hover:bg-gray-400 transition-all duration-300"
								>
									Cancel
								</button>
								<button
									type="button"
									onClick={handleConfirmSubmit}
									disabled={isButtonDisabled}
									className="px-4 py-2 rounded-lg font-medium bg-green-500 hover:bg-green-600 text-white transition-all duration-300 disabled:text-gray-400 disabled:bg-gray-300"
								>
									Yes, Submit
								</button>
							</div>
						</div>
					</div>
				</div>
			)}
		</>
	);
};

export default Quiz;
