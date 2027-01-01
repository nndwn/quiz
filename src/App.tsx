/*src/App.tsx*/
import "./ui/styles/theme.css";
import { useTheme } from "./hook/useTheme.ts";
import SiteHeader from "./ui/components/SiteHeader.tsx";
import SiteHomepage, {type QuestionStatItem } from "./ui/components/SiteHomepage.tsx";
import Loading from "./ui/components/Loading.tsx";
import {runCircleTransition} from "./lib/circleTransition.ts";
import {useEffect, useState} from "react";
import * as React from "react";
import SiteError from "./ui/components/SiteError.tsx";
import type {ErrorCode} from "./copy/error.ts";

type ScreenState = "home" | "loading" | "error";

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

const SIMULATED_ERROR_DELAY_MS = 1800;

export default function App() {
    const { activeTheme, cycleTheme } = useTheme();
    const [screen, setScreen] = useState<ScreenState>("home");
    const [errorCode, setErrorCode] = useState<ErrorCode>("manifest_corrupt");

    function handleStartExam(event: React.MouseEvent<HTMLButtonElement>) {
        setErrorCode("manifest_corrupt");
        runCircleTransition(event, () => {
            setScreen("loading");
        });
    }

    function handleChangeTheme(event: React.MouseEvent<HTMLButtonElement>) {
        runCircleTransition(event, () => {
            cycleTheme();
        });
    }

    useEffect(() => {
        if (screen !== "loading") return;

        const timerId = window.setTimeout(() => {
            setScreen("error");
        }, SIMULATED_ERROR_DELAY_MS);

        return () => window.clearTimeout(timerId);
    }, [screen]);

    return (
        <div className="appShell" data-screen={screen}>
            <SiteHeader
                activeTheme={activeTheme}
                onCycleTheme={handleChangeTheme}
            />

            {screen === "loading" && <Loading />}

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
        </div>
    );
}