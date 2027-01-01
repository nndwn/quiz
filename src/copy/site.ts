

export interface NavItem {
    label: string;
    href: string;
    external?: boolean;
}

export const Site = {
    name : "Cuma Simulasi",
    nav : [
        { label: "Beranda", href: "/" },
        { label: "Privasi", href: "/privacy" },
    ] as NavItem[],
    theme : {
        light : "Mode Terang",
        dark : "Mode Gelap",
    }
} as const