/*src/lib/theme.ts*/
export type ThemePreference = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

export const themePreferenceStorageKey  = "skd-cpns-theme";
export const defaultThemeMaxAgeMs = 30 * 24 * 60 * 60 * 1000;

interface StoredThemePreference {
    value: Exclude<ThemePreference, "system">;
    expiresAt: number;
}

export function readThemePreference(): ThemePreference{
    try {
        const preference = localStorage.getItem(themePreferenceStorageKey);
        if (preference === "light" || preference === "dark"){
            return preference;
        }
    } catch {
        return "system";
    }
    return  "system";
}

export function writeThemePreference(
    preference: ThemePreference,
    maxAgeMs = defaultThemeMaxAgeMs,
    now = Date.now(),
): void {
    try {
        if (preference === "system") {
            localStorage.removeItem(themePreferenceStorageKey);
            return;
        }

        const payload: StoredThemePreference = {
            value: preference,
            expiresAt: now + maxAgeMs,
        };
        localStorage.setItem(themePreferenceStorageKey, JSON.stringify(payload));
    } catch {
        // Abaikan jika storage tidak tersedia
    }
}

export function resolveThemePreference(
    preference : ThemePreference,
    systemPrefersDark : boolean,
): ResolvedTheme {
    if (preference === "system") {
        return systemPrefersDark ? "dark" : "light";
    }
    return preference;
}

export function getNextThemePreference(
    _preference: ThemePreference,
    activeTheme: ResolvedTheme,
): ThemePreference {
    return activeTheme === "dark" ? "light" : "dark";
}