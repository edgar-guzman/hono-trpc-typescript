import type { Context as HonoContext } from "hono";

type Bindings = {};

export async function createContext(
	c: HonoContext<{
		Bindings: Bindings;
	}>,
) {
	let userAgent = c.req.header("User-Agent");

	return {
		userAgent,
		c,
	};
}

export type Context = Awaited<ReturnType<typeof createContext>>;
