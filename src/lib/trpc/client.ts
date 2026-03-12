import { initTRPC } from "@trpc/server";
// import { SuperJSON } from "superjson";

import type { Context } from "@/lib/trpc/context.js";

export const t = initTRPC.context<Context>().create({
	// transformer: SuperJSON,
	// errorFormatter({ shape }) {
	// 	return shape;
	// },
});
// export const t = initTRPC.create();

// Protected procedure that requires authentication
export const router = t.router;
export const procedure = t.procedure;
export const middleware = t.middleware;
