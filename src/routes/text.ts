import { Hono } from "hono";

import { trpc } from "@/trpc/proxy.js";

export const textRouter = new Hono();

textRouter.get("/", async (c) => {
	let howdy = await trpc.text.howdy.query("Hono");

	return c.text(howdy);
});

textRouter.get("/", async (c) => {
	let howdy = await trpc.text.howdy.query("Hono");

	return c.text(howdy);
});

textRouter.put("/", async (c) => {
	let howdy = await trpc.text.howdy.query("Hono");

	return c.text(howdy);
});

textRouter.post("/", async (c) => {
	let howdy = await trpc.text.howdy.query("Hono");

	return c.text(howdy);
});

textRouter.delete("/", async (c) => {
	let howdy = await trpc.text.howdy.query("Hono");

	return c.text(howdy);
});

// textRouter.use("/", async (c) => {
// 	let howdy = await trpc.text.howdy.query("Hono");

// 	return c.text(howdy);
// });

// textRouter.use("/", async (c) => {
// 	let howdy = await trpc.text.howdy.query("Hono");

// 	return c.text(howdy);
// });

// textRouter.use("/", async (c) => {
// 	let howdy = await trpc.text.howdy.query("Hono");

// 	return c.text(howdy);
// });
