import home from "./SiteHomepage.module.css";
import type {CategoryCode} from "../../types/category.ts";
import {useEffect, useMemo, useRef, useState} from "react";
import img1 from "../../assets/image1.jpg";
import img2 from "../../assets/image2.jpg";
import img3 from "../../assets/image3.jpg";


export interface QuestionStatItem {
    category: CategoryCode;
    count: number;
}

export interface SiteHomepageProps {
    stats: readonly QuestionStatItem[];
}

const CATEGORY_LABELS: Record<CategoryCode, string> = {
    TWK: "Tes Wawasan Kebangsaan",
    TIU: "Tes Intelegensia Umum",
    TKP: "Tes Karakteristik Pribadi",
};

const HERO_BACKGROUNDS = [img1, img2, img3];

function getCategoryCode(code: CategoryCode): string {
    return CATEGORY_LABELS[code];
}

function easeOutCubic(t: number): number {
    return 1 - Math.pow(1 - t, 3);
}

export default function SiteHomepage({ stats }: SiteHomepageProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [animatedCount, setAnimatedCount] = useState<number | null>(null);
    const [labelState, setLabelState] = useState<{
        index: number;
        visible: boolean;
    }>({ index: 0, visible: true });
    const [backgroundState, setBackgroundState] = useState<{
        current: number;
        previous: number | null;
    }>({ current: 0, previous: null });

    const currentCountRef = useRef(stats[0]?.count ?? 0);

    const activeItem = stats[activeIndex] ?? stats[0];
    const displayCount = animatedCount ?? activeItem?.count ?? 0;
    const labelVisible =
        labelState.index === activeIndex ? labelState.visible : false;

    const categoryLabels = useMemo(
        () => stats.map(({ category }) => getCategoryCode(category)),
        [stats]
    );

    useEffect(() => {
        if (
            HERO_BACKGROUNDS.length <= 1 ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            return;
        }

        const timer = window.setInterval(() => {
            setBackgroundState(({ current }) => ({
                current: (current + 1) % HERO_BACKGROUNDS.length,
                previous: current,
            }));
        }, 9000);

        return () => window.clearInterval(timer);
    }, []);

    useEffect(() => {
        if (!activeItem) return;

        const targetCount = activeItem.count;
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        let rafId = 0;
        let holdTimer = 0;
        let nextTimer = 0;
        let cancelled = false;

        if (reducedMotion) {
            rafId = requestAnimationFrame(() => {
                if (cancelled) return;
                currentCountRef.current = targetCount;
                setAnimatedCount(targetCount);
                setLabelState({ index: activeIndex, visible: true });

                if (stats.length <= 1) return;
                holdTimer = window.setTimeout(() => {
                    if (cancelled) return;
                    setActiveIndex((prev) => (prev + 1) % stats.length);
                }, 2200);
            });

            return () => {
                cancelled = true;
                cancelAnimationFrame(rafId);
                clearTimeout(holdTimer);
            };
        }

        const startCount = currentCountRef.current;
        const countDurationMs = 650;
        const startTime = performance.now();

        const stepCount = (now: number) => {
            if (cancelled) return;

            const elapsed = now - startTime;
            const progress = Math.min(elapsed / countDurationMs, 1);
            const eased = easeOutCubic(progress);
            const nextValue = Math.round(
                startCount + (targetCount - startCount) * eased
            );

            currentCountRef.current = nextValue;
            setAnimatedCount(nextValue);

            if (progress < 1) {
                rafId = requestAnimationFrame(stepCount);
                return;
            }

            setLabelState({ index: activeIndex, visible: true });

            if (stats.length <= 1) return;

            holdTimer = window.setTimeout(() => {
                if (cancelled) return;
                setLabelState({ index: activeIndex, visible: false });

                nextTimer = window.setTimeout(() => {
                    if (cancelled) return;
                    setActiveIndex((prev) => (prev + 1) % stats.length);
                }, 220);
            }, 2200);
        };

        rafId = requestAnimationFrame(stepCount);

        return () => {
            cancelled = true;
            cancelAnimationFrame(rafId);
            clearTimeout(holdTimer);
            clearTimeout(nextTimer);
        };
    }, [activeIndex, activeItem, stats.length]);

    return (
        <main className={home.layout}>
            <div className={home.container}>
                <section className={home.startSection}>
                    <div className={home.backgroundTrack} aria-hidden="true">
                        {HERO_BACKGROUNDS.map((src, index) => {
                            const isCurrent = index === backgroundState.current;
                            const isPrevious = index === backgroundState.previous;
                            const slideClass = isCurrent
                                ? home.backgroundActive
                                : isPrevious
                                  ? home.backgroundLeaving
                                  : home.backgroundHidden;

                            return (
                                <div
                                    key={src}
                                    className={`${home.backgroundSlide} ${slideClass}`}
                                >
                                    <img
                                        className={`${home.backgroundImage} ${
                                            isCurrent || isPrevious ? home.backgroundPan : ""
                                        }`}
                                        src={src}
                                        alt=""
                                    />
                                </div>
                            );
                        })}
                    </div>
                    <div className={home.countWrapper}>
                        <div className={`${home.fontSizeHeadline} ${home.headline}`}>
                            Bank Soal
                        </div>
                        <div className={home.countHeadline} aria-live="polite">
                            {displayCount}
                        </div>
                        <div className={home.subHeadlineTrack} aria-live="polite">
                            {categoryLabels.map((label, index) => {
                                const isExiting =
                                    index === labelState.index && !labelState.visible;
                                const isEntering =
                                    index === activeIndex && labelVisible;
                                const animationClass = isExiting
                                    ? home.fadeUpOut
                                    : isEntering
                                      ? home.fadeDownIn
                                      : home.labelHidden;

                                return (
                                    <div
                                        key={`${stats[index].category}-${index}`}
                                        className={`${home.fontSizeHeadline} ${home.subHeadline} ${animationClass}`}
                                        aria-hidden={index !== activeIndex}
                                    >
                                        {label}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
                <section className={home.endSection} />
            </div>
        </main>
    );
}