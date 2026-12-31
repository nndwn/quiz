/*src/App.tsx*/
import "./App.css";
import { useTheme } from "./hook/useTheme.ts";
import SiteHeader, { type NavItem } from "./ui/components/SiteHeader.tsx";
import SiteHomepage, {type QuestionStatItem } from "./ui/components/SiteHomepage.tsx";
import Loading from "./ui/components/Loading.tsx";
import {runCircleTransition} from "./lib/circleTransition.ts";
import {useState} from "react";
import * as React from "react";
const NAV_ITEMS: NavItem[] = [
    { label: "Beranda", href: "/" },
    { label: "Privasi", href: "/privacy" },
];

const initialStats: QuestionStatItem[] = [
    { category: "TWK", count: 300 },
    { category: "TIU", count: 100 },
    { category: "TKP", count: 219 },
];

const EXAM_CONFIG = {
    questionCount: 110,
    durationMinutes: 100,
    passingGrade: 311,
} as const;

export default function App() {
    const { activeTheme, cycleTheme } = useTheme();
    const [screen, setScreen] = useState<"home" | "loading">("home");
    const nameSite = "Cuma Simulasi Ujian CPNS";
    function handleStartExam(event: React.MouseEvent<HTMLButtonElement>) {
        runCircleTransition(event, () => {
            setScreen("loading");
        });
    }

    function handleChangeTheme(event : React.MouseEvent<HTMLButtonElement>) {
        runCircleTransition(event, () => {
            cycleTheme()
        })
    }

    return (
        <>

            {screen === "loading" ? (
                <Loading />
            ) : (
                <>
                    <SiteHeader
                        activeTheme={activeTheme}
                        nameSite={nameSite}
                        onCycleTheme={handleChangeTheme}
                        navItems={NAV_ITEMS}
                    />
                    <SiteHomepage
                        stats={initialStats}
                        nameSite={nameSite}
                        durationMinutes={EXAM_CONFIG.durationMinutes}
                        passingGrade={EXAM_CONFIG.passingGrade}
                        totalQuestions={EXAM_CONFIG.questionCount}
                        onStartExam={handleStartExam}
                    />
                </>
            )}


        </>
    );
}