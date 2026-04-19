import { Response, db, eq } from "astro:db";
import { sql } from "astro:db";

export const rateLimiter = {
	check: async (ip: string, email: string) => {
		const lastSubmission = await db
			.select()
			.from(Response)
			.where(eq(Response.email, email))
			.orderBy(sql`${Response.submitted_at} desc`)
			.limit(1)
			.get();

		if (
			lastSubmission &&
			Date.now() - (lastSubmission?.submitted_at?.getTime() ?? 0) < 86400000
		) {
			return false;
		}

		return true;
	},
};
