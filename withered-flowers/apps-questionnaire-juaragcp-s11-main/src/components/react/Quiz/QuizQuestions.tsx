import type { IQuestionChoice, IQuestions } from "@/models";
import { progress } from "@/stores";
import { useStore } from "@nanostores/react";
import { useQuizQuestion } from "../hooks/use-quiz-question";

type QuizQuestion = IQuestions[0];
type QuizQuestionChoice = IQuestionChoice[];

type Props = {
	questions: QuizQuestion[];
	onFinishClick: () => void;
	isButtonDisabled: boolean;
};

const QuizQuestions = ({
	questions,
	onFinishClick,
	isButtonDisabled,
}: Props) => {
	const $progress = useStore(progress);

	const {
		currentQuestion,
		fadeState,
		imageLoading,
		imageError,
		$answers,
		handleRadioSelect,
		handleCheckboxSelect,
		goToNextQuestion,
		goToPreviousQuestion,
		handleImageLoad,
		handleImageError,
		renderQuestionText,
		renderChoiceContent,
	} = useQuizQuestion(questions);

	if (!currentQuestion) {
		return <div>Loading...</div>;
	}

	return (
		<div className="w-full space-y-6 no-copy">
			{/* Question */}
			<div
				className={`space-y-4 transition-opacity duration-300 ${
					fadeState === "fade-in" ? "opacity-100" : "opacity-0"
				}`}
			>
				<h2 className="text-xl font-medium">
					{renderQuestionText(currentQuestion.question)}
				</h2>

				{/* Media (if any) */}
				{currentQuestion.media && (
					<div className="relative min-h-[200px] bg-gray-100 rounded-lg">
						{imageLoading && (
							<div className="absolute inset-0 flex items-center justify-center">
								<div className="w-8 h-8 border-4 border-blue-400 border-t-transparent rounded-full animate-spin" />
							</div>
						)}
						{imageError && (
							<div className="absolute inset-0 flex items-center justify-center text-red-500">
								Failed to load image
							</div>
						)}
						<img
							src={currentQuestion.media}
							draggable="false"
							alt="Question media"
							className={`max-w-full rounded-lg shadow-md mx-auto transition-opacity duration-300 ${
								imageLoading || imageError ? "opacity-0" : "opacity-100"
							}`}
							onLoad={handleImageLoad}
							onError={handleImageError}
							onDragStart={(e) => e.preventDefault()}
						/>
					</div>
				)}

				{/* Answer choices */}
				<div className="space-y-2">
					{currentQuestion.type === "multiple_choice"
						? // Radio buttons for multiple choice
							(currentQuestion.choices as QuizQuestionChoice).map((choice) => (
								<label
									key={choice.value}
									className="flex items-start space-x-3 p-3 rounded-lg border border-gray-200 cursor-pointer transition-colors"
								>
									<input
										type="radio"
										name={`question-${currentQuestion.id}`}
										value={choice.value}
										checked={
											($answers[currentQuestion.id] as IQuestionChoice[])?.[0]
												?.value === choice.value
										}
										onChange={() => handleRadioSelect(choice)}
										className="w-4 h-4 mt-1"
									/>
									<div className="flex-1">{renderChoiceContent(choice)}</div>
								</label>
							))
						: // Checkboxes for multiple answers
							(currentQuestion.choices as QuizQuestionChoice).map((choice) => (
								<label
									key={choice.value}
									className="flex items-start space-x-3 p-3 rounded-lg border border-gray-200 cursor-pointer transition-colors"
								>
									<input
										type="checkbox"
										name={`question-${currentQuestion.id}`}
										value={choice.value}
										checked={(
											($answers[currentQuestion.id] as IQuestionChoice[]) || []
										).some((answer) => answer.value === choice.value)}
										onChange={() => handleCheckboxSelect(choice)}
										className="w-4 h-4 mt-1"
									/>
									<div className="flex-1">{renderChoiceContent(choice)}</div>
								</label>
							))}
				</div>
			</div>

			{/* Navigation buttons */}
			<div className="flex justify-between pt-4">
				<button
					type="button"
					onClick={goToPreviousQuestion}
					disabled={$progress === 0}
					className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
				>
					Previous
				</button>
				{$progress === questions.length - 1 ? (
					<button
						type="button"
						onClick={onFinishClick}
						className="px-4 py-2 rounded-lg transition-colors bg-gray-200 hover:bg-gray-300 disabled:text-gray-400 disabled:bg-gray-300"
						disabled={isButtonDisabled}
					>
						Finish
					</button>
				) : (
					<button
						type="button"
						onClick={goToNextQuestion}
						className="px-4 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors bg-gray-200 hover:bg-gray-300"
					>
						Next
					</button>
				)}
			</div>
		</div>
	);
};

export default QuizQuestions;
