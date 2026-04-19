import type { IQuestionChoice, IQuestions } from "@/models";
import { persistAnswers, progress } from "@/stores";
import { useStore } from "@nanostores/react";
import { useEffect, useState } from "react";

type QuizQuestion = IQuestions[0];

export const useQuizQuestion = (questions: QuizQuestion[]) => {
	const $progress = useStore(progress);
	const $answers = useStore(persistAnswers);

	const [currentQuestion, setCurrentQuestion] = useState<QuizQuestion | null>(
		null,
	);
	const [fadeState, setFadeState] = useState("fade-in");
	const [imageLoading, setImageLoading] = useState(true);
	const [imageError, setImageError] = useState(false);

	// Load current question based on progress
	useEffect(() => {
		if (questions.length > 0 && $progress < questions.length) {
			setCurrentQuestion(questions[$progress]);
		}
	}, [questions, $progress]);

	// Reset image loading state when question changes
	useEffect(() => {
		if (currentQuestion?.media) {
			setImageLoading(true);
			setImageError(false);
		}
	}, [currentQuestion?.media]);

	// Handle radio button selection (multiple choice)
	const handleRadioSelect = (selectedChoice: IQuestionChoice) => {
		if (!currentQuestion) return;
		persistAnswers.setKey(currentQuestion.id, [selectedChoice]);
	};

	// Handle checkbox selection (multiple answers)
	const handleCheckboxSelect = (selectedChoice: IQuestionChoice) => {
		if (!currentQuestion) return;
		const currentAnswers =
			($answers[currentQuestion.id] as IQuestionChoice[]) || [];

		const updatedAnswers = currentAnswers.some(
			(answer) => answer.value === selectedChoice.value,
		)
			? currentAnswers.filter((answer) => answer.value !== selectedChoice.value)
			: [...currentAnswers, selectedChoice];

		persistAnswers.setKey(currentQuestion.id, updatedAnswers);
	};

	// Navigation functions
	const goToNextQuestion = () => {
		setFadeState("fade-out");

		// Wait for fade out animation before changing question
		setTimeout(() => {
			const nextIndex = $progress + 1;
			if (nextIndex < questions.length) {
				progress.set(nextIndex);
				setFadeState("fade-in");
			}
		}, 150); // Half of our transition duration
	};

	const goToPreviousQuestion = () => {
		setFadeState("fade-out");

		setTimeout(() => {
			const prevIndex = $progress - 1;
			if (prevIndex >= 0) {
				progress.set(prevIndex);
				setFadeState("fade-in");
			}
		}, 150);
	};

	// Image handlers
	const handleImageLoad = () => {
		setImageLoading(false);
		setImageError(false);
	};

	const handleImageError = () => {
		setImageLoading(false);
		setImageError(true);
	};

	// Helper function to process the question text
	const renderQuestionText = (text: string) => {
		// First split by newlines (both \n and <br/> tags)
		const segments = text.split(/(?:\n|<br\/>)/g);

		return segments.map((segment, index) => {
			// Process bold tags
			const parts = segment.split(/(<b>.*?<\/b>)/g);

			return (
				<div key={`${index + 1}`} className={index > 0 ? "mt-2" : ""}>
					{parts.map((part, partIndex) => {
						if (part.startsWith("<b>") && part.endsWith("</b>")) {
							// Extract text between bold tags and render it bold
							const boldText = part.slice(3, -4);
							return (
								<strong
									key={`partidx-${
										// biome-ignore lint/suspicious/noArrayIndexKey: Already add string
										partIndex
									}`}
								>
									{boldText}
								</strong>
							);
						}
						return (
							<span
								key={`partidx-${
									// biome-ignore lint/suspicious/noArrayIndexKey: Already add string
									partIndex
								}`}
							>
								{part}
							</span>
						);
					})}
				</div>
			);
		});
	};

	// Helper function to render choice content
	const renderChoiceContent = (choice: IQuestionChoice) => {
		if (choice.type === "text") {
			return <span>{choice.value}</span>;
		}

		if (choice.type === "numbered-list") {
			const items = choice.value
				.split(/\d+\.\s/)
				.filter((item) => item.trim().length > 0);

			return (
				<ol className="list-decimal list-inside">
					{items.map((item, index) => (
						<li key={`${index + 1}`}>{item.trim()}</li>
					))}
				</ol>
			);
		}

		return <span>{choice.value}</span>; // fallback
	};

	return {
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
	};
};
