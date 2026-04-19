import { Question, Response, db } from "astro:db";
import { customAlphabet } from "nanoid";

const createId = customAlphabet("0123456789abcdef", 8);

type CreateResponseParams = {
	registered_email?: string;
	gcsb_url: string;
	gdev_url: string;
	legal_name: string;
};

export const createNewResponse = async ({
	registered_email,
	gcsb_url,
	gdev_url,
	legal_name,
}: CreateResponseParams) => {
	const newResponse = await db
		.insert(Response)
		.values({
			id: createId(),
			registered_email: registered_email || null,
			gcsb_url,
			gdev_url,
			legal_name,
			started_at: new Date(),
		})
		.returning({
			insertedId: Response.id,
		});

	return newResponse[0].insertedId;
};

export const getQuestions = async (withAnswer?: boolean) => {
	const questions = await db
		.select({
			id: Question.id,
			question: Question.question,
			type: Question.type,
			required: Question.required,
			choices: Question.choices,
			media: Question.media,
			explanation: Question.explanation,
			...(withAnswer ? { correct_answer: Question.correct_answer } : {}),
		})
		.from(Question)
		.all();
	return questions;
};

export type IQuestion = typeof Question.$inferSelect;
export type IQuestions = IQuestion[];
export type IQuestionChoice = {
	type: string;
	value: string;
};
export type IQuestionCorrectAnswer = IQuestionChoice;
