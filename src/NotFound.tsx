import {useTheme} from "./hook/useTheme.ts";

import * as React from "react";
import {runCircleTransition} from "./lib/circleTransition.ts";
import SiteHeader from "./ui/components/SiteHeader.tsx";
import SiteError from "./ui/components/SiteError.tsx";
import {Site} from "./copy/site.ts";


export default function NotFound() {
    const { activeTheme, cycleTheme } = useTheme();
    const themeActionLabel = activeTheme === "dark" ? Site.theme.dark : Site.theme.light;

    function handleChangeTheme(event : React.MouseEvent<HTMLButtonElement>) {
        runCircleTransition(event, () => {
            cycleTheme()
        })
    }
    return (
        <div className="appShell" data-screen="error">
            <SiteHeader
                labelTheme={themeActionLabel}
                onCycleTheme={handleChangeTheme}
            />

            <SiteError code="not_found"/>
        </div>
    );
}