/* src/ui/components/SiteHeader.test.tsx */
import {fireEvent, render, screen}  from "@testing-library/react";
import { afterEach, describe, expect, it, vi} from "vitest";
import SiteHeader, {type NavItem} from "./SiteHeader.tsx";

const sampleNavItems: NavItem[] = [
    {label: "Beranda",  href: "/"},
    {label: "Privasi", href: "/privasi"},
    {label: "Ekstenal", href: "https://example.com", external: true}
];

describe("SiteHeader", ()=>{
   afterEach(()=> {
       document.body.style.overflow = "";
       vi.resetAllMocks();
   })
});

it("merender item navigasi dinamis dan menonaktifkan tabIndex saat tertutup", () =>{
   render(
       <SiteHeader
         activeTheme="light"
         onCycleTheme={vi.fn()}
         navItems={sampleNavItems}
       />)
});

const drawer = document.getElementById("site-mobile-menu");
expect(drawer).not.toBeNull();
expect(drawer).toHaveAttribute("aria-hidden", "true");

const homeLink = screen.getByRole("link", {name: "Beranda"});
const extLink = screen.getByRole("link", {name: "External"});
expect(homeLink).toHaveAttribute("tabindex", -1);
expect(extLink).toHaveAttribute("target", "_blank");
expect(extLink).toHaveAttribute("rel", "noreferrer");