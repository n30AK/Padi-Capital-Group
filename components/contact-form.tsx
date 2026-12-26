"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Info } from "lucide-react";

const topics = [
  { value: "umum", label: "Pertanyaan umum" },
  { value: "kemitraan", label: "Kemitraan & investasi" },
  { value: "media", label: "Media & publikasi" },
  { value: "karier", label: "Karier" },
];

export function ContactForm({ defaultTopic = "umum" }: { defaultTopic?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const initialTopic = topics.some((topic) => topic.value === defaultTopic) ? defaultTopic : "umum";

  if (submitted) {
    return (
      <div className="flex min-h-[520px] flex-col items-start justify-center rounded-2xl bg-forest-deep p-8 text-rice md:p-12">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-gold text-forest"><Check className="h-7 w-7" /></span>
        <p className="eyebrow mt-10 text-gold">Pratinjau berhasil</p>
        <h2 className="mt-4 text-3xl font-medium tracking-[-0.04em]">Formulir siap digunakan.</h2>
        <p className="mt-5 max-w-md text-sm leading-7 text-rice/60">Terima kasih. Ini adalah demonstrasi antarmuka: <strong className="text-rice">tidak ada data yang dikirim atau disimpan.</strong> Formulir akan terhubung ke kanal resmi setelah alokasi domain, kebijakan privasi, dan pemrosesan pesan ditetapkan.</p>
        <button type="button" onClick={() => setSubmitted(false)} className="btn btn-gold mt-8">Kembali ke formulir</button>
      </div>
    );
  }

  return (
    <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} className="rounded-2xl border border-ink/10 bg-cream p-6 md:p-10">
      <div className="flex items-start gap-3 rounded-xl bg-gold/15 p-4 text-xs leading-5 text-ink/65"><Info className="mt-0.5 h-4 w-4 shrink-0 text-moss" /><p><strong className="text-forest">Mode demonstrasi.</strong> Tidak ada data yang dikirim pada tahap ini. Jangan masukkan informasi rahasia atau data pribadi yang bersifat sensitif.</p></div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <label className="block"><span className="mb-2 block text-xs font-semibold text-forest">Nama lengkap <span className="text-gold-deep">*</span></span><input required name="nama" autoComplete="name" placeholder="Nama Anda" className="field" /></label>
        <label className="block"><span className="mb-2 block text-xs font-semibold text-forest">Organisasi</span><input name="organisasi" autoComplete="organization" placeholder="Perusahaan / institusi" className="field" /></label>
        <label className="block"><span className="mb-2 block text-xs font-semibold text-forest">Email <span className="text-gold-deep">*</span></span><input required type="email" name="email" autoComplete="email" placeholder="nama@domain.com" className="field" /></label>
        <label className="block"><span className="mb-2 block text-xs font-semibold text-forest">Topik <span className="text-gold-deep">*</span></span><select required name="topik" defaultValue={initialTopic} className="field">{topics.map((topic) => <option key={topic.value} value={topic.value}>{topic.label}</option>)}</select></label>
      </div>
      <label className="mt-6 block"><span className="mb-2 block text-xs font-semibold text-forest">Subjek <span className="text-gold-deep">*</span></span><input required name="subjek" placeholder="Ringkasan singkat" className="field" /></label>
      <label className="mt-6 block"><span className="mb-2 block text-xs font-semibold text-forest">Pesan <span className="text-gold-deep">*</span></span><textarea required name="pesan" rows={6} placeholder="Sampaikan konteks dan maksud komunikasi Anda." className="field resize-y" /></label>
      <div className="mt-7 flex flex-col items-start justify-between gap-5 border-t border-ink/10 pt-7 sm:flex-row sm:items-center"><p className="max-w-sm text-[0.65rem] leading-5 text-ink/65">Dengan mengirim formulir demonstrasi, Anda memahami bahwa tidak ada pesan yang diteruskan ke perusahaan.</p><button type="submit" className="btn btn-primary shrink-0">Pratinjau Pengiriman <ArrowUpRight className="h-4 w-4" /></button></div>
    </form>
  );
}
