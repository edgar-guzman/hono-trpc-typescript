import { router } from "@/lib/trpc/client.js";
// import { analyticRouter } from "@/lib/trpc/routers/analytic.js";
import { productRouter } from "@/lib/trpc/routers/product.js";
import { textRouter } from "@/lib/trpc/routers/text.js";

export const appRouter = router({
	// analytic: analyticRouter,
	text: textRouter,
	product: productRouter,
});

export type AppRouter = typeof appRouter;
