/*src/hook/useTheme.ts*/
import {
    getNextThemePreference,
    readThemePreference,
    type ResolvedTheme,
    resolveThemePreference,
    type ThemePreference,
    themePreferenceStorageKey, writeThemePreference
} from "../lib/theme.ts";
import {useCallback, useEffect, useState} from "react";

const DARK_MEDIA_QUERY = "(prefers-color-scheme: dark)";

function getSystemPrefersDark(): boolean {
    if (typeof  window === "undefined" || typeof window.matchMedia !== "function"){
        return false;
    }
    return Boolean(window.matchMedia(DARK_MEDIA_QUERY)?.matches);
}

export interface UseThemeResult {
    themePreference: ThemePreference;
    activeTheme: ResolvedTheme;
    systemPrefersDark : boolean;
    setThemePreference : (preference : ThemePreference) => void;
    cycleTheme: () => void;
}

export function useTheme(): UseThemeResult {
    const [themePreference, setThemePreference] = useState<ThemePreference>(()=>
        readThemePreference()
    );
    const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(()=>
        getSystemPrefersDark()
    );
    const activeTheme = resolveThemePreference(themePreference, systemPrefersDark);

    useEffect(()=> {
        if (typeof window === "undefined" || typeof window.matchMedia !== "function"){
            return;
        }
        const mediaQuery = window.matchMedia(DARK_MEDIA_QUERY);
        if (!mediaQuery) return;
        const updateSystemTheme = () => {
            setSystemPrefersDark(Boolean(mediaQuery.matches));
        };
        updateSystemTheme();

        if (typeof mediaQuery.addEventListener === "function") {
            mediaQuery.addEventListener("change", updateSystemTheme);
            return () => {
              mediaQuery.removeEventListener?.("change", updateSystemTheme);
            };
        }

        mediaQuery.addListener?.(updateSystemTheme);
        return () => {
          mediaQuery.removeListener?.(updateSystemTheme);
        };
    },[]);

    useEffect(() => {
        if (typeof document !== "undefined") {
            document.documentElement.dataset.theme = activeTheme;
            document.documentElement.style.colorScheme = activeTheme;
        }

        try {
            if (themePreference === "system") {
                writeThemePreference(themePreference);
            } else {
                localStorage.setItem(themePreferenceStorageKey, themePreference);
            }
        } catch {
            // Theme remains active for this session if storage is unavailable
        }
    }, [activeTheme, themePreference]);

    const cycleTheme = useCallback(() => {
        setThemePreference((current) => {
            const currentResolved = resolveThemePreference(current, systemPrefersDark);
            return getNextThemePreference(current, currentResolved);
        });
    }, [systemPrefersDark]);

    return {
        themePreference,
        activeTheme,
        systemPrefersDark,
        setThemePreference,
        cycleTheme,
    };
}