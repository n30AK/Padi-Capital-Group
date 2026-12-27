"use client";

import { useState } from "react";
import { AlertCircle, ArrowUpRight, Check, Loader2, Lock } from "lucide-react";
import { submitContactMessage, type ContactMessageInput } from "@/lib/supabase";

const topics: Array<{ value: ContactMessageInput["topic"]; label: string }> = [
  { value: "umum", label: "Pertanyaan umum" },
  { value: "kemitraan", label: "Kemitraan & investasi" },
  { value: "media", label: "Media & publikasi" },
  { value: "karier", label: "Karier" },
];

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm({ defaultTopic = "umum" }: { defaultTopic?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const initialTopic = topics.some((topic) => topic.value === defaultTopic) ? defaultTopic : "umum";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot: bot biasanya mengisi kolom tak terlihat ini.
    if (String(data.get("perusahaan_tambahan") ?? "").trim() !== "") {
      setStatus("success");
      return;
    }

    setStatus("submitting");
    setError("");

    try {
      await submitContactMessage({
        name: String(data.get("nama") ?? "").trim(),
        organization: String(data.get("organisasi") ?? "").trim(),
        email: String(data.get("email") ?? "").trim(),
        topic: String(data.get("topik") ?? "umum") as ContactMessageInput["topic"],
        subject: String(data.get("subjek") ?? "").trim(),
        message: String(data.get("pesan") ?? "").trim(),
      });
      form.reset();
      setStatus("success");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Pesan belum dapat dikirim. Silakan coba lagi.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex min-h-[520px] flex-col items-start justify-center rounded-2xl bg-forest-deep p-8 text-rice md:p-12">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-gold text-forest"><Check className="h-7 w-7" /></span>
        <p className="eyebrow mt-10 text-gold">Pesan terkirim</p>
        <h2 className="mt-4 text-3xl font-medium tracking-[-0.04em]">Terima kasih telah menghubungi kami.</h2>
        <p className="mt-5 max-w-md text-sm leading-7 text-rice/60">Pesan Anda telah tercatat dan akan ditinjau oleh tim. Respons diberikan melalui email yang Anda cantumkan, sesuai urutan pesan masuk.</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-gold mt-8">Kirim pesan lain</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative rounded-2xl border border-ink/10 bg-cream p-6 md:p-10">
      <div className="flex items-start gap-3 rounded-xl bg-forest/5 p-4 text-xs leading-5 text-ink/65">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-moss" />
        <p><strong className="text-forest">Data Anda terjaga.</strong> Pesan hanya digunakan untuk menindaklanjuti komunikasi ini. Jangan sertakan informasi rahasia atau data pribadi yang bersifat sensitif.</p>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="perusahaan_tambahan">Jangan diisi</label>
        <input id="perusahaan_tambahan" name="perusahaan_tambahan" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <label className="block"><span className="mb-2 block text-xs font-semibold text-forest">Nama lengkap <span className="text-gold-deep">*</span></span><input required name="nama" autoComplete="name" minLength={2} maxLength={120} placeholder="Nama Anda" className="field" /></label>
        <label className="block"><span className="mb-2 block text-xs font-semibold text-forest">Organisasi</span><input name="organisasi" autoComplete="organization" maxLength={160} placeholder="Perusahaan / institusi" className="field" /></label>
        <label className="block"><span className="mb-2 block text-xs font-semibold text-forest">Email <span className="text-gold-deep">*</span></span><input required type="email" name="email" autoComplete="email" maxLength={200} placeholder="nama@domain.com" className="field" /></label>
        <label className="block"><span className="mb-2 block text-xs font-semibold text-forest">Topik <span className="text-gold-deep">*</span></span><select required name="topik" defaultValue={initialTopic} className="field">{topics.map((topic) => <option key={topic.value} value={topic.value}>{topic.label}</option>)}</select></label>
      </div>
      <label className="mt-6 block"><span className="mb-2 block text-xs font-semibold text-forest">Subjek <span className="text-gold-deep">*</span></span><input required name="subjek" minLength={3} maxLength={200} placeholder="Ringkasan singkat" className="field" /></label>
      <label className="mt-6 block"><span className="mb-2 block text-xs font-semibold text-forest">Pesan <span className="text-gold-deep">*</span></span><textarea required name="pesan" rows={6} minLength={10} maxLength={5000} placeholder="Sampaikan konteks dan maksud komunikasi Anda." className="field resize-y" /></label>

      {status === "error" && (
        <div role="alert" className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-xs leading-5 text-red-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <div className="mt-7 flex flex-col items-start justify-between gap-5 border-t border-ink/10 pt-7 sm:flex-row sm:items-center">
        <p className="max-w-sm text-[0.65rem] leading-5 text-ink/65">Dengan mengirim formulir, Anda menyetujui pesan dicatat untuk keperluan komunikasi dengan Padi Capital Group.</p>
        <button type="submit" disabled={status === "submitting"} className="btn btn-primary shrink-0 disabled:cursor-not-allowed disabled:opacity-70">
          {status === "submitting" ? (<><Loader2 className="h-4 w-4 animate-spin" /> Mengirim…</>) : (<>Kirim Pesan <ArrowUpRight className="h-4 w-4" /></>)}
        </button>
      </div>
    </form>
  );
}
