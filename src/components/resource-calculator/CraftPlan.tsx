import { useQuery } from "@tanstack/react-query";
import { useVirtualizer } from "@tanstack/react-virtual";
import { Save, Share, Trash2 } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
	selectTotalResources,
	useResourceCalculatorStore,
} from "@/hooks/store/resource-calculator";
import { useTRPC } from "@/integrations/trpc/react";
import { ArkItem } from "./ArkItem";
import { ArkItemResources } from "./ArkItemResources";

export function CraftPlan(props: { craft_plan_id?: string }) {
	const items = useResourceCalculatorStore((state) => state.selectedItems);
	const setItems = useResourceCalculatorStore((state) => state.setItems);
	const addItem = useResourceCalculatorStore((state) => state.addItem);
	const subItem = useResourceCalculatorStore((state) => state.subItem);
	const updateQuantity = useResourceCalculatorStore(
		(state) => state.updateQuantity,
	);
	const reset = useResourceCalculatorStore((state) => state.reset);

	const trpc = useTRPC();

	const {
		data: craftPlan = [],
		error,
		isError,
	} = useQuery(
		trpc.resourceCalculator.getCraftPlan.queryOptions(
			{
				craftPlanId: props.craft_plan_id!,
			},
			{
				enabled: !!props.craft_plan_id,
			},
		),
	);

	const didSet = useRef(false);

	useEffect(() => {
		if (craftPlan && !didSet.current) {
			setItems(craftPlan);
			didSet.current = true;
		}
	}, [craftPlan, setItems]);

	const totalResources = selectTotalResources(
		useResourceCalculatorStore.getState(),
	);

	const parentRef = useRef<HTMLDivElement>(null);

	const rowVirtualizer = useVirtualizer({
		count: items.length,
		getScrollElement: () => parentRef.current,
		estimateSize: () => 64,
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
								onClick={() => {}}
							>
								<Save className="size-4" />
							</Button>
							{/* Share */}
							<Button
								variant="ghost"
								size="icon"
								className="shrink-0"
								onClick={() => {}}
							>
								<Share className="size-4 text-green-400/90" />
							</Button>
							{/* Delete All */}
							<Button
								variant="ghost"
								size="icon"
								className="shrink-0"
								onClick={reset}
							>
								<Trash2 className="size-4 text-red-400/90" />
							</Button>
						</div>
					)}
				</div>
			</CardHeader>

			<CardContent className="flex-1 px-4 min-h-0">
				<ScrollArea className="h-full">
					<div ref={parentRef} className="h-full overflow-y-auto px-4">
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
											iconSize="md"
											name={item.name}
											iconUrl={item.icon_url}
											quantity={item.quantity}
											resources={item.resources}
											onAdd={() => addItem(item)}
											onSubtract={() => subItem(item)}
											onUpdateQuantity={(newQuantity) =>
												updateQuantity(item, newQuantity)
											}
										/>
										<Separator className="bg-border/50 my-2" />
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
