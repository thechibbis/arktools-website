/**
 * Resource with quantity and icon
 */
export interface CraftableResource {
	quantity: number;
	icon_url: string;
}

/**
 * Craftable item structure from craftables.json
 */
export interface Craftable {
	name: string;
	resources: Record<string, CraftableResource>; // Dynamic resource names mapped to quantity and icon
	craftedIn: string[]; // Array of crafting stations
	category?: string;
	icon_url: string;
	pageName?: string;
}

/**
 * Craftable item with quantity for selected items in calculator
 */
export interface SelectedCraftable extends Craftable {
	quantity: number;
}
