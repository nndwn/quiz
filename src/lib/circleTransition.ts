import * as React from "react";

export function runCircleTransition(
    event: React.MouseEvent<HTMLElement>,
    updateDom: () => void,
    duration = 400,
): void {
    const prefersReducedMotion =
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (prefersReducedMotion || typeof doc.startViewTransition !== "function") {
        updateDom();
        return;
    }

    let x = event.clientX;
    let y = event.clientY;

    // Fallback jika dipicu keyboard (clientX/clientY === 0)
    if (x === 0 && y === 0) {
        const rect = event.currentTarget.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
    }

    const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
    );

    const transition = doc.startViewTransition(() => {
        updateDom();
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
                duration,
                easing: "ease-in-out",
                pseudoElement: "::view-transition-new(root)",
            },
        );
    });
}