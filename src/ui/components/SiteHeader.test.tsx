/* src/ui/components/SiteHeader.test.tsx */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import SiteHeader, { type NavItem } from "./SiteHeader.tsx";
import "@testing-library/jest-dom/vitest";

const sampleNavItems: NavItem[] = [
    { label: "Beranda", href: "/" },
    { label: "Privasi", href: "/privasi" },
    { label: "Eksternal", href: "https://example.com", external: true }
];

const nameSite = "Cuma Simulasi Ujian CPNS"

describe("SiteHeader", () => {
    afterEach(() => {
        cleanup();
        document.body.style.overflow = "";
        vi.restoreAllMocks();
    });

    it("merender item navigasi dinamis dan menonaktifkan tabIndex saat tertutup", () => {
        render(
            <SiteHeader
                nameSite={nameSite}
                activeTheme="light"
                onCycleTheme={vi.fn()}
                navItems={sampleNavItems}
            />,
        );

        const drawer = document.getElementById("site-mobile-menu");
        expect(drawer).not.toBeNull();
        expect(drawer).toHaveAttribute("aria-hidden", "true");

        const homeLink = screen.getByRole("link", { name: "Beranda", hidden: true });
        const extLink = screen.getByRole("link", { name: "Eksternal", hidden: true });
        expect(homeLink).toHaveAttribute("tabindex", "-1");
        expect(extLink).toHaveAttribute("target", "_blank");
        expect(extLink).toHaveAttribute("rel", "noreferrer");
    });

    it("membuka menu, mengunci scroll body, dan mengembalikan overflow saat ditutup", () => {
        document.body.style.overflow = "auto";
        const { unmount } = render(
            <SiteHeader
                nameSite={nameSite}
                activeTheme="light"
                onCycleTheme={vi.fn()}
                navItems={sampleNavItems}
            />,
        );

        const toggleButton = screen.getByRole("button", {
            name: "Buka menu navigasi",
        });
        fireEvent.click(toggleButton);

        expect(toggleButton).toHaveAttribute("aria-expanded", "true");
        expect(document.body.style.overflow).toBe("hidden");
        expect(
            screen.getByRole("button", { name: "Tutup menu navigasi" }),
        ).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Beranda" })).toHaveAttribute(
            "tabindex",
            "0",
        );

        unmount();
        expect(document.body.style.overflow).toBe("auto");
    });
    it("menutup menu saat klik di luar menuRef dan hamburgerRef", () => {
        render(
            <div>
                <button type="button">Area Luar</button>
                <SiteHeader
                    nameSite={nameSite}
                    activeTheme="light"
                    onCycleTheme={vi.fn()}
                    navItems={sampleNavItems}
                />
            </div>,
        );

        const toggleButton = screen.getByRole("button", {
            name: "Buka menu navigasi",
        });
        fireEvent.click(toggleButton);
        expect(toggleButton).toHaveAttribute("aria-expanded", "true");

        fireEvent.mouseDown(screen.getByRole("button", { name: "Area Luar" }));

        expect(
            screen.getByRole("button", { name: "Buka menu navigasi" }),
        ).toHaveAttribute("aria-expanded", "false");
        expect(document.body.style.overflow).toBe("");
    });

    it("tidak menutup menu saat klik di dalam drawer, lalu menutup saat klik link", () => {
        render(
            <SiteHeader
                nameSite={nameSite}
                activeTheme="light"
                onCycleTheme={vi.fn()}
                navItems={sampleNavItems}
            />,
        );

        fireEvent.click(screen.getByRole("button", { name: "Buka menu navigasi" }));
        const drawer = document.getElementById("site-mobile-menu")!;
        fireEvent.mouseDown(drawer);

        expect(
            screen.getByRole("button", { name: "Tutup menu navigasi" }),
        ).toHaveAttribute("aria-expanded", "true");

        fireEvent.click(screen.getByRole("link", { name: "Privasi" }));
        expect(
            screen.getByRole("button", { name: "Buka menu navigasi" }),
        ).toHaveAttribute("aria-expanded", "false");
    });

    it("menutup menu saat Escape dan mengembalikan fokus ke tombol hamburger", () => {
        render(
            <SiteHeader
                nameSite={nameSite}
                activeTheme="light"
                onCycleTheme={vi.fn()}
                navItems={sampleNavItems}
            />,
        );

        const toggleButton = screen.getByRole("button", {
            name: "Buka menu navigasi",
        });
        fireEvent.click(toggleButton);
        expect(toggleButton).toHaveAttribute("aria-expanded", "true");

        fireEvent.keyDown(document, { key: "Escape" });

        expect(toggleButton).toHaveAttribute("aria-expanded", "false");
        expect(document.activeElement).toBe(toggleButton);
    });

    it("memanggil onCycleTheme dengan aria-label sesuai tema aktif (2-state)", () => {
        const onCycleTheme = vi.fn();
        const { rerender } = render(
            <SiteHeader  nameSite={nameSite} activeTheme="light" onCycleTheme={onCycleTheme} />,
        );

        const lightBtn = screen.getByRole("button", {
            name: "Tema terang aktif. Beralih ke mode gelap",
        });
        fireEvent.click(lightBtn);
        expect(onCycleTheme).toHaveBeenCalledTimes(1);

        rerender(<SiteHeader  nameSite={nameSite} activeTheme="dark" onCycleTheme={onCycleTheme} />);

        const darkBtn = screen.getByRole("button", {
            name: "Tema gelap aktif. Beralih ke mode terang",
        });
        fireEvent.click(darkBtn);
        expect(onCycleTheme).toHaveBeenCalledTimes(2);
    });
});