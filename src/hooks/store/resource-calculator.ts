import { create } from "zustand";
import type { Craftable, CraftableResource, SelectedCraftable } from "@/types";

interface ResourceCalculatorStore {
	selectedItems: SelectedCraftable[];
	addItem: (item: SelectedCraftable) => void;
	subItem: (item: SelectedCraftable) => void;
	updateQuantity: (item: SelectedCraftable, quantity: number) => void;
	reset: () => void;
	setItems: (items: SelectedCraftable[]) => void;
}

// Selector to compute total resources
export const selectTotalResources = (state: ResourceCalculatorStore) => {
	if (!state.selectedItems.length) return {};

	const aggregated: Record<string, CraftableResource> = {};

	for (const item of state.selectedItems) {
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
};

export const useResourceCalculatorStore = create<ResourceCalculatorStore>(
	(set, get) => ({
		selectedItems: [],

		addItem: (item: SelectedCraftable) =>
			set((state) => {
				const existingItem = state.selectedItems.find(
					(i) => i.name === item.name,
				);
				if (!existingItem) {
					return {
						selectedItems: [...state.selectedItems, { ...item, quantity: 1 }],
					};
				}
				return {
					selectedItems: state.selectedItems.map((i) =>
						i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i,
					),
				};
			}),

		subItem: (item: SelectedCraftable) =>
			set((state) => {
				if (item.quantity === 1) {
					return {
						selectedItems: state.selectedItems.filter(
							(i) => i.name !== item.name,
						),
					};
				}

				return {
					selectedItems: state.selectedItems.map((i) =>
						i.name === item.name ? { ...i, quantity: i.quantity - 1 } : i,
					),
				};
			}),

		updateQuantity: (item: SelectedCraftable, quantity: number) =>
			set((state) => {
				return {
					selectedItems: state.selectedItems.map((i) =>
						i.name === item.name ? { ...i, quantity: quantity } : i,
					),
				};
			}),

		reset: () => set({ selectedItems: [] }),

		setItems: (items: SelectedCraftable[]) => set({ selectedItems: items }),
	}),
);
