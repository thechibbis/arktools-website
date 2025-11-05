import { useVirtualizer } from "@tanstack/react-virtual";
import { Save, Share, Trash2 } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { CraftableResource, SelectedCraftable } from "@/types";
import { ArkItem } from "./ArkItem";
import { ArkItemResources } from "./ArkItemResources";

interface CraftPlanProps {
	items: SelectedCraftable[];
	totalResources: Record<string, CraftableResource>;
	onAddItem: (item: SelectedCraftable) => void;
	onSubtractItem: (item: SelectedCraftable) => void;
	onUpdateQuantity: (item: SelectedCraftable, quantity: number) => void;
	onSave: () => void;
	onShare: () => void;
	onReset: () => void;
}

export function CraftPlan({
	items,
	totalResources,
	onAddItem,
	onSubtractItem,
	onUpdateQuantity,
	onSave,
	onShare,
	onReset,
}: CraftPlanProps) {
	const parentRef = useRef<HTMLDivElement>(null);

	const rowVirtualizer = useVirtualizer({
		count: items.length,
		getScrollElement: () => parentRef.current,
		estimateSize: () => 80,
		overscan: 5,
	});

	return (
		<Card className="flex flex-col w-full h-full bg-background/15">
			<CardHeader className="shrink-0">
				<div className="flex flex-row items-center justify-between gap-4 min-w-0">
					<div className="overflow-x-auto overflow-y-hidden flex-1 min-w-0">
						<div className="inline-flex whitespace-nowrap">
							<ArkItemResources resources={totalResources} size="md" />
						</div>
					</div>
					{items.length > 0 && (
						<div>
							{/* Save */}
							<Button
								variant="ghost"
								size="icon"
								className="shrink-0"
								onClick={onSave}
							>
								<Save className="size-4" />
							</Button>
							{/* Share */}
							<Button
								variant="ghost"
								size="icon"
								className="shrink-0"
								onClick={onShare}
							>
								<Share className="size-4 text-green-400/90" />
							</Button>
							{/* Delete All */}
							<Button
								variant="ghost"
								size="icon"
								className="shrink-0"
								onClick={onReset}
							>
								<Trash2 className="size-4 text-red-400/90" />
							</Button>
						</div>
					)}
				</div>
			</CardHeader>

			<CardContent ref={parentRef} className="flex-1 overflow-y-auto min-h-0">
				<div
					style={{
						height: `${rowVirtualizer.getTotalSize()}px`,
						width: "100%",
						position: "relative",
					}}
				>
					{rowVirtualizer.getVirtualItems().map((virtualItem) => {
						const item = items[virtualItem.index];
						return (
							<div
								key={virtualItem.key}
								style={{
									position: "absolute",
									top: 0,
									left: 0,
									width: "100%",
									transform: `translateY(${virtualItem.start}px)`,
								}}
							>
								<ArkItem
									name={item.name}
									iconUrl={item.icon_url}
									quantity={item.quantity}
									resources={item.resources}
									onAdd={() => onAddItem(item)}
									onSubtract={() => onSubtractItem(item)}
									onUpdateQuantity={(newQuantity) =>
										onUpdateQuantity(item, newQuantity)
									}
								/>
								<Separator className="bg-border/50 my-2" />
							</div>
						);
					})}
				</div>
			</CardContent>
		</Card>
	);
}
