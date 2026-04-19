import type { IQuestions } from "@/models";
import { progress } from "@/stores";
import { useStore } from "@nanostores/react";

type Props = {
	questions: IQuestions;
};

const QuizProgress = ({ questions }: Props) => {
	const $progress = useStore(progress);

	return (
		<div className="flex justify-between items-center">
			<span>
				Question {$progress + 1} of {questions.length}
			</span>
			<div className="w-48 md:w-64 h-2 bg-gray-400 rounded-full">
				<div
					className="h-full bg-blue-400 rounded-full transition-all duration-300"
					style={{
						width: `${(($progress + 1) / questions.length) * 100}%`,
					}}
				/>
			</div>
		</div>
	);
};

export default QuizProgress;
