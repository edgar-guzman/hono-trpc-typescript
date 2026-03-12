import { and, desc, gte, inArray, lte, sql } from "drizzle-orm";
import { z } from "zod/v3";

import { analyticsEvents } from "../../db/schema.js";
import { publicProcedure } from "../procedure.js";
import { router } from "../client.js";

const eventInputSchema = z.object({
	eventType: z.string(),
	userId: z.string().optional(),
	metadata: z.record(z.unknown()),
});

const filtersSchema = z.object({
	startDate: z.date(),
	endDate: z.date(),
	eventTypes: z.array(z.string()).optional(),
	userIds: z.array(z.string()).optional(),
});

export const analyticRouter = router({
	// Track a new event
	trackEvent: publicProcedure
		.input(eventInputSchema)
		.mutation(async ({ ctx, input }) => {
			let event = await ctx.database
				.insert(analyticsEvents)
				.values({
					eventType: input.eventType,
					userId: input.userId,
					metadata: input.metadata,
				})
				.returning();

			return event[0];
		}),

	// Track multiple events (batch)
	trackEvents: publicProcedure
		.input(z.array(eventInputSchema))
		.mutation(async ({ ctx, input }) => {
			let events = await ctx.database
				.insert(analyticsEvents)
				.values(
					input.map((event) => ({
						eventType: event.eventType,
						userId: event.userId,
						metadata: event.metadata,
					})),
				)
				.returning();

			return events;
		}),

	// Get events with filters
	getEvents: publicProcedure
		.input(filtersSchema)
		.query(async ({ ctx, input }) => {
			let conditions = [
				gte(analyticsEvents.timestamp, input.startDate),
				lte(analyticsEvents.timestamp, input.endDate),
			];

			if (input.eventTypes && input.eventTypes.length > 0)
				conditions.push(
					inArray(analyticsEvents.eventType, input.eventTypes),
				);

			if (input.userIds && input.userIds.length > 0)
				conditions.push(inArray(analyticsEvents.userId, input.userIds));

			let events = await ctx.database
				.select()
				.from(analyticsEvents)
				.where(and(...conditions))
				.orderBy(desc(analyticsEvents.timestamp))
				.limit(1000);

			return events;
		}),

	// Get event counts by type
	getEventDistribution: publicProcedure
		.input(filtersSchema)
		.query(async ({ ctx, input }) => {
			let conditions = [
				gte(analyticsEvents.timestamp, input.startDate),
				lte(analyticsEvents.timestamp, input.endDate),
			];

			let distribution = await ctx.database
				.select({
					name: analyticsEvents.eventType,
					value: sql<number>`count(*)::int`,
				})
				.from(analyticsEvents)
				.where(and(...conditions))
				.groupBy(analyticsEvents.eventType)
				.orderBy(desc(sql`count(*)`));

			return distribution;
		}),

	// Get top users by activity
	getTopUsers: publicProcedure
		.input(
			z.object({
				startDate: z.date(),
				endDate: z.date(),
				limit: z.number().default(10),
			}),
		)
		.query(async ({ ctx, input }) => {
			let topUsers = await ctx.database
				.select({
					name: analyticsEvents.userId,
					value: sql<number>`count(*)::int`,
				})
				.from(analyticsEvents)
				.where(
					and(
						gte(analyticsEvents.timestamp, input.startDate),
						lte(analyticsEvents.timestamp, input.endDate),
						sql`${analyticsEvents.userId} IS NOT NULL`,
					),
				)
				.groupBy(analyticsEvents.userId)
				.orderBy(desc(sql`count(*)`))
				.limit(input.limit);

			return topUsers;
		}),

	// Get metrics
	getMetrics: publicProcedure
		.input(filtersSchema)
		.query(async ({ ctx, input }) => {
			let conditions = [
				gte(analyticsEvents.timestamp, input.startDate),
				lte(analyticsEvents.timestamp, input.endDate),
			];

			const [totalEvents] = await ctx.database
				.select({
					count: sql<number>`count(*)::int`,
				})
				.from(analyticsEvents)
				.where(and(...conditions));

			const [uniqueUsers] = await ctx.database
				.select({
					count: sql<number>`count(distinct ${analyticsEvents.userId})::int`,
				})
				.from(analyticsEvents)
				.where(and(...conditions));

			const [uniqueEventTypes] = await ctx.database
				.select({
					count: sql<number>`count(distinct ${analyticsEvents.eventType})::int`,
				})
				.from(analyticsEvents)
				.where(and(...conditions));

			return {
				totalEvents: totalEvents?.count || 0,
				uniqueUsers: uniqueUsers?.count || 0,
				uniqueEventTypes: uniqueEventTypes?.count || 0,
			};
		}),

	// Clear all events (for testing)
	clearAllEvents: publicProcedure.mutation(async ({ ctx }) => {
		await ctx.database.delete(analyticsEvents);
		return {
			success: true,
		};
	}),
});
