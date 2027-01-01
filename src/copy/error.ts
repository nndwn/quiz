import {type CopyParams, formatCopy} from "./formatCopy.ts";


export type ErrorCode =
    | "not_found"
    | "storage_full"
    | "manifest_corrupt"
    | "network_error"
    | "unknown";

export interface ErrorCopyEntry {
    title: string;
    message: string;
    hint?: string;
    retryLabel: string;
    homeLabel: string;
    showRetry: boolean;
    showHome: boolean;
}

export const ERROR_COPY = {
    not_found: {
        title: "Halaman tidak ditemukan",
        message: "Alamat atau halaman yang kamu buka tidak tersedia.",
        hint: "Periksa kembali tautan atau kembali ke beranda.",
        retryLabel: "Coba Lagi",
        homeLabel: "Kembali ke Beranda",
        showRetry: false,
        showHome: true,
    },
    storage_full: {
        title: "Penyimpanan browser penuh",
        message: "Data simulasi tidak bisa disimpan karena ruang penyimpanan browser sudah penuh.",
        hint: "Hapus data situs lama atau kosongkan ruang di perangkat, lalu coba lagi.",
        retryLabel: "Coba Lagi",
        homeLabel: "Beranda",
        showRetry: true,
        showHome: true,
    },
    manifest_corrupt: {
        title: "Data paket soal bermasalah",
        message: "Berkas daftar soal (manifest) rusak atau tidak terbaca.",
        hint: "Muat ulang halaman. Jika masih terjadi, beri tahu pengelola.",
        retryLabel: "Muat Ulang",
        homeLabel: "Beranda",
        showRetry: true,
        showHome: true,
    },
    network_error: {
        title: "Koneksi terputus",
        message: "Gagal mengambil data yang dibutuhkan.",
        hint: "Cek koneksi internet kamu lalu coba lagi.",
        retryLabel: "Coba Lagi",
        homeLabel: "Beranda",
        showRetry: true,
        showHome: false,
    },
    unknown: {
        title: "Terjadi kendala",
        message: "Aplikasi mengalami gangguan yang tidak terduga.",
        hint: "Coba muat ulang halaman atau kembali ke beranda.",
        retryLabel: "Muat Ulang",
        homeLabel: "Beranda",
        showRetry: true,
        showHome: true,
    },
} as const satisfies Record<ErrorCode, ErrorCopyEntry>;

export function resolveErrorCopy(
    code: ErrorCode = "unknown",
    params?: CopyParams,
    overrides?: Partial<ErrorCopyEntry>,
) {
    const base = ERROR_COPY[code];

    return {
        title: formatCopy(overrides?.title ?? base.title, params),
        message: formatCopy(overrides?.message ?? base.message, params),
        hint: overrides?.hint ?? base.hint,
        retryLabel: overrides?.retryLabel ?? base.retryLabel,
        homeLabel: overrides?.homeLabel ?? base.homeLabel,
        showRetry: overrides?.showRetry ?? base.showRetry,
        showHome: overrides?.showHome ?? base.showHome,
    };
}