import { Question, db } from "astro:db";
import { customAlphabet } from "nanoid";
import theQuestion from "./gcp-ai-ml-questions.json";

const nanoid = customAlphabet("0123456789abcdef", 16);

// https://astro.build/db/seed
export default async function seed() {
	// Clear existing data
	await db.delete(Question);

	// Insert sample questions
	await db.insert(Question).values(
		theQuestion.map((question) => ({
			...question,
			id: nanoid(),
		})),
	);

	console.log("Seed data inserted successfully!");
}
