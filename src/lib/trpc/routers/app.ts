import { router } from "@/lib/trpc/client.js";
// import { analyticRouter } from "@/lib/trpc/routers/analytic.js";
import { textRouter } from "@/lib/trpc/routers/text.js";

export const appRouter = router({
	// analytic: analyticRouter,
	text: textRouter,
});

export type AppRouter = typeof appRouter;
