import { useVirtualizer } from "@tanstack/react-virtual";
import { useRef } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { Craftable } from "@/types";
import { ArkItem } from "./ArkItem";

interface CraftableListProps {
	items: Craftable[];
	searchQuery: string;
	onSearchQueryChange: (query: string) => void;
	onAddItem: (item: Craftable) => void;
}

export function CraftableList({
	items,
	searchQuery,
	onSearchQueryChange,
	onAddItem,
}: CraftableListProps) {
	const parentRef = useRef<HTMLDivElement>(null);

	const rowVirtualizer = useVirtualizer({
		count: items.length,
		getScrollElement: () => parentRef.current,
		estimateSize: () => 72,
		overscan: 5,
		measureElement: (element) => element?.getBoundingClientRect().height ?? 0,
	});

	return (
		<Card className="flex flex-col w-full max-w-[500px] h-full bg-background/25">
			<CardHeader className="shrink-0">
				<Input
					value={searchQuery}
					onChange={(e) => onSearchQueryChange(e.target.value)}
					placeholder="Search items..."
					className="w-full"
				/>
			</CardHeader>

			<CardContent
				ref={parentRef}
				className="flex-1 overflow-y-auto px-4 min-h-0"
			>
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
									onAdd={() => onAddItem(item)}
									onSubtract={() => {}}
									onUpdateQuantity={() => {}}
								/>
							</div>
						);
					})}
				</div>
			</CardContent>
		</Card>
	);
}
