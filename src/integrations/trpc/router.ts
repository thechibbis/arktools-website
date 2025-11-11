import { TRPCError, type TRPCRouterRecord } from "@trpc/server";
import { eq } from "drizzle-orm";
import z from "zod";
import itemsJson from "@/data/craftables.json";
import { db } from "@/db";
import { craftPlans } from "@/db/schema";
import type { Craftable, SelectedCraftable } from "@/types";
import { createTRPCRouter, publicProcedure } from "./init";

const excludedCategories = [
	"Meat",
	"Eggs",
	"Consumables",
	"Skins",
	"ARKetypes",
	"Emotes",
];

const excludedNames = [
	"Primitive Plus",
	"Achatina Paste",
	"berry",
	"Alarm",
	"Brick",
	"Egg",
	"Ceramic",
	"Curved",
	"Trellis",
	"TEK",
	"Cybers",
	"Dodo",
	"Elegant",
	"Crop Bed",
];

const resourceCalculatorRouter = {
	getItems: publicProcedure.query(() => {
		const filtered = (itemsJson as Craftable[]).filter(
			(item) =>
				!excludedCategories.includes(item.category || "") &&
				!excludedNames.some((excludedName) => item.name.includes(excludedName)),
		);

		const seen = new Set<string>();
		const data = filtered
			.filter((item) => {
				if (seen.has(item.name)) {
					return false;
				}
				seen.add(item.name);
				return true;
			})
			.sort((a, b) => a.name.localeCompare(b.name));

		return data;
	}),

	getCraftPlan: publicProcedure
		.input(
			z.object({
				craftPlanId: z.ulid(),
			}),
		)
		.query(async ({ input }) => {
			const { craftPlanId } = input;

			const craftPlan = await db.query.craftPlans.findFirst({
				where: eq(craftPlans.id, craftPlanId),
			});

			if (!craftPlan) {
				throw new TRPCError({
					code: "NOT_FOUND",
					message: `Craft Plan with ID ${craftPlanId} not found`,
				});
			}

			const craftable = craftPlan.items as SelectedCraftable[];

			return craftable;
		}),
} satisfies TRPCRouterRecord;

export const trpcRouter = createTRPCRouter({
	resourceCalculator: resourceCalculatorRouter,
});

export type TRPCRouter = typeof trpcRouter;
