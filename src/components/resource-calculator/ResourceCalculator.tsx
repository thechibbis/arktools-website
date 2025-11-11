import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { useTRPC } from "@/integrations/trpc/react";
import { CraftableList } from "./CraftableList";
import { CraftPlan } from "./CraftPlan";

export function ResourceCalculator(props: { craft_plan_id?: string }) {
	const [searchQuery, setSearchQuery] = useState("");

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
			<div className="flex flex-col md:max-w-[400px] w-full flex-1 min-w-0 min-h-0">
				<CraftableList
					items={filteredItems}
					searchQuery={searchQuery}
					onSearchQueryChange={setSearchQuery}
				/>
			</div>

			<div className="flex flex-col flex-1 min-w-0 min-h-0">
				<CraftPlan craft_plan_id={props.craft_plan_id} />
			</div>
		</div>
	);
}
