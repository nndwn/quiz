import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { describe, expect, it, vi } from "vitest";
import ExamQuestion, { type ExamQuestionProps } from "./ExamQuestion.tsx";

const sampleQuestion: ExamQuestionProps = {
    nomorSoal: 3,
    soal: "Apa ibu kota Indonesia?",
    pilihanA: "Bandung",
    pilihanB: "Jakarta",
    pilihanC: "Surabaya",
    pilihanD: "Yogyakarta",
    pilihanE: "Medan",
};

describe("ExamQuestion", () => {
    it("menampilkan pilihan berlabel a sampai e dan memungkinkan memilih satu jawaban", () => {
        const onAnswerChange = vi.fn();
        render(<ExamQuestion {...sampleQuestion} onAnswerChange={onAnswerChange} />);

        const options = screen.getAllByRole("radio");
        expect(options).toHaveLength(5);
        expect(screen.getByRole("radio", { name: "b Jakarta" })).toBeInTheDocument();

        fireEvent.click(screen.getByRole("radio", { name: "b Jakarta" }));

        expect(screen.getByRole("radio", { name: "b Jakarta" })).toBeChecked();
        expect(onAnswerChange).toHaveBeenCalledWith("b");
        expect(screen.getByText("Jawaban b dipilih")).toBeInTheDocument();
    });

    it("menampilkan dan memungkinkan pemilihan opsi dengan teks panjang", () => {
        const longOptionsQuestion: ExamQuestionProps = {
            ...sampleQuestion,
            pilihanA: "Memecah aplikasi menjadi komponen kecil dengan tanggung jawab yang jelas dan mudah diuji secara terpisah.",
            pilihanB: "Menempatkan seluruh tampilan, validasi, dan pemrosesan data di dalam satu komponen utama agar semuanya terkumpul.",
            pilihanC: "Menggandakan kode dari fitur yang sudah ada setiap kali membuat halaman baru supaya implementasi lebih cepat.",
            pilihanD: "Menghapus struktur komponen dan menggunakan satu berkas besar agar perpindahan antarbagian tidak diperlukan.",
            pilihanE: "Menambahkan abstraksi untuk setiap baris kode tanpa mempertimbangkan kebutuhan fitur maupun pemeliharaan.",
        };

        render(<ExamQuestion {...longOptionsQuestion} />);

        expect(screen.getByText(longOptionsQuestion.pilihanA)).toBeInTheDocument();
        const longOption = screen.getByRole("radio", {
            name: `e ${longOptionsQuestion.pilihanE}`,
        });

        fireEvent.click(longOption);

        expect(longOption).toBeChecked();
        expect(screen.getByText("Jawaban e dipilih")).toBeInTheDocument();
    });
});