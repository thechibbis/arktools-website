import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Item,
	ItemActions,
	ItemContent,
	ItemTitle,
} from "@/components/ui/item";
import type { CraftableResource } from "@/types";
import { ButtonGroup } from "../ui/button-group";
import { ArkItemResources } from "./ArkItemResources";

interface ArkItemProps {
	name: string;
	iconUrl: string;
	quantity?: number;
	resources?: Record<string, CraftableResource>;
	iconSize?: "sm" | "md" | "lg";
	onAdd: () => void;
	onSubtract: () => void;
	onUpdateQuantity: (quantity: number) => void;
	onRemove?: () => void;
}

export function ArkItem({
	name,
	iconUrl,
	quantity,
	resources,
	iconSize = "md",
	onAdd,
	onSubtract,
	onUpdateQuantity,
}: ArkItemProps) {
	const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = Number.parseInt(e.target.value, 10);
		if (!Number.isNaN(value) && value > 0) {
			onUpdateQuantity(value);
		}
	};

	const iconSizeClasses = {
		sm: "size-6",
		md: "size-7",
		lg: "size-10",
	};

	return (
		<Item className="p-0">
			<ItemContent className="flex flex-col gap-2 px-4 md:flex-row md:items-center md:justify-between">
				<div className="flex items-center gap-2 md:gap-4 flex-1">
					<img
						src={`https://ark.wiki.gg/images${iconUrl}`}
						alt={name}
						className={iconSizeClasses[iconSize]}
					/>
					<div className="flex flex-col md:flex-row gap-2 md:gap-4 items-start md:items-center flex-1">
						<ItemTitle className="text-xs text-foreground/90">{name}</ItemTitle>
						<ArkItemResources
							resources={resources}
							quantity={quantity}
							size="md"
						/>
					</div>
				</div>
			</ItemContent>
			<ItemActions className="gap-2">
				{quantity ? (
					<ButtonGroup>
						<Button
							variant="default"
							size="icon"
							onClick={onSubtract}
							className="h-8 w-8"
						>
							<Minus className="h-4 w-4" />
						</Button>
						<Input
							type="number"
							min="1"
							value={quantity}
							onChange={handleQuantityChange}
							className="h-8 w-16 text-xs text-center"
						/>
						<Button
							variant="default"
							size="icon"
							onClick={onAdd}
							className="h-8 w-8"
						>
							<Plus className="h-4 w-4" />
						</Button>
					</ButtonGroup>
				) : (
					<Button
						variant="ghost"
						size="icon"
						onClick={onAdd}
						className="h-8 w-8"
					>
						<Plus className="h-4 w-4" />
					</Button>
				)}
			</ItemActions>
		</Item>
	);
}
