import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const listingsRouter = createTRPCRouter({
	list: publicProcedure.query(async ({ ctx }) => {
		const listings = await ctx.db.listing.findMany();
		return listings;
	})
});
