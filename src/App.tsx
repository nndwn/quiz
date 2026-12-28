
import "./ui/styles/App.css";
import { useTheme } from "./hook/useTheme.ts";
import SiteHeader, { type NavItem } from "./ui/components/SiteHeader.tsx";

const NAV_ITEMS: NavItem[] = [
    { label: "Beranda", href: "/" },
    { label: "Privasi", href: "/privacy" },
];

export default function App() {
    const { activeTheme, cycleTheme } = useTheme();

    return (
        <>
            <SiteHeader
                activeTheme={activeTheme}
                onCycleTheme={cycleTheme}
                navItems={NAV_ITEMS}
            />
            <main />
        </>
    );
}