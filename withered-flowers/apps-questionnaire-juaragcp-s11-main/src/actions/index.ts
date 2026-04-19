import { defineAction } from "astro:actions";
import { Response, db } from "astro:db";
import { z } from "astro:schema";
import {
	type IQuestionChoice,
	createNewResponse,
	getQuestions,
} from "@/models";
import { eq } from "drizzle-orm";

export const server = {
	actionEmailSubmission: defineAction({
		// Define input validation schema
		input: z.object({
			registered_email: z
				.string()
				.refine(
					(email) => email === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
					{
						message: "Please enter a valid email address or leave it empty",
					},
				)
				.optional(),
			gcsb_url: z
				.string()
				.url()
				.refine(
					(url) =>
						url.startsWith("https://cloudskillsboost.google") ||
						url.startsWith("https://www.cloudskillsboost.google"),
					{
						message: "Must be a valid Cloud Skill Boost URL",
					},
				),
			gdev_url: z
				.string()
				.url()
				.refine(
					(url) =>
						url.startsWith("https://developers.google.com/profile") ||
						url.startsWith("https://g.dev/"),
					{
						message:
							"Must be a valid Google Developers Profile URL (g.dev or developers.google.com/profile)",
					},
				),
			legal_name: z.string({
				message: "Legal Name is required",
			}),
		}),
		// Handler function
		handler: async (
			{ registered_email, gcsb_url, gdev_url, legal_name },
			_context,
		) => {
			try {
				// Create new response entry with all fields
				const newResponseId = await createNewResponse({
					registered_email: registered_email ? registered_email : undefined,
					gcsb_url,
					gdev_url,
					legal_name,
				});

				return {
					success: true,
					data: {
						insertedId: newResponseId,
					},
				};
			} catch (error) {
				return {
					success: false,
					error: "Failed to submit email",
				};
			}
		},
	}),
	actionQuizSubmission: defineAction({
		input: z.object({
			id: z.string(),
			answers: z.record(
				z.string(),
				z.array(
					z.object({
						type: z.string(),
						value: z.string(),
					}),
				),
			),
		}),
		handler: async ({ id, answers }) => {
			try {
				// Get questions with correct answers
				const questions = await getQuestions(true);
				let rightAnswers = 0;
				const totalQuestions = questions.length;

				// Calculate score by comparing answers
				for (const question of questions) {
					const userAnswer = (answers[question.id] || []) as IQuestionChoice[];
					const correctAnswer = question.correct_answer as IQuestionChoice[];

					// For both multiple choice and multiple answers:
					// 1. Check if lengths match
					// 2. Check if all values match
					if (
						userAnswer.length === correctAnswer.length &&
						correctAnswer.every((correct) =>
							userAnswer.some((answer) => answer.value === correct.value),
						)
					) {
						rightAnswers++;
					}
				}

				const score = Math.round((rightAnswers / totalQuestions) * 100);

				// Update response in database with score and submission time
				await db
					.update(Response)
					.set({
						answers,
						score,
						submitted_at: new Date(),
					})
					.where(eq(Response.id, id));

				return {
					success: true,
					data: {
						score,
						totalQuestions,
					},
				};
			} catch (error) {
				return {
					success: false,
					error: "Failed to calculate score",
				};
			}
		},
	}),
};
