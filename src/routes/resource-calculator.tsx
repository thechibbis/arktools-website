import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { ResourceCalculator } from "@/components/resource-calculator/ResourceCalculator";

export const searchSchema = z.object({
	craft_plan_id: z.ulid().optional(),
});

// type SearchSchema = z.infer<typeof searchSchema>;

export const Route = createFileRoute("/resource-calculator")({
	component: ResourceCalculatorPage,
	validateSearch: searchSchema,
	head: () => ({
		meta: [
			{
				title: "Arktools - Resource Calculator",
			},
		],
	}),
});

function ResourceCalculatorPage() {
	const { craft_plan_id } = Route.useSearch();

	return <ResourceCalculator craft_plan_id={craft_plan_id} />;
}
