import { Link } from "@tanstack/react-router";
import { ThemeToggle } from "./global/theme-toggle";

export default function Header() {
	return (
		<header className="border-b">
			<div className=" flex h-16 items-center justify-between px-4">
				<ThemeToggle />
				<Link to="/" className="flex items-center space-x-2">
					<h1 className="text-2xl font-bold">Arktools</h1>
				</Link>
				<nav className="flex items-center space-x-4">
					<Link
						to="/resource-calculator"
						className="text-sm font-medium transition-colors hover:text-primary"
						activeProps={{
							className: "text-sm font-medium text-primary",
						}}
					>
						Resource Calculator
					</Link>
				</nav>
			</div>
		</header>
	);
}
