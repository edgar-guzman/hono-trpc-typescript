import { serve } from "@hono/node-server";
import { trpcServer } from "@hono/trpc-server";
import { Hono } from "hono";
// import { cors } from "hono/cors";

import { createContext } from "@/lib/trpc/context.js";
import { appRouter } from "@/lib/trpc/routers/app.js";
import { analyticRouter } from "@/routes/analytic.js";
import { productRouter } from "@/routes/product.js";
import { textRouter } from "@/routes/text.js";
import { trpc } from "@/trpc/proxy.js";

const app = new Hono();

// app.use(
// 	"*",
// 	cors({
// 		origin: "http://localhost:3000",
// 	}),
// );

app.use(
	"/trpc/*",
	trpcServer({
		endpoint: "/trpc",
		router: appRouter,
		async createContext(_opts, c) {
			return await createContext(c);
		},
	}),
);

app.get("/", async (c) => {
	// console.log(await trpc.text.howdy.query());

	return c.text(await trpc.text.howdy.query("Hono"));
});

app.route("/analytic", analyticRouter);

app.route("/product", productRouter);

app.route("/text", textRouter);

app.notFound((c) => {
	return c.json(
		{
			error: "API Not Found",
			code: 404,
		},
		404,
	);
});

serve(
	{
		fetch: app.fetch,
		port: 3000,
	},
	(info) => {
		console.log(`Server is running on http://localhost:${info.port}`);
	},
);
