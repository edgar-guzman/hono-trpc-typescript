// import { TRPCError } from "@trpc/server";

import { procedure } from "./client.js";

// const tr = middleware(({ ctx, next }) => {
// 	// errorFormatter({})
// });

export const publicProcedure = procedure;

// // Protected procedure that requires authentication
// export const protectedProcedure = procedure.use(async ({ ctx, next }) => {
// 	// if (!ctx.session?.user)
// 	// 	throw new TRPCError({
// 	// 		code: "UNAUTHORIZED",
// 	// 	});

// 	return await next({
// 		ctx: {
// 			...ctx,
// 			session: {},
// 		},
// 	});
// });

// export const adminProcedure = procedure
// 	.use(async ({ ctx, next }) => {
// 		// if (!ctx.session?.user)
// 		// 	throw new TRPCError({
// 		// 		code: "UNAUTHORIZED",
// 		// 	});

// 		return await next({
// 			ctx: {
// 				...ctx,
// 				session: {
// 					...ctx.session,
// 					user: ctx.session.user,
// 				},
// 			},
// 		});
// 	})
// 	.use(tr);
