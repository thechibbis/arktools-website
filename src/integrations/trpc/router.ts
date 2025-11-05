import type { TRPCRouterRecord } from "@trpc/server";
import itemsJson from "@/data/craftables.json";
import type { Craftable } from "@/types";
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
} satisfies TRPCRouterRecord;

export const trpcRouter = createTRPCRouter({
	resourceCalculator: resourceCalculatorRouter,
});

export type TRPCRouter = typeof trpcRouter;
