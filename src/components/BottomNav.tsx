import { Link, useLocation } from "wouter-preact";
import '../styles/bottom-nav.css'

const NAV_ITEMS = [
	{ href: "/", label: "menu", ariaLabel: "Menu" },
	{ href: "/plan", label: "plan", ariaLabel: "Plan" },
	{ href: "/list", label: "list", ariaLabel: "List" },
	{ href: "/log", label: "log", ariaLabel: "Log" }
];

const NAV_PATHS = NAV_ITEMS.map((item) => item.href);

export default function BottomNav() {
	const [location] = useLocation();

	// Only display nav on four main paths
	if (!NAV_PATHS.includes(location)) {
		return null;
	}

	return (
		<nav class="bottom-nav" >
			{NAV_ITEMS.map(({ href, label, ariaLabel }) => {
				const isActive = location === href;

				return (
					<Link href={href} class={`nav-link ${isActive ? 'active' : ''}`} aria-label={ariaLabel}>
						{label}
					</Link>
				)
			})}
		</nav >
	)
}