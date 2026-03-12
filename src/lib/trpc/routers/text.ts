import { z } from "zod";
// import { drizzleAdapter } from "better-auth/adapters/drizzle";

import { router } from "../client.js";
import { publicProcedure } from "../procedure.js";
// import * as schema from "../db/schema.js";

export const stringSchema = z.string().nullish();

export const textRouter = router({
	// database: drizzleAdapter(db, {
	// 	provider: "pg",
	// 	schema: {
	// 		user: schema.users,
	// 		session: schema.sessions,
	// 	},
	// }),
	// emailAndPassword: {
	// 	enabled: true,
	// },
	secret: publicProcedure
		// .input(authSchema)
		.query(() => {
			return "Howdy";
		}),
	howdy: publicProcedure.input(stringSchema).query(({ input }) => {
		return `Howdy ${input ?? "World"}`;
	}),
});
