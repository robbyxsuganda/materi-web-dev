import { column, defineDb, defineTable } from "astro:db";
import { nanoid } from "nanoid";

const Question = defineTable({
	columns: {
		id: column.text({ primaryKey: true, default: nanoid() }),
		question: column.text(),
		type: column.text(),
		required: column.boolean(),
		choices: column.json(),
		media: column.text({ optional: true }),
		correct_answer: column.json({ optional: false }),
		explanation: column.text({ optional: true }),
	},
});

const Response = defineTable({
	columns: {
		id: column.text({ primaryKey: true, default: nanoid() }),
		registered_email: column.text({ optional: true }),
		legal_name: column.text({ optional: true }),
		gcsb_url: column.text(),
		gdev_url: column.text(),
		answers: column.json({ optional: true }),
		score: column.number({ optional: true }),
		started_at: column.date({ default: new Date() }),
		submitted_at: column.date({ optional: true }),
	},
});

export default defineDb({
	tables: { Question, Response },
});
