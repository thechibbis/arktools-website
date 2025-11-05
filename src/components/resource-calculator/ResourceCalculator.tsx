import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { useTRPC } from "@/integrations/trpc/react";
import type { Craftable, CraftableResource, SelectedCraftable } from "@/types";
import { CraftableList } from "./CraftableList";
import { CraftPlan } from "./CraftPlan";

export function ResourceCalculator() {
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedItems, setSelectedItems] = useState<SelectedCraftable[]>([]);

	const trpc = useTRPC();

	const {
		data: items = [],
		isLoading,
		isError,
		error,
	} = useQuery(trpc.resourceCalculator.getItems.queryOptions());

	const filteredItems = useMemo(() => {
		if (!searchQuery) {
			return items;
		}

		const query = searchQuery.toLowerCase();
		return items.filter((item) => item.name.toLowerCase().includes(query));
	}, [items, searchQuery]);

	const addToSelectedItems = (item: Craftable) => {
		setSelectedItems((prev) => {
			const existingItem = prev.find((selected) => selected.name === item.name);

			if (!existingItem) {
				return [...prev, { ...item, quantity: 1 }];
			}

			return prev.map((selected) =>
				selected.name === item.name
					? { ...selected, quantity: selected.quantity + 1 }
					: selected,
			);
		});
	};

	const subtractFromSelectedItems = (item: SelectedCraftable) => {
		setSelectedItems((prev) => {
			const existingItem = prev.find((selected) => selected.name === item.name);

			if (!existingItem) {
				return prev;
			}

			if (existingItem.quantity > 1) {
				return prev.map((selected) =>
					selected.name === item.name
						? { ...selected, quantity: selected.quantity - 1 }
						: selected,
				);
			}

			return prev.filter((selected) => selected.name !== item.name);
		});
	};

	const updateItemQuantity = (item: SelectedCraftable, newQuantity: number) => {
		setSelectedItems((prev) =>
			prev.map((selected) =>
				selected.name === item.name
					? { ...selected, quantity: newQuantity }
					: selected,
			),
		);
	};

	const totalResources = useMemo(() => {
		const aggregated: Record<string, CraftableResource> = {};

		for (const item of selectedItems) {
			if (!item.resources) continue;

			for (const [resourceName, resource] of Object.entries(item.resources)) {
				if (!aggregated[resourceName]) {
					aggregated[resourceName] = {
						quantity: 0,
						icon_url: resource.icon_url,
					};
				}
				aggregated[resourceName].quantity += resource.quantity * item.quantity;
			}
		}

		return aggregated;
	}, [selectedItems]);

	const resetSelectedItems = () => {
		setSelectedItems([]);
	};

	if (isLoading) {
		return (
			<div className="flex items-center justify-center flex-1 w-full h-screen">
				<p className="text-muted-foreground">Loading items...</p>
			</div>
		);
	}

	if (isError) {
		return (
			<div className="flex items-center justify-center flex-1 w-full h-screen">
				<p className="text-destructive">Error loading items</p>
				<pre>{error?.message}</pre>
			</div>
		);
	}

	return (
		<div className="flex flex-1 flex-col md:flex-row p-4 gap-3 h-screen overflow-hidden">
			<div className="flex flex-col md:max-w-[500px] w-full flex-1 min-w-0 min-h-0">
				<CraftableList
					items={filteredItems}
					searchQuery={searchQuery}
					onSearchQueryChange={setSearchQuery}
					onAddItem={addToSelectedItems}
				/>
			</div>

			<div className="flex flex-col flex-1 min-w-0 min-h-0">
				<CraftPlan
					items={selectedItems}
					totalResources={totalResources}
					onAddItem={addToSelectedItems}
					onSubtractItem={subtractFromSelectedItems}
					onUpdateQuantity={updateItemQuantity}
					onReset={resetSelectedItems}
				/>
			</div>
		</div>
	);
}
