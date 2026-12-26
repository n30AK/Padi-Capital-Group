"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ContactForm } from "./contact-form";

function ContactFormWithTopic() {
  const searchParams = useSearchParams();
  return <ContactForm defaultTopic={searchParams.get("topik") ?? "umum"} />;
}

/**
 * Membaca parameter `?topik=` di sisi klien agar halaman kontak tetap dapat
 * di-prerender sebagai berkas statis (static export / GitHub Pages).
 */
export function ContactTopicForm() {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-[520px] rounded-2xl border border-ink/10 bg-cream"
          aria-hidden="true"
        />
      }
    >
      <ContactFormWithTopic />
    </Suspense>
  );
}
