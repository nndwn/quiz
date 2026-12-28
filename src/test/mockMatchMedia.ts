import { vi } from "vitest";

const DARK_MEDIA_QUERY = "(prefers-color-scheme: dark)";

export interface MatchMediaController {
    setMatches: (next: boolean) => void;
    removeEventListenerSpy: ReturnType<typeof vi.fn>;
    removeListenerSpy: ReturnType<typeof vi.fn>;
}

export function installMatchMediaMock(options?: {
    initialMatches?: boolean;
    legacyOnly?: boolean;
}): MatchMediaController {
    let matches = options?.initialMatches ?? false;
    const changeListeners = new Set<() => void>();
    const legacyListeners = new Set<() => void>();

    const removeEventListenerSpy = vi.fn((event: string, cb: () => void) => {
        if (event === "change") changeListeners.delete(cb);
    });
    const removeListenerSpy = vi.fn((cb: () => void) => {
        legacyListeners.delete(cb);
    });

    const createMediaQueryList = () => {
        const mediaQueryList: Record<string, unknown> = {
            media: DARK_MEDIA_QUERY,
            onchange: null,
            dispatchEvent: vi.fn(),
        };

        Object.defineProperty(mediaQueryList, "matches", {
            enumerable: true,
            configurable: true,
            get: () => matches,
        });

        if (options?.legacyOnly) {
            mediaQueryList.addListener = vi.fn((cb: () => void) => {
                legacyListeners.add(cb);
            });
            mediaQueryList.removeListener = removeListenerSpy;
        } else {
            mediaQueryList.addEventListener = vi.fn((event: string, cb: () => void) => {
                if (event === "change") changeListeners.add(cb);
            });
            mediaQueryList.removeEventListener = removeEventListenerSpy;
        }

        return mediaQueryList;
    };

    vi.stubGlobal("matchMedia", vi.fn(createMediaQueryList));

    return {
        setMatches(next: boolean) {
            matches = next;
            changeListeners.forEach((cb) => cb());
            legacyListeners.forEach((cb) => cb());
        },
        removeEventListenerSpy,
        removeListenerSpy,
    };
}