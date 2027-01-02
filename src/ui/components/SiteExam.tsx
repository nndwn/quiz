/* src/ui/components/SiteExam.tsx */
import * as React from "react";
import { useState } from "react";
import { EXAM_COPY } from "../../copy/exam.ts";
import style from "./siteExam.module.css";
import ExamQuestion, { type ExamQuestionProps } from "./ExamQuestion.tsx";

export interface SiteExamProps {
    labelTheme: string;
    defaultSidebarOpen?: boolean;
    mobileBreakpointQuery?: string;
    onCycleTheme: (event: React.MouseEvent<HTMLButtonElement>) => void;
    onExitExam?: () => void;
}

const sampleQuestion = {
    nomorSoal: 1,
    soal: "Manakah pendekatan yang paling tepat untuk menjaga aplikasi tetap mudah dikembangkan saat jumlah fitur terus bertambah?",
    pilihanA: "Memecah aplikasi menjadi komponen kecil dengan tanggung jawab yang jelas dan mudah diuji secara terpisah.",
    pilihanB: "Menempatkan seluruh tampilan, validasi, dan pemrosesan data di dalam satu komponen utama agar semuanya terkumpul.",
    pilihanC: "Menggandakan kode dari fitur yang sudah ada setiap kali membuat halaman baru supaya implementasi lebih cepat.",
    pilihanD: "Menghapus struktur komponen dan menggunakan satu berkas besar agar perpindahan antarbagian tidak diperlukan.",
    pilihanE: "Menambahkan abstraksi untuk setiap baris kode tanpa mempertimbangkan kebutuhan fitur maupun pemeliharaan.",
} satisfies ExamQuestionProps;

const DEFAULT_MOBILE_QUERY = "(max-width: 820px)";

function getInitialSidebarOpen(
    defaultSidebarOpen: boolean,
    mobileBreakpointQuery: string,
): boolean {
    if (
        typeof window === "undefined" ||
        typeof window.matchMedia !== "function"
    ) {
        return defaultSidebarOpen;
    }

    return window.matchMedia(mobileBreakpointQuery).matches
        ? false
        : defaultSidebarOpen;
}

export default function SiteExam({
                                     labelTheme,
                                     defaultSidebarOpen = true,
                                     mobileBreakpointQuery = DEFAULT_MOBILE_QUERY,
                                     onCycleTheme,
                                     onExitExam,
                                 }: SiteExamProps) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(() =>
        getInitialSidebarOpen(defaultSidebarOpen, mobileBreakpointQuery),
    );

    return (
        <div
            className={style.wrapper}
            data-sidebar-open={isSidebarOpen ? "true" : "false"}
        >
            <aside
                className={style.sidebar}
                aria-label="Panel navigasi ujian"
                inert={!isSidebarOpen}
            >
                {/* component sidebar nantinya */}
            </aside>

            <header className={style.topbar}>
                <div className={style.optionsWrapper}>
                    <button
                        type="button"
                        className={`btnSecondary ${style.btn}`}
                        aria-expanded={isSidebarOpen}
                        onClick={() => setIsSidebarOpen((prev) => !prev)}
                    >
                        <span
                            className={`${style.icon} ${isSidebarOpen ? style.iconClear : style.iconList}`}
                            aria-hidden="true"
                        />
                        <span>{EXAM_COPY.buttons.timeAndList}</span>
                    </button>

                    <button
                        type="button"
                        className={`btnSecondary ${style.btn} ${style.btnTheme}`}
                        aria-label={labelTheme}
                        onClick={onCycleTheme}
                    >
                        <span
                            className={`${style.icon} ${style.iconTheme}`}
                            aria-hidden="true"
                        />
                        <span>{labelTheme}</span>
                    </button>
                </div>

                {onExitExam && (
                    <button
                        type="button"
                        className={`btnPrimary ${style.btn}`}
                        onClick={onExitExam}
                    >
                        <span>{EXAM_COPY.buttons.finish}</span>
                    </button>
                )}
            </header>

            <main className={style.main}>
                <ExamQuestion {...sampleQuestion} />
            </main>
        </div>
    );
}