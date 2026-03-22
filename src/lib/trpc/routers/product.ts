import { router } from "../client.js";
import { publicProcedure } from "../procedure.js";

export const productRouter = router({
	all: publicProcedure.query(async () => {
		const products: {
			// id?: string;
			// userId?: string;
			title: string;
			// description?: string;
			// image?: string;
			// slug?: string;
			// quantity?: number;
			// price?: number;
		}[] = [
			{
				// id: "asdasd",
				// userId: "adasdsd",
				title: "First Product",
				// description: "sfdsdfda asdasdasd adasd",
				// image: "asdasd",
				// slug: "first-product",
				// quantity: 50,
				// price: 50,
			},
			{
				// id: "adasdas",
				// userId: "adasd",
				title: "Second Product",
				// description: "asfasd fsgdgsaa adsagf",
				// image: "asdasd",
				// slug: "second-product",
				// quantity: 50,
				// price: 50,
			},
		];

		return products;
	}),
});
