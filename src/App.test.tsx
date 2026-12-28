import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";
import {fireEvent, render, screen} from "@testing-library/react";
import {installMatchMediaMock} from "./test/mockMatchMedia.ts";
import App from "./App.tsx";
import '@testing-library/jest-dom/vitest'

describe("App theme toggle", ()=> {
    beforeEach(()=> localStorage.clear());
    afterEach(()=> vi.unstubAllGlobals());
    it("mengubah aria-label tombol dan data-theme saat diklik", () => {
        installMatchMediaMock({ initialMatches: false });
        render(<App />);

        const btn = screen.getByRole("button", {
            name: "Tema terang aktif. Beralih ke mode gelap",
        });
        expect(document.documentElement.dataset.theme).toBe("light");

        fireEvent.click(btn);
        expect(btn).toHaveAccessibleName(
            "Tema gelap aktif. Beralih ke mode terang",
        );
        expect(document.documentElement.dataset.theme).toBe("dark");
    });
})