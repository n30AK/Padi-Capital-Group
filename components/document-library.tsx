import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, FileText } from "lucide-react";
import { documentDownloadHref, documentLibrary } from "@/lib/documents";

export function DocumentLibrary() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {documentLibrary.map((document, index) => (
        <article key={document.slug} className="flex flex-col rounded-2xl border border-ink/10 bg-rice p-7">
          <div className="flex items-center justify-between"><FileText className="h-7 w-7 text-moss" strokeWidth={1.2} /><span className="rounded-full border border-forest/15 px-3 py-1 text-[0.58rem] font-bold uppercase tracking-[0.11em] text-moss">{document.category}</span></div>
          <h2 className="mt-10 text-2xl font-medium leading-tight tracking-[-0.03em] text-forest">{document.title}</h2>
          <p className="mt-4 flex-1 text-sm leading-7 text-ink/65">{document.description}</p>
          <div className="mt-7 flex items-center justify-between border-t border-ink/10 pt-5">
            <Link href={`/dokumen/${document.slug}`} className="link-arrow text-forest">Baca dokumen <ArrowUpRight className="h-4 w-4" /></Link>
            <a href={documentDownloadHref(document.slug)} className="grid h-10 w-10 place-items-center rounded-full border border-forest/15 text-moss transition-colors hover:bg-forest hover:text-rice" aria-label={`Unduh ${document.title}`} download><ArrowDownToLine className="h-4 w-4" /></a>
          </div>
          <p className="mt-4 text-[0.6rem] text-ink/65">Dokumen {String(index + 1).padStart(2, "0")} / {String(documentLibrary.length).padStart(2, "0")}</p>
        </article>
      ))}
    </div>
  );
}
