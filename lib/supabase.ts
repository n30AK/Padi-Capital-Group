/**
 * Koneksi ke Supabase untuk formulir kontak.
 *
 * Kunci di bawah adalah *publishable key*: kunci publik yang memang dirancang
 * untuk disematkan di kode sisi klien. Keamanan data ditentukan oleh Row Level
 * Security di Supabase — tabel `contact_messages` hanya mengizinkan `INSERT`,
 * sehingga pengunjung tidak dapat membaca pesan orang lain.
 */

const DEFAULT_SUPABASE_URL = "https://crxivtimuptgcrjgwhfz.supabase.co";
const DEFAULT_SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_FyaNUFMzR9xpWPwcJaoz3Q_aE6leoni";

export const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || DEFAULT_SUPABASE_URL;

export const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  DEFAULT_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey);

export type ContactMessageInput = {
  name: string;
  organization?: string;
  email: string;
  topic: "umum" | "kemitraan" | "media" | "karier";
  subject: string;
  message: string;
};

/**
 * Mengirim satu pesan kontak ke Supabase melalui REST API.
 * Melempar `Error` dengan pesan yang sudah ramah pengguna bila gagal.
 */
export async function submitContactMessage(input: ContactMessageInput): Promise<void> {
  if (!isSupabaseConfigured) {
    throw new Error("Layanan pesan belum tersedia. Silakan coba lagi nanti.");
  }

  const response = await fetch(`${supabaseUrl}/rest/v1/contact_messages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: supabasePublishableKey,
      Authorization: `Bearer ${supabasePublishableKey}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      name: input.name,
      organization: input.organization?.trim() || null,
      email: input.email,
      topic: input.topic,
      subject: input.subject,
      message: input.message,
      source: "website",
      user_agent: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 400) : null,
    }),
  });

  if (!response.ok) {
    let detail = "";
    try {
      const payload = (await response.json()) as { message?: string; hint?: string };
      detail = payload.message ?? "";
    } catch {
      detail = "";
    }

    if (response.status === 429) {
      throw new Error("Terlalu banyak pengiriman. Silakan coba beberapa saat lagi.");
    }
    if (response.status === 400 || response.status === 422) {
      throw new Error("Sebagian data belum sesuai. Periksa kembali isian Anda lalu kirim lagi.");
    }
    if (detail) {
      throw new Error(`Pesan belum tersimpan: ${detail}`);
    }
    throw new Error("Pesan belum dapat dikirim. Silakan coba lagi.");
  }
}
