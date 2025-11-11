import { useVirtualizer } from "@tanstack/react-virtual";
import { useRef } from "react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useResourceCalculatorStore } from "@/hooks/store/resource-calculator";
import type { Craftable } from "@/types";
import { ArkItem } from "./ArkItem";

interface CraftableListProps {
	items: Craftable[];
	searchQuery: string;
	onSearchQueryChange: (query: string) => void;
}

export function CraftableList({
	items,
	searchQuery,
	onSearchQueryChange,
}: CraftableListProps) {
	const addItem = useResourceCalculatorStore((state) => state.addItem);
	const parentRef = useRef<HTMLDivElement>(null);

	function wrappedAddItem(item: Craftable) {
		addItem(item);
		toast.success(`Added ${item.name} to craft plan`);
	}

	const rowVirtualizer = useVirtualizer({
		count: items.length,
		getScrollElement: () => parentRef.current,
		estimateSize: () => 48,
		overscan: 5,
		measureElement: (element) => element?.getBoundingClientRect().height ?? 0,
	});

	return (
		<Card className="flex flex-col max-w-[400px] h-full bg-background/25">
			<CardHeader className="shrink-0">
				<Input
					value={searchQuery}
					onChange={(e) => onSearchQueryChange(e.target.value)}
					placeholder="Search items..."
					className="w-full"
				/>
			</CardHeader>

			<CardContent className="flex-1 px-4 min-h-0">
				<ScrollArea className="h-full">
					<div ref={parentRef} className="h-full overflow-y-auto p-2">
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
										className="flex flex-col"
										key={virtualItem.key}
										ref={rowVirtualizer.measureElement}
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
											onAdd={() => wrappedAddItem(item)}
											onSubtract={() => {}}
											onUpdateQuantity={() => {}}
											iconSize="sm"
										/>
									</div>
								);
							})}
						</div>
					</div>
				</ScrollArea>
			</CardContent>
		</Card>
	);
}
