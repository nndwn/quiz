import type { ResolvedTheme } from "../../lib/theme.ts";
import header from "./header.module.css";
import * as React from "react";
import { useEffect, useRef, useState } from "react";

export interface NavItem {
    label: string;
    href: string;
    external?: boolean;
}

interface SiteHeaderProps {
    activeTheme: ResolvedTheme;
    onCycleTheme: () => void;
    navItems?: NavItem[];
}

function ThemeAndRepoActions({
                                 themeActionLabel,
                                 onToggleTheme,
                             }: {
    themeActionLabel: string;
    onToggleTheme: (event: React.MouseEvent<HTMLButtonElement>) => void;
}) {
    return (
        <>
            <button
                className={header.menuButton}
                aria-label={themeActionLabel}
                onClick={onToggleTheme}
                type="button"
            >
                    <span
                        className={`${header.themeButton} ${header.themeDark} ${header.coverImage} ${header.absolutePosition}`}
                        aria-hidden="true"
                    />
                <span
                    className={`${header.themeButton} ${header.themeLight} ${header.coverImage} ${header.absolutePosition}`}
                    aria-hidden="true"
                />
            </button>

            <a
                className={header.menuButton}
                target="_blank"
                href="https://github.com/nndwn/quiz"
                rel="noreferrer"
                aria-label="Repositori GitHub"
            >
                    <span
                        className={`${header.coverImage} ${header.absolutePosition} ${header.githubLogo}`}
                        aria-hidden="true"
                    />
            </a>
        </>
    );
}

export default function SiteHeader({
    activeTheme,
    onCycleTheme,
    navItems = [],
}: SiteHeaderProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement | null>(null);
    const hamburgerRef = useRef<HTMLButtonElement | null>(null);

    const nameSite = "Cuma Simulasi Ujian CPNS";
    const themeActionLabel =
        activeTheme === "dark"
            ? "Tema gelap aktif. Beralih ke mode terang"
            : "Tema terang aktif. Beralih ke mode gelap";

    useEffect(() => {
        if (!isMenuOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        function handlePointerDown(event: MouseEvent) {
            const target = event.target as Node;
            if (
                menuRef.current &&
                !menuRef.current.contains(target) &&
                hamburgerRef.current &&
                !hamburgerRef.current.contains(target)
            ) {
                setIsMenuOpen(false);
            }
        }

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setIsMenuOpen(false);
                hamburgerRef.current?.focus();
            }
        }

        document.addEventListener("mousedown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("mousedown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isMenuOpen]);

    function handleToggle(event: React.MouseEvent<HTMLButtonElement>) {
        const prefersReducedMotion =
            typeof window !== "undefined" &&
            typeof window.matchMedia === "function" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (prefersReducedMotion || !("startViewTransition" in document)) {
            onCycleTheme();
            return;
        }

        const x = event.clientX;
        const y = event.clientY;
        const endRadius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y),
        );

        const transition = document.startViewTransition(() => {
            onCycleTheme();
        });

        transition.ready.then(() => {
            document.documentElement.animate(
                {
                    clipPath: [
                        `circle(0px at ${x}px ${y}px)`,
                        `circle(${endRadius}px at ${x}px ${y}px)`,
                    ],
                },
                {
                    duration: 400,
                    easing: "ease-in-out",
                    pseudoElement: "::view-transition-new(root)",
                },
            );
        });
    }

    return (
        <header className={header.naviContainer}>
            <nav className={header.naviWrapper}>
                <a
                    className={`${header.brandLink} ${header.inlineFlex}`}
                    href="/"
                    aria-label={`${nameSite} beranda`}
                >
                    <span className={`${header.brandLogo} ${header.coverImage}`} />
                    <span>{nameSite}</span>
                </a>

                <div
                    className={header.inlineFlex}
                    data-menu-open={isMenuOpen ? "true" : undefined}
                >
                    <div className={`${header.inlineFlex} ${header.desktopActions}`}>
                        <ThemeAndRepoActions
                            themeActionLabel={themeActionLabel}
                            onToggleTheme={handleToggle}
                        />
                    </div>


                    <button
                        ref={hamburgerRef}
                        type="button"
                        className={header.menuButton}
                        aria-label={isMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
                        aria-expanded={isMenuOpen}
                        aria-controls="site-mobile-menu"
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                    >
                        <span className={header.line} />
                        <span className={header.line} />
                        <span className={header.line} />
                    </button>

                    <div
                        id="site-mobile-menu"
                        ref={menuRef}
                        className={`${header.sidebarMenu} ${isMenuOpen ? header.sidebarMenuOpen : ""}`}
                        aria-hidden={!isMenuOpen}
                        inert={!isMenuOpen}
                    >
                        <div className={`${header.inlineFlex} ${header.drawerTopBar}`}>
                            <ThemeAndRepoActions
                                themeActionLabel={themeActionLabel}
                                onToggleTheme={handleToggle}
                            />
                        </div>
                        {navItems.map((item, index) => (
                            <a
                                key={item.href}
                                href={item.href}
                                target={item.external ? "_blank" : undefined}
                                rel={item.external ? "noreferrer" : undefined}
                                tabIndex={isMenuOpen ? 0 : -1}
                                style={{ "--item-index": index } as React.CSSProperties}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>
                </div>
            </nav>
        </header>
    );
}