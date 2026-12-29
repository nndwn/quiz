
import "./ui/styles/App.css";
import { useTheme } from "./hook/useTheme.ts";
import SiteHeader, { type NavItem } from "./ui/components/SiteHeader.tsx";
import SiteHomepage, {type QuestionStatItem } from "./ui/components/SiteHomepage.tsx";
const NAV_ITEMS: NavItem[] = [
    { label: "Beranda", href: "/" },
    { label: "Privasi", href: "/privacy" },
];

const initialStats: QuestionStatItem[] = [
    { category: "TWK", count: 300 },
    { category: "TIU", count: 100 },
    { category: "TKP", count: 219 },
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
           <SiteHomepage
                stats={initialStats}
            />
            <footer></footer>
        </>
    );
}