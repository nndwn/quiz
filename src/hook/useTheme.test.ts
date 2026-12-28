import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";
import {themePreferenceStorageKey} from "../lib/theme.ts";
import {installMatchMediaMock} from "../test/mockMatchMedia.ts";
import {useTheme} from "./useTheme.ts";
import { act, renderHook } from "@testing-library/react";

describe("useTheme", ()=>{
    beforeEach(()=>{
        localStorage.clear();
        delete document.documentElement.dataset.theme;
        document.documentElement.style.colorScheme = "";
    });
    afterEach(()=> {
        vi.unstubAllGlobals();
    });

    it("mengikuti tema sistem saat preference 'system' dan menghapus localstorage", () => {
        const mm = installMatchMediaMock({ initialMatches: false });

        const { result } = renderHook(() => useTheme());
        expect(result.current.themePreference).toBe("system");

        act(() => {
            result.current.setThemePreference("dark");
        });
        expect(localStorage.getItem(themePreferenceStorageKey)).toBe("dark");

        act(() => {
            result.current.setThemePreference("system");
        });
        expect(localStorage.getItem(themePreferenceStorageKey)).toBeNull();

        act(() => {
            mm.setMatches(true);
        });
        expect(result.current.activeTheme).toBe("dark");
        expect(document.documentElement.dataset.theme).toBe("dark");
    });

    it ("melakukan cycleTheme: system(light) -> dark -> light -> system", ()=> {
        installMatchMediaMock({initialMatches: false});
        const {result} = renderHook(() => useTheme());
        act(()=> result.current.cycleTheme());
        expect(result.current.themePreference).toBe("dark");
        expect(localStorage.getItem(themePreferenceStorageKey)).toBe("dark");

        act(()=> result.current.cycleTheme());
        expect(result.current.themePreference).toBe("light");
        expect(localStorage.getItem(themePreferenceStorageKey)).toBe("light");

    });

    it("memakai fallback legacy addListener/removeListener saat unmount", () => {
        const mm = installMatchMediaMock({ initialMatches: true, legacyOnly: true });
        const { unmount } = renderHook(() => useTheme());

        unmount();
        expect(mm.removeListenerSpy).toHaveBeenCalledTimes(1);
        expect(mm.removeEventListenerSpy).not.toHaveBeenCalled();
    });

    it("tetap aman jika localStorage melempar error", () => {
        installMatchMediaMock({ initialMatches: false });
        const setItemSpy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
            throw new Error("QuotaExceededError");
        });

        const { result } = renderHook(() => useTheme());
        expect(() => {
            act(() => result.current.setThemePreference("dark"));
        }).not.toThrow();
        expect(document.documentElement.dataset.theme).toBe("dark");

        setItemSpy.mockRestore();
    });

})