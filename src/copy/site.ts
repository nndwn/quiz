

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
        light : "Tema terang aktif. Beralih ke mode gelap",
        dark : "Tema gelap aktif. Beralih ke mode terang",
    }
} as const