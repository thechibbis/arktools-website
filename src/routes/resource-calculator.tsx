import { createFileRoute } from "@tanstack/react-router";
import { ResourceCalculator } from "@/components/resource-calculator/ResourceCalculator";

export const Route = createFileRoute("/resource-calculator")({
	component: ResourceCalculatorPage,
});

function ResourceCalculatorPage() {
	return <ResourceCalculator />;
}
