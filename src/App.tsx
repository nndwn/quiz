/* src/App.tsx */
import "./ui/styles/theme.css";
import { useTheme } from "./hook/useTheme.ts";
import SiteHeader from "./ui/components/SiteHeader.tsx";
import SiteHomepage, { type QuestionStatItem } from "./ui/components/SiteHomepage.tsx";
import Loading from "./ui/components/Loading.tsx";
import { runCircleTransition } from "./lib/circleTransition.ts";
import { useState } from "react";
import * as React from "react";
import SiteError from "./ui/components/SiteError.tsx";
import type { ErrorCode } from "./copy/error.ts";
import SiteExam from "./ui/components/SiteExam.tsx";
import {Site} from "./copy/site.ts";

type ScreenState = "home" | "loading" | "exam" | "error";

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
    const [screen, setScreen] = useState<ScreenState>("exam");
    const [errorCode, setErrorCode] = useState<ErrorCode>("manifest_corrupt");
    const themeActionLabel =
        activeTheme === "dark"
            ? Site.theme.dark
            : Site.theme.light;

    function handleStartExam(event: React.MouseEvent<HTMLButtonElement>) {
        runCircleTransition(event, () => {
            setScreen("exam");
        });
    }

    function handleChangeTheme(event: React.MouseEvent<HTMLButtonElement>) {
        runCircleTransition(event, () => {
            cycleTheme();
        });
    }

    return (
        <main className="layout appShell" data-screen={screen}>
            {screen !== "exam" && (
                <SiteHeader
                    labelTheme={themeActionLabel}
                    onCycleTheme={handleChangeTheme}
                />
            )}

            {screen === "loading" && <Loading />}

            {screen === "exam" && (
                <SiteExam
                    labelTheme={themeActionLabel}
                    defaultSidebarOpen={true}
                    onExitExam={() => setScreen("home")}
                    onCycleTheme={handleChangeTheme}
                />
            )}

            {screen === "error" && (
                <SiteError
                    code={errorCode}
                    onRetry={() => setScreen("loading")}
                    onHome={() => setScreen("home")}
                />
            )}

            {screen === "home" && (
                <SiteHomepage
                    stats={initialStats}
                    durationMinutes={EXAM_CONFIG.durationMinutes}
                    passingGrade={EXAM_CONFIG.passingGrade}
                    totalQuestions={EXAM_CONFIG.questionCount}
                    onStartExam={handleStartExam}
                />
            )}
        </main>
    );
}