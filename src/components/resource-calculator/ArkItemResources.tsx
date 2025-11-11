import type { CraftableResource } from "@/types";

interface ArkItemResourcesProps {
	resources?: Record<string, CraftableResource>;
	quantity?: number;
	size?: "sm" | "md" | "lg";
}

const sizeClasses = {
	sm: { image: "size-4", text: "text-xs" },
	md: { image: "size-5", text: "text-sm" },
	lg: { image: "size-8", text: "text-base" },
};

export function ArkItemResources({
	resources,
	quantity = 1,
	size = "sm",
}: ArkItemResourcesProps) {
	if (!resources || Object.keys(resources).length === 0) {
		return null;
	}

	const computedResources = Object.entries(resources).reduce(
		(acc, [resourceName, resource]) => {
			acc[resourceName] = {
				...resource,
				quantity: resource.quantity * quantity,
			};
			return acc;
		},
		{} as Record<string, CraftableResource>,
	);

	const classes = sizeClasses[size];

	return (
		<div className="flex flex-row gap-4">
			{Object.entries(computedResources).map(([resourceName, resource]) => (
				<div key={resourceName} className="flex flex-col items-center shrink-0">
					<img
						src={`https://ark.wiki.gg/images${resource.icon_url}`}
						alt={resourceName}
						className={classes.image}
					/>
					<span className={`${classes.text} text-muted-foreground`}>
						x{resource.quantity}
					</span>
				</div>
			))}
		</div>
	);
}
