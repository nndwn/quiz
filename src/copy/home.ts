import type {CategoryCode} from "../types/category.ts";
import img1 from "../assets/image1.jpg";
import img2 from "../assets/image2.jpg";
import img3 from "../assets/image3.jpg";

export const HOMEPAGE_COPY = {
    headline: "Bank Soal",
    summary: "Bank soal dari e-book, buku, dan YouTube. Skor serta kunci jawaban tampil setelah selesai.",
    buttons : {
        start : "Mulai Ujian",
        submitQuestion : "Ajukan Soal"
    },
    categories: {
        TWK: "Tes Wawasan Kebangsaan",
        TIU: "Tes Intelegensia Umum",
        TKP: "Tes Karakteristik Pribadi",
    } satisfies Record<CategoryCode, string>,
} as const;

export const HERO_BACKGROUNDS = [img1, img2, img3];